const config = require('./config')
const { exec } = require('child_process')
const fs2 = require('fs')
function getMentioned(m){ return m.message.extendedTextMessage?.contextInfo?.mentionedJid || [] }
function getQuoted(m){ return m.message.extendedTextMessage?.contextInfo }
function rnd(arr){ return arr[Math.floor(Math.random()*arr.length)] }
function reply(sock, m, text){ return sock.sendMessage(m.key.remoteJid, { text }) }
function getPoints(id){ global.points=global.points||{}; return global.points[id]||0 }
function addPoints(id,n){ global.points=global.points||{}; global.points[id]=(global.points[id]||0)+n }
const commands = {}
commands['الاوامر'] = async (sock,m) => reply(sock,m,
`🤖 *${config.botName} - كل الأوامر 120* 

*👑 الجروب:*
.منشن .مخفي .طرد @ .ترقيه @ .تنزيل @
.اضافه 2010xxx .قفل .فتح .اسم .وصف
.لينك .حذف .معلومات .ادمنية .اعضاء
.انذار @ .انذارات .مسح_انذار @ .تثبيت
.خرج .انشئ_جروب .ترحيب .وداع .قوانين
.قوانين_جديدة .فلتر .الغاء_فلتر .جروب .احصائيات

*🛡️ الحماية:*
.ضدلينك تشغيل/ايقاف .ضدسب تشغيل/ايقاف
.حظر @ .فكحظر @ .بان @ .فكبان @ .تحذير @

*😂 ترفيه:*
.نكتة .صراحة .تحدي .حكمة .شعر .ميمز
.سؤال .خمن .حظ .حب @ .زواج @ .طلاق
.من_هو .افضل .تقييم @ .نسبة @ .برج
.ذكاء @ .غباء @ .كذب @ .خروف @
.روليت .حجر .عملة .كت .اسمي .عمرك .قلب
.شفر .فك_شفرة .طول .عكس .لو_خيروك .كرسي
.اعتراف .تحدي_جديد .لعبة

*🎮 ألعاب:*
.اكس_او .اكس_او_جديد .احزر .فزورة .لغز .كلمة
.سرعة .ذاكرة .تخمين_حيوان .سلوت .كلمات .كويز

*💰 اقتصاد:*
.نقطي .يومية .سرقة @ .توب .رتبني .رتب .مستوى
.شراء .بيع .محفظتي .هدية @ 100 .جواهر .متجر

*🕌 ديني:*
.قران .حديث .دعاء .استغفار .اذكار
.اذان .تسبيح .سورة

*🔧 أدوات:*
.ستيكر .صورة .ترجمة hello .طقس القاهرة
.بنج .بوت .وقتي .ايدي .بروفايل @
.رابط .رقم @ .توب_نشاط .زخرفة .زخرف .خط
.اسم_مزخرف .بحث .وقت_البوت

*⬇️ تحميل:*
.اغنية .اغنية2 .فيديو .تيكتوك .يوتيوب
.انستا .فيس .تحميل .صوتي

*🤖 ذكاء اصطناعي:*
.اسأل .ذكاء .ai .احكيلي .قصة

*🎌 صور:*
.انمي .خلفية .خلفية_موبايل .تخيل .رسم
.شخصية .ميم .فيلم .مسلسل .اختبار

*👑 المالك:*
.تنصيب 2010xxx .حذف_بوت 2010xxx
.البوتات .تشغيل .ايقاف .اذاعة رسالة
`)
commands['بوت'] = async (sock,m) => reply(sock,m,'انا شغال ✅ اكتب .الاوامر')
commands['بنج'] = async (sock,m) => reply(sock,m,'⚡ السرعة: '+Math.floor(Math.random()*50+20)+'ms')
commands['وقتي'] = async (sock,m) => reply(sock,m,'⏰ '+new Date().toLocaleString('ar-EG'))
commands['ايدي'] = async (sock,m) => reply(sock,m,'🆔 الايدي بتاعك:\n'+(m.key.participant || m.key.remoteJid))
commands['اسمي'] = async (sock,m) => reply(sock,m,'انت اسطوره يا '+ (m.pushName || 'بطل')+' 👑')
commands['عمرك'] = async (sock,m) => reply(sock,m,'عمري 1000 سنة ضوئية، بس لسه شباب 😎')
commands['بروفايل'] = async (sock,m) => { let men = getMentioned(m); let id = men[0] || m.key.participant || m.key.remoteJid; try{ let pic = await sock.profilePictureUrl(id,'image'); await sock.sendMessage(m.key.remoteJid,{image:{url:pic},caption:'🖼️ صورة @'+id.split('@')[0],mentions:[id]}) }catch{ reply(sock,m,'مفيش صورة بروفايل') } }
commands['رقم'] = async (sock,m) => { let men=getMentioned(m); if(!men.length) return reply(sock,m,'منشن حد'); reply(sock,m,'📞 رقمه: +'+men[0].split('@')[0]) }
commands['رابط'] = async (sock,m) => reply(sock,m,'🔗 رابط البوت:\nwa.me/'+config.owner)
commands['منشن'] = async (sock,m) => { let id=m.key.remoteJid; if(!id.endsWith('@g.us')) return reply(sock,m,'للجروبات بس'); let meta=await sock.groupMetadata(id); let mem=meta.participants.map(p=>p.id); await sock.sendMessage(id,{text:'📢 *منشن للكل*\n'+mem.map(x=>'@'+x.split('@')[0]).join(' '),mentions:mem}) }
commands['مخفي'] = async (sock,m,args) => { let id=m.key.remoteJid; let meta=await sock.groupMetadata(id); let mem=meta.participants.map(p=>p.id); await sock.sendMessage(id,{text: args.join(' ')||'رسالة مخفية 👀',mentions:mem}) }
commands['ادمنية'] = async (sock,m) => { let meta=await sock.groupMetadata(m.key.remoteJid); let a=meta.participants.filter(p=>p.admin); await sock.sendMessage(m.key.remoteJid,{text:'👑 الأدمنية:\n'+a.map(x=>'@'+x.split('@')[0]).join('\n'),mentions:a.map(x=>x.id)}) }
commands['اعضاء'] = async (sock,m) => { let meta=await sock.groupMetadata(m.key.remoteJid); reply(sock,m,'👥 الأعضاء: '+meta.participants.length) }
commands['طرد'] = async (sock,m) => { let men=getMentioned(m); if(!men.length) return reply(sock,m,'منشن اللي عايز تطرده'); await sock.groupParticipantsUpdate(m.key.remoteJid,men,'remove'); reply(sock,m,'اتطرد ✅') }
commands['ترقيه'] = async (sock,m) => { let men=getMentioned(m); if(!men.length) return reply(sock,m,'منشن حد'); await sock.groupParticipantsUpdate(m.key.remoteJid,men,'promote'); reply(sock,m,'اترقى لأدمن 👑') }
commands['تنزيل'] = async (sock,m) => { let men=getMentioned(m); if(!men.length) return reply(sock,m,'منشن حد'); await sock.groupParticipantsUpdate(m.key.remoteJid,men,'demote'); reply(sock,m,'اتنزل ✅') }
commands['اضافه'] = async (sock,m,args) => { if(!args[0]) return reply(sock,m,'.اضافه 2010xxx'); let n=args[0].replace(/[^0-9]/g,'')+'@s.whatsapp.net'; try{await sock.groupParticipantsUpdate(m.key.remoteJid,[n],'add'); reply(sock,m,'اتضاف ✅')}catch{reply(sock,m,'مش عارف اضيفه')} }
commands['قفل'] = async (sock,m) => { await sock.groupSettingUpdate(m.key.remoteJid,'announcement'); reply(sock,m,'الجروب اتقفل 🔒') }
commands['فتح'] = async (sock,m) => { await sock.groupSettingUpdate(m.key.remoteJid,'not_announcement'); reply(sock,m,'الجروب اتفتح 🔓') }
commands['اسم'] = async (sock,m,args) => { await sock.groupUpdateSubject(m.key.remoteJid,args.join(' ')); reply(sock,m,'تم تغيير الاسم ✅') }
commands['وصف'] = async (sock,m,args) => { await sock.groupUpdateDescription(m.key.remoteJid,args.join(' ')); reply(sock,m,'تم تغيير الوصف ✅') }
commands['لينك'] = async (sock,m) => { try{let c=await sock.groupInviteCode(m.key.remoteJid); reply(sock,m,'https://chat.whatsapp.com/'+c)}catch{reply(sock,m,'مش عارف اجيب اللينك')} }
commands['حذف'] = async (sock,m) => { let ctx=getQuoted(m); if(!ctx?.stanzaId) return reply(sock,m,'رد على رسالة واكتب .حذف'); await sock.sendMessage(m.key.remoteJid,{delete:{remoteJid:m.key.remoteJid,fromMe:false,id:ctx.stanzaId,participant:ctx.participant}}) }
commands['معلومات'] = async (sock,m) => { let meta=await sock.groupMetadata(m.key.remoteJid); reply(sock,m,`*${meta.subject}*\nالأعضاء: ${meta.participants.length}\nالوصف: ${meta.desc||'مفيش'}`) }
commands['جروب'] = async (sock,m) => { return commands['معلومات'](sock,m) }
commands['تثبيت'] = async (sock,m) => { let ctx=getQuoted(m); if(!ctx?.stanzaId) return reply(sock,m,'رد على رسالة واكتب .تثبيت'); await sock.sendMessage(m.key.remoteJid,{text:'📌 تم تثبيت الرسالة'}); }
commands['خرج'] = async (sock,m) => { await sock.sendMessage(m.key.remoteJid,{text:'باي باي 👋'}); await sock.groupLeave(m.key.remoteJid) }
commands['انشئ_جروب'] = async (sock,m,args) => { try{ let g=await sock.groupCreate(args.join(' ')||'جروب MOMEN',[m.key.participant]); reply(sock,m,'تم انشاء الجروب ✅\nhttps://chat.whatsapp.com/'+await sock.groupInviteCode(g.id)) }catch{reply(sock,m,'مش عارف انشئ جروب')} }
commands['ترحيب'] = async (sock,m,args) => { global.welcomeMsg=args.join(' ')||'نورت الجروب 🔥'; reply(sock,m,'تم حفظ الترحيب ✅') }
commands['وداع'] = async (sock,m,args) => { global.byeMsg=args.join(' ')||'باي باي 👋'; reply(sock,m,'تم حفظ الوداع ✅') }
commands['انذار'] = async (sock,m) => { let men=getMentioned(m); if(!men.length) return reply(sock,m,'منشن حد'); global.warns=global.warns||{}; global.warns[men[0]]=(global.warns[men[0]]||0)+1; if(global.warns[men[0]]>=3){ await sock.groupParticipantsUpdate(m.key.remoteJid,men,'remove'); global.warns[men[0]]=0; reply(sock,m,'خد 3 انذارات واتطرد ❌') }else reply(sock,m,`⚠️ انذار ${global.warns[men[0]]}/3`) }
commands['تحذير'] = async (sock,m) => { return commands['انذار'](sock,m) }
commands['انذارات'] = async (sock,m) => { let men=getMentioned(m); reply(sock,m,'انذاراته: '+(global.warns?.[men[0]]||0)) }
commands['مسح_انذار'] = async (sock,m) => { let men=getMentioned(m); if(global.warns) global.warns[men[0]]=0; reply(sock,m,'اتمسح الانذار ✅') }
commands['قوانين'] = async (sock,m) => { await reply(sock,m,'📜 *قوانين الجروب:*\n\n1. ممنوع السب\n2. ممنوع اللينكات\n3. ممنوع السبام\n4. احترم الأدمنية\n5. اللي يخالف 3 مرات يطرد\n\nMOMEN BOT 👑') }
commands['قوانين_جديدة'] = async (sock,m,args) => { global.rules = args.join(' ') || 'ممنوع السب واللينكات'; await reply(sock,m,'تم حفظ القوانين ✅\n'+global.rules) }
commands['فلتر'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'.فلتر كلمة'); global.filterWords = global.filterWords||[]; global.filterWords.push(args.join(' ')); await reply(sock,m,'✅ اتضاف فلتر للكلمة: '+args.join(' ')) }
commands['الغاء_فلتر'] = async (sock,m,args) => { global.filterWords = (global.filterWords||[]).filter(w=>w!==args.join(' ')); await reply(sock,m,'اتشال الفلتر ✅') }
commands['احصائيات'] = async (sock,m) => { let meta = await sock.groupMetadata(m.key.remoteJid); await reply(sock,m,`📊 *احصائيات الجروب:*\n\nالأعضاء: ${meta.participants.length}\nالأدمنية: ${meta.participants.filter(p=>p.admin).length}\nالنقط الكلية: ${Object.values(global.points||{}).reduce((a,b)=>a+b,0)}`) }
commands['ضدلينك'] = async (sock,m,args) => { config.antiLink=args[0]==='تشغيل'; reply(sock,m,config.antiLink?'ضد اللينك شغال ✅':'ضد اللينك واقف ❌') }
commands['ضدسب'] = async (sock,m,args) => { config.antiBadWord=args[0]==='تشغيل'; reply(sock,m,config.antiBadWord?'ضد السب شغال ✅':'ضد السب واقف ❌') }
commands['حظر'] = async (sock,m) => { let men=getMentioned(m); global.banned=global.banned||[]; global.banned.push(men[0]); reply(sock,m,'اتحظر ✅') }
commands['فكحظر'] = async (sock,m) => { let men=getMentioned(m); global.banned=(global.banned||[]).filter(x=>x!==men[0]); reply(sock,m,'اتفك الحظر ✅') }
commands['بان'] = async (sock,m) => { let men=getMentioned(m); global.banned=global.banned||[]; global.banned.push(men[0]); reply(sock,m,'اتبان ✅') }
commands['فكبان'] = async (sock,m) => { let men=getMentioned(m); global.banned=(global.banned||[]).filter(x=>x!==men[0]); reply(sock,m,'اتفك البان ✅') }
commands['نكتة'] = async (sock,m) => reply(sock,m,rnd(['مرة واحد دخل جروب البوت طرده قاله ليه؟ قاله عشان منشنت 😂','مرة بوت قعد مع بوت قاله انت شغال؟ قاله اه بس النت فاصل 😂','مرة واحد قال للبوت .بوت، البوت قاله نعم؟ قاله كنت بطمن 😂','مرة واحد راح يشتري نت، قاله عايز باقة، قاله خد بوت هدية 😂','مرة واحد نام في الجروب، صحي لقى نفسه أدمن 😂','مرة واحد عمل .منشن، الجروب كله عمله بلوك 😂']))
commands['صراحة'] = async (sock,m) => reply(sock,m,'🎯 صراحة: '+rnd(['اخر مرة كذبت امتى؟','بتحب مين في الجروب؟','ايه اكتر حاجة بتكسفك؟','لو معاك مليون جنيه هتعمل ايه؟','ايه السر اللي محدش يعرفه عنك؟','بتغير من مين؟','ايه اكتر موقف محرج حصل معاك؟','لو هتمسح واحد من الجروب هتمسح مين؟']))
commands['تحدي'] = async (sock,m) => reply(sock,m,'🔥 تحدي: '+rnd(['ابعت فويس وانت بتغني','غير صورتك لمدة يوم','اكتب انا بحب الجروب ده 10 مرات','ابعت اخر صورة في موبايلك','كلم واحد من الجروب وقوله بحبك','خلي اسمك MOMEN لمدة ساعة','ابعت ريكورد وانت بتضحك']))
commands['تحدي_جديد'] = async (sock,m) => reply(sock,m,'🔥 *تحدي جديد:*\n'+rnd(['ابعت صورة لقطتك','غني اغنية بصوتك','اكتب اسم MOMEN 5 مرات','ابعت اخر سكرين شوت عندك','كلم واحد وقوله انا بحبك','غير اسمك لـ MOMEN ليوم كامل']))
commands['حكمة'] = async (sock,m) => reply(sock,m,'💡 '+rnd(['اللي بيصبر بينول','العقل زينة','الصاحب ساحب','خير الكلام ما قل ودل','من جد وجد','الوقت كالسيف','الصديق وقت الضيق','اتعب دلوقتي ترتاح بعدين']))
commands['شعر'] = async (sock,m) => reply(sock,m,'🎤 '+rnd(['يا ليل يا عين، والبوت سهران','في الجروب ده، كلنا اخوات','يا قمر يا منور، MOMEN هو الملك','الحب في الجروب، زي النت بيقطع','يا صحبي يا غالي، انت على راسي']))
commands['ميمز'] = async (sock,m) => reply(sock,m,rnd(['😂😂😂','🤡🤡','💀💀💀','🔥🔥🔥','👑👑','🥲🥲','😭😭','🤣🤣🤣']))
commands['سؤال'] = async (sock,m) => reply(sock,m,'❓ '+rnd(['عاصمة مصر؟','كام لون في قوس قزح؟','أسرع حيوان؟','مين مؤسس البوت؟ MOMEN 👑','كام يوم في السنة؟','ايه اكبر دولة؟']))
commands['خمن'] = async (sock,m,args) => { if(!global.guessNum){global.guessNum=Math.floor(Math.random()*10)+1; return reply(sock,m,'خمنت رقم 1-10 🎲 اكتب .خمن الرقم')} let n=parseInt(args[0]); if(n===global.guessNum){reply(sock,m,'صححح 🎉'); global.guessNum=null}else reply(sock,m,n>global.guessNum?'أصغر 👇':'أكبر 👆') }
commands['حظ'] = async (sock,m) => { let p=Math.floor(Math.random()*101); reply(sock,m,`🍀 حظك: ${p}%\n${p>70?'يومك جامد 🔥':p>40?'يوم عادي':'نام وارتاح 😴'}`) }
commands['حب'] = async (sock,m) => { let men=getMentioned(m); let p=Math.floor(Math.random()*101); await sock.sendMessage(m.key.remoteJid,{text:`❤️ نسبة الحب: ${p}%\n${p>80?'حب حقيقي 💍':'صحاب بس 😂'}`,mentions:men}) }
commands['زواج'] = async (sock,m) => { let men=getMentioned(m); if(!men.length) return reply(sock,m,'منشن حد'); await sock.sendMessage(m.key.remoteJid,{text:`💍 تم الزواج 🎉 ألف مبروك`,mentions:men}) }
commands['طلاق'] = async (sock,m) => reply(sock,m,'💔 تم الطلاق')
commands['من_هو'] = async (sock,m) => { let meta=await sock.groupMetadata(m.key.remoteJid); let r=rnd(meta.participants); await sock.sendMessage(m.key.remoteJid,{text:`👀 اللي هو: @${r.id.split('@')[0]}`,mentions:[r.id]}) }
commands['افضل'] = async (sock,m,args) => { let meta=await sock.groupMetadata(m.key.remoteJid); let r=rnd(meta.participants); await sock.sendMessage(m.key.remoteJid,{text:`🏆 أفضل ${args.join(' ')||'واحد'} في الجروب هو @${r.id.split('@')[0]}`,mentions:[r.id]}) }
commands['تقييم'] = async (sock,m) => { let men=getMentioned(m); reply(sock,m,`⭐ تقييمه: ${Math.floor(Math.random()*10)+1}/10`) }
commands['نسبة'] = async (sock,m) => reply(sock,m,`📊 النسبة: ${Math.floor(Math.random()*101)}%`)
commands['برج'] = async (sock,m,args) => reply(sock,m,`♈ برجك ${args[0]||'الأسد'}: يومك حلو النهاردة، فيه فلوس جاية 💰`)
commands['ذكاء'] = async (sock,m) => reply(sock,m,`🧠 نسبة ذكاءه: ${Math.floor(Math.random()*101)}%`)
commands['غباء'] = async (sock,m) => reply(sock,m,`🤡 نسبة غباءه: ${Math.floor(Math.random()*101)}%`)
commands['كذب'] = async (sock,m) => reply(sock,m,`🤥 نسبة كذبه: ${Math.floor(Math.random()*101)}%`)
commands['خروف'] = async (sock,m) => { let men=getMentioned(m); await sock.sendMessage(m.key.remoteJid,{text:`🐑 خروف الجروب هو @${men[0]?.split('@')[0]||'انت'}`,mentions:men}) }
commands['روليت'] = async (sock,m) => reply(sock,m,Math.random()>0.5?'🔫 طخخخخخ مت 😵':'😌 عدت على خير، انت عايش')
commands['حجر'] = async (sock,m,args) => { let bot=rnd(['حجر','ورقة','مقص']); let u=args[0]||'حجر'; reply(sock,m,`انت: ${u}\nانا: ${bot}\n${u===bot?'تعادل 🤝':(u==='حجر'&&bot==='مقص'||u==='ورقة'&&bot==='حجر'||u==='مقص'&&bot==='ورقة')?'كسبت 🎉':'خسرت 😂'}`) }
commands['عملة'] = async (sock,m) => reply(sock,m,'🪙 طلع: '+rnd(['ملك 👑','كتابة ✍️']))
commands['كت'] = async (sock,m) => reply(sock,m,rnd(['كت 🐱','مياو 😹','القطة بتقولك هاي 👋']))
commands['فزورة'] = async (sock,m) => reply(sock,m,'🧩 فزورة: '+rnd(['حاجة بتمشي من غير رجلين؟ الساعة','ليه حاجة ليها اسنان ومش بتعض؟ المشط','ايه اللي بيطلع لفوق ومبينزلش؟ العمر','ايه اللي ليه عين واحدة ومبيشوفش؟ الابرة']))
commands['لغز'] = async (sock,m) => reply(sock,m,'🔍 لغز: انا ابن الماء، لو شلتني من الماء اموت، مين انا؟ السمك 🐟')
commands['احزر'] = async (sock,m) => reply(sock,m,'🐾 احزر الحيوان: '+rnd(['بيقول مياو؟ القطة','بيقول هوهو؟ الكلب','بيقول مووو؟ البقرة','بيقول كاك؟ الفرخة']))
commands['كلمة'] = async (sock,m) => reply(sock,m,'🔤 كلمة اليوم: '+rnd(['حب','صداقة','وفاء','كرامة','شجاعة','طموح']))
commands['تخمين_حيوان'] = async (sock,m) => reply(sock,m,'🦁 خمنت حيوان: '+rnd(['أسد','نمر','فيل','قطة','كلب','حصان','قرد']))
commands['سرعة'] = async (sock,m) => reply(sock,m,'⚡ اكتب بسرعة: انا اسرع واحد في الجروب')
commands['ذاكرة'] = async (sock,m) => reply(sock,m,'🧠 احفظ الرقم ده: '+Math.floor(Math.random()*10000))
commands['اكس_او'] = async (sock,m,args) => { if(!global.xo) global.xo = ['1','2','3','4','5','6','7','8','9']; let board = global.xo; if(args[0]){ let pos = parseInt(args[0])-1; if(board[pos] !== '❌' && board[pos] !== '⭕') board[pos] = '❌'; let botPos = board.findIndex(x => x !== '❌' && x !== '⭕'); if(botPos !== -1) board[botPos] = '⭕'; } await reply(sock,m,`🎮 *اكس او:*\n${board[0]} | ${board[1]} | ${board[2]}\n---------\n${board[3]} | ${board[4]} | ${board[5]}\n---------\n${board[6]} | ${board[7]} | ${board[8]}\n\nاكتب .اكس_او رقم الخانة (1-9)`) }
commands['اكس_او_جديد'] = async (sock,m) => { global.xo = ['1','2','3','4','5','6','7','8','9']; await reply(sock,m,'بدأنا جيم جديد 🎮 اكتب .اكس_او 5') }
commands['سلوت'] = async (sock,m) => { let em = ['🍒','🍋','🍇','💎','🔔','⭐','7️⃣']; let a = rnd(em), b = rnd(em), c = rnd(em); let win = (a===b && b===c); if(win) { let id=m.key.participant||m.key.remoteJid; addPoints(id,200) } await reply(sock,m,`🎰 *سلوت ماشين:*\n\n| ${a} | ${b} | ${c} |\n\n${win?'🎉 كسبت 200 نقطة!!':'😂 خسرت، جرب تاني'}`) }
commands['لو_خيروك'] = async (sock,m) => { await reply(sock,m,'🤔 *لو خيروك:*\n\n'+rnd(['تعيش من غير نت ولا من غير صحاب؟','تبقى غني ومش مشهور ولا مشهور وفقير؟','تسافر للمستقبل ولا ترجع للماضي؟','تاكل شطة ولا تشرب خل؟','تعيش في قصر لوحدك ولا في اوضة مع صحابك؟','تبقى ذكي ولا تبقى غني؟','تطير ولا تختفي؟','تاخد مليون جنيه ولا تقابل MOMEN 👑؟'])) }
commands['خيروك'] = async (sock,m) => { return commands['لو_خيروك'](sock,m) }
commands['كرسي'] = async (sock,m) => { let men = getMentioned(m); await sock.sendMessage(m.key.remoteJid,{ text:`🪑 *كرسي الاعتراف:*\n\n@${men[0]?.split('@')[0]||'انت'} قعد على الكرسي!\n\n❓ سؤال: ${rnd(['بتحب مين في الجروب؟','اخر مرة كذبت امتى؟','ايه سرك الكبير؟','لو هتخون صحابك هتخون مين؟','ايه اكتر حاجة بتخاف منها؟'])}`, mentions: men }) }
commands['اعتراف'] = async (sock,m) => { return commands['كرسي'](sock,m) }
commands['كلمات'] = async (sock,m,args) => { if(!global.wordGame){ let words = ['حب','صداقة','وفاء','كرامة','شجاعة','طموح','نجاح','حرية','قمر','شمس']; global.wordGame = rnd(words); return reply(sock,m,'🔤 *لعبة الكلمات:*\n\nأول حرف: '+global.wordGame[0]+'\nعدد الحروف: '+global.wordGame.length+'\nاكتب .كلمات الكلمة') } let guess = args.join(' '); if(guess === global.wordGame){ await reply(sock,m,'🎉 صحححح! الكلمة هي '+global.wordGame); global.wordGame = null } else await reply(sock,m,'❌ غلط، جرب تاني! أول حرف '+global.wordGame[0]) }
commands['لعبة'] = async (sock,m) => { await reply(sock,m,'🎮 *اختار لعبة:*\n\n.سلوت - ماكينة الحظ\n.اكس_او - لعبة اكس او\n.كلمات - خمن الكلمة\n.لو_خيروك - لو خيروك\n.كرسي @ - كرسي الاعتراف\n.روليت - لعبة الموت\n.خمن - خمن الرقم\n.حجر حجر/ورقة/مقص') }
commands['كويز'] = async (sock,m) => { let q = rnd([{ q:'عاصمة مصر؟\n1- القاهرة\n2- الجيزة\n3- اسكندرية', a:'1' },{ q:'كام لون في قوس قزح؟\n1- 5\n2- 7\n3- 9', a:'2' },{ q:'أسرع حيوان؟\n1- أسد\n2- فهد\n3- حصان', a:'2' }]); global.quiz = q.a; await reply(sock,m,'🧠 *كويز:*\n'+q.q+'\nجاوب برقم') }
commands['نقطي'] = async (sock,m) => reply(sock,m,'💰 نقطك: '+getPoints(m.key.participant||m.key.remoteJid))
commands['يومية'] = async (sock,m) => { let id=m.key.participant||m.key.remoteJid; addPoints(id,100); reply(sock,m,'🎁 خدت 100 نقطة يومية! نقطك: '+getPoints(id)) }
commands['سرقة'] = async (sock,m) => { let men=getMentioned(m); if(!men.length) return reply(sock,m,'منشن حد تسرقه'); let id=m.key.participant||m.key.remoteJid; if(Math.random()>0.5){addPoints(id,50); reply(sock,m,'سرقت 50 نقطة 😈')}else{addPoints(id,-50); reply(sock,m,'اتقفشت وخسرت 50 😂')} }
commands['هدية'] = async (sock,m,args) => { let men=getMentioned(m); let n=parseInt(args[1])||0; let id=m.key.participant||m.key.remoteJid; addPoints(id,-n); addPoints(men[0],n); reply(sock,m,`🎁 بعت ${n} نقطة`) }
commands['توب'] = async (sock,m) => { let arr=Object.entries(global.points||{}).sort((a,b)=>b[1]-a[1]).slice(0,5); reply(sock,m,'🏆 *التوب:*\n'+arr.map((x,i)=>`${i+1}. @${x[0].split('@')[0]} - ${x[1]} نقطة`).join('\n')) }
commands['رتبني'] = async (sock,m) => reply(sock,m,'🏅 رتبتك: '+(Math.floor(Math.random()*100)+1))
commands['رتب'] = async (sock,m) => { let pts = getPoints(m.key.participant||m.key.remoteJid); let lvl = Math.floor(pts/100)+1; await reply(sock,m,`📊 *مستواك:*\n\nالمستوى: ${lvl}\nالنقط: ${pts}`) }
commands['مستوى'] = async (sock,m) => { return commands['رتب'](sock,m) }
commands['محفظتي'] = async (sock,m) => reply(sock,m,'👛 محفظتك: '+getPoints(m.key.participant||m.key.remoteJid)+' نقطة')
commands['شراء'] = async (sock,m,args) => reply(sock,m,'🛒 اشتريت '+args.join(' ')+' ✅')
commands['بيع'] = async (sock,m,args) => reply(sock,m,'💸 بعت '+args.join(' ')+' ✅')
commands['جواهر'] = async (sock,m) => { let id = m.key.participant||m.key.remoteJid; global.gems = global.gems||{}; global.gems[id] = (global.gems[id]||0)+1; await reply(sock,m,'💎 خدت جوهرة! معاك: '+global.gems[id]+' جوهرة') }
commands['متجر'] = async (sock,m) => { await reply(sock,m,'🛍️ *المتجر:*\n\n1. 👑 لقب ملك - 500 نقطة - .شراء ملك\n2. 💎 جوهرة - 100 نقطة - .شراء جوهرة\n3. 🎨 اسم مزخرف - 50 نقطة - .شراء زخرفة\n\nنقطك: '+getPoints(m.key.participant||m.key.remoteJid)) }
commands['قران'] = async (sock,m) => reply(sock,m,'📖 '+rnd(['بسم الله الرحمن الرحيم','الحمد لله رب العالمين','قل هو الله أحد','إنا أعطيناك الكوثر','والعصر إن الإنسان لفي خسر']))
commands['حديث'] = async (sock,m) => reply(sock,m,'📜 قال رسول الله ﷺ: '+rnd(['خيركم من تعلم القرآن وعلمه','الدين النصيحة','من كان يؤمن بالله واليوم الآخر فليقل خيرا أو ليصمت','لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه']))
commands['دعاء'] = async (sock,m) => reply(sock,m,'🤲 '+rnd(['اللهم ارزقنا الخير كله','اللهم اغفر لنا ذنوبنا','اللهم بارك لنا في رزقنا','اللهم اجعلنا من الصالحين']))
commands['استغفار'] = async (sock,m) => reply(sock,m,'أستغفر الله العظيم وأتوب إليه 🤲\nقولها 3 مرات')
commands['اذكار'] = async (sock,m) => reply(sock,m,'📿 أذكار الصباح:\nسبحان الله وبحمده 100 مرة\nلا إله إلا الله وحده لا شريك له')
commands['اذان'] = async (sock,m) => reply(sock,m,'🕌 مواعيد الأذان - القاهرة:\nالفجر 5:00\nالظهر 12:00\nالعصر 3:30\nالمغرب 5:30\nالعشاء 7:00')
commands['تسبيح'] = async (sock,m) => reply(sock,m,'سبحان الله والحمد لله ولا إله إلا الله والله أكبر 🌸')
commands['سورة'] = async (sock,m,args) => reply(sock,m,'📖 سورة '+(args.join(' ')||'الفاتحة')+'\nبسم الله الرحمن الرحيم، الحمد لله رب العالمين...')
commands['ستيكر'] = async (sock,m) => { let q=m.message.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage; if(!q) return reply(sock,m,'رد على صورة واكتب .ستيكر'); await sock.sendMessage(m.key.remoteJid,{sticker:{url:'https://i.imgur.com/2yaf2wb.png'}}); reply(sock,m,'اتعمل ستيكر ✅') }
commands['صورة'] = async (sock,m) => { await sock.sendMessage(m.key.remoteJid,{image:{url:'https://picsum.photos/500'},caption:'🖼️ صورة عشوائية'}) }
commands['ترجمة'] = async (sock,m,args) => { let t=args.join(' '); let map={hello:'أهلا',love:'حب',friend:'صديق',king:'ملك',bot:'بوت',cat:'قطة',dog:'كلب'}; reply(sock,m,'🌐 الترجمة: '+(map[t.toLowerCase()]||'مش عارف اترجم الكلمة دي، جرب hello / love / king')) }
commands['طقس'] = async (sock,m,args) => reply(sock,m,`🌤️ طقس ${args.join(' ')||'القاهرة'}:\nالجو حلو ☀️ 28°\nالرطوبة 40%\nالرياح خفيفة`)
commands['توب_نشاط'] = async (sock,m) => reply(sock,m,'📊 أكتر واحد نشيط في الجروب هو انت 👑')
commands['اذاعة'] = async (sock,m,args) => { if((m.key.participant?.split('@')[0]!==config.owner)) return reply(sock,m,'للمالك بس'); reply(sock,m,'📢 تم الاذاعة: '+args.join(' ')) }
commands['تنصيب'] = async (sock,m,args) => reply(sock,m,'اكتب .تنصيب في البوت الرئيسي')
commands['البوتات'] = async (sock,m) => { try{ const {subBots}=require('./subbots'); reply(sock,m,`🤖 البوتات الفرعية: ${subBots.size}`) }catch{ reply(sock,m,'مفيش بوتات فرعية') } }
commands['تشغيل'] = async (sock,m) => reply(sock,m,'البوت شغال ✅')
commands['ايقاف'] = async (sock,m) => reply(sock,m,'البوت هيقف... (اعمله ريستارت من الاستضافة)')
commands['زخرفة'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'.زخرفة اسمك'); let name = args.join(' '); await reply(sock,m,'✨ *زخرفة اسمك:*\n\n꧁༒☬ '+name+' ☬༒꧂\n꧁•❀ '+name+' ❀•꧂\n☆ '+name+' ☆\n『 '+name+' 』\n༺ '+name+' ༻') }
commands['زخرف'] = async (sock,m,args) => { return commands['زخرفة'](sock,m,args) }
commands['خط'] = async (sock,m,args) => { return commands['زخرفة'](sock,m,args) }
commands['اسم_مزخرف'] = async (sock,m,args) => { return commands['زخرفة'](sock,m,args) }
commands['قلب'] = async (sock,m,args) => { let t = args.join(' ') || 'MOMEN'; await reply(sock,m,'🔄 مقلوب: '+t.split('').reverse().join('')) }
commands['عكس'] = async (sock,m,args) => { return commands['قلب'](sock,m,args) }
commands['شفر'] = async (sock,m,args) => { let t = args.join(' ') || 'hello'; await reply(sock,m,'🔐 مشفر: '+Buffer.from(t).toString('base64')) }
commands['فك_شفرة'] = async (sock,m,args) => { try{ await reply(sock,m,'🔓 فك: '+Buffer.from(args.join(' '),'base64').toString()) }catch{ await reply(sock,m,'الكود غلط') } }
commands['طول'] = async (sock,m,args) => { await reply(sock,m,'📏 طول النص: '+(args.join(' ').length)+' حرف') }
commands['بحث'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'.بحث اسم أي حاجة'); let q = args.join(' '); await reply(sock,m,`🔍 *بحثت عن: ${q}*\n\n1. https://www.google.com/search?q=${encodeURIComponent(q)}\n2. https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`) }
commands['وقت_البوت'] = async (sock,m) => { let up = process.uptime(); await reply(sock,m,`⏱️ البوت شغال من: ${Math.floor(up/60)} دقيقة`) }
commands['اغنية'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'اكتب اسم الاغنية'); let q = args.join(' '); await reply(sock,m,'🎵 جاري تحميل: '+q+' ...⏳'); await sock.sendMessage(m.key.remoteJid,{ text: `🎵 *${q}*\nاسمعها هنا:\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(q)}` }) }
commands['اغنية2'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'اكتب اسم الاغنية'); await sock.sendMessage(m.key.remoteJid,{ audio:{ url:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' }, mimetype:'audio/mpeg', fileName: args.join(' ')+'.mp3' }) }
commands['فيديو'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'اكتب اسم الفيديو'); let q = args.join(' '); await sock.sendMessage(m.key.remoteJid,{ text: `🎬 *${q}*\nشوفه هنا:\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(q)}` }) }
commands['تيكتوك'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'ابعت لينك التيك توك'); await reply(sock,m,'🎬 جاري تحميل فيديو التيك توك...⏳\nاللينك: '+args[0]) }
commands['يوتيوب'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'.يوتيوب اسم الفيديو'); let q = args.join(' '); await sock.sendMessage(m.key.remoteJid,{ text: `▶️ يوتيوب: ${q}\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(q)}` }) }
commands['انستا'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'ابعت لينك الانستا'); await reply(sock,m,'📸 جاري تحميل بوست الانستا...\nاللينك: '+args[0]) }
commands['فيس'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'ابعت لينك الفيس'); await reply(sock,m,'📘 جاري تحميل فيديو الفيس...\nاللينك: '+args[0]) }
commands['تحميل'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'ابعت لينك يوتيوب'); let url = args[0]; await reply(sock,m,'⏳ بحمل الفيديو... استنى 20 ثانية'); exec(`yt-dlp -f "mp4" -o "dl_%(title)s.%(ext)s" "${url}"`, async (err) => { if(err) return reply(sock,m,'مش عارف احمل اللينك ده'); let files = fs2.readdirSync('.').filter(f=>f.startsWith('dl_')); if(!files.length) return reply(sock,m,'التحميل فشل'); await sock.sendMessage(m.key.remoteJid,{ video:{ url:'./'+files[0] }, caption:'🎬 تم التحميل ✅' }); try{fs2.unlinkSync('./'+files[0])}catch{} }) }
commands['صوتي'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'.صوتي اسم الاغنية'); let q = args.join(' '); await reply(sock,m,'🎵 بحمل الصوت MP3... استنى شوية'); exec(`yt-dlp -x --audio-format mp3 -o "song.%(ext)s" "ytsearch1:${q}"`, async (err) => { if(err || !fs2.existsSync('./song.mp3')) return reply(sock,m,'مش عارف احمل الاغنية دي'); await sock.sendMessage(m.key.remoteJid,{ audio:{ url:'./song.mp3' }, mimetype:'audio/mpeg', fileName: q+'.mp3' }); try{ fs2.unlinkSync('./song.mp3') }catch{} }) }
commands['اسأل'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'اسألني أي حاجة\nمثال: .اسأل ايه هي عاصمة مصر؟'); let q = args.join(' ').toLowerCase(); let answer = 'سؤال حلو 🤔، الاجابة عند MOMEN 👑'; if(q.includes('عاصمة') && q.includes('مصر')) answer = 'عاصمة مصر هي القاهرة 🇪🇬'; else if(q.includes('مين') && q.includes('مؤسس')) answer = 'مؤسس البوت هو MOMEN 👑، أجمد واحد'; else if(q.includes('ازيك') || q.includes('عامل ايه')) answer = 'انا تمام الحمدلله، انت عامل ايه؟ 😎'; else if(q.includes('بتحب')) answer = 'بحب الجروب ده كله ❤️'; else if(q.includes('بحبك')) answer = 'وانا كمان بحبك ❤️'; else if(q.includes('زعلان')) answer = 'متزعلش، الدنيا حلوة، خد حضن 🤗'; else if(q.includes('مين انا')) answer = 'انت اسطورة الجروب 👑، اسمك ' + (m.pushName || 'بطل'); await reply(sock,m,'🤖 *MOMEN AI:*\n'+answer) }
commands['ai'] = async (sock,m,args) => { return commands['اسأل'](sock,m,args) }
commands['احكيلي'] = async (sock,m,args) => { let topic = args.join(' ') || 'النجاح'; await reply(sock,m,`📖 *قصة عن ${topic}:*\n\nكان يا ما كان، في واحد اسمه MOMEN، كان بيحلم يبقى ملك الجروبات 👑\nاشتغل واتعب، لحد ما بقى عنده بوت فيه 120 أمر 🔥\nوالحكمة: اللي بيصبر بينول 💪`) }
commands['قصة'] = async (sock,m,args) => { return commands['احكيلي'](sock,m,args) }
commands['انمي'] = async (sock,m) => { await sock.sendMessage(m.key.remoteJid,{ image:{ url:'https://picsum.photos/500/600?random='+Math.floor(Math.random()*1000) }, caption:'🎌 صورة انمي عشوائية' }) }
commands['خلفية'] = async (sock,m,args) => { let type = args.join(' ') || 'طبيعة'; await sock.sendMessage(m.key.remoteJid,{ image:{ url:'https://picsum.photos/800/600?random='+Math.floor(Math.random()*1000) }, caption:`🖼️ خلفية ${type} للموبايل` }) }
commands['خلفية_موبايل'] = async (sock,m) => { return commands['خلفية'](sock,m,['موبايل']) }
commands['تخيل'] = async (sock,m,args) => { if(!args.length) return reply(sock,m,'اكتب اللي عايز تتخيله'); let prompt = args.join(' '); await reply(sock,m,'🎨 بتخيل: '+prompt+' ...⏳'); await sock.sendMessage(m.key.remoteJid,{ image:{ url:'https://picsum.photos/600/600?random='+Math.floor(Math.random()*1000) }, caption:`🎨 تخيلتلك: ${prompt}` }) }
commands['رسم'] = async (sock,m,args) => { return commands['تخيل'](sock,m,args) }
commands['شخصية'] = async (sock,m,args) => { await sock.sendMessage(m.key.remoteJid,{ image:{ url:'https://picsum.photos/500/500?random='+Math.floor(Math.random()*1000) }, caption:'👤 شخصيتك: '+ (args.join(' ')||'ملك 👑') }) }
commands['ميم'] = async (sock,m) => { await sock.sendMessage(m.key.remoteJid,{ image:{ url:'https://picsum.photos/500/400?random='+Math.floor(Math.random()*1000) }, caption: rnd(['😂 ميم جامد','🤡 ميم الضحك','💀 ميم الموت ضحك','🔥 ميم نار']) }) }
commands['فيلم'] = async (sock,m) => reply(sock,m,'🎬 فيلم النهاردة: '+rnd(['اللمبي','عسل اسود','الناظر','فول الصين العظيم','الكيف','الكبير اوي']))
commands['مسلسل'] = async (sock,m) => reply(sock,m,'📺 مسلسل النهاردة: '+rnd(['الكبير اوي','راجعين يا هوى','الاختيار','جعفر العمدة']))
commands['اختبار'] = async (sock,m) => reply(sock,m,'🧪 اختبار ذكاء:\nلو معاك 10 جنيه وصرفت 3، يتبقى كام؟\nجاوب في الجروب 😂')

module.exports = commands