const KEY='wordstack_v1';
const intervals=[0,1,3,7,30];
const stackNames=['Новые слова','Через 1 день','Через 3 дня','Через 7 дней','Через 30 дней'];
let words=JSON.parse(localStorage.getItem(KEY)||'[]'), queue=[], index=0, revealed=false, reviewedToday=0;
const $=id=>document.getElementById(id);
const today=()=>{let d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const datePlus=n=>{let d=new Date(today());d.setDate(d.getDate()+n);return d.getTime()};
const save=()=>localStorage.setItem(KEY,JSON.stringify(words));
const due=w=>w.stage===0||!w.nextReview||w.nextReview<=today();
function show(name){document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));$(name).classList.add('active');document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.screen===name));if(name==='home')renderHome();if(name==='words')renderWords();if(name==='stats')renderStats();}
function renderHome(){
 $('todayLabel').textContent=new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'short'});
 $('totalWords').innerHTML=words.length+' <span class="muted" style="font-size:14px;font-weight:500">слов</span>';
 $('dueCount').textContent=words.filter(due).length;
 const colors=['s1','s2','s3','s4','s5'];
 $('stackGrid').innerHTML=stackNames.map((n,i)=>`<button class="stack ${colors[i]}" onclick="openStack(${i})"><b>${words.filter(w=>w.stage===i).length}</b><strong>${n}</strong><small>${i===0?'Изучить впервые':`Интервал ${intervals[i]} ${i===1?'день':'дней'}`}</small></button>`).join('');
 $('goalText').textContent=Math.min(reviewedToday,15)+' / 15';$('goalBar').style.width=Math.min(reviewedToday/15*100,100)+'%';
}
function addWord(){
 const en=$('en').value.trim(),ru=$('ru').value.trim(),uz=$('uz').value.trim();
 if(!en||!ru||!uz){alert('Заполни английское слово и оба перевода.');return}
 if(words.some(w=>w.en.toLowerCase()===en.toLowerCase())){alert('Это слово уже есть в словаре.');return}
 words.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),en,ru,uz,phon:$('phon').value.trim(),example:$('example').value.trim(),category:$('category').value,stage:0,nextReview:today(),created:Date.now(),reviews:0});
 save();['en','ru','uz','phon','example'].forEach(id=>$(id).value='');renderHome();alert('Слово добавлено в первую стопку.');show('home');
}
function openStack(stage){queue=words.filter(w=>w.stage===stage&&due(w));if(!queue.length){alert('В этой стопке пока нет слов для повторения.');return}index=0;revealed=false;show('review');renderCard();}
function startReview(){queue=words.filter(due).sort((a,b)=>a.stage-b.stage);if(!queue.length){alert('На сегодня всё готово. Отличная работа!');return}index=0;revealed=false;show('review');renderCard();}
function renderCard(){
 if(index>=queue.length){$('reviewArea').innerHTML=`<div class="panel empty"><div class="emoji">🎉</div><h2>Отличная работа!</h2><p>На сегодня повторение завершено.</p><button class="btn primary" onclick="show('home')">На главную</button></div>`;$('reviewProgress').textContent=queue.length+' / '+queue.length;return}
 let w=queue[index];$('reviewProgress').textContent=(index+1)+' / '+queue.length;
 $('reviewArea').innerHTML=`<div class="panel"><div class="row"><span class="pill">${w.category}</span><span class="small">Стопка ${w.stage+1}</span></div><div class="cardword"><div class="small">ENGLISH WORD</div><div class="word">${esc(w.en)}</div><div class="phon">${esc(w.phon||'')}</div><button class="btn soft" onclick="speak('${js(w.en)}')">🔊 Произношение</button>${revealed?`<div class="translation">${esc(w.ru)}</div><div style="font-size:18px;font-weight:650;color:#16865b">${esc(w.uz)}</div><p class="example">${esc(w.example)}</p>`:''}</div>${revealed?`<div class="actions"><button class="btn danger" onclick="rate(false)">✕ Не знаю</button><button class="btn success" onclick="rate(true)">✓ Знаю</button></div>`:`<button class="btn primary full" onclick="revealed=true;renderCard()">Показать перевод</button>`}</div>`;
}
function rate(known){
 let w=queue[index], real=words.find(x=>x.id===w.id);real.reviews=(real.reviews||0)+1;
 if(known){real.stage=Math.min(real.stage+1,4);real.nextReview=real.stage===0?today():datePlus(intervals[real.stage]);}
 else {real.stage=0;real.nextReview=today();}
 reviewedToday++;save();index++;revealed=false;renderCard();renderHome();
}
function speak(t){if('speechSynthesis'in window){let u=new SpeechSynthesisUtterance(t);u.lang='en-US';speechSynthesis.speak(u)}else alert('Озвучивание не поддерживается этим браузером.')}
function renderWords(){
 let q=($('search').value||'').toLowerCase(),cat=$('filterCategory').value;
 let cats=[...new Set(words.map(w=>w.category))];$('filterCategory').innerHTML='<option value="">Все категории</option>'+cats.map(c=>`<option ${c===cat?'selected':''}>${esc(c)}</option>`).join('');
 let list=words.filter(w=>(!cat||w.category===cat)&&[w.en,w.ru,w.uz,w.category].some(v=>(v||'').toLowerCase().includes(q)));
 $('wordList').innerHTML=list.length?list.map(w=>`<div class="worditem"><div><b>${esc(w.en)}</b><div class="small">${esc(w.ru)} · ${esc(w.uz)}</div><div class="small">${esc(w.category)} · Стопка ${w.stage+1}</div></div><button class="btn danger" onclick="removeWord('${js(w.id)}')">Удалить</button></div>`).join(''):'<div class="empty">Слова не найдены. Добавь первую карточку.</div>';
}
function removeWord(id){if(confirm('Удалить это слово?')){words=words.filter(w=>w.id!==id);save();renderWords();renderHome()}}
function renderStats(){
 let counts=intervals.map((_,i)=>words.filter(w=>w.stage===i).length),learned=words.filter(w=>w.stage===4).length;
 $('statsPanel').innerHTML=`<div class="statrow"><span>Всего слов</span><b>${words.length}</b></div><div class="statrow"><span>Готовы к повторению</span><b>${words.filter(due).length}</b></div><div class="statrow"><span>Достигли пятой стопки</span><b>${learned}</b></div><div class="statrow"><span>Всего повторений</span><b>${words.reduce((s,w)=>s+(w.reviews||0),0)}</b></div>${stackNames.map((n,i)=>`<div class="statrow"><span>${n}</span><b>${counts[i]}</b></div>`).join('')}`;
}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function js(s=''){return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'")}
renderHome();renderWords();renderStats();
if('serviceWorker'in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
