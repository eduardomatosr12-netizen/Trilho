// Re-export the API exposed by the Electron preload script
// This allows React components to interact with the local database offline
export const catolicoAPI: any = (window as any).catolicoAPI