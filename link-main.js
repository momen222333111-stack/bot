const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys')
const pino = require('pino')

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('session')
  const { version } = await fetchLatestBaileysVersion()
  const sock = makeWASocket({ version, logger: pino({ level: 'silent' }), auth: state, browser: ['Momen-Bot', 'Chrome', '1.0'] })
  sock.ev.on('creds.update', saveCreds)
  if (!sock.authState.creds.registered) {
    const num = '201117991086'
    const code = await sock.requestPairingCode(num)
    console.log('PAIRING CODE FOR MAIN BOT:', code)
  }
  sock.ev.on('connection.update', (u) => {
    if (u.connection === 'open') console.log('MAIN BOT CONNECTED ✅')
  })
}
start()
