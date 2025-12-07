const path = require('path');
const { FusesPlugin } = require('@electron-forge/plugin-fuses');
const { FuseV1Options, FuseVersion } = require('@electron/fuses');

module.exports = {
  packagerConfig: {
    asar: true,
    icon: path.resolve(__dirname, 'icon'),
    win32metadata: {
      CompanyName: 'TitanOPM',
      FileDescription: 'TitanOPM',
      ProductName: 'TitanOPM'
    },
    ignore: [
      /^\/out($|\/)/,
      /^\/dist($|\/)/,
      /^\/node_modules\/\.cache($|\/)/,
      /^\/forge.config.js$/,
      /^\/generate-vault.js$/,
      /^\/package-lock\.json$/,
      /^\/icon\.ico$/,
      /^\/.*\.log$/,
      /^\/\.git($|\/)/,
      /^\/\.vscode($|\/)/
    ]
  },
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        setupIcon: path.resolve(__dirname, 'icon.ico'),
        name: 'TitanOPM',
        authors: 'TitanOPM',
        description: 'Secure offline password and wallet vault.'
      }
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['darwin'] // macOS .zip fallback
    },
    {
      name: '@electron-forge/maker-dmg',
      config: {
        name: 'TitanOPM',
        icon: path.resolve(__dirname, 'icon.icns') // <- must convert your .ico to .icns for Mac
      }
    }
  ],
  plugins: [
    {
      name: '@electron-forge/plugin-auto-unpack-natives',
      config: {}
    },
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true
    })
  ]
};