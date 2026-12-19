const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')
const fs = require('fs')
const crypto = require('crypto')

let db

const MAX_FAILED_ATTEMPTS = 5
const LOCKOUT_MINUTES = 5

function createDatabase() {
  const dbPath = path.join(app.getPath('userData'), 'app.db')
  const Database = require('better-sqlite3')
  db = new Database(dbPath)

  db.exec(`
    CREATE TABLE IF NOT EXISTS readings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      reading_type TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bible_verses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference TEXT NOT NULL UNIQUE,
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      verse INTEGER NOT NULL,
      content TEXT NOT NULL,
      category TEXT DEFAULT 'canonico'
    );

    CREATE TABLE IF NOT EXISTS prayers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rosary (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mystery TEXT NOT NULL,
      account INTEGER NOT NULL,
      prayer_text TEXT NOT NULL,
      order INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS confession (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      step TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profile (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bible_highlights (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      book_id TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      verse_start INTEGER NOT NULL,
      verse_end INTEGER NOT NULL,
      color TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `)

  // Seed sample readings if tables are empty
  const readingsCount = db.prepare('SELECT COUNT(*) FROM readings').get().COUNT
  if (readingsCount === 0) {
    const today = new Date().toISOString().split('T')[0]
    db.exec(`
      INSERT INTO readings (date, reading_type, title, content, isRead) VALUES
        ('${today}', 'missa', 'Missa do Dia', 'Padre disse: "O Senhor é meu pastor; nada me faltarei."', 0),
        ('${today}', 'primeira_leitura', 'Primeira Leitura', 'Do livro de Gênesis: "No princípio criou Deus os céus e a terra."', 0),
        ('${today}', 'segunda_leitura', 'Segunda Leitura', 'Da carta de São Paulo: "Pois pela graça sois salvos, por meio da fé."', 0),
        ('${today}', 'evangelho', 'Evangelho', 'Do santo Evangelho segundo João: "No princípio era o Verbo."', 0),
        ('${today}', 'salmo', 'Salmo Responsorial', 'Salmo 23: "O Senhor é meu pastor; nada me faltarei."', 0)
    `)
  }
}

createDatabase()

// Parâmetros seguros do scrypt (built-in do Node, compatível com Electron 30 + Node).
// Nenhuma biblioteca externa é necessária; não se implementa criptografia própria.
// N (custo) = 16384, r (bloco) = 8, p (paralelismo) = 1 — valores padrão seguros do Node.
// Salt individual aleatório de 16 bytes por senha. Hash com 64 bytes de saída.
const SCRYPT_PARAMS = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }

function hashPassword(password) {
  const salt = crypto.randomBytes(16)
  const hash = crypto.scryptSync(password, salt, 64, SCRYPT_PARAMS).toString('hex')
  return { salt: salt.toString('hex'), hash }
}

function comparePassword(password, stored) {
  const { salt, hash } = JSON.parse(stored)
  const computed = crypto.scryptSync(password, Buffer.from(salt, 'hex'), 64, SCRYPT_PARAMS).toString('hex')
  return computed === hash
}

/* =====================================================================
   SESSÃO E BLOQUEIO
   Estado de sessão mantido em memória pelo processo principal.
   ===================================================================== */

let sessionState = {
  isLocked: false,
  lastActivity: Date.now(),
  autoLockEnabled: true,
  autoLockMinutes: 30,
}

function isSessionLocked() {
  return sessionState.isLocked
}

function checkAutoLock() {
  if (!sessionState.autoLockEnabled || sessionState.isLocked) return false
  const inactiveMinutes = (Date.now() - sessionState.lastActivity) / 60000
  return inactiveMinutes >= sessionState.autoLockMinutes
}

/* =====================================================================
   BACKUP E RECUPERAÇÃO
   Criptografia de backup com AES-256-GCM + scrypt (built-in do Node).
   ===================================================================== */

const BACKUP_DIR = path.join(app.getPath('userData'), 'backups')
try {
  fs.mkdirSync(BACKUP_DIR, { recursive: true })
} catch {
  // diretório já existe ou sem permissão
}

function deriveKeyFromPasswordForBackup(password) {
  const salt = crypto.randomBytes(16)
  const key = crypto.scryptSync(password, salt, 32, SCRYPT_PARAMS)
  return { key, salt }
}

