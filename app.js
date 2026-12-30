const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const products=brand.products, reduce=matchMedia('(prefers-reduced-motion:reduce), (max-height:500px)')
const img=(file,cls='',alt='')=>'<img class="'+cls+'" src="a/'+file+'.webp" alt="'+alt+'">'
const labels=['blink<em>it</em>','zepto','Swiggy Instamart']
let active=0, chapter=-1,manual=.395,frame=0
all('.founder').forEach(a=>{a.href=brand.founder;a.target='_blank';a.rel='noopener noreferrer'})
function menu(on){$('header').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on);$('#menu').textContent=on?'×':'☰'}
$('#menu').onclick=()=>menu(!$('.open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.open')){menu(false);$('#menu').focus()}})
const ribbon='<div>'+['Fresh greens','Big flavour','Serious crunch','Tear. Toss. Devour.'].map((s,i)=>s+img('i'+[0,3,4,2][i])).join('').repeat(2)+'</div>'
$('.belt').innerHTML=ribbon.repeat(2)
const layout=[[17,21,23,-14],[80,30,9,65],[15,65,20,-29],[83,51,23,23],[27,84,17,30],[32,3,11,20],[15,43,14,-40],[94,71,6,30],[30,15,6,-10]]
function scene(el,p,k){
 const old=el.querySelector('.scene')
 const layer=document.createElement('div');layer.className='scene'
 if(old && old.dataset.built&&!reduce.matches&&el.getBoundingClientRect().bottom>0){
 old.animate([{opacity:1},{opacity:0,transform:'translateX(55%) rotate(22deg)'}],{duration:430,fill:'forwards'}).onfinish=()=>old.remove()
 }else old?.remove()
 layer.dataset.built='1'
 layer.style.setProperty('--tilt',['11deg','-10deg','7deg'][k])
 layer.innerHTML=img(p.image,'pack',p.name+' salad kit')+p.art.map((item,i)=>{
 let [x,y,w,r]=layout[i]
 if(k===1){x=100-x;y+=i%2?4:-2;r+=40}
 if(k===2){y+=Math.sin(i*3.2+1)*6;r-=45}
 return '<div class="food" style="--x:'+x+'%;--y:'+y+'%;--r:'+r+'deg;--w:'+w+'%;--d:'+(.08+i*.043)+'s;--dx:'+(x>50?270:-270)+'%;--dy:'+(y>50?190:-190)+'%">'+img('i'+item)+'</div>'
 }).join('')
 el.prepend(layer)
}
function select(n){
 active=(n+3)%3;const p=products[active]
 for(const key of ['color','ink','bg','accent']) document.body.style.setProperty('--'+key,p[key])
 all('.show').forEach(el=>scene(el,p,active))
 $('.switch strong').textContent=p.name
 $('#details').innerHTML='<h2>'+p.name.replace(' ','<br>')+'</h2><p>'+p.description+'</p><div class="list">'+p.ingredients.join(' · ')+'</div><b>with '+p.dressing+'</b><a class="btn" href="#order">Order Now <svg><use href="#bag"/></svg></a>'
 all('.tabs').forEach(t=>[...t.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===active)))
 $('#availability').textContent=brand.availability
 $('#stores').replaceChildren();$('#shops').replaceChildren()
 brand.platforms.forEach((name,i)=>{
 const url=p.links[i],a=document.createElement(url?'a':'div')
 if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer'}
 a.innerHTML='<strong>'+labels[i]+'</strong>'+(url?'Shop '+p.name+' ↗':'Listing pending')
 $('#stores').append(a)
 const link=document.createElement('a');link.href=url||'#order';link.textContent=name+(url?' ↗':'');$('#shops').append(link)
 })
}
all('.tabs').forEach(t=>products.forEach((p,i)=>{const button=document.createElement('button');button.textContent=p.name;button.onclick=()=>select(i);t.append(button)}))
all('.switch button').forEach((b,i)=>b.onclick=()=>select(active+(i?1:-1)))
all('.show').forEach(el=>{
 let x,y
 el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 el.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y)*1.4)select(active-Math.sign(dx))}
 function tilt(x,y){
 const layer=el.firstElementChild
 layer.style.transform='perspective(900px) rotateY('+x*9+'deg) rotateX('+(-y*7)+'deg)'
 layer.querySelectorAll('.food').forEach((a,i)=>a.style.translate=x*(i%3+1)*18+'px '+y*(i%3+1)*16+'px')
 }
 el.onpointermove=e=>{if(reduce.matches||e.pointerType!=='mouse')return;const b=el.getBoundingClientRect();tilt((e.clientX-b.left)/b.width-.5,(e.clientY-b.top)/b.height-.5)}
 el.onpointerleave=()=>tilt(0,0)
})
select(0)
all('.btn').forEach(a=>{a.onpointermove=e=>{if(e.pointerType==='mouse'&&!reduce.matches){let b=a.getBoundingClientRect();a.style.transform='translate('+(e.clientX-b.left-b.width/2)*.08+'px,'+(e.clientY-b.top-b.height/2)*.13+'px)'}};a.onpointerleave=()=>a.style.transform=''})
$('.trio').innerHTML=['c','n','p'].map(f=>img(f)).join('')
$('.steps').innerHTML=[['Tear','Open your salad kit.',img('c','tear').repeat(2)],['Pour','Tip the base into a bowl.',img('b0')+img('i4','drop')],['Dress','Drizzle over the dressing.',img('b2')+img('b3','dressing')],['Toss & enjoy','Mix it up and dig in.',img('b1','toss')]].map(([name,text,art],i)=>'<div class="step"><span>0'+(i+1)+'</span><div class="mini">'+art+'</div><h3>'+name+'</h3><p>'+text+'</p></div>').join('')
const chapters=[
 [0,'Fresh from<br>the start.','Crisp romaine, sweet corn and cilantro.'],
 [.245,'All packed<br>together.','The greens go in first. Then comes the crunch.'],
 [.396,'Inside<br>the kit.','Tap a label to explore the ingredients.'],
 [.61,'Into<br>the bowl.','Tear it open. Pour in the greens, corn and toppings.'],
 [.805,'The finishing<br>drizzle.','Creamy chili lime dressing ties it all together.'],
 [.99,'From packet<br>to perfection.','Give it a toss. Mexican Corn is ready for your fork.']]
