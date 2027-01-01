const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog'), nav=$('nav')
const paths={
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
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="${['heart','paw','grid'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const types={
 vaccine:['Прививки','#1684fa','Вакцина','Серия вакцины','Дата прививки'],
 drug:['Лекарства','#f05277','Препарат','Дозировка','Дата приёма'],
 worm:['Гельминты','#9950e8','Препарат','Дозировка','Дата обработки'],
 food:['Питание','#ee8716','Корм или продукт','Размер порции','Дата кормления'],
 breath:['Дыхание','#07aab5','Вдохов в минуту','Состояние питомца','Дата измерения','вд/мин'],
 vet:['Ветеринар','#22ac73','Причина визита','Клиника и врач','Дата визита'],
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
example('worm',-80,'Мильбемакс','',10)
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
 const preview=!plan&&l.k==='vet'&&(l.conclusion||l.advice)
 const summary=preview?`<small class="report">${l.conclusion?'Заключение':'Рекомендации'} · ${esc(preview)}</small>`:''
 return line('record:'+l.id,`<b>${val(l)}</b>${summary}`,stamp(l.k),plan?types[l.k][0]:' '+[fmt(l.date,true),l.time,l.detail].filter(Boolean).join(' · ')).replace('</span><svg',`</span>${plan?'<em>'+fmt(l.next)+'</em>':''}<svg`)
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
 const seen=new Set()
 const plans=logs().filter(l=>{
  const key=l.k+':'+(types[l.k][5]?'':l.value.toLowerCase())
  if(seen.has(key))return false
  seen.add(key)
  return l.next
 }).sort((a,b)=>a.next.localeCompare(b.next))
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
 (category?btn('add:'+category,icon('plus')+'Добавить запись','primary')+'<h2>История</h2><section>'+(logs(category).map(l=>row(l)).join('')||'<p>Записей пока нет</p>')+'</section>':tab==='home'?home(p):list())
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
   if(copy.active!==state.active){tab='home';category='';scrollTo(0,0)}
   state=copy
   dialog.close()
   render()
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
  read.onsuccess=()=>{if(read.result)state=read.result;render()}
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
function profile(p={}){
 show(p.id?'Паспорт питомца':'Новый питомец',
 '<label class="photo">'+avatar(p)+'<input type="file" accept="image/*" hidden>Выбрать фото</label>'+cropControls+btn('editCrop','Настроить фото','editCrop')+btn('clear','Убрать фото','clear')+
 field('name','Кличка *',p.name,'required')+field('species','Вид',p.species||'Собака')+field('breed','Порода',p.breed)+
 '<label>Пол<select name="sex"><option value="">Не указан</option><option>Самец</option><option>Самка</option></select></label>'+
 field('birth','Дата рождения',p.birth,'type="date" max="'+day()+'"')+
 field('weight','Вес в кг',p.id?logs('weight')[0]?.value:'',number)+field('color','Окрас',p.color)+field('chip','Номер чипа',p.chip)+field('allergy','Аллергии',p.allergy)+note(p.note)+
 (p.id?btn('deletePet','Удалить питомца','danger'):''),
 async data=>{
  if(!data.name)throw Error('Укажите кличку')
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
 $('select').value=p.sex||''
 const readPhoto=setupPhoto(p)
}
function record(k,l={}){
 const [title,,first,second,date,unit]=types[k]
 if(pet()===demo)return show(title,'<p>Это пример записи. Создайте паспорт, чтобы вести свою историю.</p>'+(l.id?'<section><p>'+esc(first)+' · '+val(l)+'</p><p>'+esc(l.detail)+' '+fmt(l.date,true)+'</p></section>':'')+startButton())
 show(title,field('value',first+' *',l.value,'required '+(unit?number:''))+
 (second?field('detail',second,l.detail):'')+field('date',date,l.date||day(),'required type="date" max="'+day()+'"')+
 field('time','Время',l.time??new Date().toTimeString().slice(0,5),'type="time"')+
 (k==='vet'?`<label>Заключение ветеринара<textarea rows="5" name="conclusion" maxlength="16000" placeholder="Результаты осмотра, диагноз">${esc(l.conclusion)}</textarea></label>
 <label>Назначения и рекомендации<textarea rows="4" name="advice" maxlength="16000" placeholder="Назначения врача и дальнейший уход">${esc(l.advice)}</textarea></label>`:'')+
 field('next',k==='vet'?'Следующий визит':'Следующая дата',l.next,'type="date"')+note(l.note)+(l.id?btn('delete:'+l.id,'Удалить запись','danger'):''),
 data=>{
  if(!data.value)throw Error('Заполните обязательное поле')
  if(data.next&&data.next<data.date)throw Error('Следующая дата раньше даты записи')
  return commit((s,p)=>{
   if(l.id)p.logs=p.logs.filter(x=>x.id!==l.id)
   p.logs.unshift({...data,k,id:l.id||crypto.randomUUID()})
  })
 })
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
   for(let p of pets){
    if(p.photoSource&&!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(p.photoSource))throw Error()
    if('favorites' in p&&(!Array.isArray(p.favorites)||p.favorites.some(k=>!favoriteKeys.includes(k))||new Set(p.favorites).size!==p.favorites.length))throw Error()
    if(!p.name||!Array.isArray(p.logs)||Object.entries(p).some(([k,v])=>k!=='logs'&&k!=='favorites'&&typeof v!=='string')||(p.photo&&!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(p.photo)))throw Error()
    p.id=crypto.randomUUID()
    for(let l of p.logs){
     if(!Object.hasOwn(types,l.k)||!l.value||!/^\d{4}-\d\d-\d\d$/.test(l.date)||Object.values(l).some(v=>typeof v!=='string')||(types[l.k][5]&&!Number.isFinite(+l.value)))throw Error()
     l.id=crypto.randomUUID()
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