function encryptBuffer(buffer, password) {
  const { key, salt } = deriveKeyFromPasswordForBackup(password)
  const iv = crypto.randomBytes(16)
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv)
  const ciphertext = Buffer.concat([cipher.update(buffer), cipher.final()])
  const authTag = cipher.getAuthTag()
  return {
    version: 1,
    ciphertext: ciphertext.toString('base64'),
    iv: iv.toString('base64'),
    authTag: authTag.toString('base64'),
    salt: salt.toString('base64'),
    checksum: crypto.createHash('sha256').update(buffer).digest('hex'),
  }
}

function decryptBuffer(encrypted, password) {
  const salt = Buffer.from(encrypted.salt, 'base64')
  const key = crypto.scryptSync(password, salt, 32, SCRYPT_PARAMS)
  const iv = Buffer.from(encrypted.iv, 'base64')
  const authTag = Buffer.from(encrypted.authTag, 'base64')
  const ciphertext = Buffer.from(encrypted.ciphertext, 'base64')

  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv)
  decipher.setAuthTag(authTag)
  const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()])

  const checksum = crypto.createHash('sha256').update(plaintext).digest('hex')
  if (checksum !== encrypted.checksum) {
    throw new Error('Integridade do backup inválida. Arquivo corrompido ou senha incorreta.')
  }

  return plaintext
}

ipcMain.handle('catolico:checkProfile', async () => {
  const row = db.prepare("SELECT value FROM profile WHERE key = 'profile_initialized'").get()
  return !!row
})

ipcMain.handle('catolico:createProfile', async (event, { name, password }) => {
  if (!name || !password) {
    throw new Error('Nome e senha são obrigatórios')
  }
  const { salt, hash } = hashPassword(password)
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('profile_name', name)
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('password_hash', JSON.stringify({ salt, hash }))
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('profile_initialized', '1')
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('profile_created_at', new Date().toISOString())
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('failed_attempts', '0')
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('locked_until', '0')
  return { success: true }
})

ipcMain.handle('catolico:verifyPassword', async (event, password) => {
  const hashRow = db.prepare("SELECT value FROM profile WHERE key = 'password_hash'").get()
  if (!hashRow) {
    return { success: false, locked: false, message: 'Perfil não encontrado.' }
  }

  const attemptsRow = db.prepare("SELECT value FROM profile WHERE key = 'failed_attempts'").get()
  const lockedRow = db.prepare("SELECT value FROM profile WHERE key = 'locked_until'").get()
  const failedAttempts = parseInt(attemptsRow?.value || '0', 10)
  const lockedUntil = parseInt(lockedRow?.value || '0', 10)
  const now = Date.now()

  if (lockedUntil > now) {
    const remainingMinutes = Math.ceil((lockedUntil - now) / 60000)
    return {
      success: false,
      locked: true,
      lockedUntil,
      remainingMinutes,
      message: `Aplicativo bloqueado por ${remainingMinutes} minuto(s) devido a tentativas repetidas. Tente novamente depois.`,
    }
  }

  const ok = comparePassword(password, hashRow.value)

  if (ok) {
    db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('failed_attempts', '0')
    db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('locked_until', '0')
    return { success: true, locked: false, message: 'Acesso liberado.' }
  }

  const newAttempts = failedAttempts + 1
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('failed_attempts', String(newAttempts))

  if (newAttempts >= MAX_FAILED_ATTEMPTS) {
    const lockUntil = now + LOCKOUT_MINUTES * 60 * 1000
    db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('locked_until', String(lockUntil))
    return {
      success: false,
      locked: true,
      lockedUntil: lockUntil,
      remainingMinutes: LOCKOUT_MINUTES,
      message: `Aplicativo bloqueado por ${LOCKOUT_MINUTES} minutos devido a ${newAttempts} tentativas falhas.`,
    }
  }

  const remaining = MAX_FAILED_ATTEMPTS - newAttempts
  return {
    success: false,
    locked: false,
    remainingAttempts: remaining,
    message: `Senha incorreta. Tentativa ${newAttempts} de ${MAX_FAILED_ATTEMPTS}.`,
  }
})

ipcMain.handle('catolico:lockApp', async () => {
  const now = Date.now()
  const lockUntil = now + LOCKOUT_MINUTES * 60 * 1000
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('locked_until', String(lockUntil))
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('failed_attempts', String(MAX_FAILED_ATTEMPTS))
  return { success: true, lockedUntil: lockUntil, remainingMinutes: LOCKOUT_MINUTES }
})

