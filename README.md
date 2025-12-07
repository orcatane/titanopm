# TitanOPM

A secure offline password and cryptocurrency wallet manager built with Electron.

## Features

- 🔒 **Offline Security**: No internet connection required
- 🔐 **Strong Encryption**: AES encryption with PBKDF2 key derivation (100,000 iterations)
- 💰 **Wallet Management**: Store cryptocurrency wallet addresses and information
- 🔑 **Password Management**: Secure password storage and generation
- 🔍 **Search**: Quick search by label, username, or wallet address
- 💾 **Portable**: Can be packaged as a portable executable

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm

### Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/titanopm.git
   cd titanopm
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run in development mode:
   ```bash
   npm start
   ```

### First Run
- If no vault exists, you'll see the "Create Vault" screen
- Set your master password (remember it - there's no recovery!)
- Start adding your passwords and wallet information

### Building

- **Development**: `npm start`
- **Build distributables**: `npm run make`
- **Build portable**: `npm run package-portable`

## Security Notes

- The vault file is stored as `sys32.tmp` (disguised as a system file)
- All data is encrypted with your master password
- The application runs completely offline
- **Important**: There is no password recovery - keep your master password safe!

## Collaboration

### Making Changes
1. Pull latest changes: `git pull origin master`
2. Create a new branch: `git checkout -b feature-name`
3. Make your changes
4. Commit: `git add . && git commit -m "Description of changes"`
5. Push: `git push origin feature-name`
6. Create a pull request on GitHub

### Development Tips
- Delete `node_modules/electron/sys32.tmp` to reset the vault for testing
- The app will show "Create Vault" screen if no vault exists
- Use `npm start` for development with hot reloading

## Development

The main files to understand:
- `main.js` - Electron main process
- `vault.js` - Encryption/decryption logic
- `vault.html` - Main vault interface
- `login.html` - Login screen
- `create.html` - Create vault screen

## License

ISC - See package.json for details

---

**⚠️ Security Warning**: This application handles sensitive data. Always keep backups of your vault file and remember your master password. The developers are not responsible for lost data.# titanopm
