import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('catolicoAPI', {
  // Leituras
  getReadings: (date?: string) => ipcRenderer.invoke('catolico:getReadings', date),
  saveReading: (reading) => ipcRenderer.invoke('catolico:saveReading', reading),
  markReadingAsRead: (id: number) => ipcRenderer.invoke('catolico:markReadingAsRead', id),

  // Bíblia
  searchVerses: (keyword: string) => ipcRenderer.invoke('catolico:searchVerses', keyword),
  getVerse: (reference: string) => ipcRenderer.invoke('catolico:getVerse', reference),
  addFavoriteVerse: (verseRef: string) => ipcRenderer.invoke('catolico:addFavoriteVerse', verseRef),
  createNote: (verseRef: string, note: string) => ipcRenderer.invoke('catolico:createNote', verseRef, note),

  // Orações
  getPrayers: (category?: string) => ipcRenderer.invoke('catolico:getPrayers', category),
  favoritePrayer: (id: number) => ipcRenderer.invoke('catolico:favoritePrayer', id),

  // Terço
  getRosaryData: () => ipcRenderer.invoke('catolico:getRosaryData'),
  startRosary: (mystery: string) => ipcRenderer.invoke('catolico:startRosary', mystery),
  nextAccount: () => ipcRenderer.invoke('catolico:nextAccount'),
  resetRosary: () => ipcRenderer.invoke('catolico:resetRosary'),

  // Confissão
  getConfessionSteps: () => ipcRenderer.invoke('catolico:getConfessionSteps'),
  getAbsolutionPrayer: () => ipcRenderer.invoke('catolico:getAbsolutionPrayer'),

  // Perfil
  getProfile: (key: string) => ipcRenderer.invoke('catolico:getProfile', key),
  setProfile: (key: string, value: string) => ipcRenderer.invoke('catolico:setProfile', key, value),
  getAllProfile: () => ipcRenderer.invoke('catolico:getAllProfile')
})