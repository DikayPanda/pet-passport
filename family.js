let familyTab='mate'
const familyTitles={mate:'Вязки',pregnancy:'Беременность',litter:'Потомство'}
const familyAdd={mate:'Добавить вязку',pregnancy:'Добавить беременность',litter:'Добавить помёт'}
const familyLogs=kind=>logs('family').filter(l=>l.kind===kind)
const familyItem=id=>logs('family').find(l=>l.id===id)
const relative=id=>state.pets.find(p=>p.id===id)
const babies=id=>familyLogs('baby').filter(l=>l.litterId===id).reverse()
const sexLabel=s=>s==='Самец'?'♂':s==='Самка'?'♀':''
function selectField(name,title,items,selected){
 return `<label>${title}<select name="${name}">${items.map(item=>{
  const [v,t]=Array.isArray(item)?item:[item,item]
  return `<option value="${esc(v)}" ${selected===v?'selected':''}>${esc(t)}</option>`
 }).join('')}</select></label>`
}
function familyTabs(){
 return Object.keys(familyTitles).filter(k=>k!=='pregnancy'||pet().sex!=='Самец'||familyLogs(k).length)
}
function familyView(){
 const tabs=familyTabs()
 if(!tabs.includes(familyTab))familyTab='mate'
 const records=familyLogs(familyTab)
 const related=[]
 for(const other of state.pets){
  if(other.id===pet().id)continue
  const mates=other.logs.filter(l=>l.kind==='mate'&&l.partnerId===pet().id)
  for(const entry of other.logs){
   if(entry.kind!==familyTab||!mates.some(m=>m.id===entry.id||m.id===entry.mateId))continue
   related.push(line('related:'+other.id,esc(other.name),avatar(other),[fmt(entry.date,true),familyTab==='litter'?entry.value:entry.result,'Открыть у партнёра'].filter(Boolean).join(' · ')))
  }
 }
 const shared=related.length?'<h2>У партнёра</h2><section>'+related.join('')+'</section>':''
 const controls='<div class="segments">'+tabs.map(k=>btn('familyTab:'+k,familyTitles[k],familyTab===k?'selected':'')).join('')+'</div>'
 const add=btn('familyAdd:'+familyTab,icon('plus')+familyAdd[familyTab],'primary')
 const empty={mate:'Здесь будут даты вязок, партнёры и результаты.',pregnancy:'Добавьте дату подтверждения, результаты УЗИ и рекомендации врача.',litter:'Добавьте помёт, затем создайте карточки детёнышей.'}
 return controls+add+(records.length?records.map(familyCard).join(''):shared?'':'<section class="familyEmpty">'+stamp('family')+'<p>'+empty[familyTab]+'</p></section>')+shared
}
function familyCard(l){
 const action='familyEdit:'+l.id
 const date=fmt(l.date,true)
 if(l.kind==='mate'){
  const partner=relative(l.partnerId)
  return '<section class="familyCard">'+line(action,esc(partner?.name||l.value),avatar(partner||l),[date,l.result].filter(Boolean).join(' · '))+'</section>'
 }
 const mate=familyItem(l.mateId)
 const partner=relative(mate?.partnerId)?.name||mate?.value||l.other
 if(l.kind==='pregnancy'){
  const birth=familyLogs('litter').find(b=>b.pregnancyId===l.id)
  const weights=logs('weight').filter(w=>w.date>=(mate?.date||l.date)&&w.date<=(birth?.date||l.expected||day()))
  const weightText=weights.length?[weights.at(-1),...(weights.length>1?[weights[0]]:[])].map(w=>w.value.replace('.',',')+' кг').join(' → '):'Добавить измерение'
  return '<section class="familyCard">'+line(action,esc(l.value),stamp('family'),[date,partner,birth?'Роды '+fmt(birth.date):l.expected?'Ожидаемые роды '+fmt(l.expected):''].filter(Boolean).join(' · '))+
   line('add:weight','Вес за период',stamp('weight'),weightText)+'</section>'
 }
 const kids=babies(l.id)
 const count=Math.max(+l.count||0,kids.length)
 const stats=[date,partner,count?'Детёнышей · '+count:'',...['Самец','Самка'].map(s=>{
  const n=kids.filter(b=>b.sex===s).length
  return n?n+' '+sexLabel(s):''
 })].filter(Boolean).join(' · ')
 return '<section class="familyCard">'+line(action,'<b>'+esc(l.value)+'</b>',stamp('family'),stats)+kids.map(b=>{
  const child=relative(b.childId)
  return line('familyEdit:'+b.id,esc(b.value)+' '+sexLabel(b.sex),avatar(b),[b.grams?b.grams+' г':'',b.status,child?'Есть паспорт':''].filter(Boolean).join(' · '))
 }).join('')+btn('baby:'+l.id,icon('plus')+'Добавить детёныша','addBaby')+'</section>'
}
function familyPicker(kind,key,title,selected){
 return selectField(key,title,[['','Без привязки'],...familyLogs(kind).map(l=>[l.id,l.value+' · '+fmt(l.date,true)])],selected)
}
function photoControls(p){
 return '<label class="photo">'+avatar(p)+'<input type="file" accept="image/*" hidden>Выбрать фото</label>'+cropControls+btn('editCrop','Настроить фото','editCrop')+btn('clear','Убрать фото','clear')
}
function familyForm(kind,l={},litterId=l.litterId){
 const owner=pet()
 if(owner===demo)return show('Разведение','<p>Создайте паспорт, чтобы вести историю разведения.</p>'+startButton())
 const date=(title)=>field('date',title,l.date||day(),'required type="date" max="'+day()+'"')
 const title={mate:'Вязка',pregnancy:'Беременность',litter:'Помёт',baby:'Детёныш'}[kind]
 let body='',readPhoto
 if(kind==='mate'){
  const partners=state.pets.filter(p=>p.id!==owner.id)
  body=selectField('partnerId','Партнёр',[['','Указать вручную'],...partners.map(p=>[p.id,p.name])],l.partnerId)+
   '<fieldset class="manual">'+photoControls(l)+field('value','Кличка партнёра *',l.value,'required')+field('breed','Порода',l.breed)+field('color','Окрас',l.color)+'</fieldset>'+
   field('pedigree','Родословная',l.pedigree)+field('contact','Владелец и контакты',l.contact)+date('Дата вязки')+
   selectField('result','Результат',['Ожидается','Беременность подтверждена','Беременность не наступила','Неизвестно'],l.result)
 }else if(kind==='pregnancy'){
  body=familyPicker('mate','mateId','Вязка',l.mateId)+date('Дата подтверждения')+
   field('expected','Предполагаемая дата родов',l.expected,'type="date"')+
   multiline('exam','УЗИ и обследования',l.exam)+multiline('advice','Рекомендации ветеринара',l.advice)+
   '<small>Динамика веса берётся из журнала «Вес» за период от вязки или подтверждения до родов.</small>'
 }else if(kind==='litter'){
  const num=familyLogs('litter').length+1
  body=field('value','Название помёта',l.value||'Помёт № '+num,'required')+
   (familyLogs('pregnancy').length?familyPicker('pregnancy','pregnancyId','Беременность',l.pregnancyId):'')+
   familyPicker('mate','mateId','Вязка',l.mateId)+field('other','Второй родитель без записи о вязке',l.other)+
   selectField('role','Роль питомца',['Мать','Отец'],l.role||(owner.sex==='Самец'?'Отец':'Мать'))+
   date('Дата родов')+field('count','Количество детёнышей',l.count,'type="number" min="1" step="1"')+
   selectField('delivery','Роды',['Не указано','Самостоятельные роды','Кесарево сечение'],l.delivery)+
   multiline('complications','Осложнения и особенности',l.complications)
 }else{
  body=photoControls(l)+field('value','Кличка или обозначение *',l.value,'required')+
   selectField('sex','Пол',[['','Не указан'],'Самец','Самка'],l.sex)+field('color','Окрас',l.color)+
   field('grams','Вес при рождении, г',l.grams,number)+
   selectField('status','Статус',['Остался у владельца','Забронирован','Передан новому владельцу','Умер'],l.status)+
   field('contact','Новый владелец и контакты',l.contact)
 }
 show(title,body+note(l.note)+(l.id?btn('familyDelete:'+l.id,'Удалить запись','danger'):''),async data=>{
  const pregnancy=familyItem(data.pregnancyId),mate=familyItem(pregnancy?.mateId||data.mateId)
  if(kind==='mate'){
   const partner=relative(data.partnerId)
   Object.assign(data,partner?{value:partner.name,breed:partner.breed||'',color:partner.color||''}:readPhoto())
  }
  if(kind==='pregnancy'){
   data.value='Беременность'
   if(data.expected&&data.expected<data.date)throw Error('Проверьте предполагаемую дату родов')
  }
  if(kind==='litter'){
   if(pregnancy?.mateId)data.mateId=pregnancy.mateId
   if(pregnancy&&pregnancy.date>data.date)throw Error('Роды указаны раньше подтверждения беременности')
   if(data.count&&l.id&&+data.count<babies(l.id).length)throw Error('Карточек детёнышей больше указанного количества')
  }
  if(mate&&mate.date>data.date)throw Error('Указанная дата раньше вязки')
  if(kind==='baby'){
   const litter=familyItem(litterId)
   Object.assign(data,readPhoto(),{litterId,date:litter.date,childId:l.childId||''})
  }
  if(!data.value)throw Error('Укажите название или кличку')
  const id=l.id||crypto.randomUUID()
  const create=kind==='baby'&&$('form').dataset.promote==='yes'
  await commit((s,p)=>{
   const entry={...data,id,k:'family',kind}
   p.logs=p.logs.filter(x=>x.id!==id)
   p.logs.unshift(entry)
   if(kind==='baby'){
    const litter=p.logs.find(x=>x.id===litterId)
    if(litter.count)litter.count=String(Math.max(+litter.count,p.logs.filter(x=>x.litterId===litterId).length))
    if(create)createChild(s,p,entry,litter)
   }
   if(kind==='litter')for(const b of p.logs)if(b.litterId===id)b.date=data.date
   if(kind==='pregnancy'&&mate&&mate.result==='Ожидается')p.logs.find(x=>x.id===mate.id).result='Беременность подтверждена'
  })
 })
 if(kind==='mate'||kind==='baby')readPhoto=setupPhoto(l)
 if(kind==='mate'){
  const partner=$('[name=partnerId]'),manual=$('.manual')
  partner.onchange=()=>manual.hidden=manual.disabled=!!partner.value
  partner.onchange()
 }
 if(kind==='litter'){
  const pregnancy=$('[name=pregnancyId]'),mate=$('[name=mateId]'),other=$('[name=other]')
  mate.onchange=()=>other.parentElement.hidden=!!mate.value
  if(pregnancy){
   pregnancy.onchange=()=>{
    const linked=familyItem(pregnancy.value)?.mateId
    if(linked)mate.value=linked
    mate.disabled=!!linked
    mate.onchange()
   }
   pregnancy.onchange()
  }
  mate.onchange()
 }
 if(kind==='baby'){
  const form=$('form'),child=relative(l.childId)
  form.insertAdjacentHTML('beforeend',child?btn('switch:'+child.id,'Открыть паспорт · '+esc(child.name),'passportLink'):btn('promote','Создать паспорт питомца','passportLink'))
  if(!child)$('.passportLink').onclick=()=>{
   form.dataset.promote='yes'
   form.requestSubmit(form.querySelector('.primary'))
   delete form.dataset.promote
  }
 }
}
function createChild(s,parent,b,litter){
 if(s.pets.some(p=>p.id===b.childId))return
 const mate=parent.logs.find(x=>x.id===litter.mateId)
 const partner=s.pets.find(p=>p.id===mate?.partnerId)
 const child={id:crypto.randomUUID(),logs:[],name:b.value,sex:b.sex,birth:litter.date,color:b.color,
  species:parent.species||'',breed:parent.breed||'',photo:b.photo,photoSource:b.photoSource,crop:b.crop}
 const self=litter.role==='Отец'?'father':'mother',other=self==='mother'?'father':'mother'
 child[self]=parent.name
 child[self+'Id']=parent.id
 child[other]=partner?.name||mate?.value||litter.other||''
 child[other+'Id']=partner?.id||''
 if(b.grams)child.logs.push({id:crypto.randomUUID(),k:'weight',date:litter.date,value:String(Number(b.grams)/1000),note:'Вес при рождении'})
 b.childId=child.id
 s.pets.push(child)
 s.active=child.id
}
function parentFields(p){
 return '<details class="extra"><summary>Родители</summary>'+['mother','father'].map(key=>{
  const title=key==='mother'?'Мать':'Отец'
  const parent=relative(p[key+'Id'])
  return parent?line('switch:'+parent.id,esc(parent.name),avatar(parent),title):field(key,title,p[key])
 }).join('')+'</details>'
}
async function removeFamily(id){
 const children=babies(id)
 const warning=children.length?'Удалить помёт вместе с карточками детёнышей? Отдельные паспорта сохранятся.':'Удалить запись?'
 if(!confirm(warning))return
 await commit((s,p)=>{
  p.logs=p.logs.filter(l=>l.id!==id&&l.litterId!==id)
  for(const l of p.logs){
   if(l.mateId===id)l.mateId=''
   if(l.pregnancyId===id)l.pregnancyId=''
  }
 })
}
