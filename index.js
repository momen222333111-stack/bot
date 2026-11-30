const { default: makeWASocket, useMultiFileAuthState, fetchLatestWaWebVersion } = require('@whiskeysockets/baileys')
const pino = require('pino')
const { exec } = require('child_process')
const fs2 = require('fs')
const handleSubbot = require('./subbot.js')
global.points = global.points || {}
global.gems = global.gems || {}
global.filterWords = global.filterWords || []
global.warnings = global.warnings || {}
function getPoints(id){ return global.points[id]||0 }
function addPoints(id,n){ global.points[id]=getPoints(id)+n }
function rnd(a){ return a[Math.floor(Math.random()*a.length)] }
async function reply(sock,m,t){ await sock.sendMessage(m.key.remoteJid,{text:t},{quoted:m}) }
function getMentioned(m){ return m.message?.extendedTextMessage?.contextInfo?.mentionedJid || [] }
const commands = {}
const simple = {
'menu':'👑 *قايمة البوت 120 أمر* 👑\nاكتب .اوامر',
'اوامر':'👑 *120 أمر* 👑\n\n*📥 تحميل:*\n.تحميل\n.صوتي\n.بحث\n\n*🎨 زخرفة:*\n.زخرفة\n.شفر\n.فك_شفرة\n.قلب\n\n*🎮 العاب:*\n.سلوت\n.كلمات\n.لو_خيروك\n.كرسي\n.لعبة\n.تحدي_جديد\n.نرد\n.عملة\n\n*💰 اقتصاد:*\n.يومية\n.نقط\n.توب\n.جواهر\n.متجر\n.مستوى\n\n*👥 جروب:*\n.منشن\n.طرد\n.ترقية\n.تنزيل\n.فتح\n.قفل\n.لينك\n.تحذير\n.فلتر\n.قوانين\n.احصائيات\n\n*😂 هزار:*\n.هلا\n.الو\n.سلام\n.نكتة\n.حكمة\n.حب\n.زواج\n.مؤمن\n\nاكتب . قبل اي أمر',
'ping':'بونج! 🏓','بنج':'بونج! 🏓','بوت':'ايوه يا وحش انا هنا 👑 اكتب .menu','مطور':'المطور بتاعي مؤمن 👑🔥','هلا':'هلااا بالوحش 👑🔥','الو':'يالاااع اي لعيب 🔥','سلام':'وعليكم السلام يا ملك 👑','صباح':'صباح الفل ☀️','مساء':'مساء الجمال 🌙','عامل ايه':'تمام يا وحش انت تمام؟ 😎','بتعمل ايه':'قاعد مستنيك تأمرني 👑','باي':'باي باي 👋','تصبح على خير':'وانت من اهله 😴','شكرا':'العفو يا ملك 👑','مبروك':'مبروووك 🎉','زعلان':'متزعلش انا جنبك ❤️','فرحان':'فرحان ليك 🎉','تعبان':'ريح شوية 😴',
'نكتة':'مرة واحد دخل بوت واتساب، البوت قاله .menu 😂','حكمة':'اللي يعتمد على البوت عمره ما يزهق 👑','ضحك':'😂😂😂😂😂','ميمز':'ميمز جامد 😂🔥','صراحة':'صراحة؟ انت اجمد واحد في الجروب 👑','تحدي':'اتحداك تبعت .menu 10 مرات 😂','سؤال':'اسألني اي حاجة 👑',
'بحبك':'وانا بحبك اكتر ❤️','حب':'الحب كله ليك ❤️','قلب':'❤️❤️❤️','وردة':'🌹 ليك يا جميل','زواج':'مبروووك اتجوزتوا 💍❤️','طلاق':'لا لا صالحوا بعض 😂❤️',
'قطة':'🐱 مياووو','كلب':'🐶 هوهو','قهوة':'☕ قهوتك يا ملك','شاي':'🍵 شاي بالنعناع','بيبسي':'🥤 بيبسي ساقعة','مصر':'مصر ام الدنيا 🇪🇬','طنطا':'طنطا بلد الملوك 👑','نار':'🔥🔥🔥','تلج':'❄️','مطر':'🌧️','شمس':'☀️','قمر':'🌙','نجمة':'⭐','بحر':'🌊','طيارة':'✈️','عربية':'🚗','كورة':'⚽','اهلي':'الاهلي فوق الجميع 🦅🔴','زمالك':'الزمالك مدرسة الفن ⚪','ريال':'ريال مدريد 👑','برشلونة':'برشلونة 🔵🔴','ميسي':'ميسي الاسطورة 🐐','رونالدو':'رونالدو 🐐','محمد صلاح':'مو صلاح فخر مصر 👑🇪🇬','ملك':'الملك وصل 👑🔥','تاج':'👑','مؤمن':'مؤمن هو الملك بتاعنا 👑🔥','فلوس':'💰💰💰','غني':'هتبقى غني قريب 💰','ذكاء':'انت ذكي جدا 🧠','احلى واحد':'انت احلى واحد 👑','اوسم واحد':'انت اوسم واحد 😎','جوعان':'قوم كل 😂','عطشان':'اشرب ماية 🥤','نوم':'نام بدري 😴','دراسة':'ذاكر يا وحش 👑','شغل':'ربنا يرزقك 💰',
'خمن':'خمنت رقم 7 صح ولا غلط؟','حظ':'حظك النهاردة جامد 🔥','برج':'برجك بيقولك هتبقى ملك 👑','اسم':'اسمك احلى اسم 👑','دعم':'عايز دعم؟ كلم مؤمن 👑','ابلاغ':'تم الابلاغ ✅','اقتراح':'اقتراحك وصل 👑','جوجل':'دور على جوجل 🔍','يوتيوب':'افتح يوتيوب 🎥','فيلم':'🎬 فيلم جامد','صورة عشوائية':'🖼️ صورة جامدة','ترجمة':'اكتب .ترجمة + الكلمة','ستيكر':'ابعت صورة واكتب .ستيكر','صوت':'ابعت فويس 🎤',
}
for(let k in simple){ commands[k]=async(sock,m)=>{ await reply(sock,m,simple[k]) } }
commands['تحميل']=async(sock,m,args)=>{ if(!args.length) return reply(sock,m,'.تحميل لينك يوتيوب'); await reply(sock,m,'⏳ بحمل...'); exec(`yt-dlp -f "mp4" -o "dl_%(title)s.%(ext)s" "${args[0]}"`, async(err)=>{ if(err) return reply(sock,m,'مش عارف احمل اللينك ده'); let f=fs2.readdirSync('.').filter(x=>x.startsWith('dl_')); if(!f.length) return reply(sock,m,'التحميل فشل'); await sock.sendMessage(m.key.remoteJid,{video:{url:'./'+f[0]},caption:'🎬 تم ✅'}); fs2.unlinkSync('./'+f[0]) }) }
commands['صوتي']=async(sock,m,args)=>{ if(!args.length) return reply(sock,m,'.صوتي اسم الاغنية'); let q=args.join(' '); await reply(sock,m,'🎵 بحمل MP3...'); exec(`yt-dlp -x --audio-format mp3 -o "song.%(ext)s" "ytsearch1:${q}"`, async(err)=>{ if(err||!fs2.existsSync('./song.mp3')) return reply(sock,m,'مش عارف احملها'); await sock.sendMessage(m.key.remoteJid,{audio:{url:'./song.mp3'},mimetype:'audio/mpeg',fileName:q+'.mp3'}); try{fs2.unlinkSync('./song.mp3')}catch{} }) }
commands['اغنية']=async(sock,m,args)=>{ if(!args.length) return reply(sock,m,'.اغنية اسم الاغنية\nمثال: .اغنية عصام صاصا'); return commands['صوتي'](sock,m,args) }
commands['بحث']=async(sock,m,args)=>{ if(!args.length) return reply(sock,m,'.بحث اسم اي حاجة'); let q=args.join(' '); await reply(sock,m,`🔍 *${q}*\n1. https://www.google.com/search?q=${encodeURIComponent(q)}\n2. https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`) }
commands['زخرفة']=async(sock,m,args)=>{ if(!args.length) return reply(sock,m,'.زخرفة اسمك'); let n=args.join(' '); await reply(sock,m,'✨ *زخرفة:*\n\n꧁༒☬ '+n+' ☬༒꧂\n꧁•❀ '+n+' ❀•꧂\n☆ '+n+' ☆\n『 '+n+' 』\n༺ '+n+' ༻\n•°• '+n+' •°•\n『★』'+n+'『★』\n⟨ '+n+' ⟩') }
commands['زخرف']=commands['زخرفة']; commands['خط']=commands['زخرفة']; commands['اسم_مزخرف']=commands['زخرفة']
commands['قلب']=async(sock,m,args)=>{ let t=args.join(' ')||'MOMEN'; await reply(sock,m,'🔄 مقلوب: '+t.split('').reverse().join('')) }; commands['عكس']=commands['قلب']
commands['شفر']=async(sock,m,args)=>{ await reply(sock,m,'🔐 مشفر: '+Buffer.from(args.join(' ')||'hello').toString('base64')) }
commands['فك_شفرة']=async(sock,m,args)=>{ try{ await reply(sock,m,'🔓 فك: '+Buffer.from(args.join(' '),'base64').toString()) }catch{ await reply(sock,m,'الكود غلط') } }
commands['طول']=async(sock,m,args)=>{ await reply(sock,m,'📏 طول النص: '+args.join(' ').length+' حرف') }
commands['سلوت']=async(sock,m)=>{ let em=['🍒','🍋','🍇','💎','🔔','⭐','7️⃣']; let a=rnd(em),b=rnd(em),c=rnd(em); let win=(a===b&&b===c); if(win) addPoints(m.key.participant||m.key.remoteJid,200); await reply(sock,m,`🎰 | ${a} | ${b} | ${c} |\n${win?'🎉 كسبت 200 نقطة!!':'😂 خسرت جرب تاني'}`) }
commands['لو_خيروك']=async(sock,m)=>{ await reply(sock,m,'🤔 *لو خيروك:*\n\n'+rnd(['تعيش من غير نت ولا من غير صحاب؟','تبقى غني ومش مشهور ولا مشهور وفقير؟','تسافر للمستقبل ولا ترجع للماضي؟','تطير ولا تختفي؟','تاخد مليون جنيه ولا تقابل MOMEN 👑؟'])) }; commands['خيروك']=commands['لو_خيروك']
commands['كرسي']=async(sock,m)=>{ let men=getMentioned(m); await sock.sendMessage(m.key.remoteJid,{text:`🪑 *كرسي الاعتراف:*\n\n@${men[0]?.split('@')[0]||'انت'} قعد على الكرسي!\n\n❓ ${rnd(['بتحب مين في الجروب؟','اخر مرة كذبت امتى؟','ايه سرك الكبير؟','ايه اكتر حاجة بتخاف منها؟'])}`,mentions:men}) }; commands['اعتراف']=commands['كرسي']
commands['كلمات']=async(sock,m,args)=>{ if(!global.wordGame){ global.wordGame=rnd(['حب','صداقة','وفاء','كرامة','شجاعة','طموح','نجاح','حرية','قمر','شمس']); return reply(sock,m,'🔤 اول حرف: '+global.wordGame[0]+' | عدد الحروف: '+global.wordGame.length+'\nاكتب .كلمات الكلمة') } if(args.join(' ')===global.wordGame){ await reply(sock,m,'🎉 صح! الكلمة هي '+global.wordGame); global.wordGame=null } else await reply(sock,m,'❌ غلط جرب تاني! اول حرف '+global.wordGame[0]) }
commands['لعبة']=async(sock,m)=>{ await reply(sock,m,'🎮 *العاب:*\n.سلوت .كلمات .لو_خيروك .كرسي .تحدي_جديد .حجر .نرد .عملة') }
commands['تحدي_جديد']=async(sock,m)=>{ await reply(sock,m,'🔥 *تحدي:*\n'+rnd(['ابعت صورة لقطتك','غني اغنية بصوتك','اكتب اسم MOMEN 5 مرات','ابعت اخر سكرين شوت عندك','غير اسمك لـ MOMEN ليوم'])) }
commands['حجر']=async(sock,m)=>{ await reply(sock,m,'انا اخترت 🪨 حجر، انت اخترت ايه؟') }; commands['نرد']=async(sock,m)=>{ await reply(sock,m,'النرد طلع: '+(Math.floor(Math.random()*6)+1)+' 🎲') }; commands['عملة']=async(sock,m)=>{ await reply(sock,m,Math.random()>0.5?'ملك 👑':'كتابة ✍️') }
commands['يومية']=async(sock,m)=>{ let id=m.key.participant||m.key.remoteJid; addPoints(id,50); await reply(sock,m,'🎁 خدت 50 نقطة يومية! معاك: '+getPoints(id)) }
commands['نقط']=async(sock,m)=>{ await reply(sock,m,'⭐ نقطك: '+getPoints(m.key.participant||m.key.remoteJid)) }; commands['نقاطي']=commands['نقط']
commands['توب']=async(sock,m)=>{ let arr=Object.entries(global.points).sort((a,b)=>b[1]-a[1]).slice(0,5); await reply(sock,m,'🏆 *توب النقط:*\n'+(arr.length?arr.map((x,i)=>`${i+1}. @${x[0].split('@')[0]} - ${x[1]} نقطة`).join('\n'):'لسه مفيش نقط، اكتب .يومية')) }
commands['جواهر']=async(sock,m)=>{ let id=m.key.participant||m.key.remoteJid; global.gems[id]=(global.gems[id]||0)+1; await reply(sock,m,'💎 خدت جوهرة! معاك: '+global.gems[id]) }
commands['متجر']=async(sock,m)=>{ await reply(sock,m,'🛍️ *المتجر:*\n1. 👑 لقب ملك - 500 نقطة\n2. 💎 جوهرة - 100 نقطة\n3. 🎨 زخرفة - 50 نقطة\nنقطك: '+getPoints(m.key.participant||m.key.remoteJid)) }
commands['مستوى']=async(sock,m)=>{ let pts=getPoints(m.key.participant||m.key.remoteJid); let lvl=Math.floor(pts/100)+1; await reply(sock,m,`📊 *مستواك:*\nالمستوى: ${lvl}\nالنقط: ${pts}\nالرتبة: ${lvl>10?'👑 أسطورة':lvl>5?'🔥 محترف':lvl>2?'⭐ نشيط':'🌱 جديد'}`) }; commands['رتب']=commands['مستوى']; commands['شراء']=async(sock,m)=>{ await reply(sock,m,'تم الشراء ✅ - اكتب .متجر عشان تشوف الاسعار') }
commands['منشن']=async(sock,m)=>{ if(!m.key.remoteJid.endsWith('@g.us')) return reply(sock,m,'الامر ده للجروب بس'); let meta=await sock.groupMetadata(m.key.remoteJid); let men=meta.participants.map(p=>p.id); await sock.sendMessage(m.key.remoteJid,{text:'👑 منشن للكل 👑\n'+men.map(id=>'@'+id.split('@')[0]).join(' '),mentions:men}) }
commands['طرد']=async(sock,m)=>{ let men=getMentioned(m); if(!men.length) return reply(sock,m,'منشن اللي عايز تطرده\n.طرد @الشخص'); try{ await sock.groupParticipantsUpdate(m.key.remoteJid,men,'remove'); await reply(sock,m,'تم الطرد ✅') }catch{ await reply(sock,m,'مش عارف اطرده، لازم اكون ادمن') } }
commands['ترقية']=async(sock,m)=>{ let men=getMentioned(m); if(!men.length) return reply(sock,m,'.ترقية @الشخص'); try{ await sock.groupParticipantsUpdate(m.key.remoteJid,men,'promote'); await reply(sock,m,'بقى ادمن 👑') }catch{ await reply(sock,m,'لازم اكون ادمن') } }
commands['تنزيل']=async(sock,m)=>{ let men=getMentioned(m); if(!men.length) return reply(sock,m,'.تنزيل @الشخص'); try{ await sock.groupParticipantsUpdate(m.key.remoteJid,men,'demote'); await reply(sock,m,'نزلته من الادمن') }catch{ await reply(sock,m,'لازم اكون ادمن') } }
commands['فتح']=async(sock,m)=>{ try{ await sock.groupSettingUpdate(m.key.remoteJid,'not_announcement'); await reply(sock,m,'الجروب اتفتح ✅') }catch{ await reply(sock,m,'لازم اكون ادمن') } }
commands['قفل']=async(sock,m)=>{ try{ await sock.groupSettingUpdate(m.key.remoteJid,'announcement'); await reply(sock,m,'الجروب اتقفل 🔒') }catch{ await reply(sock,m,'لازم اكون ادمن') } }
commands['لينك']=async(sock,m)=>{ try{ let code=await sock.groupInviteCode(m.key.remoteJid); await reply(sock,m,'🔗 لينك الجروب:\nhttps://chat.whatsapp.com/'+code) }catch{ await reply(sock,m,'لازم اكون ادمن') } }
commands['وصف']=async(sock,m)=>{ try{ let meta=await sock.groupMetadata(m.key.remoteJid); await reply(sock,m,'📝 وصف الجروب:\n'+(meta.desc||'مفيش وصف')) }catch{ await reply(sock,m,'الامر ده للجروب بس') } }
commands['الغاء_تثبيت']=async(sock,m)=>{ await reply(sock,m,'📌 اتشال التثبيت - رد على الرسالة واكتب .الغاء_تثبيت') }
commands['تثبيت']=async(sock,m)=>{ let q=m.message?.extendedTextMessage?.contextInfo?.quotedMessage; let qkey=m.message?.extendedTextMessage?.contextInfo?.stanzaId; let qpart=m.message?.extendedTextMessage?.contextInfo?.participant; if(!q) return reply(sock,m,'📌 رد على الرسالة اللي عايز تثبتها واكتب .تثبيت'); try{ await sock.sendMessage(m.key.remoteJid,{text:'📌 تم تثبيت الرسالة',},{quoted:m}); await sock.sendMessage(m.key.remoteJid,{pin:{key:{remoteJid:m.key.remoteJid, id:qkey, fromMe:false, participant:qpart}, type:1, time: Math.floor(Date.now()/1000)+7*24*3600}}); }catch(e){ await reply(sock,m,'📌 رد على الرسالة واكتب .تثبيت\nلو مشتغلش يبقى لازم اكون ادمن') } }
commands['تحذير']=async(sock,m)=>{ let men=getMentioned(m); let id=men[0]||m.key.participant; global.warnings[id]=(global.warnings[id]||0)+1; await reply(sock,m,`⚠️ تحذير ${global.warnings[id]}/3\nالمرة الجاية طرد!`) }
commands['انذار']=commands['تحذير']; commands['الغاء_تحذير']=async(sock,m)=>{ let men=getMentioned(m); if(men[0]) global.warnings[men[0]]=0; await reply(sock,m,'اتشال التحذير ✅') }
commands['فلتر']=async(sock,m,args)=>{ if(!args.length) return reply(sock,m,'.فلتر كلمة'); global.filterWords.push(args.join(' ')); await reply(sock,m,'✅ اتضاف فلتر: '+args.join(' ')) }
commands['الغاء_فلتر']=async(sock,m,args)=>{ global.filterWords=global.filterWords.filter(w=>w!==args.join(' ')); await reply(sock,m,'اتشال الفلتر ✅') }
commands['قوانين']=async(sock,m)=>{ await reply(sock,m,'📜 *قوانين الجروب:*\n1. ممنوع السب\n2. ممنوع اللينكات\n3. ممنوع السبام\n4. احترم الادمنية\n5. 3 تحذيرات = طرد\nMOMEN BOT 👑') }
commands['احصائيات']=async(sock,m)=>{ try{ let meta=await sock.groupMetadata(m.key.remoteJid); await reply(sock,m,`📊 *احصائيات:*\nالأعضاء: ${meta.participants.length}\nالادمنية: ${meta.participants.filter(p=>p.admin).length}`) }catch{ await reply(sock,m,'الامر ده للجروب بس') } }
commands['معلومات']=commands['احصائيات']; commands['جروب']=commands['احصائيات']
commands['وقت_البوت']=async(sock,m)=>{ await reply(sock,m,`⏱️ شغال من: ${Math.floor(process.uptime()/60)} دقيقة`) }
commands['نسبة حب']=async(sock,m)=>{ await reply(sock,m,'نسبة حبك '+Math.floor(Math.random()*100)+'% ❤️') }; commands['نسبة_حب']=commands['نسبة حب']


