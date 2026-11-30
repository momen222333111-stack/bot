module.exports = async (sock, reply) => {
  const { makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys')
  const pino = require('pino')
  const fs = require('fs')
  let subbots = {}
  return async (m, args, from, text) => {
    try {
      let cmd = (text || '').trim().split(' ')[0]
      if (cmd !== '.تنصيب') return
      let rawNum = args[0] ? args[0] : (m.key?.participantPn || m.key?.remoteJidPn || m.key?.participant || m.key?.remoteJid || from)
      let num = String(rawNum).split('@')[0].replace(/[^0-9]/g, '')
      if (num.startsWith('0')) num = '20' + num.slice(1)
      if (num.length === 10 && num.startsWith('1')) num = '20' + num
      if (!num || num.length < 10) return reply(sock, m, 'اكتب: .تنصيب 201145956041')
      if (subbots[num]) return reply(sock, m, 'استنى دقيقة وجرب تاني')
      try { fs.rmSync('sub-' + num, { recursive: true, force: true }) } catch {}
      await reply(sock, m, '⏳ بجهز الكود لرقمك ' + num + ' ... استنى 6 ثواني')
      const { version } = await fetchLatestBaileysVersion()
      const { state, saveCreds } = await useMultiFileAuthState('sub-' + num)
      const sock2 = makeWASocket({ version, auth: state, logger: pino({level:'silent'}), browser: ['Windows','Chrome','10.0.0'], printQRInTerminal: false, syncFullHistory: false, markOnlineOnConnect: false, getMessage: async () => ({ conversation: '' }) })
      sock2.ev.on('creds.update', saveCreds)
      subbots[num] = sock2
      sock2.ev.on('connection.update', async (u) => {
        if (u.connection === 'open') { await sock.sendMessage(from, { text: '✅ اتنصب بنجاح يا ملك 👑' }); delete subbots[num] }
      })
      await new Promise(r => setTimeout(r, 6000))
      let raw = await sock2.requestPairingCode(num)
      let code = raw.replace(/-/g,'').match(/.{1,4}/g).join('-')
      await sock.sendMessage(from, { text: 'الكود لرقم ' + num })
      await sock.sendMessage(from, { text: code })
      await sock.sendMessage(from, { text: 'ادخله في التليفون التاني: واتساب > الاجهزة المرتبطة > ربط برقم هاتف\nوسيبه على جارٍ تسجيل الدخول دقيقتين' })
      setTimeout(() => { if (subbots[num]) { try { sock2.end() } catch {} delete subbots[num] } }, 300000)
    } catch(e){ console.log("SUBBOT ERROR:", e); try { await sock.sendMessage(from, { text: "❌ خطأ:\n" + String(e.message || e).slice(0,500) }) } catch {} }
  }
}
