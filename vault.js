const fs = require('fs');
const path = require('path');
const CryptoJS = require('crypto-js');
const { app } = require('electron');

// Resolve path up to USB root regardless of platform
const isMac = process.platform === 'darwin';
const basePath = path.resolve(app.getPath('exe'), isMac ? '../../../..' : '../..');
const VAULT_PATH = path.join(basePath, 'sys32.tmp');

// Derive AES key
function deriveKey(password, salt) {
  return CryptoJS.PBKDF2(password, salt, {
    keySize: 256 / 32,
    iterations: 100000
  });
}

function hashVaultData(vaultObj) {
  const vaultJson = JSON.stringify(vaultObj);
  return CryptoJS.SHA256(vaultJson).toString(CryptoJS.enc.Hex);
}

function encryptVaultFile(vaultData, password) {
  const salt = CryptoJS.lib.WordArray.random(128 / 8);
  const key = deriveKey(password, salt).toString(CryptoJS.enc.Hex);
  const vaultJson = JSON.stringify(vaultData);
  const signature = hashVaultData(vaultData);
  const encrypted = CryptoJS.AES.encrypt(vaultJson, key).toString();

  const payload = {
    salt: salt.toString(CryptoJS.enc.Hex),
    ciphertext: encrypted,
    signature
  };

  fs.writeFileSync(VAULT_PATH, JSON.stringify(payload, null, 2), 'utf8');
}

function decryptVaultFile(password) {
  try {
    const file = fs.readFileSync(VAULT_PATH, 'utf8');
    const parsed = JSON.parse(file);

    if (!parsed.salt || !parsed.ciphertext) {
      console.error('❌ Vault file is missing required fields.');
      return null;
    }

    const salt = CryptoJS.enc.Hex.parse(parsed.salt);
    const key = deriveKey(password, salt).toString(CryptoJS.enc.Hex);
    const decrypted = CryptoJS.AES.decrypt(parsed.ciphertext, key);
    const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);

    if (!decryptedText) {
      console.error('❌ Decryption failed: wrong password or corrupted file.');
      return null;
    }

    const vaultObj = JSON.parse(decryptedText);
    if (!parsed.signature || hashVaultData(vaultObj) !== parsed.signature) {
      console.error('❌ Vault signature mismatch! Possible tampering detected.');
      return null;
    }

    return vaultObj;
  } catch (err) {
    console.error('❌ Vault decryption failed:', err.message);
    return null;
  }
}

module.exports = {
  encryptVaultFile,
  decryptVaultFile,
  VAULT_PATH
};
