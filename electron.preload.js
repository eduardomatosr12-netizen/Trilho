const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('catolicoAPI', {
  // Leituras
  getReadings: (date) => ipcRenderer.invoke('catolico:getReadings', date),
  saveReading: (reading) => ipcRenderer.invoke('catolico:saveReading', reading),
  markReadingAsRead: (id) => ipcRenderer.invoke('catolico:markReadingAsRead', id),

  // Bíblia
  searchVerses: (keyword) => ipcRenderer.invoke('catolico:searchVerses', keyword),
  getVerse: (reference) => ipcRenderer.invoke('catolico:getVerse', reference),
  addFavoriteVerse: (verseRef) => ipcRenderer.invoke('catolico:addFavoriteVerse', verseRef),
  createNote: (verseRef, note) => ipcRenderer.invoke('catolico:createNote', verseRef, note),

  // Orações
  getPrayers: (category) => ipcRenderer.invoke('catolico:getPrayers', category),
  favoritePrayer: (id) => ipcRenderer.invoke('catolico:favoritePrayer', id),

  // Terço
  getRosaryData: () => ipcRenderer.invoke('catolico:getRosaryData'),
  startRosary: (mystery) => ipcRenderer.invoke('catolico:startRosary', mystery),
  nextAccount: () => ipcRenderer.invoke('catolico:nextAccount'),
  resetRosary: () => ipcRenderer.invoke('catolico:resetRosary'),

  // Confissão
  getConfessionSteps: () => ipcRenderer.invoke('catolico:getConfessionSteps'),
  getAbsolutionPrayer: () => ipcRenderer.invoke('catolico:getAbsolutionPrayer'),

  // Perfil
  getProfile: (key) => ipcRenderer.invoke('catolico:getProfile', key),
  setProfile: (key, value) => ipcRenderer.invoke('catolico:setProfile', key, value),
  getAllProfile: () => ipcRenderer.invoke('catolico:getAllProfile'),

  // Destaques bíblicos
  getHighlights: (bookId, chapter) => ipcRenderer.invoke('catolico:getHighlights', bookId, chapter),
  saveHighlight: (bookId, chapter, verseStart, verseEnd, color) => ipcRenderer.invoke('catolico:saveHighlight', bookId, chapter, verseStart, verseEnd, color),
  removeHighlight: (id) => ipcRenderer.invoke('catolico:removeHighlight', id),
  updateHighlightColor: (id, color) => ipcRenderer.invoke('catolico:updateHighlightColor', id, color),
  getAllHighlights: () => ipcRenderer.invoke('catolico:getAllHighlights'),

  // Cadastro inicial / proteção de dados
  checkProfile: () => ipcRenderer.invoke('catolico:checkProfile'),
  createProfile: (name, password) => ipcRenderer.invoke('catolico:createProfile', { name, password }),
  verifyPassword: (password) => ipcRenderer.invoke('catolico:verifyPassword', password),
  lockApp: () => ipcRenderer.invoke('catolico:lockApp'),
  unlockApp: (password) => ipcRenderer.invoke('catolico:unlockApp', password),
  getLockStatus: () => ipcRenderer.invoke('catolico:getLockStatus'),

  // Sessão e bloqueio
  getSessionStatus: () => ipcRenderer.invoke('catolico:getSessionStatus'),
  setAutoLock: (enabled, minutes) => ipcRenderer.invoke('catolico:setAutoLock', { enabled, minutes }),
  recordActivity: () => ipcRenderer.invoke('catolico:recordActivity'),
  lockSession: () => ipcRenderer.invoke('catolico:lockSession'),
  unlockSession: (password) => ipcRenderer.invoke('catolico:unlockSession', password),
  secureLogout: () => ipcRenderer.invoke('catolico:secureLogout'),

  // Backup e recuperação
  createBackup: (password, label) => ipcRenderer.invoke('catolico:createBackup', { password, label }),
  listBackups: () => ipcRenderer.invoke('catolico:listBackups'),
  restoreBackup: (backupId, password) => ipcRenderer.invoke('catolico:restoreBackup', { backupId, password }),
  deleteBackup: (backupId) => ipcRenderer.invoke('catolico:deleteBackup', { backupId }),

  // Chave de recuperação
  generateRecoveryKey: () => ipcRenderer.invoke('catolico:generateRecoveryKey'),
  verifyRecoveryKey: (recoveryKey) => ipcRenderer.invoke('catolico:verifyRecoveryKey', recoveryKey),
  resetPasswordWithRecoveryKey: (recoveryKey, newPassword) =>
    ipcRenderer.invoke('catolico:resetPasswordWithRecoveryKey', { recoveryKey, newPassword }),
})