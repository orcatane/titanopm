// ======================= main.js =======================
const path = require('path');
const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs');
const { decryptVaultFile, encryptVaultFile, VAULT_PATH } = require('./vault');

const configPath = path.join(__dirname, 'config.json');

let mainWindow;
let currentVaultPath = '';
let currentPassword = '';
let currentVaultData = [];

function getLastVaultPath() {
  try {
    const data = fs.readFileSync(configPath, 'utf8');
    return JSON.parse(data).lastVaultPath || '';
  } catch {
    return '';
  }
}

function setLastVaultPath(vaultPath) {
  fs.writeFileSync(configPath, JSON.stringify({ lastVaultPath: vaultPath }, null, 2));
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    resizable: true,
    maximizable: true,
    fullscreenable: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    title: 'TitanOPM'
  });

  console.log('DEBUG: Vault path is:', VAULT_PATH);
  console.log('DEBUG: Vault exists:', fs.existsSync(VAULT_PATH));
  
  fs.existsSync(VAULT_PATH)
    ? mainWindow.loadFile('login.html')
    : mainWindow.loadFile('create.html');

  mainWindow.setMenu(null);

  mainWindow.on('will-resize', (event) => {
    if (!mainWindow.isMaximized()) {
      event.preventDefault();
    }
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('open-vault', async (event, { filePath, password }) => {
  const vaultFile = filePath || VAULT_PATH;
  try {
    const data = decryptVaultFile(password);
    if (!data) return false;

    currentVaultPath = vaultFile;
    currentPassword = password;
    currentVaultData = data;

    await mainWindow.loadFile('vault.html');
    setTimeout(() => {
      mainWindow.webContents.send('vault-data', { vaultData: data, password });
    }, 100);

    return true;
  } catch (err) {
    console.error('❌ Vault decryption failed:', err.message);
    return false;
  }
});

ipcMain.on('save-vault', (event, newVaultData) => {
  if (!currentPassword) return;
  try {
    encryptVaultFile(newVaultData, currentPassword);
    currentVaultData = newVaultData;
    console.log('✅ Vault saved successfully');
  } catch (err) {
    console.error('❌ Failed to save vault:', err.message);
  }
});

ipcMain.on('create-vault', (event, password) => {
  const initialVault = [];
  encryptVaultFile(initialVault, password);

  currentVaultPath = VAULT_PATH;
  currentPassword = password;
  currentVaultData = initialVault;

  mainWindow.loadFile('vault.html').then(() => {
    setTimeout(() => {
      mainWindow.webContents.send('vault-data', { vaultData: initialVault, password });
    }, 100);
  });
});

ipcMain.handle('verify-master-key', async (event, inputKey) => {
  return inputKey === currentPassword;
});

ipcMain.on('change-master-key', (event, newPassword) => {
  try {
    encryptVaultFile(currentVaultData, newPassword);
    currentPassword = newPassword;
    console.log('🔐 Master key updated');
  } catch (err) {
    console.error('❌ Failed to update master key:', err.message);
  }
});

ipcMain.on('reload-window', () => {
  if (mainWindow) mainWindow.reload();
});

ipcMain.on('redirect-to-login', () => {
  if (mainWindow) {
    mainWindow.loadFile('login.html');
  }
});