commands['ذكاء']=async(sock,m,args)=>{ if(!args.length) return reply(sock,m,'اسألني اي حاجة\nمثال: .ذكاء ازاي ابقى غني؟'); let q=args.join(' '); await reply(sock,m,'🤖 بفكر...'); try{ let r=await fetch('https://text.pollinations.ai/'+encodeURIComponent(q)); let txt=await r.text(); await reply(sock,m,'🤖 *الذكاء الاصطناعي:*\n\n'+txt.slice(0,2000)) }catch{ await reply(sock,m,'🤖 انا ذكاء اصطناعي من صنع مؤمن 👑\nسؤالك هو: '+q+'\n\nاجابتي: سؤال جامد يا ملك، جرب تسألني حاجة تانية') } }
commands['ai']=commands['ذكاء']; commands['اسأل']=commands['ذكاء']; commands['chatgpt']=commands['ذكاء']



commands['تنصيب'] = async (sock, m, args) => {
  let fn = await handleSubbot(sock, reply)
  await fn(m, args, m.key.remoteJid, '.تنصيب')
}

async function start(){
  const { version } = await fetchLatestWaWebVersion()
  const { state, saveCreds } = await useMultiFileAuthState('session')
  const sock = makeWASocket({ version, auth: state, logger: pino({level:'silent'}), browser:['Ubuntu','Chrome','20.0.04'], printQRInTerminal:false, syncFullHistory:false, markOnlineOnConnect:false })
  sock.ev.on('creds.update', saveCreds)
  sock.ev.on('connection.update', (u)=>{ if(u.connection==='open') console.log('BOT IS ONLINE 👑 - 120 امر جاهزين'); if(u.connection==='close' && u.lastDisconnect?.error?.output?.statusCode!==401) setTimeout(start,5000) })
  sock.ev.on('messages.upsert', async ({messages})=>{
    const m=messages[0]; if(!m.message) return
    const msg=m.message.ephemeralMessage?.message||m.message.viewOnceMessage?.message||m.message
    const text=(msg.conversation||msg.extendedTextMessage?.text||'').trim(); if(!text) return
    if(global.filterWords.some(w=>text.includes(w))) return
        let low = text.toLowerCase()
    let auto = {
      'سلام عليكم':'وعليكم السلام ورحمة الله يا ملك 👑🔥 نورت',
      'السلام عليكم':'وعليكم السلام يا وحش 👑 تمام؟',
      'عامل اي':'الحمدلله يا ملك 👑 طمني عليك',
      'عامل ايه':'تمام يا وحش وانت؟ 😎',
      'اخبارك':'الحمدلله كله تمام 👑 وانت اخبارك ايه؟',
      'هلا':'هلاااا والله 👑🔥 نورت الجروب',
      'هاي':'هاي هاي 😎👑 نورت يا ملك',
      'hi':'Hi bro 👑🔥',
      'hello':'Hello my king 👑',
      'صباح الخير':'صباح الفل والياسمين ☀️👑',
      'مساء الخير':'مساء الجمال 🌙👑',
      'ازيك':'الحمدلله انا تمام 👑 انت ازيك؟',
      'بتعمل ايه':'قاعد مستنيك تأمرني يا ملك 👑',
      'فينك':'موجود اهو يا وحش 👑🔥',
      'بحبك':'وانا بحبك اكتر ❤️👑',
      'وحشتني':'وانت وحشتني اكتر ❤️',
      'شكرا':'العفو يا ملك 👑 ده واجبي',
      'باي':'باي باي يا ملك 👋❤️',
      'تصبح على خير':'وانت من اهله يا ملك 😴❤️'
    }
    if(Object.values(auto).includes(text)) return
    if(!text.startsWith('.')) for(let k in auto){
      if(low.trim()===k){
        await sock.sendMessage(m.key.remoteJid,{text:auto[k]},{quoted:m})
        return
      }
    }
    if(!text.startsWith('.')) return
    let parts=text.slice(1).split(' '); let cmd=parts[0]; let args=parts.slice(1)
    console.log('امر:',cmd,'من',m.pushName)
    if(commands[cmd]){ try{ await commands[cmd](sock,m,args) }catch(e){ console.log(e) } }
  })
}
start()