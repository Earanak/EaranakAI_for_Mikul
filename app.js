'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const paths={
pack:'M5 8h14l2 12H3L5 8Zm3 0V6a4 4 0 0 1 8 0v2M5 12h14M10 12v3h4v-3',
gem:'M3 8l4-5h10l4 5-9 13L3 8Zm0 0h18M7 3l5 18 5-18M9 8l3-5 3 5',
tree:'M12 7v8M6 13l6 3 6-3M12 15v4M10 4l2-2 2 2-2 3-2-3Zm-9 8 3-3 3 3-3 3-3-3Zm16 0 3-3 3 3-3 3-3-3Zm-7 8 2-2 2 2-2 2-2-2Z',
helm:'M4 13V9a8 8 0 0 1 16 0v4l-1 6-5 3v-9l5-2M4 11l6 2v9l-5-3-1-6M12 2v7',
coins:'M3 6a7 3 0 1 0 14 0A7 3 0 1 0 3 6v5c0 2 3 3 6 3M3 11v5c0 2 3 3 6 3M17 6v3m-6 7a5 5 0 1 0 10 0 5 5 0 1 0-10 0ZM16 14v4',
star:'M12 1 14 9 22 12 14 15 12 23 10 15 2 12 10 9Z M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
flame:'M12 2C20 8 12 11 17 13Q20 11 19 8C26 19 14 23 13 21Q17 18 11 14 12 17 9 21C2 19 2 11 7 8Q6 12 9 12C9 9 14 8 12 2Z',
ext:'M6 18 18 6M7 6h11v11', check:'m4 12 5 5 11-11',like:'M3 12h18m-6-6 6 6-6 6',
belt:'M2 8H9V6h6v2h7v8h-7v2H9v-2H2ZM9 8v8m6-8v8m-3-4h4M5 12h.1M19 12h.1',
gloves:'M6 20 4 15 2 11q-1-3 2-2l3 3V5a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v8l-3 5ZM6 20v2h10v-2',
boots:'M5 3h10l-2 10 7 3 1 4H4v-5l2-4-1-8ZM6 7h7M5 16l4 1h11',
ring:'m6 5 3-3h6l3 3-6 6-6-6Zm0 0h12M7 9a7 7 0 1 0 10 0',
flask:'M9 2h6v4h-1v3a7 7 0 1 1-4 0V6H9V2Zm-4 14q3-3 7 0t7 0M9 6h6',
rattle:'m4 21 10-11m-2-4 2-4 6 1 1 6-4 2-5-5ZM9 9l6 6M19 4l-4 5',
prism:'M12 2l9 4-2 10-7 6-7-6L3 6ZM12 6l4 5-4 6-4-6Z',
robe:'M4 3l5-1q3 7 6 0l5 1-3 8 2 9-7 2-7-2 2-9ZM7 11h10M12 6v15'
};
paths.stoic=paths.rattle;
const icon=k=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
$$('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
$('#art').innerHTML=`<svg viewBox="0 0 540 250" width="100%" height="100%" fill="none" focusable="false">
 <defs>
 <radialGradient id="glow"><stop stop-color="#ff922f" stop-opacity=".45"/><stop offset=".45" stop-color="#c85520" stop-opacity=".2"/><stop offset="1" stop-color="#b93d14" stop-opacity="0"/></radialGradient>
 <linearGradient id="gold" x2=".1" y2="1"><stop stop-color="#ffe297"/><stop offset=".55" stop-color="#ff9747"/><stop offset="1" stop-color="#df5222"/></linearGradient>
 <linearGradient id="horn" x2=".3" y2="1"><stop stop-color="#ffca7a"/><stop offset=".6" stop-color="#c16532"/><stop offset="1" stop-color="#54291c"/></linearGradient>
 <g id="wing" stroke="url(#horn)" stroke-width="1.6">
 <path fill="#231a18" d="M-19 58Q-64 21-98 21Q-142 15-164-72Q-136-24-100-17Q-139-50-132-103Q-105-44-64-26Q-43-17-33-1L-22 27Z"/>
 <path d="M-28 40Q-63 11-85 10Q-131 9-155-53M-32 27Q-57 1-82-3Q-107-10-123-37M-40 8Q-65-19-82-22Q-114-44-129-89M-64 29Q-119 25-149-14M-100-17-78-10-63 2-50 2M-29 49Q-51 29-62 30L-57 24-79 21"/>
 <path fill="url(#gold)" stroke="none" d="M-49 25Q-73 9-94 12Q-116 6-132-14L-107 4-68 10ZM-78-30Q-107-48-126-83Q-112-37-78-30"/>
 <path d="M-88 28q-9 14-6 31l-8-15 5-20m18 6 9 18-2-17m-39-14-17 15 5-22M-154-20l-33 3 25 8-8 6 30 5"/>
 </g></defs>
 <g transform="translate(277 126)">
 <ellipse rx="266" ry="187" fill="url(#glow)"/>
 <g stroke="#ea9b50" stroke-width="1" opacity=".57">
 ${[68,73,94,103,141,147,194].map(r=>`<circle r="${r}"/>`).join('')}
 ${seq(96,i=>`<path transform="rotate(${i*3.75})" d="M0 -95v-${i%4===0?14:5}"/>`)}
 ${seq(12,i=>`<path transform="rotate(${i*30})" d="M-4-112l4-10 4 10-4 6Z M0 -127v-16"/>`)}
 <path d="M-207 0 0-77 207 0 0 77ZM-234 0H234M0-122V110M-90 43 0-105 90 43ZM-90-43 0 105 90-43Z"/>
 </g>
 <use href="#wing"/><use href="#wing" transform="scale(-1,1)"/>
 <path fill="#2a1917" stroke="url(#gold)" stroke-width="2" d="M0-92 48-23 37 42 0 93-37 42-48-23Z"/>
 <path stroke="#b27241" d="M0-77 40-20 32 38 0 80-32 38-40-20Z"/>
 <path fill="url(#gold)" d="M0-65C22-24 2-26 17 0Q30-10 23-29C52 7 21 45 0 59Q22 27 0 5Q3 31-13 38C-50 6-17-29-20-36Q-21-12-9-8C-16-31 8-42 0-65Z"/>
 <path fill="#fff0bf" d="M-2-30Q-8-16 3-8L-2-15 6-28 0-42ZM9 19Q13 34 6 46L20 23 23 9 14 21Z"/>
 ${seq(80,i=>`<circle cx="${(i*107)%469-232}" cy="${(i*i*13+i*7)%240-120}" fill="#ffbc64" r="${.5+(i%7)*.16}" opacity="${.17+(i%6)*.12}"/>`)}
 </g></svg>`;
let state={done:{},spare:{},choice:{},rolls:{},extra:{},step:0,stage:0},mem=true;
const key='mikul-fire-v1';
try{const v=JSON.parse(localStorage.getItem(key));if(v?.done)state={...state,...v}}catch{mem=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{mem=false}}
const start=[
 ['boots','Сапоги','Beetlebite','60 жизни','30 холода','30 молнии','40 жизни, 24% холода, 24% молнии, 20% скорости','Сейчас 18% скорости и 18% холода. Даже запасной вариант даст 2% скорости, 6% холода и 24% молнии сверху. Перед заменой достань поддержки из Beetle Swarm. Само умение уйдёт вместе с сапогами.','25% скорости'],
 ['belt','Пояс · можно пропустить','Anarchy Twine','50 жизни','15 огня','15 молнии','Midnight Braid до 3 Ex. От 10% всех стихий, 30 маны. Сначала верни 28 жизни на других вещах, иначе оставь старый пояс.','Редкий за 25 Ex или дешевле даст от 22 жизни, 7% огня и 15% молнии сверх старого. При пустой выдаче оставь старый пояс. Запасной пояс нужен только при нехватке маны или сопротивлений. Сохрани минимум одно место под Grounding Charm.'],
 ['gloves','Перчатки','Mind Talons','75 жизни','32 огня','32 холода','40 жизни, 24% огня и 24% холода','Со старых перчаток уйдут 16% молнии вместе с руной и 4% хаоса. Сначала компенсируй молнию на сапогах или руной в нагруднике. Если есть выбор, бери с хаосом.'],
 ['ring','Первое кольцо','Beast Turn','60 жизни','25 огня','26 холода','30 жизни, 20% огня, 24% холода и 20% молнии','Сними Amethyst Ring. Потеряешь 4% огня и холода, 23% молнии и 8% хаоса. С запасным кольцом молния может снизиться на 3%. При равной цене выбери кольцо с хаосом. Второе пока оставь.','26 молнии'],
 ['ring2','Второе кольцо','Phoenix Knot','60 жизни','25 огня','26 холода','30 жизни, 20% огня, 24% холода и 20% молнии','Оставь Ruby Ring, если уже 75/75/75 без оберега. Иначе проверь, хватает ли огня — с запасным вариантом можно потерять 5% огня и 5 жизни. Уйдут 7 Dex, 50 маны, мана за убийство и 9% редкости. Ловкости останется 44, после смены шлема 32.','26 молнии'],
 ['flask','Флакон маны','Aged Transcendent Mana Flask','Ultimate Mana Flask','30% восстановления','без платы жизнью','Без требования к объёму восстановления','Старый флакон тратит жизнь в размере 15% восстановленной маны. Если уже выпал Ultimate без этого штрафа, не покупай. Избегай других штрафов к жизни и расходу зарядов.'],
 ['rattle','Скипетр на переход','Rift Song','Rattling Sceptre','+3 к уровню приспешников','145 Spirit','+2 вместо +3','Покупай только если урона мало. Текущий скипетр даёт 155 Spirit, 31 маны, немного холода к атакам союзников, крит, регенерацию и 8% стихий союзникам рядом. На такой же базе останутся бесплатные скелеты. Перед заменой проверь, что в G свободно хотя бы 11 Spirit. Если скоро берёшь Stoic, сэкономь 70 Ex.']
];
const late=[
 ['prism','Щит с 65 уровня','Carrion Call','Prism Guardian','15% всех стихий','50 Spirit','12% всех стихий вместо 15%','Нужен обычный Intricate Crest Shield. Требования — 50 Str и 50 Int. По сводке обычный щит стоит около 4,4 Chaos. Ищи от 12% всех стихий. Если на старом щите стоит руна холода, учти потерю 18%. Версию Runemastered пропусти. Получишь блок и Spirit. При снятии фокуса приспешники перестанут копировать твои резисты. Уйдут 25% увеличения их урона, 21% жизни и 22% регенерации твоей маны. Проверь ману мага.'],
 ['helm','Шлем с уровнями','Leer Cast','+2 к уровню приспешников','60 жизни','140 ES','70 ES вместо 140','При снятии Leer Cast уйдут 12 Dex, 6 Int, 41 жизни, 49 маны и 50% увеличения урона союзников рядом. Если носишь Goldrim, сначала компенсируй его сопротивления. Бери после шага 4 дерева. Без старого шлема и второго кольца останется 32 Dex и расчётно 140 Int. Проверь поддержку и требования до покупки.'],
 ['stoic','Основной скипетр','Rattling Sceptre','Stoic Sceptre','+4 к уровню приспешников','155 Spirit','+3 вместо +4','Даёт Discipline. Заранее поставь двух Skeletal Cleric, потому что бесплатные воины уйдут. Если уже есть +3 и хватает Spirit, запасной пропусти. За тот же бонус второй раз не плати. Проверь ману и армию в обоих комплектах.'],
 ['robe','Нагрудник последним','Enfolding Dawn','350 ES','30 Spirit','ур. ≤ 74','250 ES вместо 350','Только после щита и награды +40 Spirit. Сними старый мысленно — потеряешь до 70 базового Spirit и 12% всех стихий. На панели до замены нужно хотя бы 73 свободного Spirit и по 87% стихий до ограничения. Если в нём две Greater Rune из первого шага, перед снятием нужно 105% огня, 87% холода и 105% молнии. Можно заранее восполнить потерю на новой броне. Иначе оставь старый. Убрав Enfolding Dawn, вернёшь бонус от Int.']
];
// All numbers below compare the entire replacement slot with the level 62 snapshot.
const basics={
 boots:['Сапоги','Birth of Fury','Stone Greaves','33 ур. · 45 Str','Glacial','холода','20% скорости, от 40 жизни и 20% огня. С новой руной сохранятся 18% холода. Flamewalker не включай.'],
 gloves:['Перчатки','Nightscale','Pauascale Gloves','45 ур. · 56 Int','Storm','молнии','От 20% холода и 10 Int. С руной будет 18% молнии вместо 16%. Уйдут 12 жизни, 11 маны и 4% хаоса. Siren’s Scales оставь выключенным.'],
 helm:['Шлем','Goldrim','Felt Cap','10 ур. · 17 Dex','Storm','молнии','От 25% всех стихий. Если есть выбор, бери с 28% и выше. Без Leer Cast теряешь 12 Dex, 6 Int, 41 жизни, 49 маны и 50% увеличения урона союзников рядом. Проверь камни в G.'],
 prism:['Щит','Window to Paradise','Barricade Tower Shield','16 ур. · 25 Str','Glacial','холода','От 10% всех стихий и 60 маны. Spirit не добавляет. Вместо фокуса потеряешь его 60 ES, 22% регенерации маны и бонусы приспешникам. Если они часто гибнут, верни фокус.']
};
const backup={
 boots:['Сапоги за 5 Ex или свои','Перед сменой сапог вынь поддержки из Beetle Swarm. Холод на Beetlebite даёт руна, перенести её нельзя. На новых сапогах нужна другая. Молнии на Birth of Fury нет.','Оставь Beetlebite с 18% скорости и 18% холода. Не трогай руну. Находки сравнивай с этими двумя цифрами, молнию пока добери в нагруднике.','belt','Проверить пояс'],
 belt:['Оставь пояс и поставь руны','В Enfolding Dawn поставь Greater Desert Rune и Greater Storm Rune. Получишь по 18% огня и молнии. Сначала используй своё.','Сохрани Anarchy Twine с 28 жизни и 8% огня. Не повышай лимит. Перчатки и шлем тоже помогут со стихиями.','gloves','К перчаткам'],
 gloves:['Перчатки за 5 Ex или ещё 8% молнии','Nightscale не даёт огня. Если не хватает именно огня, сначала проверь нагрудник и сапоги.','Оставь Mind Talons. Если в них всё ещё Lesser Storm Rune на 10%, замена на Greater Storm Rune даст 18% вместо 10%. Старая руна пропадёт. Не трать новую, если скоро сменишь перчатки.','ring','К первому кольцу'],
 ring:['Две стихии вместо трёх','Облегчённый поиск до 15 Ex. От 30 жизни, 15% огня и 23% молнии. Холод не требуется. Бери, только если нужен огонь и без 4% холода останется хотя бы 75%. Уйдут и 8% хаоса.','Оставь Beast Turn. Оно сохраняет 23% молнии и 8% хаоса. Если проседает холод, сначала посмотри перчатки.','ring2','Ко второму кольцу'],
 ring2:['Сохрани 7 Dex или добери молнию','Только если не хватает молнии, а холода до ограничения уже 99% или больше. За 15 Ex ищем от 25% огня, 20% молнии и 35 жизни. Можно потерять все 24% холода, 7 Dex и 50 маны. Проверь требования.','Оставь Phoenix Knot с 25% огня и 24% холода. Оба исходных кольца можно носить со всем комплектом замен.','flask','К флакону'],
 flask:['Проверь продавца в городе','Подойдёт найденный или купленный у торговца Ultimate Mana Flask без расхода жизни. Если его нет, подойдёт и Transcendent Mana Flask с 50 уровня за 2 Ex или дешевле. Сравни объём со своими 479 за применение.','Пока носи старый и следи за жизнью. Вынь Rapid Casting II из Demon Magus, если он опустошает ману. Подбирай обычные флаконы без штрафа.','rattle','К скипетру'],
 rattle:['Сохрани Rift Song и 70 Ex','Лучше сразу оставить Rift Song с 155 Spirit и бесплатными воинами. Только если не хватает урона, до следующего этапа далеко и в G свободно хотя бы 30 Spirit, есть поиск до 20 Ex. База та же, от +2 и 130 Spirit.','Сохрани воинов и усиливай мага камнями. Если пришлось убрать спектра ради нового скипетра, верни старый. Не трать валюту второй раз на тот же бонус.','skills','Собрать умения'],
 prism:['Щит с 62-го или обычный Prism с 65-го','С 65-го ищи любой обычный Prism Guardian до 110 Ex. У него от 10% всех стихий и 50 Spirit. Если снимаешь Window с руной, пропадут её 18% холода. На новом щите нужна отдельная руна, если холода не хватает.','Оставь Carrion Call. Фокус сохраняет 25% увеличения урона и 21% жизни приспешников. Не прибавляй 50 Spirit и отложи нагрудник.','helm','К шлему'],
 helm:['Оставь урон или закрой стихии','Если защита уже в порядке, оставь Leer Cast до шлема с +2. Если защиты мало, временно выручит Goldrim. Сначала надень перчатки, затем проверь Dex и Int.','Сохрани нынешний шлем. Снимая Goldrim с руной, потеряешь минимум 25% огня, 25% холода и 43% молнии. Пересчитай по реальной вещи до оплаты.','stoic','К скипетру'],
 stoic:['Сохрани бесплатных воинов','Если пока нет +3, посмотри Rattling Sceptre с +3 и 155 Spirit до 130 Ex. Воины останутся, Discipline не будет. Если уже есть +3, копи на +4.','Продолжай со своим Rattling. Не убирай поддержки воинов и не рассчитывай на Discipline. Валюту оставь на следующую попытку.','robe','К нагруднику'],
 robe:['Когда выгоднее оставить броню','Если уже есть Prism Guardian, награда +40 Spirit и запас по стихиям, можно снизить порог до 180 ES при тех же 30 Spirit. До 65 Ex, на 70 ES ниже запасного поиска. Бери только при реальном приросте защиты.','Сохрани Enfolding Dawn. С ним остаются 100 Spirit, 12% всех стихий и обе руны, если они стоят. Без запаса Spirit и защиты эту покупку пропусти.','money','Проверить остаток']
};
const resDeltas={
 belt:{main:[7,0,15],spare:[2,10,10]},
 boots:{main:[0,12,30],spare:[0,6,24],alt:[20,-18,0],rune:[20,0,0]},
 gloves:{main:[32,32,-16],spare:[24,24,-16],alt:[0,20,-16],rune:[0,20,2]},
 ring:{main:[21,22,3],spare:[16,20,-3],alt:[11,-4,0],pair:[18,-4,-1]},
 ring2:{main:[0,2,26],spare:[-5,0,20],alt:[0,-24,20]},
 prism:{main:[15,15,15],spare:[12,12,12],ten:[10,10,10],alt:[10,10,10],rune:[10,28,10]},
 helm:{alt:[25,25,25],rune:[25,25,43]}
};
const linkKey=id=>id==='ring2'?'ring':id;
const cost=id=>guide.links[linkKey(id)][0];
const isTemporary=(id,mode)=>['helm','prism'].includes(id)&&['alt','rune'].includes(mode);
function worn(id){return state.done[id]?(state.choice[id]||(state.spare[id]?'spare':'main')):'old'}
function tradeButton(key,label){
 const [limit,url]=guide.alternates[key];
 return `<a href="${url}" class="alt extraLink" target="_blank" rel="noopener noreferrer nofollow">${label} · до ${limit} Ex ${icon('ext')}</a>`
}
function helper(id){
 const [slot,name,base,req,rune,element,desc]=basics[id];
 return `<div class="basic">
 <div class="nameplate"><b>${slot} · ${name}</b><small>${req}</small></div>
 <small>${base}</small><p>${desc}</p>
 <div class="stats"><span class="${rune==='Storm'?'yellow':'blue'}">Greater ${rune} Rune · +18% ${element}</span></div>
 ${tradeButton(id,name)}</div>`
}
const alternativeTitle={
 boots:'Birth of Fury с руной',gloves:'Nightscale с руной',helm:'Goldrim с руной',
 prism:'Window to Paradise с руной',ring:'Кольцо за 15 Ex',ring2:'Кольцо за 15 Ex'
};
function emptySearch(id){
 const [title,info,keep,next,action]=backup[id];
 const extras={ring:'15% огня + 23% молнии',ring2:'25% огня + 20% молнии',flask:'Transcendent',rattle:'Rattling · 130 Spirit',stoic:'Rattling · +3',robe:'Броня · 180 ES'};
 const advance=['money','skills'].includes(next)?next:'slot-'+next;
 return `<details class="fallback" id="help-${id}"><summary><span>Обе ссылки пустые?<small>${title}</small></span></summary><div class="inside">
 <p>${info}</p>
 ${id==='prism'?tradeButton('prism10','Prism · от 10%'):''}
 ${basics[id]?helper(id):extras[id]?tradeButton(id,extras[id]):'<a href="#runes">Как поставить две руны →</a>'}
 ${alternativeTitle[id]?`<div class="preview" data-preview="${id}"></div>`:''}
 <div class="keep"><b>Можно ничего не покупать</b><p>${keep}</p></div>
 ${id==='boots'||id==='ring'?'<a class="oldBootLink" href="#oldBoots">Как закрыть стихии со старыми сапогами →</a>':''}
 ${id==='gloves'?'<label class="bonus"><input type="checkbox" data-extra="oldStorm"> В старых Mind Talons уже стоит Greater Storm Rune</label>':''}
 <div class="directions"><a href="#${advance}">${action} →</a><a href="#backup">Комплект до 50 Ex</a></div>
 </div></details>`
}
function picker(id,label){
 const choices={old:'Оставил старое',main:'Основной вариант',spare:'Запасной вариант'};
 if(id==='belt')Object.assign(choices,{main:'Редкий пояс',spare:'Midnight Braid'});
 if(id==='prism')Object.assign(choices,{old:'Фокус Carrion Call',main:'Prism · от 15%',spare:'Prism · от 12%',ten:'Prism · от 10%'});
 if(id==='helm')Object.assign(choices,{old:'Шлем Leer Cast',main:'Шлем +2 · 140 ES',spare:'Шлем +2 · 70 ES'});
 if(basics[id]){
  const [slot,name,base,req,rune,element]=basics[id];
  choices.alt=name+' без руны';
  choices.rune=name+' +18% '+element
 }else if(id!=='belt'){
  choices.alt={ring:'Огонь 15% + молния 23%',ring2:'Огонь 25% + молния 20%',flask:'Без штрафа к жизни',rattle:'Rattling · 130 Spirit',stoic:'Rattling · +3',robe:'Броня · 180 ES'}[id]
 }
 if(id==='ring')choices.pair='Огонь 22% + молния 22%';
 return `<label class="equipped">Надето <select data-worn="${id}" aria-label="${label} · надето">${Object.entries(choices).map(([v,name])=>`<option value="${v}">${name}</option>`).join('')}</select></label>`
}
const complete=id=>state.done[id]&&!isTemporary(id,worn(id))&&!(id==='stoic'&&worn(id)==='alt');
const count=items=>items.filter(([id])=>complete(id)).length;
function card(row,i){
 const [id,label,old,v1,v2,v3,soft,note,v4]=row;
 const [max,url,spare]=guide.links[linkKey(id)];
 const a=(href,cls,txt,limit=max)=>`<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer nofollow" aria-label="${label} · ${txt}, до ${limit} Ex, новая вкладка">${txt} ${icon('ext')}</a>`;
 const chips=[v1,v2,v3,v4].filter(Boolean).map(x=>x.replace(/^(\d+) (огня|холода|молнии)$/, '+$1% $2')).map(x=>`<span class="${x.endsWith('огня')?'red':x.endsWith('холода')?'blue':x.endsWith('молнии')?'yellow':''}">${x}</span>`).join('');
 return `<article class="item" id="slot-${id}" tabindex="-1" data-row="${id}"><div class="itemtop"><span class="itemicon">${icon(linkKey(id))}</span><div><h3>${i+1}. ${label}</h3><small>Вместо ${old}</small></div><strong class="cost">до ${max} Ex</strong></div>
 <div class="stats">${chips}</div>
 <p>${note}</p>
 <div class="actions">${a(url,'cta',id==='belt'?'Редкий · до 25 Ex':'На трейд')}${a(spare,'alt',id==='belt'?'Midnight Braid · до 3 Ex':'Если пусто',id==='belt'?3:max)}</div>
 <small>Запасной поиск · ${soft}</small>
 ${emptySearch(id)}
 ${picker(id,label)}
 ${id==='prism'?'<div id="prismRune" hidden><label class="bonus"><input type="checkbox" data-extra="prismCold"> На Prism Guardian есть отдельная Greater Glacial Rune +18%</label></div>':''}
 ${resDeltas[id]||id==='robe'?`<div class="readback" data-after="${id}"></div>`:''}
 </article>`
}
function pct(i,override={}){
 const use=id=>override[id]??worn(id);
 let x=[-1,8,1][i]+(state.extra.tattoos?5:0);
 for(const [id,ds] of Object.entries(resDeltas))x+=ds[use(id)]?.[i]??0;
 for(const [id,min] of [['helm',25],['prism',10]]){
  if(isTemporary(id,use(id)))x+=Math.min(min===25?35:15,Math.max(min,Number(state.rolls[id])||min))-min;
 }
 if(use('robe')!=='old')x-=12;
 else if(state.extra.runes&&i!==1)x+=18;
 if(use('gloves')==='old'&&i===2&&state.extra.oldStorm)x+=8;
 if(['main','spare','ten'].includes(use('prism'))&&i===1&&state.extra.prismCold)x+=18;
 return x
}
function numbers(override){
 const values=[0,1,2].map(i=>pct(i,override));
 const str=values.map((v,i)=>`<span>${['Огонь','Холод','Молния'][i]} <b>${v}%</b></span>`).join('');
 return `<div class="totals">${str}</div>`
}
function showKit(){
 $('#oldRing').innerHTML=tradeButton('noBoots','Огонь и молния от 22%')+picker('ring','Старые сапоги · первое кольцо');
 for(const el of $$('[data-roll]')){
  const min=el.dataset.roll==='helm'?25:10;
  el.innerHTML=seq(min===25?11:6,i=>`<option value="${min+i}">${min+i}%</option>`);
  el.value=String(state.rolls[el.dataset.roll]||min)
 }
 $('#kitList').innerHTML=Object.entries(basics).map(([id,[slot]])=>`<div class="kitEntry">${helper(id)}${picker(id,'Комплект · '+slot)}</div>`).join('');
}
function updateEquipment(){
 $$('[data-worn]').forEach(el=>{
  const id=el.dataset.worn;
  el.value=worn(id);
  const card=el.closest('.item,.kitEntry,#oldRing');
  card.classList.toggle('done',el.value!=='old')
 });
 for(const el of $$('[data-extra]'))el.checked=!!state.extra[el.dataset.extra];
 $('#prismRune').hidden=!['main','spare','ten'].includes(worn('prism'));
 $$('[data-after]').forEach(el=>{
  const id=el.dataset.after,m=worn(id);
  const before=m==='old';
  let tip='';
  if(id==='gloves'&&state.extra.oldStorm)tip=before?'В Mind Talons учтено ещё 8% молнии.':'Руна из Mind Talons больше не учитывается.';
  if(isTemporary(id,m))tip='Временная замена. Оставь деньги на второй этап.';
  if(id==='robe'&&!before)tip='Старые 12% и руны сняты. Новые бонусы проверь в C.';
  el.innerHTML=`<small>${before?'Сейчас':'С учётом замены'} · без оберега</small>${numbers()}${tip?`<small>${tip}</small>`:''}`
 });
 for(const el of $$('[data-preview]')){
  const id=el.dataset.preview;
  const mode=basics[id]?'rune':'alt';
  const title=worn(id)===mode?'Надето':'Если выбрать';
  el.innerHTML=`<small>${title} · ${alternativeTitle[id]}</small>${numbers({[id]:mode})}`
 }
 const offer={boots:'rune',gloves:'rune',helm:'rune',prism:'rune'};
 const missing=[];
 if(state.done.robe)missing.push('Старая броня снята. Её бонус и руны исключены.');
 else if(!state.extra.runes)missing.push('Пока без двух рун в нагруднике.');
 if(!state.extra.tattoos)missing.push('Пока без татуировок.');
 const reminder=missing.length?`<p class="pendingGear">${missing.join(' ')} <a href="#kitPrep">Сверить отметки ↑</a></p>`:'';
 $('#oldForecast').innerHTML=`<b>Со старыми сапогами и новым кольцом 22 / 22</b>${numbers({...offer,boots:'old',ring:'pair'})}<small>Примерка с тремя остальными заменами, выбранными поясом, вторым кольцом, бронёй и наградами.</small>${reminder}`;
 $('#kitForecast').innerHTML=`<b>Если надеть эти четыре вещи с рунами</b>${numbers(offer)}<small>Учитывает выбранные кольца, пояс, броню и татуировки. Примерка не меняет отметки.</small>${reminder}`;
 $('#kitCurrent').innerHTML=`<b>Сейчас по твоим отметкам</b>${numbers()}<small>${[0,1,2].every(i=>pct(i)>=75)?'По расчёту хватает. Сверь C без оберега.':'До цели в 75% ещё есть недобор. Сверь C перед картой.'} ${mem?'':'Отметки сохраняются только до перезагрузки.'}</small>`;
}
function meter(rows,title,total){
 const n=count(rows), pending=rows.reduce((a,[id])=>a+(complete(id)?0:cost(id)),0);
 return `<div class="box progress"><div class="tally"><b>${title}</b><strong data-counter>${n} из ${rows.length}</strong></div>
 <div class="bar"><div style="width:${n*100/rows.length}%"></div></div>
 <p>Оставшиеся поиски <b>до ${pending} Ex</b></p><small>Основной список · ${total} Ex. Необязательные покупки можно пропустить. Это сумма лимитов, а не остаток кошелька.</small></div>`
}
function update(){
 updateEquipment();
 const res=['Огонь','Холод','Молния'].map((l,i)=>`<div class="res"><span>${l}</span><b>${pct(i)}%</b><div class="bar"><div style="width:${Math.min(100,Math.max(0,pct(i)*100/75))}%"></div></div></div>`).join('');
 $('#nowSide').innerHTML=`<div class="box defence"><p class="eyebrow">Оценка на картах</p><h3>Стихии без оберега</h3><div class="resgrid">${res}</div>
 <p aria-live="polite">${[0,1,2].every(i=>pct(i)>=75)?'<strong>По расчёту все стихии закрыты.</strong> Проверь в C.':'До 75% не хватает<br><strong>'+['огонь','холод','молния'].map((name,i)=>pct(i)<75?name+' '+(75-pct(i))+'%':'').filter(Boolean).join(' · ')+'</strong>'}</p>
 <p>${state.done.robe?'Нагрудник заменён, его 12% и руны исключены.':state.extra.runes?'Две руны учтены.':'Две руны пока не учтены.'} ${state.extra.tattoos?'Татуировки учтены.':'Татуировки пока не учтены.'} ${state.done.prism?(isTemporary('prism',worn('prism'))?'Window учтён без прибавки Spirit.':'Prism учтён.'):''}</p>
 <p>${state.done.belt?(state.spare.belt?'Midnight Braid учтён по 10%.':'Редкий пояс учтён по 15% огня и молнии.'):'В расчёте старый пояс.'}</p>
 ${[0,1,2].every(i=>pct(i)>=75)?'<p><strong>Другие покупки ради стихий пока можно пропустить.</strong></p>':''}
 ${state.done.ring&&state.done.gloves?'<p class="caution">Без дополнительных свойств сопротивление хаосу падает до 0%. Проверь C.</p>':''}
 <details><summary>Как посчитано</summary><div class="inside"><p>В профиле 9 / 18 / 36% при штрафе −50%. Из молнии вычтено 25% от временного Topaz Charm. Для запаса заложено ещё −10% к каждой стихии на картах.</p>
 <p>Индикаторы показывают минимумы по отмеченным заменам, включая потери старых вещей. Учитываются отмеченные руны, татуировки, замены из комплекта и щит из раздела «74–78». Значения выше 75% показывают запас до ограничения. Для новой брони сопротивления считаются нулевыми. Не отмечай пропущенную замену как надетую, если сверяешь расчёт. В игре верь панели C без временных эффектов. Хаос может упасть с 12% до 0%. Добирай на свободных свойствах.</p></div></details></div>
 ${meter(start,'Первая закупка',245)}<div class="box hint"><b>Проверь перед оплатой</b><p>Instant Buyout · Открывай ссылки вручную. Цены — потолки в Exalted Orb Equivalent. Наличие лотов не проверено.</p><p>Осмотри требования и сравни C и G в обоих Weapon Sets. Во втором на снимке нет оружия. Держи армию на I и не переключайся на пустой II. Проверь привязку при смене скипетра.</p><a href="#money">Что продать в сундуке →</a></div>`;
 $('#lateSide').innerHTML=meter(late,'Вторая закупка',800)+`<div class="box"><p class="eyebrow">Запас · 3 Divine</p><h3>≈ 1 037 Ex</h3><p class="tally"><span>Вещи</span><b>800 Ex</b></p><p class="tally"><span>Пятое гнездо</span><b>120 Ex</b></p><p class="tally"><span>Резерв</span><strong>≈ 117 Ex</strong></p><p>Сначала щит и шлем. Если хватает на всё, купи один Perfect Jeweller’s Orb для проверенного Vaal Guard с четырьмя гнёздами. Ориентир около 112 Ex. Дороже 120 Ex или пусто — играй с четырьмя гнёздами.</p></div>
 <div class="box"><b>Стихии с выбранными вещами</b>${numbers()}<p>Цель — не меньше 75% каждой стихии. Временные щит и шлем не закрывают покупки на 74–78.</p><a href="#backup">Посмотреть замены →</a></div>
 <div class="box"><b>Проверка после каждой замены</b><p>На панели C проверь 75% каждой стихии. В G проверь мага, гончую и число спектров. Не продавай старую вещь, пока новая сборка не работает. Все ссылки — поиск с лимитом, без проверки наличия.</p></div>`;
}
showKit();
$('#startItems').innerHTML=start.map(card).join('');
$('#lateItems').innerHTML=late.map(card).join('');
document.addEventListener('change',e=>{
 const el=e.target,{worn:id,extra,roll}=el.dataset;
 if(id){
  state.done[id]=el.value!=='old';state.spare[id]=el.value==='spare';state.choice[id]=el.value;
  if(id==='prism'&&!['main','spare','ten'].includes(el.value))state.extra.prismCold=false;
 }else if(extra)state.extra[extra]=el.checked;
 else if(roll)state.rolls[roll]=Number(el.value);
 else return;
 save();update()
});
update();
const sets=[
 ['Demon Magus','Fireball|Living Bomb|Firestorm','Fireball|Living Bomb|Firestorm|Rapid Casting II','Living Bomb|Fireball|Firestorm|Rapid Casting II|Loyalty','От восхождения. Первые три — активные заклинания. Заполняй только открытые гнёзда.'],
 ['Summon Infernal Hound','Fire Exposure|Searing Flame III|Fire Attunement','Fire Exposure|Searing Flame III|Ignite III|Feeding Frenzy II','Ignite III|Searing Flame III|Fire Exposure|Feeding Frenzy II|Fire Attunement','Уже есть нужные три поддержки. Когда появится четвёртое гнездо, добавь Ignite III. Fire Attunement можешь оставить до перехода.'],
 ['Bind Spectre','Multishot II|Elemental Armament II|Feeding Frenzy II|Heft','Multishot II|Elemental Armament II|Feeding Frenzy II|Heft|Rapid Attacks II','Multishot II|Elemental Armament II|Feeding Frenzy II|Heft|Rapid Attacks II','Vaal Guard из Utzaal. Если нет Heft, поставь Rapid Attacks II из снайпера. Пятый камень только после Perfect Jeweller’s Orb.'],
 ['Raging Spirits','Prolonged Duration II|Feeding Frenzy II|Elemental Armament II|Rapid Attacks II','Prolonged Duration II|Feeding Frenzy II|Elemental Armament II|Rapid Attacks II','Prolonged Duration II|Feeding Frenzy II|Elemental Armament II|Rapid Attacks II|Fire Attunement','Отдельный переключатель за 30 Spirit. Продление забери из Dark Effigy. Проверь, что появляются огненные черепа.'],
 ['Ravenous Swarm','Brutality II|Armour Demolisher II|Rapid Attacks II','Brutality II|Armour Demolisher II|Rapid Attacks II|Rage III','Brutality II|Armour Demolisher II|Rapid Attacks II|Rage III|Heft','Замени Deadly Poison II, Electrocute и Corrosion. Оставь одну рабочую версию от амулета. В выгрузке рой указан дважды. Отдельный камень 18-го уровня требует 78-й уровень и 137 Int, сейчас у тебя 116 Int.'],
 ['Blasphemy','Elemental Weakness|Magnified Area II|Ritualistic Curse','Elemental Weakness|Magnified Area II|Ritualistic Curse','Elemental Weakness|Vulnerability|Magnified Area II|Ritualistic Curse|Heightened Curse','Проклятия — Skill Gems. Vulnerability добавь только после Whispers of Doom и проверки свободного Spirit. Иначе оставь одно.'],
 ['Skeletal Cleric','Last Gasp|Rapid Casting II|Meat Shield II','Last Gasp|Rapid Casting II|Meat Shield II|Elemental Army','Last Gasp|Rapid Casting II|Meat Shield II|Elemental Army|Minion Mastery','Начни с одного. Перед сменой скипетра вызови второго. Переставь Meat Shield II с воинов скипетра, Last Gasp со снайпера и Elemental Army с подношения.'],
 ['Pain Offering','Prolonged Duration II|Magnified Area II|Meat Shield II','Prolonged Duration II|Magnified Area II|Meat Shield II','Prolonged Duration II|Magnified Area II|Meat Shield II|Danse Macabre|Minion Mastery','Два первых уже стоят. Пока нет Meat Shield II, оставь Elemental Army. Danse Macabre требует второго скелета для бонуса. С тремя клириками один останется лечить.'],
 ['Discipline','','','','Аура от Stoic Sceptre. Появится при смене оружия. Отдельный камень покупать не нужно.']
];
const tiers=[
 ['Fire Attunement','Last Gasp','Elemental Army'],
 ['Elemental Armament II','Loyalty','Multishot II','Brutality II','Danse Macabre'],
 ['Armour Demolisher II','Meat Shield II','Prolonged Duration II','Magnified Area II','Ritualistic Curse'],
 ['Fire Exposure','Rapid Casting II','Rapid Attacks II','Feeding Frenzy II','Searing Flame III'],
 ['Ignite III','Rage III','Heft','Heightened Curse','Minion Mastery']
];
const red=['Ignite III','Searing Flame III','Fire Exposure','Fire Attunement','Elemental Armament II','Heft','Prolonged Duration II','Brutality II','Armour Demolisher II','Rage III','Meat Shield II'];
const active=['Elemental Weakness','Vulnerability','Fireball','Living Bomb','Firestorm'];
const gemType=x=>active.includes(x)?'spell':red.includes(x)?'str':['Multishot II','Rapid Attacks II'].includes(x)?'dex':'int';
function showGems(i){
 state.stage=i;save();
 $$('#gemSwitch button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.set===i)));
 let copies=new Map(),used={str:0,dex:0,int:0};
 $('#gems').innerHTML=sets.map(([name,...s],n)=>{
 let gs=s[i]?s[i].split('|'):[];
 let list=gs.map((x,j)=>{let tp=gemType(x);if(tp!=='spell'){used[tp]+=5;copies.set(x,(copies.get(x)||0)+1)}return `<span class="gem ${tp}"><b>${j+1}</b> ${x}</span>`}).join('');
 return `<article class="skill"><h3>${name}${n===2?'<small>Vaal Guard</small>':''}</h3>${list?'<div class="stats">'+list+'</div>':''}<p>${s[3]}</p></article>`
 }).join('');
 $('#cutList').innerHTML=tiers.map((names,t)=>{const pack=names.filter(x=>copies.has(x)).map(x=>x+(copies.get(x)>1?' ×'+copies.get(x):''));return pack.length?`<p><b>${['I','II','III','IV','V'][t]}</b> · ${pack.join(', ')}</p>`:''}).join('');
 $('#gemTip').innerHTML=[ 'При 62 Str хватит на 12 красных поддержек. Сними их с отключённых умений и переставь на новые.','Сначала возьми +5 Str на шаге 4. У мага и гончей по 4 гнезда, у спектра пятое по желанию.','Полная цель AaronActionRPG. Не пытайся собрать все пятые гнёзда на 78-м.'][i]+`<br><b>Поддержки · ${used.str} Str / ${used.dex} Dex / ${used.int} Int</b>${i===2?' · Проверь лимит в G.':''}<br><span class="legend">Золотая рамка — активный камень. Остальные — поддержки.</span>`;
}
$$('#gemSwitch button').forEach(b=>b.onclick=()=>showGems(+b.dataset.set));
showGems(state.stage);
function num(id,title,value,max,unit=''){
 return `<label class="field" for="${id}"><span>${title}</span><input type="number" min="0" max="${max}" id="${id}" value="${value}" inputmode="numeric" aria-label="${title} ${unit}"></label>`
}
const read=(id,min=0)=>{let e=$('#'+id);return Math.max(min,Math.min(+e.max,Math.floor(Number(e.value)||0)))};
$('#spirit').innerHTML=`<p class="eyebrow">Расчёт армии</p><h3>Сколько Vaal Guard</h3><p>Включи духов, рой, клириков и ауру. До добавления спектров впиши свободный Spirit из G и цену одной копии.</p>
${num('free','Свободно',166,2000)}${num('guard','За одного',32,500)}<div id="spiritResult" aria-live="polite"></div>
<details><summary>Откуда пример 166</summary><div class="inside"><p>Пример без скидок при 328 Spirit. Духи и рой по 30, одно проклятие 60, два клирика по 21. Остаётся 166. У автора один Vaal Guard стоит 32. Твои значения зависят от уровня камня и эффективности резервации.</p><p>Если не хватает, сначала убери второе проклятие или перейди на ручное. Уменьши число спектров по одному. Не оставляй Pain Offering без скелета.</p></div></details>`;
function army(){let free=read('free'),c=read('guard');$('#spiritResult').innerHTML=c?`<strong>${Math.floor(free/c)} шт.</strong> · останется ${free%c} Spirit`:'Укажи цену одной копии.'}
$$('#spirit input').forEach(e=>e.oninput=army);army();
const groups=[
 ['Gravedigger','Справа от старта, возле Necrotised Flesh. Первым возьми Minion Revive Speed. Затем Gravedigger.','Приспешники быстрее оживают. Ты восстанавливаешь 2% жизни при возрождении приспешника.'],
 ['Minion Attack and Cast Speed','Слева от центра продолжи короткую ветку из двух Minion Damage. Возьми оба узла скорости по 5%.','Суммарно +10% к скорости атак и сотворения чар приспешников.'],
 ['Pure Energy','На дороге над стартом выбери +5 Int. Иди вниз через малый узел порогов от ES, Dampening Shield и второй малый узел к Pure Energy.','В сумме +15 Int и 58% увеличения энергетического щита.'],
 ['Whispers of Doom','От верхнего левого конца взятой ветки двигайся вправо в сторону Whispers of Doom. Возьми +5 Str, затем три раза +5 Int. Сам ключ пока оставь.','Будет 67 Str и около 146 Int в прежнем шлеме. После смены останется 140 Int.'],
 ['Expendable Army','На крайней левой ветке — Minion Damage, затем Minion Damage and Duration и Expendable Army.','Дольше живут временные приспешники, их лимит вырастает на два.'],
 ['Whispers of Doom','От последней характеристики шага 4 перейди на сам ключ. Если нет места под второе проклятие, сначала выполни шаг 7.','Включай Vulnerability вторым только при запасе Spirit. Ключ позволяет наложить ещё одно проклятие, но удваивает задержку активации.'],
 ['Vile Mending','От развилки над шагом 2 двигайся вправо. Три раза +5 Str, затем +5 Int. Вниз два малых узла жизни и сопротивления хаосу, потом Vile Mending.','Прибавит 15 Str для полного набора поддержек. Приспешники получат жизнь, сопротивление хаосу и регенерацию.']
];
const route=guide.steps.flat();
function range(i){let a=route.indexOf(guide.steps[i][0])+1,b=a+guide.steps[i].length-1;return a===b?String(a):a+'–'+b}
const mapPoint=(id)=>guide.points[id];
const nodes=Object.keys(guide.points).map(Number);
function mapSvg(i,overview){
 const part=guide.steps[i],anchor=guide.anchors[i],sel=overview?nodes:[anchor,...part];
 let xs=sel.map(j=>mapPoint(j)[0]),ys=sel.map(j=>mapPoint(j)[1]);
 let x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
 let scale=Math.min(448/Math.max(w,1),285/Math.max(h,1),.56);
 // Give the step numbers room in the close-up. The full tree keeps the exact coordinates.
 const spread=overview?{}:i===2?{39037:[9,-16],517:[11,-8],9642:[8,5],14666:[-22,24]}:i===6?{56956:[-15,-4],54632:[0,16],36507:[8,-4]}:{};
 let pos=id=>{let [px,py]=mapPoint(id),[dx,dy]=spread[id]||[0,0];return [(260+(px-x-w/2)*scale+dx).toFixed(1),(173+(py-y-h/2)*scale+dy).toFixed(1)]};
 let idx=j=>route.indexOf(j),first=idx(part[0]);
 let old=j=>idx(j)<first,here=j=>part.includes(j);
 let path=(a,b,c,d)=>`<path stroke="${c}" stroke-width="${d}" d="M${pos(a).join(' ')} L${pos(b).join(' ')}"/>`;
 let lines=guide.edges.map(([a,b])=>path(a,b,old(a)&&old(b)?'#658087':'#373e4a',overview?2:4)).join('');
 let overlay=part.map((id,n)=>path(n?part[n-1]:anchor,id,'#ffb25d',overview?4:6)).join('');
 function point(id){
  let [px,py]=pos(id),focus=here(id),start=anchor===id;
  let colour=focus?'#ffb45e':start?'#99f7e5':old(id)?'#88a9ae':'#414755';
  let r=overview?(focus?6:start?5:mapPoint(id)[3]?4.5:2.7):focus?19:start?11:mapPoint(id)[3]?10:6;
  let title=mapPoint(id)[2];
  return `<g transform="translate(${px} ${py})"><title>${title}</title>${(start||focus)&&!overview?`<circle r="${r+5}" fill="none" stroke="${colour}" opacity=".64" stroke-width="2"/>`:''}<circle r="${r}" fill="${colour}" stroke="#181c23" stroke-width="${overview?0.6:2}"/>${focus&&!overview?`<text y="7" font-size="21" font-weight="800" text-anchor="middle" fill="#20130b">${idx(id)+1}</text>`:''}</g>`
 }
 return `<svg viewBox="0 0 520 346" role="img" aria-label="${overview?'Вся ветка':'Шаг '+(i+1)}. Очки ${range(i)}. ${groups[i][0]}">${lines+overlay+nodes.filter(id=>!here(id)&&id!==anchor).map(point).join('')+point(anchor)+part.map(point).join('')}</svg>`
}
let overview=false;
function step(i){
 state.step=i;save();
 $$('#steps button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 $('#map').innerHTML=mapSvg(i,overview);
 $('#maptext').innerHTML=`<div class="mapLegend"><span>● Отсюда</span><span>● Взять</span><button id="zoom">${overview?'Приблизить':'Вся ветка'}</button></div>
 <h3>${range(i)} · ${groups[i][0]}</h3><p>${groups[i][1]}</p><p class="muted">${groups[i][2]}</p>
 <div class="actions"><button class="alt" id="prev" ${i===0?'disabled':''}>← Назад</button><button id="next" class="cta" ${i===6?'disabled':''}>Дальше →</button></div>`;
 $('#prev').onclick=()=>{overview=false;step(i-1);$('#prev').focus({preventScroll:true});$('#mapcard').scrollIntoView({block:'start'})};
 $('#next').onclick=()=>{overview=false;step(i+1);$('#next').focus({preventScroll:true});$('#mapcard').scrollIntoView({block:'start'})};
 $('#zoom').onclick=()=>{overview=!overview;step(i);$('#zoom').focus({preventScroll:true})};
}
$('#steps').innerHTML='<p class="eyebrow">Вводи название в поиск дерева</p>'+groups.map(([name],i)=>(i===5?'<p class="eyebrow">Если нашлись ещё очки</p>':'')+`<button data-step="${i}"><strong>${range(i)}</strong> ${name}${i===3?' · путь':''}${i===5?' · ключ':''}</button>`).join('');
$$('[data-step]').forEach((b,i)=>b.onclick=()=>{overview=false;step(i);$('#mapcard').scrollIntoView({block:'start'})});step(state.step);
$('#wallet').innerHTML=`<h3>Сколько ещё копить</h3><p>Введи, что осталось <b>после</b> старта. Расчёт по курсу на 28 декабря, без учёта комиссии золотом.</p>
<div class="fields">${num('div','Divine',3,10000)}${num('chaos','Chaos',0,100000)}${num('ex','Exalted',0,1000000)}</div><div id="walletResult" aria-live="polite"></div>`;
function wallet(){
 let funds=Math.round(345.781*read('div')+17.002*read('chaos')+read('ex')),goal=1037;
 $('#walletResult').innerHTML=`<strong>≈ ${funds} Ex</strong> · ${funds>=goal?'На всю вторую закупку и резерв хватает.':'До цели в 3 Divine ещё ≈ '+(goal-funds)+' Ex.'}`
}
$$('#wallet input').forEach(e=>e.oninput=wallet);wallet();
const eco='https://poe.ninja/poe2/economy/conquerorsofwraeclast/';
$('#sources').innerHTML=`<p>28 декабря 2026, 14:45 по Киеву. 1 Divine ≈ 345,78 Exalted ≈ 20,34 Chaos. 1 Chaos ≈ 17 Exalted. В ссылках указан максимум в эквиваленте Exalted, валюта лота может отличаться. Открывай сам и проверь цену перед оплатой.</p>
<p>По сводке poe.ninja на 14:45 обычные Birth of Fury, Nightscale и Window to Paradise стоили примерно по 1 Ex, Goldrim — около 14,5 Ex. Greater Desert и Glacial — по 0,7 Ex, Storm — 0,89 Ex, Artificer’s Orb — 0,78 Ex за штуку. Это ориентиры по лиге без проверки конкретной версии лота.</p>
<p>На 14:13 по Киеву по сводке poe.ninja для Midnight Braid на базе Linen Belt ориентир около 1 Ex по всем вариантам. Это не число доступных сейчас лотов. Для редких вещей заданы пределы расходов. Это не оценка конкретных лотов. Сводки уникальных предметов не учитывают точные свойства. Снимок 62-го уровня около 13:13 по Киеву. При проверке в 14:39 обе отметки poe.ninja (Last fetched from API и changes detected) показывали «1 час назад». Доступен только Live, кнопки обновления нет. Импорт файлов и работа сборки в игре не проверены.</p><div class="references">${[
 ['Руны · эффекты','https://poe2db.tw/us/Rune'],['Кольца','https://poe2db.tw/us/Rings'],['Гнёзда','https://poe2db.tw/us/Artificers_Orb'],['Цены брони',eco+'unique-armours'],...['Stone Greaves','Pauascale Gloves','Felt Cap','Barricade Tower Shield','Intricate Crest Shield'].map(n=>[n,'https://poe2db.tw/us/'+n.replaceAll(' ','_')]),['Руны · цены',eco+'runes'],['Midnight Braid',eco+'unique-accessories/midnight-braid-linen-belt'],['Валюта',eco+'currency'],['Камни',eco+'uncut-gems'],['Обычный Prism Guardian',eco+'unique-armours/prism-guardian-intricate-crest-shield'],['Самоцветы',eco+'unique-jewels'],['Материалы','https://poe2economy.com/economy/conquerors-of-wraeclast/forgemarks/'],
 ['Прокачка AaronActionRPG','https://mobalytics.gg/poe-2/builds/aaron-action-rpg-minion-infernalist-levelling'],['Награды кампании','https://aelegionbuilds.com/tools/permanent-buffs/'],['Дерево PoB 1.0','https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/dev/src/TreeData/1_0'],['Build Planner · GGG','https://www.pathofexile.com/developer/docs/game#build-planner'],...['Demon Magus','Raging Spirits','Vaal Guard','Blasphemy','Prism Guardian','Topaz Charm','Skeletal Cleric','Pain Offering'].map(n=>[n,'https://poe2db.tw/us/'+n.replaceAll(' ','_')])
].map(([n,u])=>`<a target="_blank" rel="noreferrer" href="${u}">${n} ↗</a>`).join('')}</div>`;
function view(jump){
 const id=location.hash.slice(1);
 const card=[...start,...late].find(([key])=>id==='slot-'+key||id==='help-'+key);
 const detail=['backup','runes','rewards','oldBoots','kitPrep','kitList'].includes(id)||!!card;
 const section=card&&late.includes(card)?'later':['skills','tree','later','money'].includes(id)?id:'now';
 $$('main>section').forEach(p=>p.hidden=p.id!==section);
 $$('#nav a').forEach(a=>{if(a.hash==='#'+section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(detail){
  if(['oldBoots','kitPrep','kitList'].includes(id))$('#backup').open=true;
  const target=document.getElementById(id);
  if(target.tagName==='DETAILS')target.open=true;
  const focus=target.querySelector(':scope > summary')||target;
  focus.focus({preventScroll:true});
  target.scrollIntoView({block:'start'})
 }else if(jump){
  $('#guide').focus({preventScroll:true});scrollTo(0,Math.max(0,$('header').offsetHeight-3))
 }
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(link&&link.hash===location.hash&&link.hash!=='#guide'&&!e.ctrlKey&&!e.shiftKey&&!e.metaKey&&!e.altKey){
  e.preventDefault();view(true)
 }
});
$$('[data-jump]').forEach(button=>button.onclick=()=>{const target=$('#'+button.dataset.jump);target.focus({preventScroll:true});target.scrollIntoView({block:'start'})});
$('#seeSources').onclick=()=>{document.querySelector('#sources').parentElement.open=true;requestAnimationFrame(()=>requestAnimationFrame(()=>$('#sources').scrollIntoView({block:'center'})))};
window.addEventListener('hashchange',()=>view(true));
if(/^#(help-|slot-|backup$|oldBoots$|rewards$|runes$|kitPrep$|kitList$)/.test(location.hash)){
 history.scrollRestoration='manual';
 window.addEventListener('pageshow',()=>view(true),{once:true})
}
view(!!location.hash);
