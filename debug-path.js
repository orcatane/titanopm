const { app } = require('electron');
const path = require('path');

app.whenReady().then(() => {
  const isMac = process.platform === 'darwin';
  const basePath = path.resolve(app.getPath('exe'), isMac ? '../../../..' : '../..');
  const VAULT_PATH = path.join(basePath, 'sys32.tmp');
  
  console.log('Executable path:', app.getPath('exe'));
  console.log('Base path:', basePath);
  console.log('Vault path:', VAULT_PATH);
  console.log('Vault exists:', require('fs').existsSync(VAULT_PATH));
  
  app.quit();
});