chapters.forEach(([t,name],i)=>{
 let b=document.createElement('button');b.textContent='0'+(i+1);b.setAttribute('aria-label',name.replace('<br>',' '));b.onclick=()=>{manual=t;if(!reduce.matches)scrollTo({top:$('#inside').offsetTop+($('#inside').offsetHeight-innerHeight)*t,behavior:'instant'});chapter=-1;draw()};$('#chapters').append(b)
})
const film=$('#movie'),pouch=$('#pouch'),dish=$('#dish'),sachet=$('#sachet'),stream=$('#pour path'),seal=$('.seal'),spots=$('#hotspots')
const parts=[['Fresh stuff',18,42,'Romaine, sweet corn and cilantro form the fresh base.'],['Crunch',79,39,'Pumpkin seeds give each forkful a little snap.'],['Dressing',79,81,'Creamy chili lime dressing brings tang and heat.'],['Extras',19,80,'Crumbled Cotija adds a salty finish.']]
parts.forEach(([name,x,y,text])=>{let b=document.createElement('button');b.style.left=x+'%';b.style.top=y+'%';b.textContent=name+' +';b.onclick=()=>$('.caption p').textContent=text;spots.append(b)})
const bits=Array.from({length:27},(_,i)=>{
 let el=new Image(),kind=[0,4,2,1,0,1,2,4,0,1,6,5,5][i%13]
 el.alt='';el.src='a/i'+kind+'.webp';el.className='bit';film.insertBefore(el,$('#pouch'))
 return {el,kind,size:[19,7,14,0,13,9,11][kind]*(i>12?.7:1),group:kind===5?1:kind===6?3:0}
})
const clamp=x=>Math.min(1,Math.max(0,x)),lerp=(a,b,t)=>a+(b-a)*t
function place(el,x,y,r,s=1){el.style.transform='translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')'}
function draw(){
 frame=0
 const rect=$('#inside').getBoundingClientRect(),w=film.clientWidth/100
 $('header').classList.toggle('compact',scrollY>45)
 $('#progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'
 if((rect.top>innerHeight||rect.bottom<0)&&chapter>=0)return
 const t=reduce.matches?manual:clamp(-rect.top/(rect.height-innerHeight)),phase=(a,b)=>clamp((t-a)/(b-a)),ease=(a,b)=>{let f=phase(a,b);return f*f*(3-2*f)}
 const idx=[.105,.295,.48,.71,.893].filter(k=>t>=k).length
 if(idx!==chapter){
 chapter=idx;$('.caption h2').innerHTML=chapters[idx][1];$('.caption p').textContent=chapters[idx][2]
 all('#chapters button').forEach((b,i)=>b.setAttribute('aria-current',idx===i))
 }
 const open=ease(.06,.13)-ease(.265,.29)+ease(.463,.49),rise=ease(.025,.137),explode=ease(.30,.377)-ease(.431,.48),tip=ease(.48,.558),gone=ease(.675,.745),finish=ease(.884,1)
 pouch.style.visibility=(gone===1||rise===0)?"hidden":"visible";dish.style.visibility=t<.45?"hidden":"visible";let py=130-110*rise+7*tip-140*gone,px=50-4*tip-85*gone
 place(pouch,(px-16)*w,(py-3.5)*w,tip*127-7*Math.sin(t*20)*(1-tip),1-tip*.49)
 pouch.style.setProperty('--open',open);seal.style.transform='translateY('+(-open*13)+'%) rotate('+open*19+'deg)';seal.style.opacity=1-open
 place(dish,0,w*(100*(1-ease(.45,.556))-20*finish-3*Math.sin(finish*Math.PI*2)),3*Math.sin(4*Math.PI*finish),1+.23*finish)
 dish.children[1].style.maskImage='radial-gradient(ellipse at 50% 51%,black '+(ease(.575,.685)*100-17)+'%, transparent '+(ease(.575,.685)*100)+'%)'
 dish.children[2].style.clipPath='inset(0 '+(100*(1-ease(.77,.868)))+'% 0 0)'
 bits.forEach(({el,kind,size,group},i)=>{
 const angle=i*2.4,radius=16+(i*17%27),fall=phase(.105+i*.004,.16+i*.004),out=phase(.552+(group===1?.076:(i%10)*.007),.636+(group===1?.076:(i%10)*.007))
 let x=lerp(50+Math.cos(angle+t*2)*radius,50,fall),y=lerp(45+Math.sin(angle+t*2)*radius,33,fall*fall)-30*Math.sin(fall*Math.PI)
 let scale=1-fall*.6,rotation=i*79+fall*240+t*90
 if(fall===1){
 const [,gx,gy]=parts[group]
 x=lerp(50,gx+Math.cos(angle)*8,explode);y=lerp(35,gy-13+5*Math.sin(angle),explode)-8*Math.sin(explode*Math.PI)
 scale=(.5+.4*explode)*(group===0&&i>7?0:1)
 if(t>.49){
 x=lerp(46,25+i*37%51,out)+Math.sin(out*Math.PI)*(i%2?5:-4);y=27+out*out*(30+i%8);rotation+=out*260;scale=.71*(1-ease(.67,.74)*out)
 scale*=1-clamp((out-.87)/.13)
 }
 }
 el.style.zIndex=out>0?2:0;el.style.visibility=scale===0||(fall===1&&!explode&&!out)?'hidden':'visible'
 el.style.width=size+'%';place(el,(x-size/2)*w,(y-size/2)*w,rotation,scale)
 })
 const drizzle=ease(.766,.864),enter=ease(.694,.757),exit=ease(.866,.918)
 let sx=24+drizzle*50,sy=26+4*Math.sin(drizzle*Math.PI*3)
 if(t<.49){sx=lerp(50,70,explode);sy=lerp(45,74,explode)}
 place(sachet,(sx-2.6)*w,(sy-14.7)*w,t<.49?12:-37,t<.49?explode:enter-exit)
 const xx=sx*6,yy=sy*6
 stream.setAttribute('d','M'+xx+' '+yy+' Q'+(xx-24)+' '+(yy+60)+' '+(xx-9)+' '+(365+33*Math.sin(drizzle*19)))
 stream.style.strokeDasharray=phase(.744,.772)+' 2';stream.style.strokeDashoffset=-phase(.866,.89);stream.style.opacity=t>.743&&t<.89?1:0
 spots.hidden=explode<.83
}
function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
addEventListener('resize',schedule);addEventListener('scroll',schedule,{passive:true});reduce.addEventListener('change',schedule);draw()

