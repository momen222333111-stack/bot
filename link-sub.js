const { makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys')
const pino = require('pino')
async function start(){
  let num = '201145956041'
  const { version } = await fetchLatestBaileysVersion()
  console.log('version:', version.join('.'))
  const { state, saveCreds } = await useMultiFileAuthState('sub-' + num)
  const sock = makeWASocket({ version, auth: state, logger: pino({level:'silent'}), browser: ['Windows','Chrome','10.0.0'], printQRInTerminal: false, syncFullHistory: false, markOnlineOnConnect: false })
  sock.ev.on('creds.update', saveCreds)
  sock.ev.on('connection.update', u => {
    console.log('CONN:', u.connection)
    if(u.connection === 'open') console.log('✅ اتربط بنجاح يا ملك')
  })
  await new Promise(r => setTimeout(r, 6000))
  if(!state.creds.registered){
    let raw = await sock.requestPairingCode(num)
    let code = raw.match(/.{1,4}/g).join('-')
    console.log('\nالكود:\n' + code + '\n')
  } else console.log('مربوط قبل كده')
  await new Promise(r => setTimeout(r, 300000))
}
start()
