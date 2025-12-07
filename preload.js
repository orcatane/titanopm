const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Vault operations
  openVault: (args) => ipcRenderer.invoke('open-vault', args),
  unlockVault: (password) => ipcRenderer.invoke('open-vault', { filePath: null, password }),
  saveVault: (newVaultData) => ipcRenderer.send('save-vault', newVaultData),
  createVault: (password) => ipcRenderer.send('create-vault', password),

  // Master Key operations
  verifyMasterKey: (inputKey) => ipcRenderer.invoke('verify-master-key', inputKey),
  changeMasterKey: (newPassword) => ipcRenderer.send('change-master-key', newPassword),

  // Utility
  reloadWindow: () => ipcRenderer.send('reload-window'),
  redirectToLogin: () => ipcRenderer.send('redirect-to-login'),

  // Vault events
  onVaultData: (callback) => ipcRenderer.on('vault-data', (event, data) => callback(data)),
  onVaultError: (callback) => ipcRenderer.on('vault-error', (event, message) => callback(message))
});
