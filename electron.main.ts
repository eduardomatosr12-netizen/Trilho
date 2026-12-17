import { app, BrowserWindow, ipcMain } from 'electron'
import * as path from 'path'
import Database from 'better-sqlite3'

let db

function createDatabase()

// Seed sample data only if tables are empty
const readingsCount = db.prepare('SELECT COUNT(*) FROM readings').get() as { COUNT: number }
if (readingsCount?.COUNT === 0) {
  const today = new Date().toISOString().split('T')[0]
  db.exec(`
    INSERT INTO readings (date, reading_type, title, content, isRead) VALUES
      ('${today}', 'missa', 'Missa do Dia', 'Padre disse: "O Senhor é meu pastor; nada me faltarei."', 0),
      ('${today}', 'primeira_leitura', 'Primeira Leitura', 'Do livro de Gênesis: "No princípio criou Deus os céus e a terra."', 0),
      ('${today}', 'segunda_leitura', 'Segunda Leitura', 'Da carta de São Paulo: "Pois pela graça sois salvos, por meio da fé."', 0),
      ('${today}', 'evangelho', 'Evangelho', 'Do santo Evangelho segundo João: "No princípio era o Verbo."', 0),
      ('${today}', 'salmo', 'Salmo Responsorial', 'Salmo 23: "O Senhor é meu pastor; nada me faltarei."', 0)
  `)
} {
  // Ensure data directory exists
  const dbPath = path.join(app.getPath('userData'), 'app.db')
  db = new Database(dbPath)

  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS readings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      reading_type TEXT NOT NULL, -- 'missa', 'primeira_leitura', 'segunda_leitura', 'evangelho', 'salmo'
      title TEXT NOT NULL,
      content TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS bible_verses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference TEXT NOT NULL UNIQUE, -- e.g. 'João 3:16'
      book TEXT NOT NULL,
      chapter INTEGER NOT NULL,
      verse INTEGER NOT NULL,
      content TEXT NOT NULL,
      category TEXT DEFAULT 'canonico' -- 'canonico' or 'deuterocanonico'
    );

    CREATE TABLE IF NOT EXISTS prayers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL, -- 'diaria', 'especifica', 'novena', 'tempo_liturgico'
      title TEXT NOT NULL,
      content TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rosary (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mystery TEXT NOT NULL, -- 'alegre', 'doloroso', 'glorioso', 'luminoso'
      account INTEGER NOT NULL, -- 1 a 10 + final
      prayer_text TEXT NOT NULL,
      order INTEGER NOT NULL -- 1=PaiNosso, 2=AveMaria, 3=GloriaPatriarcal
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
    )
  `)
}

createDatabase()

// Seed sample data only if tables are empty
const readingsCount = db.prepare('SELECT COUNT(*) FROM readings').get() as { COUNT: number }
if (readingsCount?.COUNT === 0) {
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