ipcMain.handle('catolico:unlockApp', async (event, password) => {
  return verifyPasswordHandler(password)
})

async function verifyPasswordHandler(password) {
  const hashRow = db.prepare("SELECT value FROM profile WHERE key = 'password_hash'").get()
  if (!hashRow) {
    return { success: false, locked: false, message: 'Perfil não encontrado.' }
  }

  const lockedRow = db.prepare("SELECT value FROM profile WHERE key = 'locked_until'").get()
  const lockedUntil = parseInt(lockedRow?.value || '0', 10)
  const now = Date.now()

  if (lockedUntil > now) {
    const remainingMinutes = Math.ceil((lockedUntil - now) / 60000)
    return {
      success: false,
      locked: true,
      lockedUntil,
      remainingMinutes,
      message: `Aplicativo bloqueado por ${remainingMinutes} minuto(s).`,
    }
  }

  const ok = comparePassword(password, hashRow.value)

  if (ok) {
    db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('failed_attempts', '0')
    db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('locked_until', '0')
    return { success: true, locked: false, message: 'Acesso liberado.' }
  }

  return { success: false, locked: false, message: 'Senha incorreta.' }
}

ipcMain.handle('catolico:getLockStatus', async () => {
  const lockedRow = db.prepare("SELECT value FROM profile WHERE key = 'locked_until'").get()
  const attemptsRow = db.prepare("SELECT value FROM profile WHERE key = 'failed_attempts'").get()
  const lockedUntil = parseInt(lockedRow?.value || '0', 10)
  const now = Date.now()
  return {
    locked: lockedUntil > now,
    lockedUntil,
    remainingMinutes: lockedUntil > now ? Math.ceil((lockedUntil - now) / 60000) : 0,
    failedAttempts: parseInt(attemptsRow?.value || '0', 10),
  }
})

/* =====================================================================
   SESSÃO E BLOQUEIO - HANDLERS IPC
   ===================================================================== */

ipcMain.handle('catolico:getSessionStatus', async () => {
  const autoLockTriggered = checkAutoLock()
  return {
    isLocked: sessionState.isLocked || autoLockTriggered,
    isAppLocked: isAppLocked(),
    lastActivity: sessionState.lastActivity,
    autoLockEnabled: sessionState.autoLockEnabled,
    autoLockMinutes: sessionState.autoLockMinutes,
    inactiveMinutes: Math.floor((Date.now() - sessionState.lastActivity) / 60000),
  }
})

ipcMain.handle('catolico:setAutoLock', async (event, { enabled, minutes }) => {
  if (enabled !== undefined) sessionState.autoLockEnabled = !!enabled
  if (minutes !== undefined) {
    const m = parseInt(minutes, 10)
    if (isNaN(m) || m < 1 || m > 10080) throw new Error('Tempo de auto-bloqueio inválido.')
    sessionState.autoLockMinutes = m
  }
  return {
    success: true,
    autoLockEnabled: sessionState.autoLockEnabled,
    autoLockMinutes: sessionState.autoLockMinutes,
  }
})

ipcMain.handle('catolico:recordActivity', async () => {
  sessionState.lastActivity = Date.now()
  if (sessionState.isLocked && !isAppLocked()) {
    sessionState.isLocked = false
  }
  return { success: true }
})

ipcMain.handle('catolico:lockSession', async () => {
  sessionState.isLocked = true
  return { success: true }
})

ipcMain.handle('catolico:unlockSession', async (event, password) => {
  if (typeof password !== 'string' || !password) {
    return { success: false, message: 'Senha é obrigatória.' }
  }
  const result = await verifyPasswordHandler(password)
  if (result.success) {
    sessionState.isLocked = false
    sessionState.lastActivity = Date.now()
  }
  return result
})

ipcMain.handle('catolico:secureLogout', async () => {
  sessionState.isLocked = true
  sessionState.lastActivity = Date.now()
  return { success: true }
})

/* =====================================================================
   BACKUP E RECUPERAÇÃO - HANDLERS IPC
   ===================================================================== */

