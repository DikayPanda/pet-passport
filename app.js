const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog'), nav=$('nav')
const paths={
 family:'M8 22C6 20 1 17 1 13a3.7 3.7 0 0 1 7-1 3.7 3.7 0 0 1 7 1c0 3-5 7-7 9ZM18 9C16 8 13 6 13 4a2.6 2.6 0 0 1 5-1 2.6 2.6 0 0 1 5 1c0 2-3 4-5 5Z',
 surgery:'M3 21h5l5-5-5-5-4 4zM9 12l9-9a2 2 0 0 1 3 3l-9 9M6 17l-3 4m12-2h6m-3-3v6',
 teeth:'M12 5C7 1 2 4 4 10c1 3 1 11 4 11 2 0 1-8 4-8s2 8 4 8c3 0 3-8 4-11 2-6-3-9-8-5zm0 0 2 1',
 toy:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM3 8q9 0 10-6M11 22q1-6 10-6',
 treat:'M8 5a3 3 0 1 0-5 3 3 3 0 0 0 4 4l5 5a3 3 0 0 0 4 4 3 3 0 1 0 5-5 3 3 0 0 0-4-4l-5-5a3 3 0 0 0-4-2Z',
 heart:'M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13Z',
 grid:'M4 3h5v6H3V4z M15 3h5l1 1v5h-6z M3 15h6v6H4l-1-1z M15 15h6v5l-1 1h-5z',
 plus:'M12 4v16M4 12h16', right:'m9 6 6 6-6 6',back:'m15 6-6 6 6 6', close:'M6 6l12 12M6 18 18 6',
 vaccine:'m3 21 4-4M5 15l10-10 4 4L9 19zM13 3l8 8m-4-4 4-4m-2-2 4 4M9 11l2 2m1-5 2 2',
 drug:'M4 20a5 5 0 0 1 0-7l9-9a5 5 0 0 1 7 7l-9 9a5 5 0 0 1-7 0ZM8 9l7 7',
 worm:'M3 5c0 9 10 1 10 7s-9 0-9 6 17 4 17-6c0-6-4-8-6-8s-3 2-2 3',
 food:'M2 12h20l-3 8H5zM5 12V9a3 3 0 0 1 3-3 4 4 0 0 1 8 0 4 4 0 0 1 4 6M10 9h.1M15 8h.1',
 breath:'M12 2v9m-4 3 4-4 4 4M9 7c-3-3-8 9-7 13 1 3 8 0 8-3V9zm6 0c3-3 8 9 7 13-1 3-8 0-8-3V9z',
 vet:'M3 4v5a5 5 0 0 0 10 0V4M3 4h2m8 0h-2M8 14v2a6 6 0 0 0 12 0v-3m0 0a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5',
 weight:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 8q5-3 10 0m-5 3 2-4',
 down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 paw:'M5 18Q5 15 10 11Q12 9 14 11Q19 15 19 18Q19 22 12 20Q5 22 5 18M2 8a1.6 2 0 1 0 3.2 0A1.6 2 0 1 0 2 8M7 4a1.6 2 0 1 0 3.2 0A1.6 2 0 1 0 7 4M14 4a1.6 2 0 1 0 3.2 0A1.6 2 0 1 0 14 4M19 8a1.6 2 0 1 0 3.2 0A1.6 2 0 1 0 19 8'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="${['heart','paw','grid','family'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='family'?0:2}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const types={
 vaccine:['Прививки','#1684fa','Вакцина','Серия вакцины','Дата прививки'],
 drug:['Лекарства','#f05277','Препарат','Дозировка','Дата приёма'],
 worm:['Гельминты','#9950e8','Препарат','Дозировка','Дата обработки'],
 toy:['Игрушки','#387ae8','Название игрушки','Материал или бренд','Дата покупки'],
 treat:['Лакомства','#d47830','Лакомство','Количество','Дата угощения'],
 food:['Питание','#ee8716','Корм или продукт','Размер порции','Дата кормления'],
 breath:['Дыхание','#07aab5','Вдохов в минуту','Состояние питомца','Дата измерения','вд/мин'],
 vet:['Ветеринар','#22ac73','Причина визита','Клиника и врач','Дата визита'],
 surgery:['Операции','#e45f53','Операция или вмешательство','Клиника и врач','Дата вмешательства'],
 teeth:['Зубы','#129eb2','Наблюдение или процедура','Зуб или область','Дата записи'],
 family:['Разведение','#ef5088'],
 weight:['Вес','#8361ed','Вес в кг','','Дата взвешивания','кг']
}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const day=(n=0)=>{let d=new Date();d.setDate(d.getDate()+n);return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const fmt=(d,long=false)=>d?new Date(d+'T12:00').toLocaleDateString('ru',{day:'numeric',month:long?'long':'short',year:long||d.slice(0,4)!==day().slice(0,4)?'numeric':undefined}):'—'
const age=d=>{
 if(!d)return '—'
 let [y,m,a]=day().split('-').map(Number),[yy,mm,aa]=d.split('-').map(Number)
 let months=(y-yy)*12+m-mm-(a<aa),n=Math.floor(months/12)
 return n? n+' '+(n%100>=11&&n%100<=14?'лет':n%10===1?'год':[2,3,4].includes(n%10)?'года':'лет'):months?months+' мес.':'< 1 мес.'
}
const demo={id:'demo',name:'Бейли',photo:'dog.webp',breed:'Золотистый ретривер',species:'Собака',birth:day(-1210),sex:'Самец',color:'Золотистый',logs:[]}
function example(k,n,value,detail='',next){
 demo.logs.push({id:crypto.randomUUID(),k,date:day(n),value:String(value),detail,next:next?day(next):''})
}
example('drug',0,'Симпарика','1 таблетка',30)
example('vaccine',-340,'Nobivac DHPPi','',25)
example('vet',-8,'Плановый осмотр','Ветклиника')
example('teeth',-8,'Осмотр зубов','Верхняя челюсть')
example('surgery',-98,'Обработка раны','Ветклиника')
demo.logs.push({id:'demo-mate',k:'family',kind:'mate',value:'Луна',date:day(-170),result:'Беременность подтверждена'},
 {id:'demo-litter',k:'family',kind:'litter',value:'Помёт № 1',mateId:'demo-mate',date:day(-107),count:'2'},
 ...['Рэй','Лея'].map((value,i)=>({id:'demo-baby'+i,k:'family',kind:'baby',litterId:'demo-litter',value,sex:i?'Самка':'Самец',date:day(-107),status:'Остался у владельца'})))
example('worm',-80,'Мильбемакс','',10)
example('toy',-5,'Мяч','Резина')
example('treat',-1,'Печенье','1 шт.')
example('food',0,'Сухой корм','150 г')
;[28,28.2,28.1,28.6,28.4,28.7,28.9,28.7,28.8,29,28.9,29.3,29.2,29.5].forEach((v,i)=>example('weight',i*3-39,v))
;[16,20,17,18,16,19,21,17,19,16,20,18,22,18].forEach((v,i)=>example('breath',i-13,v,'В покое'))
let state={pets:[],active:''},db,tab='home',category='',promptEvent,offline='Загрузка файлов…'
const installed=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches
const pet=()=>state.pets.find(x=>x.id===state.active)||state.pets[0]||demo
const logs=k=>pet().logs.filter(l=>!k||l.k===k).sort((a,b)=>b.date.localeCompare(a.date)|| (b.time||'').localeCompare(a.time||''))
const avatar=p=>`<span class="avatar">${p.photo?`<img alt="" src="${esc(p.photo)}">`:icon('paw')}</span>`
const btn=(action,body,cls='',label='')=>`<button type="button" class="${cls}" data-action="${action}" ${label?'aria-label="'+label+'"':''}>${body}</button>`
const line=(a,t,i='',sub='')=>btn(a,i+'<span>'+t+(sub?'<small>'+esc(sub)+'</small>':'')+'</span>'+icon('right'),'line')
const stamp=k=>`<i style="--c:${types[k][1]}">${icon(k)}</i>`
function list(add=false){
 return '<section>'+Object.keys(types).map(k=>line((add?'add:':'open:')+k,types[k][0],stamp(k),add?'':logs(k)[0]?.value)).join('')+'</section>'
}
function chart(k){
 let v=logs(k).slice(0,15).reverse().map(l=>+l.value)
 if(v.length<2)return ''
 let min=Math.min(...v),range=Math.max(...v)-min
 let points=v.map((n,i)=>[i*98/(v.length-1),range?32-27*(n-min)/range:18])
 return `<svg class="graph" viewBox="-2 0 105 40"><defs><linearGradient id="${k}" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".28"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><polygon fill="url(#${k})" points="0,40 ${points.join(' ')} 98,40"/><polyline fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" points="${points.join(' ')}"/><circle cx="98" cy="${points.at(-1)[1]}" r="3.3" fill="currentColor"/></svg>`
}
const val=l=>types[l.k][5]?esc(l.value).replace('.',',')+' <small>'+types[l.k][5]+'</small>':esc(l.value)
function tile(k){
 const [title,c,,,,unit]=types[k],l=logs(k)[0]
 return btn('open:'+k,`<div style="--c:${c}"><strong>${icon(k)}${title}</strong>${icon('right')}
 <div class="metric"><b>${l?val(l):'Добавить'}</b>${unit?chart(k):''}</div>
 <small>${l?(l.date===day()?'Сегодня':fmt(l.date))+(l.time?' · '+l.time:''):'Нет записей'}</small></div>`,'tile '+(unit?'num':''))
}
function row(l,plan=false){
 const preview={
  vet:l.conclusion?['Заключение',l.conclusion]:['Рекомендации',l.advice],
  surgery:l.outcome?['Результат',l.outcome]:['Уход',l.advice],
  teeth:l.condition?['Состояние',l.condition]:['Уход',l.advice],
  food:['Добавки',l.supplements]
 }[l.k]
 const summary=!plan&&preview?.[1]?`<small class="report">${preview[0]} · ${esc(preview[1])}</small>`:''
 return line('record:'+l.id,`<b>${val(l)}</b>${summary}`,stamp(l.k),plan?[types[l.k][0],repeats[l.repeat]].filter(Boolean).join(' · '):' '+[fmt(l.date,true),l.time,l.detail,l.next&&[repeats[l.repeat]||'Далее',fmt(l.next),l.at,l.at2].filter(Boolean).join(' ')].filter(Boolean).join(' · ')).replace('</span><svg',`</span>${plan?'<em>'+fmt(l.next)+(l.at?'<small>'+esc(l.at)+'</small>':'')+'</em>':''}<svg`)
}
const defaultFavorites=['weight','breath','vaccine','drug']
const favoriteKeys=[...defaultFavorites,...Object.keys(types).filter(k=>!defaultFavorites.includes(k))]
function editFavorites(p){
 const current=p.favorites??defaultFavorites
 const options=favoriteKeys.map(k=>`<label class="choice">${stamp(k)}${types[k][0]}<input type="checkbox" name="${k}" ${current.includes(k)?'checked':''}></label>`)
 show('Избранное','<section>'+options.join('')+'</section><p>Все разделы и записи останутся в «Обзоре».</p>',data=>{
  const selected=favoriteKeys.filter(k=>Object.hasOwn(data,k))
  if(p===demo){
   demo.favorites=selected
   dialog.close()
   render()
   return
  }
  return commit((s,active)=>{active.favorites=selected})
 })
}
function home(p){
 const favorites=p.favorites??defaultFavorites
 const plans=upcoming(p)
 return btn('profile',`<div class="about"><div class="name">${esc(p.name)} ${p.sex?'<span>'+(p.sex==='Самец'?'♂':'♀')+'</span>':''}</div>
 <div class="breed">${esc(p.breed||p.species)}</div>
 <div class="stats"><div>Возраст<b>${age(p.birth)}</b></div><div>Вес<b>${logs('weight')[0]?val(logs('weight')[0]):'—'}</b></div><div>Окрас<b>${esc(p.color||'—')}</b></div></div></div>
 <div class="portrait ${p===demo?'sample':''}">${p.photo?'<img alt="" src="'+esc(p.photo)+'">':icon('paw')}</div>
 <span class="corner">${icon('right')}</span><span class="print">${icon('paw')}</span>`,'hero')+
 '<div class="favorites"><h2>Избранное</h2>'+btn('favorites','Изменить')+'</div>'+
 (favorites.length?'<div class="tiles">'+favorites.map(tile).join('')+'</div>':'<section>'+line('favorites','Добавить разделы',icon('plus'))+'</section>')+
 (plans.length?'<h2>Ближайшие события</h2><section>'+plans.map(l=>row(l,true)).join('')+'</section>':'')+
 (p===demo?btn(installed()?'new':'install',installed()?'Создать паспорт питомца':'Установить приложение','primary'):'')
}
function render(){
 let p=pet()
 nav.className=tab
 nav.innerHTML=btn('home',icon('heart')+'Сводка')+btn('browse',icon('grid')+'Обзор')
 main.innerHTML=`<header>${category?btn('back',icon('back'),'circle','Назад'):''}<h1>${category?types[category][0]:tab==='home'?'Сводка':'Обзор'}</h1>
 ${p===demo?btn('demo','Пример','example'):''}
 <div class="spacer"></div>${!installed()&&!category?btn('install',icon('down')+'<span>Установить</span>','install','Установить приложение'):''}${btn('plus',icon('plus'),'circle','Добавить')}${btn('pets',avatar(p),'','Мои питомцы')}</header>`+
 (category==='family'?familyView():category?btn('add:'+category,icon('plus')+'Добавить запись','primary')+'<h2>История</h2><section>'+(logs(category).map(l=>row(l)).join('')||'<p>Записей пока нет</p>')+'</section>':tab==='home'?home(p):list())
}
function show(title,body,save){
 dialog.innerHTML='<header><h2>'+esc(title)+'</h2>'+btn('close',icon('close'),'circle','Закрыть')+'</header>'+(save?'<form>'+body+'<button class="primary">Сохранить</button></form>':body)+'<p class="error" role="alert"></p>'
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 if(save) $('form').onsubmit=async e=>{
  e.preventDefault()
  const form=e.currentTarget
  const data=Object.fromEntries(new FormData(form))
  for(let key in data) data[key]=data[key].trim()
  e.submitter.disabled=true
  try{await save(data)}catch(err){failure(err)}
  finally{e.submitter.disabled=false}
 }
}
function failure(err){
 console.error(err)
 if(dialog.open) $('.error').textContent=err.message||'Ошибка сохранения'
 else toast('Не удалось открыть хранилище')
}
function toast(msg){
 $('#toast').textContent=msg
 setTimeout(()=>$('#toast').textContent='',3500)
}
function commit(change){
 const copy=structuredClone(state)
 change(copy,copy.pets.find(x=>x.id===copy.active))
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('data','readwrite')
  tx.objectStore('data').put(copy,'passport')
  tx.oncomplete=()=>{
   if(copy.active!==state.active){familyTab='mate';tab='home';category='';scrollTo(0,0)}
   state=copy
   dialog.close()
   render()
   checkReminders()
   resolve()
  }
  tx.onabort=()=>reject(Error('Не удалось сохранить данные. Проверьте свободное место.'))
 })
}
function init(){
 render()
 if(!installed()||db)return
 navigator.storage?.persist?.().catch(()=>{})
 const req=indexedDB.open('lapa-passport',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('data')
 req.onerror=()=>failure(req.error)
 req.onsuccess=()=>{
  db=req.result
  const read=db.transaction('data').objectStore('data').get('passport')
  read.onsuccess=()=>{if(read.result)state=read.result;render();checkReminders()}
  read.onerror=()=>failure(read.error)
 }
}
function field(key,title,v='',attr=''){
 return `<label>${title}<input name="${key}" value="${esc(v)}" maxlength="150" ${attr}></label>`
}
const note=v=>'<label>Заметки<textarea name="note" maxlength="3000">'+esc(v)+'</textarea></label>'
const number='type="number" step="any" min="0.001" inputmode="decimal"'
async function decodePhoto(src){
 const img=new Image()
 img.src=src
 try{await img.decode()}catch{throw Error('Не удалось прочитать фото. Выберите JPEG или PNG.')}
 return img
}
async function photoSource(file){
 const url=URL.createObjectURL(file)
 try{
  const img=await decodePhoto(url)
  const scale=Math.min(1,1920/Math.max(img.width,img.height))
  const canvas=document.createElement('canvas')
  canvas.width=Math.max(1,Math.round(img.width*scale))
  canvas.height=Math.max(1,Math.round(img.height*scale))
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#fff'
  ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.drawImage(img,0,0,canvas.width,canvas.height)
  return canvas.toDataURL('image/jpeg',.9)
 }finally{URL.revokeObjectURL(url)}
}
const cropControls=`<div class="crop" hidden>
 <canvas width="800" height="800" tabindex="0" aria-label="Переместите фото пальцем или стрелками"></canvas>
 <small>Переместите фото внутри круга</small>
 <label>Масштаб <output></output><input type="range" min="1" max="6" step=".01" value="1"></label>
 <div>${btn('resetCrop','Сбросить')}${btn('finishCrop','Готово')}</div>
</div>`
function setupPhoto(p){
 const panel=$('.crop'),canvas=panel.querySelector('canvas'),slider=panel.querySelector('input')
 const input=$('.photo input'),edit=$('.editCrop'),clear=$('.clear'),save=$('form .primary')
 const points=new Map()
 let source=p.photoSource||p.photo||'',pic=p.photo||'',position=p.crop||''
 let img,x,y,zoom,size,dirty=false
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
 function refresh(){
  $('.photo .avatar').outerHTML=avatar({photo:pic})
  edit.hidden=clear.hidden=!pic
 }
 function draw(){
  zoom=clamp(zoom,1,6)
  size=Math.min(img.width,img.height)/zoom
  x=clamp(x,size/2,img.width-size/2)
  y=clamp(y,size/2,img.height-size/2)
  slider.value=zoom
  panel.querySelector('output').textContent=Math.round(zoom*100)+' %'
  canvas.getContext('2d').drawImage(img,x-size/2,y-size/2,size,size,0,0,800,800)
  dirty=true
 }
 function finish(){
  if(dirty){
   position=[x,y,zoom].join(',')
   pic=canvas.toDataURL('image/jpeg',.88)
   dirty=false
  }
  panel.hidden=true
  $('.photo').hidden=false
  refresh()
 }
 async function start(file){
  input.disabled=save.disabled=edit.disabled=clear.disabled=true
  $('.error').textContent=''
  try{
   const next=file?await photoSource(file):source
   const decoded=await decodePhoto(next)
   if(!panel.isConnected||!dialog.open)return
   source=next
   img=decoded
   const saved=file?[]:position.split(',').map(Number)
   ;[x,y,zoom]=saved.length===3&&saved.every(Number.isFinite)?saved:[img.width/2,img.height/2,1]
   panel.hidden=false
   $('.photo').hidden=edit.hidden=clear.hidden=true
   dialog.scrollTop=0
   draw()
  }catch(err){if(panel.isConnected)failure(err)}
  finally{input.disabled=save.disabled=edit.disabled=clear.disabled=false}
 }
 input.onchange=()=>{
  const file=input.files[0]
  input.value=''
  if(file)start(file)
 }
 edit.onclick=()=>start()
 clear.onclick=()=>{source=pic=position='';refresh()}
 $('.crop [data-action=finishCrop]').onclick=finish
 $('.crop [data-action=resetCrop]').onclick=()=>{x=img.width/2;y=img.height/2;zoom=1;draw()}
 slider.oninput=()=>{zoom=Number(slider.value);draw()}
 canvas.onkeydown=e=>{
  const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
  if(!delta)return
  e.preventDefault()
  x-=delta[0]*size/200;y-=delta[1]*size/200;draw()
 }
 function gesture(){
  const [a,b=a]=points.values()
  const r=canvas.getBoundingClientRect()
  return {x:((a.clientX+b.clientX)/2-r.left)/r.width-.5,
   y:((a.clientY+b.clientY)/2-r.top)/r.height-.5,
   distance:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))}
 }
 canvas.onpointerdown=e=>{
  if(points.size>=2)return
  canvas.setPointerCapture(e.pointerId)
  points.set(e.pointerId,e)
 }
 canvas.onpointermove=e=>{
  if(!points.has(e.pointerId))return
  const from=gesture()
  points.set(e.pointerId,e)
  const to=gesture()
  const next=clamp(zoom*to.distance/from.distance,1,6)
  x+=size*(from.x-to.x*zoom/next)
  y+=size*(from.y-to.y*zoom/next)
  zoom=next
  draw()
 }
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>points.delete(e.pointerId)
 refresh()
 return ()=>{
  if(input.disabled)throw Error('Дождитесь загрузки фото')
  if(dirty)finish()
  return {photo:pic,photoSource:source,crop:position}
 }
}
function multiline(key,title,value,hint=''){
 return `<label>${title}<textarea rows="3" name="${key}" maxlength="8000" placeholder="${esc(hint)}">${esc(value)}</textarea></label>`
}
function healthFields(p){
 return '<h3>Важная информация</h3>'+
 field('allergy','Аллергии',p.allergy)+
 '<label>Кастрация / стерилизация<select name="neuter"><option value="">Неизвестно</option><option>Не проводилась</option><option>Кастрация</option><option>Стерилизация</option></select></label>'+
 '<div class="procedure">'+field('neuterDate','Дата операции',p.neuterDate,'type="date" max="'+day()+'"')+
 field('neuterClinic','Клиника и врач',p.neuterClinic)+'</div>'+
 multiline('health','Особенности здоровья',p.health,'Хронические заболевания, ограничения')+
 '<details class="extra"><summary>Дополнительная информация</summary>'+
 field('breeder','Имя заводчика',p.breeder)+field('kennel','Питомник',p.kennel)+
 field('breederPhone','Телефон заводчика',p.breederPhone,'type="tel"')+
 multiline('breederInfo','Другие сведения о заводчике',p.breederInfo,'Почта, адрес, ссылки')+'</details>'
}
function profile(p={}){
 show(p.id?'Паспорт питомца':'Новый питомец',
 photoControls(p)+
 field('name','Кличка *',p.name,'required')+field('species','Вид',p.species||'Собака')+field('breed','Порода',p.breed)+
 '<label>Пол<select name="sex"><option value="">Не указан</option><option>Самец</option><option>Самка</option></select></label>'+
 field('birth','Дата рождения',p.birth,'type="date" max="'+day()+'"')+
 field('weight','Вес в кг',p.id?logs('weight')[0]?.value:'',number)+field('color','Окрас',p.color)+field('chip','Номер чипа',p.chip)+healthFields(p)+parentFields(p)+note(p.note)+
 (p.id?btn('deletePet','Удалить питомца','danger'):''),
 async data=>{
  if(!data.name)throw Error('Укажите кличку')
  if($('.procedure').hidden)data.neuterDate=data.neuterClinic=''
  if(data.neuterDate&&data.birth&&data.neuterDate<data.birth)throw Error('Дата операции раньше даты рождения')
  const picture=readPhoto()
  await commit((s,old)=>{
   let current=p.id?old:{id:crypto.randomUUID(),logs:[]}
   if(!p.id)s.pets.push(current)
   if(data.weight&&(!p.id||data.weight!==logs('weight')[0]?.value))current.logs.unshift({id:crypto.randomUUID(),k:'weight',value:data.weight,date:day(),time:new Date().toTimeString().slice(0,5)})
   delete data.weight
   Object.assign(current,data,picture)
   s.active=current.id
  })
 })
 $('[name=sex]').value=p.sex||''
 const status=$('[name=neuter]')
 status.value=p.neuter||''
 status.onchange=()=>$('.procedure').hidden=!['Кастрация','Стерилизация'].includes(status.value)
 status.onchange()
 const readPhoto=setupPhoto(p)
}
const eventNames={drug:'Следующий приём',vet:'Следующий визит',vaccine:'Следующая прививка',worm:'Следующая обработка'}
const repeats={once:'Один раз',morning:'Ежедневно утром',midday:'Ежедневно днём',evening:'Ежедневно вечером',twice:'Утром и вечером',daily:'Ежедневно в своё время',weekly:'Раз в неделю'}
const times=l=>l.repeat==='twice'?[l.at,l.at2]:[l.at||'09:00']
function due(l,date){
 if(!l.next||date<l.next||l.until&&date>l.until)return false
 if(!l.repeat||l.repeat==='once')return date===l.next
 return l.repeat!=='weekly'||(Date.parse(date)-Date.parse(l.next))%604800000===0
}
function upcoming(p){
 const now=new Date().toTimeString().slice(0,5),out=[]
 for(const l of p.logs){
  if(!l.next)continue
  if(!l.repeat||l.repeat==='once'){
   if(l.next>day()||l.next===day()&&(!l.at||l.at>=now))out.push(l)
   continue
  }
  for(let i=0;i<=7;i++){
   const date=l.next>day()?l.next:day(i)
   if(!due(l,date))continue
   const at=times(l).find(t=>date>day()||t>=now)
   if(at){out.push({...l,next:date,at});break}
  }
 }
 return out.sort((a,b)=>(a.next+(a.at||'')).localeCompare(b.next+(b.at||'')))
}
function agenda(k,l){
 if(!eventNames[k]&&!l.next)return ''
 const options=k==='drug'?Object.entries(repeats):[['once','Указать дату']]
 return `<section class="agenda">
 <label>${eventNames[k]||'Сохранённое событие'}<select name="repeat"><option value="">Не планировать</option>${options.map(([v,t])=>`<option value="${v}" ${(l.repeat||(l.next?'once':''))===v?'selected':''}>${t}</option>`).join('')}</select></label>
 <fieldset hidden>
 ${field('next','Дата начала',l.next,'required type="date"')}
 ${field('at','Время события',l.at||'09:00','required type="time"')}
 ${field('at2','Вечером',l.at2||'20:00','required type="time"')}
 ${field('until','Дата окончания включительно',l.until,'type="date"')}
 <label class="choice">Уведомлять при открытой «Лапе»<input name="notify" type="checkbox" value="yes" ${l.notify==='yes'?'checked':''}></label>
 <small class="permission"></small>
 ${btn('calendar','Скачать для календаря (.ics)','calendar')}
 <small>Чтобы получать напоминания при закрытой «Лапе», импортируйте файл в календарь. Изменения в приложении не обновят календарь.</small>
 </fieldset></section>`
}
function checkSchedule(d){
 if(!d.repeat)return
 if(d.next<d.date)throw Error('Событие не может быть раньше записи')
 if(d.until&&d.until<d.next)throw Error('Окончание раньше начала расписания')
 if(d.repeat==='twice'&&d.at2<=d.at)throw Error('Вечерний приём должен быть позже утреннего')
}
function setupAgenda(k,l){
 const box=$('.agenda')
 if(!box)return
 const f=$('form'),fields=f.elements,group=box.querySelector('fieldset')
 const {repeat,next,at,at2,until,notify}=fields
 function update(changed){
  const r=repeat.value
  group.hidden=group.disabled=!r
  at2.disabled=at2.parentElement.hidden=r!=='twice'
  until.disabled=until.parentElement.hidden=r==='once'||!r
  next.parentElement.firstChild.textContent=r==='once'?'Дата события':'Дата начала'
  at.parentElement.firstChild.textContent=r==='twice'?'Утром':'Время события'
  if(changed&&r){
   if(!next.value&&r!=='once')next.value=day(1)
   at.value=({morning:'08:00',midday:'13:00',evening:'20:00',twice:'08:00'})[r]||at.value
  }
 }
 repeat.onchange=()=>update(true)
 update(false)
 const message=$('.permission')
 if(!('Notification' in window)||!('serviceWorker' in navigator)){
  notify.checked=false
  notify.disabled=true
  message.textContent='Системные уведомления недоступны на этом устройстве.'
 }else{
  if(Notification.permission!=='granted')notify.checked=false
  notify.onchange=async()=>{
   message.textContent=''
   if(!notify.checked)return
   try{
    if(Notification.permission==='granted'||await Notification.requestPermission()==='granted')return
   }catch{}
   notify.checked=false
   message.textContent='Уведомления не разрешены. Проверьте настройки устройства.'
  }
 }
 $('.calendar').onclick=()=>{
  if(!f.reportValidity())return
  const data=Object.fromEntries(new FormData(f))
  try{
   checkSchedule(data)
   calendar(k,data,l.id||crypto.randomUUID())
   $('.error').textContent=''
  }catch(err){failure(err)}
 }
}
function calendar(k,d,id){
 const compact=date=>date.replaceAll('-','')
 const title=[pet().name,types[k][0],d.value].join(' · ').replace(/[\r\n]/g,' ').replace(/([\\;,])/g,'\\$1')
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Lapa//Passport//RU']
 times(d).forEach((t,i)=>{
  lines.push('BEGIN:VEVENT','UID:'+id+'-'+i+'@lapa','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',
   'DTSTART:'+compact(d.next)+'T'+t.replace(':','')+'00','DURATION:PT15M','SUMMARY:'+title)
  if(d.repeat!=='once')lines.push('RRULE:FREQ='+(d.repeat==='weekly'?'WEEKLY':'DAILY')+(d.until?';UNTIL='+compact(d.until)+'T235959':''))
  lines.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+title,'TRIGGER:PT0S','END:VALARM','END:VEVENT')
 })
 lines.push('END:VCALENDAR','')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}))
 a.download='lapa-'+d.next+'.ics'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const sentAlerts=new Map()
