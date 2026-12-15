const KEY='wordstack_v1';
const intervals=[0,1,3,7,30];
const stackNames=['Новые слова','Через 1 день','Через 3 дня','Через 7 дней','Через 30 дней'];
const LIBRARY=[{"en":"negotiate","ru":"Вести переговоры","uz":"Muzokara olib bormoq","phon":"/nɪˈɡəʊʃieɪt/","example":"We need to negotiate a better price.","category":"Business","level":"B2"},{"en":"revenue","ru":"Выручка; доход","uz":"Daromad; tushum","phon":"/ˈrevənjuː/","example":"The company increased its revenue this year.","category":"Business","level":"B2"},{"en":"profit","ru":"Прибыль","uz":"Foyda","phon":"/ˈprɒfɪt/","example":"Our profit grew by ten percent.","category":"Business","level":"B1"},{"en":"supplier","ru":"Поставщик","uz":"Yetkazib beruvchi","phon":"/səˈplaɪər/","example":"The supplier confirmed the delivery date.","category":"Business","level":"B1"},{"en":"agreement","ru":"Соглашение","uz":"Kelishuv","phon":"/əˈɡriːmənt/","example":"Both parties signed the agreement.","category":"Business","level":"B1"},{"en":"deadline","ru":"Крайний срок","uz":"Oxirgi muddat","phon":"/ˈdedlaɪn/","example":"We must finish the report before the deadline.","category":"Business","level":"B1"},{"en":"strategy","ru":"Стратегия","uz":"Strategiya","phon":"/ˈstrætədʒi/","example":"The team developed a new strategy.","category":"Business","level":"B2"},{"en":"achieve","ru":"Достигать","uz":"Erishmoq","phon":"/əˈtʃiːv/","example":"She worked hard to achieve her goal.","category":"Business","level":"A2"},{"en":"allocate","ru":"Распределять","uz":"Taqsimlamoq","phon":"/ˈæləkeɪt/","example":"We need to allocate the budget carefully.","category":"Business","level":"C1"},{"en":"efficient","ru":"Эффективный","uz":"Samarali","phon":"/ɪˈfɪʃənt/","example":"This process is more efficient.","category":"Business","level":"B1"},{"en":"stakeholder","ru":"Заинтересованная сторона","uz":"Manfaatdor tomon","phon":"/ˈsteɪkhəʊldə/","example":"Every stakeholder received an update.","category":"Business","level":"C1"},{"en":"proposal","ru":"Предложение; проект","uz":"Taklif; loyiha","phon":"/prəˈpəʊzəl/","example":"We reviewed the buyer's proposal.","category":"Negotiations","level":"B2"},{"en":"concession","ru":"Уступка","uz":"Yon berish","phon":"/kənˈseʃən/","example":"Neither side wanted to make a concession.","category":"Negotiations","level":"C1"},{"en":"compromise","ru":"Компромисс","uz":"Murosa","phon":"/ˈkɒmprəmaɪz/","example":"A compromise helped us reach a deal.","category":"Negotiations","level":"B2"},{"en":"terms","ru":"Условия","uz":"Shartlar","phon":"/tɜːmz/","example":"Please review the payment terms.","category":"Negotiations","level":"B1"},{"en":"counteroffer","ru":"Встречное предложение","uz":"Qarshi taklif","phon":"/ˈkaʊntərˌɒfə/","example":"The buyer sent a counteroffer.","category":"Negotiations","level":"C1"},{"en":"clarify","ru":"Прояснять; уточнять","uz":"Aniqlashtirmoq","phon":"/ˈklærɪfaɪ/","example":"Could you clarify this point?","category":"Negotiations","level":"B2"},{"en":"persuade","ru":"Убеждать","uz":"Ishontirmoq","phon":"/pəˈsweɪd/","example":"He tried to persuade the client.","category":"Negotiations","level":"B2"},{"en":"mutual","ru":"Взаимный","uz":"O‘zaro","phon":"/ˈmjuːtʃuəl/","example":"We reached a mutual understanding.","category":"Negotiations","level":"B2"},{"en":"invoice","ru":"Счёт-фактура","uz":"Hisob-faktura","phon":"/ˈɪnvɔɪs/","example":"Please send us the invoice today.","category":"Finance","level":"B1"},{"en":"expense","ru":"Расход","uz":"Xarajat","phon":"/ɪkˈspens/","example":"Travel expenses must be approved.","category":"Finance","level":"B1"},{"en":"interest","ru":"Процент; проценты","uz":"Foiz; foizlar","phon":"/ˈɪntrəst/","example":"The loan carries a fixed interest rate.","category":"Finance","level":"B1"},{"en":"debt","ru":"Долг; задолженность","uz":"Qarz","phon":"/det/","example":"The company plans to repay its debt.","category":"Finance","level":"B1"},{"en":"asset","ru":"Актив","uz":"Aktiv","phon":"/ˈæset/","example":"Land is an important company asset.","category":"Finance","level":"B2"},{"en":"liability","ru":"Обязательство; пассив","uz":"Majburiyat","phon":"/ˌlaɪəˈbɪləti/","example":"The report lists each liability.","category":"Finance","level":"C1"},{"en":"cash flow","ru":"Денежный поток","uz":"Pul oqimi","phon":"/ˈkæʃ fləʊ/","example":"Strong cash flow supports daily operations.","category":"Finance","level":"B2"},{"en":"forecast","ru":"Прогноз","uz":"Prognoz","phon":"/ˈfɔːkɑːst/","example":"The forecast shows higher demand.","category":"Finance","level":"B2"},{"en":"margin","ru":"Маржа; прибыльность","uz":"Marja","phon":"/ˈmɑːdʒɪn/","example":"Our margin depends on transport costs.","category":"Finance","level":"B2"},{"en":"outstanding","ru":"Непогашенный; outstanding","uz":"To‘lanmagan; bajarilmagan","phon":"/aʊtˈstændɪŋ/","example":"The outstanding balance is due next month.","category":"Finance","level":"C1"},{"en":"shipment","ru":"Отгрузка; партия груза","uz":"Yuk jo‘natmasi","phon":"/ˈʃɪpmənt/","example":"The shipment will leave on Monday.","category":"Logistics","level":"B1"},{"en":"warehouse","ru":"Склад","uz":"Ombor","phon":"/ˈweəhaʊs/","example":"The goods are stored in a warehouse.","category":"Logistics","level":"A2"},{"en":"freight","ru":"Груз; фрахт","uz":"Yuk; fraxt","phon":"/freɪt/","example":"Freight costs increased in winter.","category":"Logistics","level":"B2"},{"en":"carrier","ru":"Перевозчик","uz":"Tashuvchi","phon":"/ˈkæriə/","example":"The carrier collected the containers.","category":"Logistics","level":"B2"},{"en":"delivery","ru":"Доставка; поставка","uz":"Yetkazib berish","phon":"/dɪˈlɪvəri/","example":"Delivery is expected within five days.","category":"Logistics","level":"A2"},{"en":"customs","ru":"Таможня","uz":"Bojxona","phon":"/ˈkʌstəmz/","example":"The cargo is waiting for customs clearance.","category":"Logistics","level":"B1"},{"en":"cargo","ru":"Груз","uz":"Yuk","phon":"/ˈkɑːɡəʊ/","example":"The cargo arrived at the port.","category":"Logistics","level":"B1"},{"en":"route","ru":"Маршрут","uz":"Yo‘nalish","phon":"/ruːt/","example":"We chose a shorter transport route.","category":"Logistics","level":"A2"},{"en":"delay","ru":"Задержка; задерживать","uz":"Kechikish; kechiktirmoq","phon":"/dɪˈleɪ/","example":"Bad weather caused a delay.","category":"Logistics","level":"A2"},{"en":"dispatch","ru":"Отправка; отправлять","uz":"Jo‘natish; jo‘natmoq","phon":"/dɪˈspætʃ/","example":"The goods are ready for dispatch.","category":"Logistics","level":"B2"},{"en":"reliable","ru":"Надёжный","uz":"Ishonchli","phon":"/rɪˈlaɪəbəl/","example":"We need a reliable partner.","category":"Daily English","level":"B1"},{"en":"consider","ru":"Рассматривать; обдумывать","uz":"Ko‘rib chiqmoq","phon":"/kənˈsɪdə/","example":"Please consider our suggestion.","category":"Daily English","level":"A2"},{"en":"improve","ru":"Улучшать","uz":"Yaxshilamoq","phon":"/ɪmˈpruːv/","example":"Reading can improve your vocabulary.","category":"Daily English","level":"A2"},{"en":"although","ru":"Хотя","uz":"Garchi","phon":"/ɔːlˈðəʊ/","example":"Although it was late, we continued working.","category":"Daily English","level":"B1"},{"en":"available","ru":"Доступный; имеющийся","uz":"Mavjud","phon":"/əˈveɪləbəl/","example":"The document is available online.","category":"Daily English","level":"A2"},{"en":"avoid","ru":"Избегать","uz":"Qochmoq; oldini olmoq","phon":"/əˈvɔɪd/","example":"Try to avoid common mistakes.","category":"Daily English","level":"B1"},{"en":"require","ru":"Требовать","uz":"Talab qilmoq","phon":"/rɪˈkwaɪə/","example":"This task requires careful attention.","category":"Daily English","level":"B1"},{"en":"instead","ru":"Вместо этого","uz":"Buning o‘rniga","phon":"/ɪnˈsted/","example":"We used email instead of a phone call.","category":"Daily English","level":"B1"},{"en":"significant","ru":"Значительный","uz":"Sezilarli","phon":"/sɪɡˈnɪfɪkənt/","example":"There was a significant improvement.","category":"Academic English","level":"B2"},{"en":"approach","ru":"Подход; подходить","uz":"Yondashuv; yondashmoq","phon":"/əˈprəʊtʃ/","example":"We need a different approach.","category":"Academic English","level":"B2"},{"en":"evidence","ru":"Доказательство; данные","uz":"Dalil","phon":"/ˈevɪdəns/","example":"The evidence supports this conclusion.","category":"Academic English","level":"B2"},{"en":"assess","ru":"Оценивать","uz":"Baholamoq","phon":"/əˈses/","example":"The study assesses market demand.","category":"Academic English","level":"C1"},{"en":"indicate","ru":"Указывать; свидетельствовать","uz":"Ko‘rsatmoq","phon":"/ˈɪndɪkeɪt/","example":"The results indicate a positive trend.","category":"Academic English","level":"B2"},{"en":"factor","ru":"Фактор","uz":"Omil","phon":"/ˈfæktə/","example":"Price is an important factor.","category":"Academic English","level":"B1"},{"en":"establish","ru":"Устанавливать; создавать","uz":"Tashkil etmoq; o‘rnatmoq","phon":"/ɪˈstæblɪʃ/","example":"The company established a new office.","category":"Academic English","level":"B2"},{"en":"occur","ru":"Происходить","uz":"Sodir bo‘lmoq","phon":"/əˈkɜː/","example":"Errors may occur during the process.","category":"Academic English","level":"B2"},{"en":"sufficient","ru":"Достаточный","uz":"Yetarli","phon":"/səˈfɪʃənt/","example":"We have sufficient time to prepare.","category":"Academic English","level":"B2"},{"en":"consequently","ru":"Следовательно; в результате","uz":"Natijada","phon":"/ˈkɒnsɪkwəntli/","example":"Demand fell; consequently, prices declined.","category":"Academic English","level":"C1"},{"en":"leadership","ru":"Лидерство","uz":"Yetakchilik","phon":"/ˈliːdəʃɪp/","example":"Good leadership builds trust.","category":"Business","level":"B2"},{"en":"delegate","ru":"Делегировать","uz":"Vakolatni topshirmoq","phon":"/ˈdelɪɡeɪt/","example":"Managers should delegate routine tasks.","category":"Business","level":"C1"},{"en":"priority","ru":"Приоритет","uz":"Ustuvor vazifa","phon":"/praɪˈɒrəti/","example":"Safety is our top priority.","category":"Business","level":"B1"},{"en":"implement","ru":"Внедрять; осуществлять","uz":"Joriy etmoq","phon":"/ˈɪmplɪment/","example":"We will implement the new system.","category":"Business","level":"B2"}];
let words=JSON.parse(localStorage.getItem(KEY)||'[]'), queue=[], index=0, revealed=false, reviewedToday=0;
let suggestions=[], selected=new Set();
const $=id=>document.getElementById(id);
const today=()=>{let d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const datePlus=n=>{let d=new Date(today());d.setDate(d.getDate()+n);return d.getTime()};
const save=()=>localStorage.setItem(KEY,JSON.stringify(words));
const due=w=>w.stage===0||!w.nextReview||w.nextReview<=today();
function show(name){
 document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));
 $(name).classList.add('active');
 document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.screen===name));
 if(name==='home')renderHome();if(name==='words')renderWords();if(name==='stats')renderStats();if(name==='library')renderLibrary();
}
function renderHome(){
 $('todayLabel').textContent=new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'short'});
 $('totalWords').textContent=words.length+' слов';$('dueCount').textContent=words.filter(due).length;
 const colors=['s1','s2','s3','s4','s5'];
 $('stackGrid').innerHTML=stackNames.map((n,i)=>`<button class="stack ${colors[i]}" onclick="openStack(${i})"><b>${words.filter(w=>w.stage===i).length}</b><strong>${n}</strong><small>${i===0?'Изучить впервые':`Интервал ${intervals[i]} ${i===1?'день':'дней'}`}</small></button>`).join('');
 $('goalText').textContent=Math.min(reviewedToday,10)+' / 10';$('goalBar').style.width=Math.min(reviewedToday/10*100,100)+'%';
}
function openLibrary(){
 if(!suggestions.length)refreshSuggestions();
 show('library');
}
function availableLibrary(){
 const mine=new Set(words.map(w=>w.en.toLowerCase()));
 return LIBRARY.filter(w=>!mine.has(w.en.toLowerCase()));
}
function refreshSuggestions(){
 const pool=availableLibrary();
 if(pool.length===0){suggestions=[];selected.clear();renderLibrary();alert('Ты уже добавил все слова из текущей библиотеки. Следующее расширение словаря появится в обновлении.');return}
 // A fresh random pool of up to 30 words, balanced across categories where possible.
 const shuffled=pool.slice().sort(()=>Math.random()-.5);
 suggestions=shuffled.slice(0,Math.min(30,shuffled.length));
 selected.clear();renderLibrary();
}
function renderLibrary(){
 const cat=$('libCategory').value, level=$('libLevel').value, q=($('libSearch').value||'').trim().toLowerCase();
 const cats=[...new Set(LIBRARY.map(w=>w.category))].sort();
 const old=cat;$('libCategory').innerHTML='<option value="">Все категории</option>'+cats.map(c=>`<option ${c===old?'selected':''}>${esc(c)}</option>`).join('');
 let list=suggestions.filter(w=>(!cat||w.category===cat)&&(!level||w.level===level)&&[w.en,w.ru,w.uz,w.category].some(v=>v.toLowerCase().includes(q)));
 $('candidateCount').textContent=`Показано ${list.length} из ${suggestions.length}`;
 $('libraryRemain').textContent=`В библиотеке: ${availableLibrary().length}`;
 $('candidateList').innerHTML=list.length?list.map(w=>`<label class="candidate"><input type="checkbox" ${selected.has(w.en)?'checked':''} onchange="toggleSelected('${js(w.en)}',this.checked)"><span class="candidate-main"><span class="candidate-en">${esc(w.en)}</span> <span class="badge">${esc(w.level)}</span><div class="candidate-meta">${esc(w.ru)} · ${esc(w.uz)}<br>${esc(w.category)} · ${esc(w.phon)}</div></span></label>`).join(''):'<div class="empty">По этому фильтру слов нет. Измени фильтр или нажми «Другие 30».</div>';
 $('selectedCount').textContent=`Выбрано: ${selected.size} / 10`;
 $('addSelectedBtn').disabled=selected.size!==10;
}
function toggleSelected(en,on){
 if(on){if(selected.size>=10){alert('Можно выбрать ровно 10 слов. Сними одну отметку, чтобы выбрать другое.');renderLibrary();return}selected.add(en)}
 else selected.delete(en);
 renderLibrary();
}
function addSelected(){
 if(selected.size!==10){alert('Выбери ровно 10 слов.');return}
 const chosen=LIBRARY.filter(w=>selected.has(w.en));
 const now=Date.now();
 chosen.forEach((w,i)=>words.unshift({id:`lib-${now}-${i}-${Math.random().toString(36).slice(2,7)}`,...w,stage:0,nextReview:today(),created:now,reviews:0,source:'library'}));
 save();selected.clear();suggestions=[];renderHome();show('home');
 alert('10 новых слов добавлены в первую стопку. Удачной учёбы!');
}
function addWord(){
 const en=$('en').value.trim(),ru=$('ru').value.trim(),uz=$('uz').value.trim();
 if(!en||!ru||!uz){alert('Заполни английское слово и оба перевода.');return}
 if(words.some(w=>w.en.toLowerCase()===en.toLowerCase())){alert('Это слово уже есть в словаре.');return}
 words.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),en,ru,uz,phon:$('phon').value.trim(),example:$('example').value.trim(),category:$('category').value,level:'—',stage:0,nextReview:today(),created:Date.now(),reviews:0,source:'manual'});
 save();['en','ru','uz','phon','example'].forEach(id=>$(id).value='');renderHome();alert('Слово добавлено в первую стопку.');show('home');
}
function openStack(stage){queue=words.filter(w=>w.stage===stage&&due(w));if(!queue.length){alert('В этой стопке пока нет слов для повторения.');return}index=0;revealed=false;show('review');renderCard()}
function startReview(){queue=words.filter(due).sort((a,b)=>a.stage-b.stage);if(!queue.length){alert('На сегодня всё готово. Отличная работа!');return}index=0;revealed=false;show('review');renderCard()}
function renderCard(){
 if(index>=queue.length){$('reviewArea').innerHTML=`<div class="panel empty"><div class="emoji">🎉</div><h2>Отличная работа!</h2><p>На сегодня повторение завершено.</p><button class="btn primary" onclick="show('home')">На главную</button></div>`;$('reviewProgress').textContent=queue.length+' / '+queue.length;return}
 let w=queue[index];$('reviewProgress').textContent=(index+1)+' / '+queue.length;
 $('reviewArea').innerHTML=`<div class="panel"><div class="row"><span class="pill">${esc(w.category)}</span><span class="small">Стопка ${w.stage+1}</span></div><div class="cardword"><div class="small">ENGLISH WORD</div><div class="word">${esc(w.en)}</div><div class="phon">${esc(w.phon||'')}</div><button class="btn soft" onclick="speak('${js(w.en)}')">🔊 Произношение</button>${revealed?`<div class="translation">${esc(w.ru)}</div><div style="font-size:18px;font-weight:650;color:#16865b">${esc(w.uz)}</div><p class="example">${esc(w.example||'')}</p>`:''}</div>${revealed?`<div class="actions"><button class="btn danger" onclick="rate(false)">✕ Не знаю</button><button class="btn success" onclick="rate(true)">✓ Знаю</button></div>`:`<button class="btn primary full" onclick="revealed=true;renderCard()">Показать перевод</button>`}</div>`;
}
function rate(known){
 let w=queue[index], real=words.find(x=>x.id===w.id);if(!real)return;
 real.reviews=(real.reviews||0)+1;
 if(known){real.stage=Math.min(real.stage+1,4);real.nextReview=datePlus(intervals[real.stage]||1)}
 else {real.stage=0;real.nextReview=today()}
 reviewedToday++;save();index++;revealed=false;renderCard();renderHome();
}
function speak(t){if('speechSynthesis'in window){let u=new SpeechSynthesisUtterance(t);u.lang='en-US';speechSynthesis.speak(u)}else alert('Озвучивание не поддерживается этим браузером.')}
function renderWords(){
 let q=($('search').value||'').toLowerCase(),cat=$('filterCategory').value;
 let cats=[...new Set(words.map(w=>w.category))];$('filterCategory').innerHTML='<option value="">Все категории</option>'+cats.map(c=>`<option ${c===cat?'selected':''}>${esc(c)}</option>`).join('');
 let list=words.filter(w=>(!cat||w.category===cat)&&[w.en,w.ru,w.uz,w.category].some(v=>(v||'').toLowerCase().includes(q)));
 $('wordList').innerHTML=list.length?list.map(w=>`<div class="worditem"><div><b>${esc(w.en)}</b><div class="small">${esc(w.ru)} · ${esc(w.uz)}</div><div class="small">${esc(w.category)} · Стопка ${w.stage+1}</div></div><button class="btn danger" onclick="removeWord('${js(w.id)}')">Удалить</button></div>`).join(''):'<div class="empty">Словарь пока пуст.</div>';
}
function removeWord(id){if(confirm('Удалить это слово из твоего словаря?')){words=words.filter(w=>w.id!==id);save();renderWords();renderHome()}}
function renderStats(){
 let counts=intervals.map((_,i)=>words.filter(w=>w.stage===i).length),learned=words.filter(w=>w.stage===4).length;
 $('statsPanel').innerHTML=`<div class="statrow"><span>Всего слов</span><b>${words.length}</b></div><div class="statrow"><span>Готовы к повторению</span><b>${words.filter(due).length}</b></div><div class="statrow"><span>Достигли пятой стопки</span><b>${learned}</b></div><div class="statrow"><span>Всего повторений</span><b>${words.reduce((s,w)=>s+(w.reviews||0),0)}</b></div>${stackNames.map((n,i)=>`<div class="statrow"><span>${n}</span><b>${counts[i]}</b></div>`).join('')}`;
}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function js(s=''){return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'")}
$('libCategory').addEventListener('change',renderLibrary);
renderHome();renderWords();renderStats();
if('serviceWorker'in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