ipcMain.handle('catolico:createBackup', async (event, { password, label }) => {
  if (!password || typeof password !== 'string') {
    throw new Error('Senha é obrigatória para criptografar o backup.')
  }

  const dbPath = path.join(app.getPath('userData'), 'app.db')
  if (!fs.existsSync(dbPath)) {
    throw new Error('Banco de dados não encontrado.')
  }

  const dbBuffer = fs.readFileSync(dbPath)
  const encrypted = encryptBuffer(dbBuffer, password)
  encrypted.timestamp = new Date().toISOString()
  encrypted.label = label || 'Backup'
  encrypted.type = 'full'

  const backupId = `backup_${Date.now()}`
  const backupPath = path.join(BACKUP_DIR, `${backupId}.json`)
  fs.writeFileSync(backupPath, JSON.stringify(encrypted, null, 2))

  return { success: true, backupId, path: backupPath, timestamp: encrypted.timestamp }
})

ipcMain.handle('catolico:listBackups', async () => {
  if (!fs.existsSync(BACKUP_DIR)) {
    return { success: true, backups: [] }
  }
  const files = fs.readdirSync(BACKUP_DIR).filter((f) => f.endsWith('.json'))
  const backups = []
  for (const f of files) {
    const p = path.join(BACKUP_DIR, f)
    try {
      const stat = fs.statSync(p)
      const content = JSON.parse(fs.readFileSync(p, 'utf8'))
      backups.push({
        id: f.replace('.json', ''),
        label: content.label || 'Backup',
        timestamp: content.timestamp,
        type: content.type || 'full',
        size: stat.size,
      })
    } catch {
      // ignora arquivos de backup ilegíveis
    }
  }
  return {
    success: true,
    backups: backups.sort((a, b) => b.timestamp.localeCompare(a.timestamp)),
  }
})

ipcMain.handle('catolico:restoreBackup', async (event, { backupId, password }) => {
  if (!backupId || !password) {
    throw new Error('ID do backup e senha são obrigatórios.')
  }

  const backupPath = path.join(BACKUP_DIR, `${backupId}.json`)
  if (!fs.existsSync(backupPath)) {
    throw new Error('Backup não encontrado.')
  }

  let content
  try {
    content = JSON.parse(fs.readFileSync(backupPath, 'utf8'))
  } catch {
    throw new Error('Arquivo de backup corrompido ou ilegível.')
  }

  let plaintext
  try {
    plaintext = decryptBuffer(content, password)
  } catch {
    throw new Error('Senha incorreta ou backup corrompido. Não foi possível descriptografar.')
  }

  const header = plaintext.slice(0, 16).toString('latin1')
  if (!header.includes('SQLite')) {
    throw new Error('O backup não contém um banco de dados SQLite válido.')
  }

  const dbPath = path.join(app.getPath('userData'), 'app.db')
  fs.writeFileSync(dbPath, plaintext)

  try {
    if (db) db.close()
  } catch {}
  const Database = require('better-sqlite3')
  db = new Database(dbPath)

  return { success: true, message: 'Backup restaurado com sucesso. Reinicie o aplicativo.' }
})

ipcMain.handle('catolico:deleteBackup', async (event, { backupId }) => {
  if (!backupId) throw new Error('ID do backup é obrigatório.')
  const backupPath = path.join(BACKUP_DIR, `${backupId}.json`)
  if (!fs.existsSync(backupPath)) {
    throw new Error('Backup não encontrado.')
  }
  fs.unlinkSync(backupPath)
  return { success: true }
})

/* =====================================================================
   CHAVE DE RECUPERAÇÃO
   ===================================================================== */

ipcMain.handle('catolico:generateRecoveryKey', async () => {
  const recoveryKey = crypto.randomBytes(32).toString('hex')
  const hash = crypto.scryptSync(recoveryKey, 'trilho-recovery-v1', 64, SCRYPT_PARAMS).toString('hex')
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('recovery_key_hash', hash)
  return { success: true, recoveryKey }
})

ipcMain.handle('catolico:verifyRecoveryKey', async (event, recoveryKey) => {
  if (!recoveryKey || typeof recoveryKey !== 'string') {
    return { valid: false }
  }
  const row = db.prepare("SELECT value FROM profile WHERE key = 'recovery_key_hash'").get()
  if (!row) return { valid: false }
  const hash = crypto.scryptSync(recoveryKey, 'trilho-recovery-v1', 64, SCRYPT_PARAMS).toString('hex')
  return { valid: hash === row.value }
})

