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
  getAllProfile: () => ipcRenderer.invoke('catolico:getAllProfile')
})