let lastMinute=''
function checkReminders(){
 const date=day(),now=new Date().toTimeString().slice(0,5)
 if(lastMinute!==date+now){
  lastMinute=date+now
  if(!category&&tab==='home'&&!dialog.open)render()
 }
 if(window.Notification?.permission!=='granted'||!navigator.serviceWorker)return
 for(const p of state.pets)for(const l of p.logs){
  if(l.notify!=='yes'||!due(l,date)||!times(l).includes(now))continue
  const key='lapa-alert-'+l.id
  if(sentAlerts.get(key)===date+now)continue
  sentAlerts.set(key,date+now)
  try{
   if(localStorage.getItem(key)===date+now)continue
   localStorage.setItem(key,date+now)
  }catch{}
  navigator.serviceWorker.ready.then(reg=>reg.showNotification('Лапа · '+p.name,{
   body:types[l.k][0]+' · '+l.value,icon:'./paw-192.png',tag:key
  })).catch(()=>toast('Напоминание · '+p.name+' · '+l.value))
 }
}
setInterval(checkReminders,10000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkReminders()})
function recordDetails(k,l){
 if(k==='food')return multiline('supplements','Добавки в корм',l.supplements,'Название и количество каждой добавки с новой строки')
 if(k==='surgery')return field('reason','Причина вмешательства',l.reason)+
  field('anesthesia','Анестезия',l.anesthesia)+
  multiline('outcome','Ход и результат операции',l.outcome)+
  multiline('advice','Восстановление и назначения',l.advice)
 if(k==='teeth')return multiline('condition','Состояние зубов и дёсен',l.condition)+
  field('dentist','Клиника и врач',l.dentist)+
  multiline('advice','Лечение и уход',l.advice)
 return ''
}
function record(k,l={}){
 if(k==='family'){
  if(category==='family')return familyForm(familyTab)
  return show('Разведение',familyTabs().map(k=>line('familyAdd:'+k,familyAdd[k],stamp('family'))).join(''))
 }
 const [title,,first,second,date,unit]=types[k]
 if(pet()===demo)return show(title,'<p>Это пример записи. Создайте паспорт, чтобы вести свою историю.</p>'+(l.id?'<section><p>'+esc(first)+' · '+val(l)+'</p><p>'+esc(l.detail)+' '+fmt(l.date,true)+'</p></section>':'')+startButton())
 show(title,field('value',first+' *',l.value,'required '+(unit?number:''))+
 (second?field('detail',second,l.detail):'')+(k==='food'?recordDetails(k,l):'')+
 field('date',date,l.date||day(),'required type="date" max="'+day()+'"')+
 field('time','Время',l.time??new Date().toTimeString().slice(0,5),'type="time"')+
 (k==='food'?'':recordDetails(k,l))+
 (k==='vet'?`<label>Заключение ветеринара<textarea rows="5" name="conclusion" maxlength="16000" placeholder="Результаты осмотра, диагноз">${esc(l.conclusion)}</textarea></label>
 <label>Назначения и рекомендации<textarea rows="4" name="advice" maxlength="16000" placeholder="Назначения врача и дальнейший уход">${esc(l.advice)}</textarea></label>`:'')+
 agenda(k,l)+note(l.note)+(l.id?btn('delete:'+l.id,'Удалить запись','danger'):''),
 data=>{
  if(!data.value)throw Error('Заполните обязательное поле')
  checkSchedule(data)
  if(data.notify&&window.Notification?.permission!=='granted')throw Error('Разрешите уведомления или выключите переключатель')
  return commit((s,p)=>{
   if(l.id)p.logs=p.logs.filter(x=>x.id!==l.id)
   p.logs.unshift({...data,k,id:l.id||crypto.randomUUID()})
  })
 })
 setupAgenda(k,l)
}
const startButton=()=>btn(installed()?'new':'install',installed()?'Добавить питомца':'Установить приложение','primary')
function install(){
 show('Установить «Лапу»','<p>Откройте приложение с домашнего экрана, чтобы создать паспорт. Данные и фотографии останутся на этом устройстве.</p>'+
 (promptEvent?btn('prompt','Установить','primary'):'')+
 '<p><b>iPhone и iPad</b><br>В Safari нажмите «Поделиться» → «На экран Домой». Если есть переключатель «Открывать как веб-приложение», включите его.</p><p><b>Android и компьютер</b><br>В меню Chrome выберите установку приложения или добавление на главный экран.</p><p>Первый раз откройте «Лапу» с интернетом. Проверьте готовность к работе без сети в меню аватарки.</p><small class="status">'+offline+'</small>')
}
function pets(){
 show('Мои питомцы','<section>'+ (state.pets.length?state.pets:[demo]).map(p=>line(p===demo?'demo':'switch:'+p.id,esc(p.name),avatar(p),p===demo?'Пример':p===pet()?'Выбран':p.breed)).join('')+'</section>'+
 startButton()+(installed()?'<section>'+line('restore','Импорт из файла')+(state.pets.length?line('export','Сохранить копию',icon('down')):'')+'</section><p>Данные хранятся на устройстве. Сохраняйте копии перед удалением приложения или очисткой данных.</p>':'')+'<small class="status">'+offline+'</small>')
}
function backup(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}))
 a.download='lapa-'+day()+'.json'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function restore(){
 show('Импорт','<p>Паспорта из копии будут добавлены к текущим.</p><input type="file" required accept=".json,application/json">',async()=>{
  let pets
  try{
   pets=JSON.parse(await $('form input').files[0].text()).pets
   if(!Array.isArray(pets)||!pets.length)throw Error()
   const ids=new Map()
   const renew=item=>{
    const fresh=crypto.randomUUID()
    if(item.id){
     if(ids.has(item.id))throw Error()
     ids.set(item.id,fresh)
    }
    item.id=fresh
   }
   for(let p of pets){
    if(p.photoSource&&!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(p.photoSource))throw Error()
    if('favorites' in p&&(!Array.isArray(p.favorites)||p.favorites.some(k=>!favoriteKeys.includes(k))||new Set(p.favorites).size!==p.favorites.length))throw Error()
    if(!p.name||!Array.isArray(p.logs)||Object.entries(p).some(([k,v])=>k!=='logs'&&k!=='favorites'&&typeof v!=='string')||(p.photo&&!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(p.photo)))throw Error()
    renew(p)
    for(let l of p.logs){
     if(!Object.hasOwn(types,l.k)||!l.value||!/^\d{4}-\d\d-\d\d$/.test(l.date)||Object.values(l).some(v=>typeof v!=='string')||(types[l.k][5]&&!Number.isFinite(+l.value)))throw Error()
     if(l.k==='family'){
      if(!['mate','pregnancy','litter','baby'].includes(l.kind))throw Error()
      for(const src of [l.photo,l.photoSource])if(src&&!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(src))throw Error()
     }
     renew(l)
    }
   }
   for(const p of pets)for(const item of [p,...p.logs]){
    for(const key of ['motherId','fatherId','partnerId','childId','mateId','pregnancyId','litterId']){
     if(item[key])item[key]=ids.get(item[key])||''
    }
   }
  }catch{throw Error('Выберите файл копии «Лапы» в формате JSON')}
  await commit(s=>{s.pets.push(...pets);s.active=pets[0].id})
 })
}
document.addEventListener('click',async e=>{
 const action=e.target.closest('[data-action]')?.dataset.action
 if(!action)return
 const [a,id]=action.split(':'),p=pet()
 try{
 switch(a){
 case 'close':return dialog.close()
 case 'related':{
  const selected=familyTab
  await commit(s=>s.active=id)
  familyTab=selected;tab='browse';category='family';break
 }
 case 'familyTab':familyTab=id;break
 case 'familyAdd':return familyForm(id)
 case 'familyEdit':{const item=familyItem(id);return familyForm(item.kind,item)}
 case 'baby':return familyForm('baby',{},id)
 case 'familyDelete':return await removeFamily(id)
 case 'favorites':return editFavorites(p)
 case 'home':case 'browse':tab=a;category='';break
 case 'back':category='';break
 case 'open':category=id;break
 case 'add':return record(id)
 case 'record':{const l=p.logs.find(x=>x.id===id);return record(l.k,l)}
 case 'plus':return category?record(category):show('Добавить',line('new','Новый питомец',icon('paw'))+'<h3>Запись</h3>'+list(true))
 case 'pets':return pets()
 case 'new':return installed()?profile():install()
 case 'demo':case 'profile':return p===demo?show('Паспорт Бейли','<p>Это пример паспорта. После добавления первого питомца пример исчезнет.</p>'+startButton()):profile(p)
 case 'install':return install()
 case 'prompt':await promptEvent.prompt();promptEvent=null;return install()
 case 'switch':if(id===p.id)return profile(p);return await commit(s=>s.active=id)
 case 'deletePet':if(confirm('Удалить паспорт и все записи питомца «'+p.name+'»?'))await commit(s=>{s.pets=s.pets.filter(x=>x.id!==p.id);s.active=s.pets[0]?.id||''});return
 case 'delete':if(confirm('Удалить запись?'))await commit((s,p)=>p.logs=p.logs.filter(l=>l.id!==id));return
 case 'export':return backup()
 case 'restore':return restore()
 default:return
 }
 dialog.close();render();scrollTo(0,0)
 }catch(err){failure(err)}
})
matchMedia('(display-mode: standalone)').addEventListener('change',()=>init())
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e})
window.addEventListener('appinstalled',()=>{promptEvent=null;dialog.close();toast('Откройте «Лапу» с домашнего экрана')})
function statusText(t){offline=t;if($('.status'))$('.status').textContent=t}
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js').then(reg=>{
  reg.installing?.addEventListener('statechange',e=>{if(e.target.state==='redundant'&&!reg.active)statusText('Загрузка не удалась. Обновите страницу с интернетом.')})
  return navigator.serviceWorker.ready
 }).then(()=>statusText('Готово к работе без интернета')).catch(()=>statusText('Не удалось включить автономный режим'))
}else statusText('Автономный режим недоступен')
init()