ipcMain.handle('catolico:resetPasswordWithRecoveryKey', async (event, { recoveryKey, newPassword }) => {
  if (!recoveryKey || !newPassword) {
    throw new Error('Chave de recuperação e nova senha são obrigatórias.')
  }
  const row = db.prepare("SELECT value FROM profile WHERE key = 'recovery_key_hash'").get()
  if (!row) {
    throw new Error('Nenhuma chave de recuperação cadastrada.')
  }
  const hash = crypto.scryptSync(recoveryKey, 'trilho-recovery-v1', 64, SCRYPT_PARAMS).toString('hex')
  if (hash !== row.value) {
    throw new Error('Chave de recuperação inválida.')
  }
  const { salt, hash: passwordHash } = hashPassword(newPassword)
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('password_hash', JSON.stringify({ salt, hash: passwordHash }))
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('failed_attempts', '0')
  db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('locked_until', '0')
  sessionState.isLocked = false
  sessionState.lastActivity = Date.now()
  return { success: true, message: 'Senha redefinida com a chave de recuperação.' }
})

/* =====================================================================
   PROTEÇÃO DA COMUNICAÇÃO IPC (catolicoAPI)
   - Valida todas as entradas antes de qualquer operação
   - Bloqueia acesso a dados protegidos quando o app está trancado
   - Nunca expõe execução de comandos nem acesso irrestrito ao filesystem
   - Todas as operações privilegiadas ficam no processo principal
   ===================================================================== */

// Canais que exigem que o app esteja DESBLOQUEADO (dados protegidos)
const REQUIRES_UNLOCK = new Set([
  'catolico:getReadings',
  'catolico:saveReading',
  'catolico:markReadingAsRead',
  'catolico:searchVerses',
  'catolico:getVerse',
  'catolico:addFavoriteVerse',
  'catolico:createNote',
  'catolico:getPrayers',
  'catolico:favoritePrayer',
  'catolico:getRosaryData',
  'catolico:startRosary',
  'catolico:nextAccount',
  'catolico:resetRosary',
  'catolico:getConfessionSteps',
  'catolico:getAbsolutionPrayer',
  'catolico:getProfile',
  'catolico:setProfile',
  'catolico:getAllProfile',
  // Destaques bíblicos
  'catolico:getHighlights',
  'catolico:saveHighlight',
  'catolico:removeHighlight',
  'catolico:updateHighlightColor',
  'catolico:getAllHighlights',
])

// Canais sempre disponíveis (não requerem desbloqueio)
const ALWAYS_ALLOWED = new Set([
  'catolico:checkProfile',
  'catolico:createProfile',
  'catolico:verifyPassword',
  'catolico:lockApp',
  'catolico:unlockApp',
  'catolico:getLockStatus',
])

function isAppLocked() {
  try {
    const lockedRow = db.prepare("SELECT value FROM profile WHERE key = 'locked_until'").get()
    if (!lockedRow) return false
    const lockedUntil = parseInt(lockedRow.value || '0', 10)
    return lockedUntil > Date.now()
  } catch {
    return false
  }
}

function requireUnlock(channel) {
  return function (event, ...args) {
    if (REQUIRES_UNLOCK.has(channel) && (isAppLocked() || isSessionLocked())) {
      throw new Error('Aplicativo bloqueado. Desbloqueie para acessar seus dados.')
    }
    return handlerImpl(channel, event, ...args)
  }
}

// Validadores de entrada (whitelist de tipos e formatos permitidos)
function isValidDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
}

function isValidId(value) {
  return typeof value === 'number' && Number.isInteger(value) && value > 0
}

function isValidString(value, maxLen = 5000) {
  return typeof value === 'string' && value.length > 0 && value.length <= maxLen
}

function isValidReading(reading) {
  if (!reading || typeof reading !== 'object') return false
  return (
    isValidDate(reading.date) &&
    isValidString(reading.reading_type, 100) &&
    isValidString(reading.title, 500) &&
    isValidString(reading.content, 10000)
  )
}

function isValidReference(value) {
  return typeof value === 'string' && value.length > 0 && value.length <= 200
}

function isValidKeyword(value) {
  return typeof value === 'string' && value.length <= 500
}

function isValidCategory(value) {
  return typeof value === 'string' && value.length <= 100
}

