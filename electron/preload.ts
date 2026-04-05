import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electron', {
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  getUserDataPath: () => ipcRenderer.invoke('get-user-data-path'),
  openExternalUrl: (url: string) => ipcRenderer.invoke('open-external-url', url),
})

export interface ElectronAPI {
  getAppVersion: () => Promise<string>
  getUserDataPath: () => Promise<string>
  openExternalUrl: (url: string) => Promise<void>
}

declare global {
  interface Window {
    electron: ElectronAPI
  }
}