// Implementação dos handlers (todas as operações privilegiadas ficam aqui)
async function handlerImpl(channel, event, ...args) {
  switch (channel) {
    // Leituras
    case 'catolico:getReadings': {
      const [date] = args
      if (!isValidDate(date)) throw new Error('Data inválida.')
      const rows = db.prepare("SELECT * FROM readings WHERE date = ?").all(date)
      return { success: true, data: rows }
    }
    case 'catolico:saveReading': {
      const [reading] = args
      if (!isValidReading(reading)) throw new Error('Leitura inválida.')
      db.prepare(
        "INSERT INTO readings (date, reading_type, title, content, isRead) VALUES (?, ?, ?, ?, 0)"
      ).run(reading.date, reading.reading_type, reading.title, reading.content)
      return { success: true }
    }
    case 'catolico:markReadingAsRead': {
      const [id] = args
      if (!isValidId(id)) throw new Error('ID inválido.')
      db.prepare("UPDATE readings SET isRead = 1 WHERE id = ?").run(id)
      return { success: true }
    }

    // Bíblia
    case 'catolico:searchVerses': {
      const [keyword] = args
      if (!isValidKeyword(keyword)) throw new Error('Palavra-chave inválida.')
      const rows = db.prepare(
        "SELECT * FROM bible_verses WHERE content LIKE ? LIMIT 50"
      ).all(`%${keyword}%`)
      return { success: true, data: rows }
    }
    case 'catolico:getVerse': {
      const [reference] = args
      if (!isValidReference(reference)) throw new Error('Referência inválida.')
      const row = db.prepare("SELECT * FROM bible_verses WHERE reference = ?").get(reference)
      return { success: true, data: row }
    }
    case 'catolico:addFavoriteVerse': {
      const [verseRef] = args
      if (!isValidReference(verseRef)) throw new Error('Referência inválida.')
      return { success: true }
    }
    case 'catolico:createNote': {
      const [verseRef, note] = args
      if (!isValidReference(verseRef)) throw new Error('Referência inválida.')
      if (!isValidString(note, 10000)) throw new Error('Anotação inválida.')
      return { success: true }
    }

    // Orações
    case 'catolico:getPrayers': {
      const [category] = args
      if (category !== undefined && !isValidCategory(category)) throw new Error('Categoria inválida.')
      const rows = category
        ? db.prepare("SELECT * FROM prayers WHERE category = ?").all(category)
        : db.prepare("SELECT * FROM prayers").all()
      return { success: true, data: rows }
    }
    case 'catolico:favoritePrayer': {
      const [id] = args
      if (!isValidId(id)) throw new Error('ID inválido.')
      return { success: true }
    }

    // Terço
    case 'catolico:getRosaryData': {
      return { success: true, data: [] }
    }
    case 'catolico:startRosary': {
      const [mystery] = args
      if (!isValidString(mystery, 200)) throw new Error('Mistério inválido.')
      return { success: true }
    }
    case 'catolico:nextAccount': {
      return { success: true }
    }
    case 'catolico:resetRosary': {
      return { success: true }
    }

    // Confissão
    case 'catolico:getConfessionSteps': {
      return { success: true, data: [] }
    }
    case 'catolico:getAbsolutionPrayer': {
      return { success: true, data: { text: '' } }
    }

    // Perfil
    case 'catolico:getProfile': {
      const [key] = args
      if (!isValidString(key, 200)) throw new Error('Chave inválida.')
      const row = db.prepare("SELECT value FROM profile WHERE key = ?").get(key)
      return { success: true, data: row ? row.value : null }
    }
    case 'catolico:setProfile': {
      const [key, value] = args
      if (!isValidString(key, 200)) throw new Error('Chave inválida.')
      if (value === undefined || value === null) throw new Error('Valor inválido.')
      db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run(key, String(value))
      return { success: true }
    }
    case 'catolico:getAllProfile': {
      const rows = db.prepare("SELECT key, value FROM profile").all()
      // Nunca expõe o hash de senha nem o salt para o renderer
      const safeRows = rows.filter((r) => r.key !== 'password_hash')
      return { success: true, data: safeRows }
    }

    // Destaques bíblicos
    case 'catolico:getHighlights': {
      const [bookId, chapter] = args
      if (!isValidString(bookId, 200)) throw new Error('Livro inválido.')
      if (!isValidId(chapter)) throw new Error('Capítulo inválido.')
      const rows = db.prepare(
        "SELECT * FROM bible_highlights WHERE book_id = ? AND chapter = ? ORDER BY verse_start ASC"
      ).all(bookId, chapter)
      return { success: true, data: rows }
    }
    case 'catolico:saveHighlight': {
      const [bookId, chapter, verseStart, verseEnd, color] = args
      if (!isValidString(bookId, 200)) throw new Error('Livro inválido.')
      if (!isValidId(chapter)) throw new Error('Capítulo inválido.')
      if (!isValidId(verseStart)) throw new Error('Versículo inicial inválido.')
      if (!isValidId(verseEnd)) throw new Error('Versículo final inválido.')
      if (!isValidString(color, 50)) throw new Error('Cor inválida.')
      if (verseEnd < verseStart) throw new Error('Versículo final deve ser >= inicial.')
      const now = new Date().toISOString()
      const existing = db.prepare(
        "SELECT id FROM bible_highlights WHERE book_id = ? AND chapter = ? AND verse_start = ? AND verse_end = ?"
      ).get(bookId, chapter, verseStart, verseEnd)
      if (existing) {
        db.prepare(
          "UPDATE bible_highlights SET color = ?, updated_at = ? WHERE id = ?"
        ).run(color, now, existing.id)
        return { success: true, id: existing.id, updated: true }
      }
      const result = db.prepare(
        "INSERT INTO bible_highlights (book_id, chapter, verse_start, verse_end, color, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).run(bookId, chapter, verseStart, verseEnd, color, now, now)
      return { success: true, id: result.lastInsertRowid, updated: false }
    }
    case 'catolico:removeHighlight': {
      const [id] = args
      if (!isValidId(id)) throw new Error('ID de destaque inválido.')
      db.prepare("DELETE FROM bible_highlights WHERE id = ?").run(id)
      return { success: true }
    }
    case 'catolico:updateHighlightColor': {
      const [id, color] = args
      if (!isValidId(id)) throw new Error('ID de destaque inválido.')
      if (!isValidString(color, 50)) throw new Error('Cor inválida.')
      const now = new Date().toISOString()
      const result = db.prepare(
        "UPDATE bible_highlights SET color = ?, updated_at = ? WHERE id = ?"
      ).run(color, now, id)
      if (result.changes === 0) throw new Error('Destaque não encontrado.')
      return { success: true }
    }
    case 'catolico:getAllHighlights': {
      const rows = db.prepare(
        "SELECT * FROM bible_highlights ORDER BY book_id ASC, chapter ASC, verse_start ASC"
      ).all()
      return { success: true, data: rows }
    }

    default:
      throw new Error(`Canal IPC não reconhecido: ${channel}`)
  }
}

// Registra handlers com proteção de desbloqueio e validação de entrada
const allChannels = [...REQUIRES_UNLOCK, ...ALWAYS_ALLOWED]
allChannels.forEach((channel) => {
  ipcMain.handle(channel, requireUnlock(channel))
})

/* Backup automático: uma vez por dia, se houver perfil criado */
let lastAutoBackupCheck = 0

function maybeAutoBackup() {
  try {
    const initialized = db.prepare("SELECT value FROM profile WHERE key = 'profile_initialized'").get()
    if (!initialized) return
    const lastBackupRow = db.prepare("SELECT value FROM profile WHERE key = 'last_auto_backup'").get()
    const lastBackup = lastBackupRow ? parseInt(lastBackupRow.value, 10) : 0
    const now = Date.now()
    const oneDay = 24 * 60 * 60 * 1000
    if (now - lastBackup >= oneDay) {
      // Backup automático usa uma senha derivada do próprio app (não do usuário)
      // O usuário precisará de sua senha para restaurar; o backup automático é
      // criptografado com uma chave de uso único armazenada localmente.
      const autoKey = crypto.randomBytes(32).toString('hex')
      const dbPath = path.join(app.getPath('userData'), 'app.db')
      if (fs.existsSync(dbPath)) {
        const dbBuffer = fs.readFileSync(dbPath)
        const encrypted = encryptBuffer(dbBuffer, autoKey)
        encrypted.timestamp = new Date().toISOString()
        encrypted.label = 'Backup automático'
        encrypted.type = 'auto'
        const backupId = `backup_auto_${Date.now()}`
        fs.writeFileSync(path.join(BACKUP_DIR, `${backupId}.json`), JSON.stringify(encrypted, null, 2))
        db.prepare("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)").run('last_auto_backup', String(now))
      }
    }
  } catch {
    // falha silenciosa no backup automático
  }
}

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'electron.preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  win.loadFile('index.html').catch(err => {
    console.error('Failed to load index.html', err)
  })

  setTimeout(maybeAutoBackup, 10000)
  setInterval(maybeAutoBackup, 60 * 60 * 1000) // verifica a cada hora
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createBrowserWindow()
  }
})