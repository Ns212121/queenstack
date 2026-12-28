"use strict";
if (location.hostname === 'queenstack.firebaseapp.com') {
  location.replace('https://queenstack.web.app' + location.pathname + location.search + location.hash);
}

// A single reversible camera path. Wheel, trackpad, touch, keyboard and scrollbar all stay native.
const $=s=>document.querySelector(s);
const stage=$('#stage'), root=document.documentElement, track=$('main');
const lid=$('#lid'),strap=$('#strap'),deck=$('#deck'),ring=$('.link'),cover=$('#cover');
const header=$('#opening'),title=$('.title-art'),campus=$('#opening p'),scrollCue=$('.scroll');
const front=$('.relief'),white=$('.backing'),note=$('.note'),meta=$('#metadata'),end=$('footer'),wash=$('#wash');
// Order by event date, not post date. The first <time> is the start of a multi-day event.
const archive=$('#work'), passes=[];
const stories=[...archive.querySelectorAll('article')];
const starts=story=>story.querySelector('.where time').dateTime;
stories.sort((a,b)=>starts(b).localeCompare(starts(a)));
archive.append(...stories);
let lightMotion=false;
const still=matchMedia('(prefers-reduced-motion:reduce)');
const narrow=matchMedia('(max-aspect-ratio:11/10),(max-width:760px)');
const {sin,cos,PI,min,max,abs}=Math;
const rad=PI/180;
const mix=(a,b,t)=>a+(b-a)*t, clamp=x=>max(0,min(1,x)), step=(p,a,b)=>clamp((p-a)/(b-a));
const smooth=t=>t*t*(3-2*t), ease=(p,a,b)=>smooth(step(p,a,b)), pulse=t=>sin(t*PI);
const tr=(x,y)=>'translate3d('+x+'px,'+y+'px,0)';
const rot=a=>' rotate('+a+'deg)';
const turn=(x,y,a)=>[x*cos(a*rad)-y*sin(a*rad),y*cos(a*rad)+x*sin(a*rad)];
const transforms=new WeakMap(), opacities=new WeakMap();
function move(el,tf){
  if(transforms.get(el)===tf)return;
  transforms.set(el,tf);
  el.style.transform=tf;
}
const set=(el,k,v)=>el.style.setProperty(k,v);
function visible(el,value){
  const opacity=clamp(value);
  if(opacities.get(el)===opacity)return;
  opacities.set(el,opacity);
  const visibility=opacity>.0004?'visible':'hidden';
  if(el.style.visibility!==visibility)el.style.visibility=visibility;
  el.style.opacity=opacity;
}
// The archive gains one beat per additional ticket.
const interval=1.12, moreTime=interval*(stories.length-4);
const total=11.56+moreTime;
const upcoming=$('#chapter-2027'),keepsake=$('.keepsake'),nextCopy=$('.next-copy'),endBrand=$('.end-brand');
keepsake.addEventListener('click',()=>{
  const back=keepsake.getAttribute('aria-pressed')!=='true';
  keepsake.setAttribute('aria-pressed',String(back));
  keepsake.setAttribute('aria-label',back?'See you between lectures. Flip the Chapter 2027 ticket back':'Flip the Chapter 2027 ticket');
});
// Keep the laptop and finale at their original pace. Shorten only the
// distance between events. Both scrolling and bookmarks use this mapping.
const firstPass=5.27, lastPass=firstPass+(stories.length-1)*interval;
// Leave reading time between cards without a long frozen interval.
const pace=.62, handoff=.86, stackLength=(lastPass-firstPass)*pace;
const distanceFor=t=>t-(1-pace)*max(0,min(t,lastPass)-firstPass);
const timeFor=d=>d+(1/pace-1)*max(0,min(d-firstPass,stackLength));
const sceneLength=distanceFor(total);
set(root,'--travel',sceneLength);
const stickers=$('#stickers'),bar=$('.progress'),coarse=matchMedia('(pointer:coarse)');
// Start the strap well before it enters, without making the first view wait.
let lidReady=false,strapReady=false,postersReady=false;
function preparePosters(){
  for(const pass of passes){
    const poster=pass.querySelector('.poster img');
    if(poster)poster.loading='eager';
  }
  postersReady=true;
}
function prepareRig(el){
  const image=el.querySelector('img');
  image.src=image.dataset.src;
}
const mobileArt=document.createElement('div');
mobileArt.className='statics';
mobileArt.innerHTML='<img width="2912" height="1600" loading="lazy" decoding="async" src="assets/campus-laptop.webp?v=original" alt="A laptop covered in stickers from our community events.">';
note.before(mobileArt);
const fallbackTitle=document.createElement('h2');
fallbackTitle.className='statics';
fallbackTitle.textContent='Chapter 2026';
$('.stories').prepend(fallbackTitle);
const shortDate=new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',timeZone:'UTC'});
stories.forEach((article,i)=>{
  const {poster,type,colour}=article.dataset;
  const [start,endDate]=article.querySelectorAll('.where time');
  const stamp=(endDate ? start.dateTime.slice(-2)+'–' : '')+shortDate.format(new Date((endDate||start).dateTime)).toUpperCase();
  const place=article.querySelector('.where span').textContent;
  const pass=document.createElement('div');
  pass.setAttribute('aria-hidden','true');
  pass.className='pass ticket';
  pass.toggleAttribute('data-off-campus',article.hasAttribute('data-off-campus'));
  pass.innerHTML='<div class="plastic"><div class="face">'+
    '<div class="slot"></div><div class="brand"><img src="assets/queenstack-mark.svg" alt="">Queenstack Community</div>'+
    '<span class="kind">'+type+'</span><div class="poster"></div>'+
    '<span class="date">'+stamp+'</span><img class="ticket-brand" src="assets/queenstack-mark.svg" alt="">'+
    '<div class="line"></div><div class="stub"><span class="place">'+place.toUpperCase()+'</span><span>CHAPTER 2026</span></div>'+
    '<div class="barcode"></div></div></div>';
  set(article,'--color',colour);
  let art;
  if(poster==='goa')art=$('#goa-title .coast-print').cloneNode(true);
  else if(poster==='mumbai'){
    art=document.createElement('span');
    art.className='sound-print';
    const coverArt=$('.frequency-art').cloneNode();
    coverArt.removeAttribute('class');
    art.innerHTML='<span>Devcon 8<b>Mumbai</b></span>';
    art.prepend(coverArt);
  }else art=new Image();
  if(art instanceof HTMLImageElement){
    art.loading='lazy';
    art.decoding='async';
    art.fetchPriority='low';
    art.width=800;
    art.height=480;
    art.src='assets/'+poster+'.svg';
    art.alt='';
  }
  pass.querySelector('.poster').append(art.cloneNode(true));
  if(article.querySelector('.session-open')){
    pass.classList.add('session-pass',poster+'-pass');
    if(poster==='gemini')pass.querySelector('.kind').innerHTML='<img src="assets/google-deepmind.svg" alt="Google DeepMind">';
    const label='Open '+article.querySelector('h3').textContent.trim();
    const hit=document.createElement('button');
    hit.className='session-hit';
    hit.disabled=true;
    pass.querySelector('.face').append(hit);
    const posterButton=document.createElement('button');
    posterButton.className='poster-button';
    for(const btn of [hit,posterButton]){
      btn.type='button';
      btn.dataset.event=poster;
      btn.setAttribute('aria-controls','gemini-session');
      btn.setAttribute('aria-haspopup','dialog');
      btn.setAttribute('aria-label',label);
    }
    posterButton.append(art);
    article.prepend(posterButton);
  }else {art.classList.add('statics');article.prepend(art)}
  passes.push(pass);
  deck.append(pass);
});
// Placement on the machined lid, landing angle & foreshortening, followed by two opening compositions.
// Each unit is a fraction of the width of the laptop photograph, including its transparent margin.
const placements={
  queenstack:[.4682,.3313,.2029,1.27273,3.92,-.037,.825, .05,.99],
  qub:       [.3110,.1878,.2229,2.4,1.36,-.0765,.777, .68,1.36,[.235,.193,.161,-13],[.235,.18,.31,-13]],
  goa:       [.4640,.4534,.1007,1.10793,-11.46,.046,.87, 1.63,2.45,[.763,.784,.087,13],[.753,.755,.173,13]],
  gdg:       [.2283,.3125,.1412,1.68,-9.85,-.017,.797, .97,1.72,[.095,.502,.10,12],[.12,.328,.19,12]],
  aws:       [.7008,.3565,.1417,1.50735,-12.12,.14,.877, 1.14,1.95,[.90,.472,.105,-12],[.878,.339,.184,-12]],
  deepmind:  [.2431,.4637,.2781,4.38,7.61,-.126,.885, 1.39,2.21,[.231,.789,.193,11],[.26,.761,.365,11]],
  devcon:    [.6594,.2336,.2455,3.875,3.74,.023,.784, .82,1.54,[.74,.19,.179,11],[.744,.17,.337,11]]
};
const decals=[...document.querySelectorAll('.decal')].map(el=>{
  const [u,v,w,ratio,rotEnd,skew,depth,start,stop,wide,tall]=placements[el.dataset.name];
  return {el,u,v,w,ratio,rotEnd,skew,depth,start,stop,wide,tall,name:el.dataset.name};
});
let W,H,S,headlineWidth,headlineY,portrait,active=false,hRef,wideCard,cardW,cardH,cardX,cardY,storyY,travel;
let grouped=false;
let p=0,queued=0,prev=0,refreshNeeded=true,pointerX=0,pointerY=0,aimX=0,aimY=0,first=true;
// Animate the selected artwork into the session, keeping the archive in place.
const session=$('#gemini-session'),portal=$('.portal');
const panels=Object.fromEntries(stories.map(({id})=>[id,document.getElementById(id+'-title').closest('.session-paper')]));
let currentKey='gemini';
let sessionHash='#gemini-session',paper=panels.gemini;
let originArt,opener,closing=false,sessionEffects=[],fromArchive=false,archiveY=0,archiveTravel=0;
const passHits=passes.map(p=>p.querySelector('.session-hit'));
function canReadPass(index,selected,fan) {
  const passHit=passHits[index], allow=selected||fan;
  if(!passHit||(!passHit.disabled)===allow)return;
  passHit.disabled=!allow;
  passes[index].classList.toggle('interactive',allow);
  passes[index].setAttribute('aria-hidden',String(!allow));
}
function stopEffects(){
  sessionEffects.forEach(animation=>animation.cancel());
  sessionEffects=[];
  portal.replaceChildren();
}
// Every scene uses the same reversible clock. No timers or delayed DOM changes
// survive a close, a quick second click or a browser history traversal.
// Scroll pacing only affects the archive. Keep the event transitions independent.
function animateSession(back){
  stopEffects();
  if(still.matches||!session.animate)return Promise.resolve();
  const w=session.clientWidth,h=session.clientHeight, cx=w/2,cy=h/2;
  const box=originArt?.getBoundingClientRect();
  const atSource=box?.width>0&&box.bottom>0&&box.top<h&&box.right>0&&box.left<w;
  const x=atSource?box.left+box.width/2:cx,y=atSource?box.top+box.height/2:cy;
  const sx=atSource?box.width:Math.min(w*.56,390),sy=atSource?box.height:sx*.6;
  const diag=Math.hypot(w,h),dx=x-cx,dy=y-cy;
  const smooth='cubic-bezier(.34,0,.2,1)',out='cubic-bezier(.16,.82,.24,1)';
  function run(node,frames,start,end,ease=smooth){
    const k=back?.54:1;
    const a=node.animate(frames,{duration:k*(end-start),delay:k*(back?1120-end:start),fill:'both',direction:back?'reverse':'normal',easing:ease});
    sessionEffects.push(a);
  }
  function add(className,style={},markup=''){
    const el=document.createElement('div');
    el.className=className; Object.assign(el.style,style);
    if(markup)el.innerHTML=markup;
    portal.append(el);return el;
  }
  function sheet(color){
    return add('portal-screen',{background:color});
  }
  function fade(node,start,end){
    run(node,[{opacity:0},{opacity:1}],start,end);
  }
  function iris(node,clipPaths,start,end){
    run(node,clipPaths.map(clipPath=>({clipPath})),start,end);
  }
  const moves=(...values)=>values.map(transform=>({transform}));
  // Keep the close button independent of the moving paper.
  fade($('.session-close'),590,880);
  const palette=['#4285f4','#fbbc04','#34a853','#ea4335'];
  if(currentKey==='gemini'){
    // A four-pointed aperture with curved edges, expanding from the tapped art.
    function sparkle(a,b,r){
      const pts=[];
      for(let i=0;i<60;i++){
        let angle=i*2*Math.PI/60;
        pts.push((a+r*Math.cos(angle)**3).toFixed(1)+'px '+(b+r*Math.sin(angle)**3).toFixed(1)+'px');
      }
      return 'polygon('+pts.join(',')+')';
    }
    const reveal=[sparkle(x,y,1),sparkle(cx+dx*.17,cy+dy*.17,Math.min(w,h)*.45),sparkle(cx,cy,diag*1.35)];
    const halo=sheet('linear-gradient(127deg,#5145de,#139dff 38%,#a3edff 52%,#9e77fa 72%,#ffb5db)');
    iris(halo,reveal,0,715);
    run(halo,[{opacity:1},{opacity:0}],448,795);
    iris(paper,reveal,150,865);
  }else if(currentKey==='devcon'){
    const diamond=(a,b,r)=>'polygon('+a+'px '+(b-r*1.45)+'px,'+(a+r)+'px '+b+'px,'+a+'px '+(b+r*1.45)+'px,'+(a-r)+'px '+b+'px)';
    const light=sheet('radial-gradient(ellipse,#fff4dc,#cfc7ff 50%,#9482e3)');
    iris(light,[diamond(x,y,0),diamond(cx,cy,diag)],0,520);
    run(light,[{opacity:1},{opacity:0}],480,825);
    iris(paper,[diamond(cx,cy,0),diamond(cx,cy,diag)],350,800);
    const gem=add('eth-crystal',{},'<svg viewBox="0 0 120 200"><path fill="#fcfbff" d="M60 0 2 99 60 135Z"/><path fill="#544abb" d="M60 0 118 99 60 135Z"/><path fill="#aea1fd" d="M60 0 60 73 2 99Z"/><path fill="#272556" d="M60 73 118 99 60 135Z"/><path fill="#7366cf" d="M2 99 60 73 60 135Z"/></svg><svg viewBox="0 0 120 200"><path fill="#514398" d="M2 111 60 147 118 111 60 200Z"/><path fill="#fff" d="M2 111 60 147 60 200Z"/></svg>');
    run(gem,moves(tr(dx,dy)+' scale(.1) rotateY(-83deg) rotate(-18deg)','translate3d(0,0,0) scale(1.13) rotateY(18deg) rotate(3deg)','translate3d(0,0,0) scale(1) rotateY(0deg) rotate(0deg)'),0,531,out);
    [...gem.children].forEach((part,i)=>{
      const sign=i?1:-1;
      run(part,[{transform:'translateY(0) scale(1)',opacity:1},{transform:'translateY('+sign*h*.12+'px) scale(1.75)',opacity:1,offset:.56},{transform:'translateY('+sign*h+'px) scale(5)',opacity:0}],450,962);
    });
  }else if(currentKey==='mumbai'){
    // Two curtains open into the episode. The same sequence reverses on close.
    const top=add('portal-screen',{background:'#fff5e6',borderBottom:'3px solid #c91810',bottom:'50%'});
    const bottom=add('portal-screen',{background:'#f3e6d5',borderTop:'3px solid #c91810',top:'50%'});
    for(const [i,curtain] of [top,bottom].entries()){
      const sign=i?1:-1;
      run(curtain,[{transform:tr(0,sign*h*.54)},{transform:tr(0,0),offset:.36},{transform:tr(0,0),offset:.49},{transform:tr(0,sign*h*.54)}],0,830);
    }
    fade(paper,315,388);
    run(paper.querySelector('.frequency-art'),moves('translateX(8%) scale(.84)','none'),366,970,out);
  }else if(currentKey==='cloud'){
    // A bank of soft, overlapping circles rises like the poster's cloud.
    const sky=sheet('#1464c6');
    iris(sky,['circle(0px at '+x+'px '+y+'px)','circle('+diag+'px at '+x+'px '+y+'px)'],0,473);
    fade(paper,315,451);
    run(sky,[{opacity:1},{opacity:0}],405,661);
    const size=Math.max(w*.36,h*.52);
    for(let i=0;i<6;i++){
      const delay=55+Math.abs(i-2.5)*51;
      const puff=add('float-trail',{background:i%2?'#dbf7ff':'#f3fbff',left:(w*i/5-size/2)+'px',width:size+'px',height:size+'px',top:h+'px'});
      run(puff,[{transform:tr(0,0)},{transform:tr(0,-h*.55-size*.43),offset:.52},{transform:tr(0,-h-size)}],delay,delay+728);
    }
  }else if(currentKey==='devfest'){
    fade(paper,320,466);
    palette.forEach((color,i)=>{
      const a=i%2?1:-1,b=i<2?-1:1;
      const block=add('festival-piece',{width:cx+2+'px',height:cy+2+'px',left:a<0?'0':'50%',top:b<0?'0':'50%',background:color,transformOrigin:(a<0?'100%':'0')+' '+(b<0?'100%':'0')});
      const t=i*31;
      run(block,[
        {transform:tr(dx,dy)+' rotate('+a*b*18+'deg) scale(.01)',borderRadius:'50%'},
        {transform:'rotate(0deg) scale(1.07)',borderRadius:'0%',offset:.39},
        {transform:'rotate(0deg) scale(1)',borderRadius:'0%',offset:.5},
        {transform:tr(a*w*.74,b*h*.63)+' rotate('+a*b*68+'deg) scale(.56)',borderRadius:['50%','6%','50% 0','50% 50% 0 0'][i]}
      ],t,t+871,'cubic-bezier(.32,.06,.59,.95)');
    });
  }else if(currentKey==='bedrock'){
    const ticket=opener.closest('.pass');
    const r=ticket&&atSource?ticket.getBoundingClientRect():{top:y-sy/2,left:x-sx/2,width:sx,height:sy};
    fade(paper,440,555);
    for(const side of [-1,1]){
      const shutter=add('portal-screen',{background:'repeating-linear-gradient(120deg,#ffffff07 0px 1px,transparent 1px 23px),linear-gradient(145deg,#132e48,#081524)',clipPath:side<0?'inset(0 49.96% 0 0)':'inset(0 0 0 49.96%)'});
      run(shutter,moves(tr(dx,dy)+' scale(0)','translate3d(0,0,0) scale(1)'),236,520);
      // Use a separate translate property so the two halves can slide apart.
      run(shutter,[{translate:'0px 0px'},{translate:side*52+'vw 0px'}],561,970);
    }
    const beam=add('security-scan',{left:r.left+'px',top:r.top+'px',width:r.width+'px'});
    run(beam,[{opacity:0,transform:'translateY(0px) scaleX(.04)'},{opacity:1,transform:'translateY(0px) scaleX(1)',offset:.13},{opacity:1,transform:'translateY('+r.height*.92+'px) scaleX(1)',offset:.73},{opacity:0,transform:'translateY('+r.height*.92+'px) scaleX(.5)'}],0,413,'linear');
    const seam=add('security-scan',{width:'3px',height:'100%',left:'50%',top:'0'});
    run(seam,[{opacity:0,transform:'scaleY(0)'},{opacity:1,transform:'scaleY(1)'},{opacity:0,transform:'scaleY(1)'}],376,655);
  }else if(currentKey==='antigravity'){
    const target=paper.querySelector('.dispatch-print');
    const end=target.getBoundingClientRect();
    const art=add('foldover',{width:sx+'px',height:sy+'px',left:x-sx/2+'px',top:y-sy/2+'px',background:'#faf9fd'},'<img src="assets/antigravity.svg" alt="">');
    run(art,[{transform:'rotate(0) scale(1)',opacity:1},{transform:tr(-dx*.42,-dy*.52-h*.16)+' rotate(-15deg) scale(.88)',opacity:1,offset:.4},{transform:tr(end.left+end.width/2-x,end.top+end.height/2-y)+' rotate(4deg) scale('+end.width/sx+')',opacity:0}],0,910);
    run(paper,[{opacity:0,transform:'translateY(20%)'},{opacity:1,transform:'translateY(0%)'}],198,775);
    for(let i=0;i<26;i++){
      const a=i*2.4,depth=.4+(i%7)*.1;
      const dot=add('float-trail',{left:x+'px',top:y+'px',width:9+depth*15+'px',height:'5px',background:palette[i%4]});
      run(dot,[{opacity:0,transform:'scale(.1)'},{opacity:.89,offset:.22},{opacity:0,transform:tr(depth*w*.58*Math.cos(a),-depth*(.55+.42*Math.sin(a))*h)+' rotate('+(i*47)+'deg) scale(1.6)'}],i*7,770+i*9,out);
    }
    run(target,[{opacity:0,transform:'translateY(60px) rotate(-8deg)'},{opacity:1,transform:'translateY(-7px) rotate(5deg)'},{opacity:1,transform:'rotate(4deg)'}],444,1100);
  }else if(currentKey==='goa'){
    const post=paper.querySelector('.postcard'), dest=post.querySelector('.coast-print').getBoundingClientRect();
    const frame={width:dest.width+'px',height:dest.height+'px',left:dest.left+'px',top:dest.top+'px'};
    const start=tr(x-dest.left-dest.width/2,y-dest.top-dest.height/2);
    const front=add('foldover',{...frame,background:'#043923',padding:Math.round(dest.height*.11)+'px'},'<img alt="" src="assets/hacker-house-goa.png">');
    const reverse=add('foldover goa-print-flip',frame);
    const turn=(a,b)=>'perspective(1450px) rotateY('+a+'deg) rotateZ('+b+'deg)';
    for(const [j,face] of [front,reverse].entries()){
      run(face,moves(start+' '+turn(-180*j,-14)+' scale('+Math.max(.08,sx/dest.width)+')',tr(0,-h*.05)+' '+turn(92-180*j,7)+' scale(.84)',tr(0,0)+' '+turn(180-180*j,-2)+' scale(1)'),0,903);
      run(face,[{opacity:1},{opacity:0}],716,999);
    }
    fade(paper,300,764);
    fade(post,615,944);
    fade(post.querySelector('figcaption'),717,1060);
    // Imprint the event mark as the print settles.
    run(post.querySelector('.goa-imprint'),[
      {transform:'rotate(-5deg) scale(1.16)',opacity:0},
      {transform:'scale(.975)',opacity:1,offset:.68},
      {transform:'scale(1)',opacity:1}
    ],790,1100,out);
  }
  const order=paper.querySelectorAll('.session-heading,.session-kicker,.session-names span,.session-people p,.session-program');
  order.forEach((node,i)=>{
    const fly=currentKey==='antigravity', n=Math.min(i,7), t=443+n*32;
    run(node,[{opacity:0,transform:fly?tr((i%2?-1:1)*40,95)+' rotate(-5deg)':tr(0,21)},{opacity:1,transform:'none'}],t,t+423,out);
  });
  return Promise.all(sessionEffects.map(a=>a.finished.catch(()=>{})));
}

let transitionId=0;
function clearExit(){
  stopEffects();
  session.classList.remove('leaving');
  session.inert=false;
  closing=false;
}
const episode=$('.episode'), episodeCover=$('.episode-cover'), podcast=episode.closest('.mumbai');
episodeCover.addEventListener('click',()=>{
  const frame=document.createElement('iframe');
  frame.title='Beyond Blockchain: BNB Chain, Web3 & On-Chain Art | Podcast';
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen=true;
  frame.src='https://www.youtube-nocookie.com/embed/_I6MP-RDnwc?autoplay=1&playsinline=1&rel=0';
  episode.replaceChildren(frame);
  frame.focus({preventScroll:true});
});
function resetPodcast(){
  if(!episodeCover.isConnected)episode.replaceChildren(episodeCover);
}
function positionRecap(){
  if(sessionHash.endsWith('-gallery')){
    const gallery=paper.querySelector('.recap');
    photoGalleries.get(paper)?.start();
    paper.scrollTop=Math.max(0,gallery.offsetTop-Math.max(24,(paper.clientHeight-gallery.offsetHeight)/2));
  }else{
    paper.scrollTop=sessionHash==='#devcon-podcast'?paper.scrollHeight:0;
  }
}

function enterSession(trigger,remember=true){
  if(session.open)return;
  if(queued){cancelAnimationFrame(queued);queued=0;prev=0}
  const id=++transitionId;
  if(closing)clearExit();
  opener=trigger;
  const key=trigger.dataset.event;
  currentKey=key;
  sessionHash=remember?'#'+key+'-session':location.hash;
  paper=panels[key];
  // A single player preserves the original #devcon-podcast bookmark and speaker links.
  if((key==='mumbai'||key==='devcon')&&podcast.parentElement!==paper){
    paper.insertBefore(podcast,paper.querySelector('.session-bottom'));
  }
  if(key==='mumbai'||key==='devcon'){
    $('#episode-title').innerHTML=key==='mumbai'?'Beyond <span>Blockchain</span>':'From GIFT City<br>to <span>Mumbai</span>';
  }
  for(const panel of Object.values(panels))panel.hidden=panel!==paper;
  session.setAttribute('aria-labelledby',key+'-title');
  originArt=active?$('.'+key+'-pass .poster'):$('#'+key+' .poster-button');
  fromArchive=remember;
  archiveY=scrollY;
  archiveTravel=active?travel:0;
  if(remember)history.pushState({queenstackSession:true},'',sessionHash);
  root.classList.add('reading-session');
  const episodeImage=paper.querySelector('.episode-image[data-src]');
  if(episodeImage){
    episodeImage.src=episodeImage.dataset.src;
    episodeImage.removeAttribute('data-src');
  }
  const gallery=paper.querySelector('.recap');
  if(gallery && !photoGalleries.has(paper))photoGalleries.set(paper,mountGallery(gallery));
  session.showModal();
  photoGalleries.get(paper)?.reset();
  positionRecap();
  $('.session-close').focus({preventScroll:true});
  animateSession(false).then(()=>{if(id===transitionId)stopEffects()});
}
// Fragment navigation can jump to the translated article instead of its scroll scene.
function restoreArchivePosition(){
  const y=active&&archiveTravel?archiveY*travel/archiveTravel:archiveY;
  if(Math.abs(scrollY-y)>.5)window.scrollTo(0,Math.round(y));
}
async function exitSession(){
  if(!session.open||closing)return;
  if(viewer.open)viewer.close();
  const id=++transitionId;
  closing=true;
  // Release modal input immediately. Render only a non-interactive exit animation.
  stopEffects();
  session.classList.add('leaving');
  resetPodcast();
  session.close();
  session.inert=true;
  root.classList.remove('reading-session');
  restoreArchivePosition();
  // Preserve the existing measured stage. Re-evaluate after history restoration
  // without re-reading all the article heights twice on every close.
  schedule();
  requestAnimationFrame(()=>{
    if(closing&&transitionId===id)restoreArchivePosition();
  });
  if(opener?.isConnected&&!opener.disabled)opener.focus({preventScroll:true});
  try{await animateSession(true)}
  finally{if(id===transitionId)clearExit()}
}
function returnToArchive(){
  if(closing)return;
  if(fromArchive&&history.state?.queenstackSession&&location.hash===sessionHash){
    history.back();
  }else{
    if(location.hash===sessionHash)history.replaceState(null,'','#'+currentKey);
    exitSession();
  }
}
document.querySelectorAll('button[aria-controls="gemini-session"]').forEach(el=>el.addEventListener('click',()=>enterSession(el)));
$('.session-close').addEventListener('click',returnToArchive);
document.querySelectorAll('.session-return').forEach(btn=>btn.addEventListener('click',returnToArchive));
session.addEventListener('cancel',e=>{e.preventDefault();returnToArchive()});
const photoGalleries=new Map();
const saveData=navigator.connection?.saveData===true;
function mountGallery(gallery){
  // Loop only the edges. These clones share decoded images with the main gallery.
  const reel=gallery.querySelector('.frames'),shots=Array.from(reel.children);
  const counter=gallery.querySelector('.count b'),caption=gallery.querySelector('.photo-info span');
  shots.forEach((frame,i)=>frame.dataset.count=String(i+1).padStart(2,'0')+' / '+shots.length);
  function edgeCopy(shot){
    const copy=shot.cloneNode(true);
    copy.setAttribute('aria-hidden','true');
    return copy;
  }
  reel.prepend(...shots.slice(-3).map(edgeCopy));
  reel.append(...shots.slice(0,3).map(edgeCopy));
  const strip=Array.from(reel.children);
  const pictures=strip.map(shot=>shot.querySelector('img'));
  const enlarge=document.createElement('button');
  enlarge.type='button';
  enlarge.className='photo-expand';
  enlarge.setAttribute('aria-haspopup','dialog');
  enlarge.setAttribute('aria-controls','photo-view');
  enlarge.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg>';
  enlarge.addEventListener('click',()=>showPhoto(pictures[focusIndex]));
  let photoIndex=0,focusIndex=-1,frameRequest=0,settleTimer,destination=null;
  let warm=false,observer,halfWidth=0;
  const centers=new Map();
  const centerOf=node=>centers.get(node);

  // Keep the visible photos and one swipe in either direction ready. A narrow
  // screen needs just three frames. Wider displays can show more at the edges.
  function loadAround(index){
    if(!warm||index<0)return;
    const center=centerOf(strip[index]);
    const reach=halfWidth*(saveData?1.02:1.35);
    // Request the selected full-quality image first, then work out from the centre.
    loadPhoto(index,true);
    for(const step of [-1,1]){
      for(let i=index+step;i>=0&&i<strip.length;i+=step){
        if(i!==index+step&&Math.abs(centerOf(strip[i])-center)>reach)break;
        loadPhoto(i,false);
      }
    }
  }
  function loadPhoto(index,selected){
    const image=pictures[index],source=image.dataset.src;
    if(!source){
      if(selected&&!image.complete)image.fetchPriority='high';
      return;
    }
    image.fetchPriority=selected?'high':'low';
    image.loading='eager';
    image.src=source;
    image.removeAttribute('data-src');
  }
  function start(){
    if(warm)return;
    warm=true;
    observer?.disconnect();
    loadAround(focusIndex);
  }
  if('IntersectionObserver' in window){
    observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting))start();
    },{root:gallery.closest('.session-paper'),rootMargin:saveData?'100px 0px':'400px 0px'});
    observer.observe(gallery);
  }else start();

  function nearest(){
    const center=reel.scrollLeft+halfWidth;
    return strip.reduce((a,b)=>Math.abs(centerOf(a)-center)<Math.abs(centerOf(b)-center)?a:b);
  }
  function describeFrame(node){
    const next=strip.indexOf(node);
    if(next===focusIndex)return;
    const index=Number(node.dataset.num);
    if(focusIndex>=0)strip[focusIndex].classList.remove('current');
    // Only update the frames crossed on this swipe, not the entire strip.
    for(let i=Math.max(0,Math.min(focusIndex,next));i<Math.max(focusIndex,next);i++){
      strip[i].classList.toggle('past',i<next);
    }
    node.classList.add('current');
    enlarge.setAttribute('aria-label','Enlarge photo, '+pictures[next].alt);
    node.append(enlarge);
    if(focusIndex<0||photoIndex!==index){
      caption.textContent=pictures[next].alt;
      counter.textContent=String(index+1).padStart(2,'0');
      if(!still.matches&&!lightMotion)caption.animate?.([{opacity:.15,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:190});
    }
    photoIndex=index;
    focusIndex=next;
    loadAround(next);
  }
  function placeShot(node,smooth=false){
    if(!node||!halfWidth)return;
    const left=centerOf(node)-halfWidth;
    if(smooth&&!still.matches&&Math.abs(reel.scrollLeft-left)>1){
      start();
      loadAround(strip.indexOf(node));
      destination=node;
      reel.scrollTo({left,behavior:'smooth'});
    }else{
      destination=null;
      reel.scrollLeft=left;
      describeFrame(node);
    }
  }
  function resetGallery(){
    clearTimeout(settleTimer);
    halfWidth=reel.clientWidth/2;
    if(!halfWidth)return;
    for(const shot of strip)centers.set(shot,shot.offsetLeft+shot.offsetWidth/2);
    placeShot(shots[photoIndex]);
  }
  function finishSwipe(){
    if(!halfWidth||!session.open||!paper.contains(gallery))return;
    destination=null;
    const node=nearest();
    describeFrame(node);
    if(!shots.includes(node))placeShot(shots[photoIndex]);
  }
  reel.addEventListener('scroll',()=>{
    if(!frameRequest)frameRequest=requestAnimationFrame(()=>{
      frameRequest=0;
      if(halfWidth&&session.open&&paper.contains(gallery))describeFrame(nearest());
    });
    if(!('onscrollend' in reel)){
      clearTimeout(settleTimer);
      settleTimer=setTimeout(finishSwipe,320);
    }
  },{passive:true});
  reel.addEventListener('scrollend',()=>{
    // The first and last loop copies can hit the scroll boundary before their centre.
    if(destination){
      const stop=max(0,min(reel.scrollWidth-reel.clientWidth,centerOf(destination)-halfWidth));
      if(Math.abs(stop-reel.scrollLeft)>2)return;
    }
    finishSwipe();
  });
  for(const event of ['pointerdown','wheel','touchstart'])reel.addEventListener(event,()=>{destination=null},{passive:true});
  function advance(step){
    const start=destination||nearest();
    const target=strip[strip.indexOf(start)+step];
    placeShot(target||shots[(Number(start.dataset.num)+step+shots.length)%shots.length],true);
  }
  gallery.querySelectorAll('nav button').forEach((button,i)=>button.onclick=()=>advance(i?1:-1));
  reel.addEventListener('keydown',event=>{
    if(event.key==='Enter'&&event.target===reel&&focusIndex>=0){
      event.preventDefault();
      showPhoto(pictures[focusIndex]);
    }
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();
      advance(event.key==='ArrowLeft'?-1:1);
    }
  });
  reel.addEventListener('click',event=>{
    const frame=event.target.closest('.negative');
    if(frame&&frame!==strip[focusIndex])placeShot(frame,true);
  });
  new ResizeObserver(resetGallery).observe(reel);
  return {reset:resetGallery,start};
}

function measure(){
  refreshNeeded=false;
  grouped=false;
  portrait=narrow.matches;
  active=!still.matches && innerWidth>=335 && (portrait ? innerHeight>=610 : innerHeight>=470);
  root.classList.toggle('running',active);
  if(!active){keepsake.disabled=false;return}
  W=stage.clientWidth;H=stage.clientHeight;
  const maxText=max(...stories.map(s=>s.offsetHeight));
  if((portrait && (H-maxText<272 || W<335 || H<610))||(!portrait&&(maxText>.79*H || H<470))){
    active=false;keepsake.disabled=false;root.classList.remove('running');return
  }
  // Use the stable stage as the ruler. Browser toolbar resizes should not
  // skip a scene, even at the end of a long mobile swipe.
  travel=max(1,H*sceneLength);
  headlineWidth=portrait?min(W*.92,820):min(W*.635,1.29*H,1240);
  headlineY=portrait?H*.464:H*.45;
  set(root,'--brand-width',headlineWidth+'px');
  set(root,'--logo-y',headlineY+'px');
  set(root,'--line-y',(headlineY+max(headlineWidth*.102,portrait?66:62))+'px');
  S=min(W*(portrait?.87:.90),H*1.004,1480);
  hRef=min(1600,max(560,S*1.34));
  set(root,'--rig',hRef+'px');
  wideCard=min(W*.69,H*.451,640);
  if(portrait){
    const available=H-maxText-.207*H;
    cardH=min(W*.78,H*.414,available);
    cardW=cardH*.704;cardX=.5*W;cardY=H*.117+cardH*.5;
    storyY=cardY+cardH*.5+H*.042+maxText*.5;
  }else{
    cardW=min(.323*W,H*.446,605);cardH=cardW/.704;
    cardX=.288*W;cardY=.522*H;storyY=.522*H;
  }
  fanLayout=layoutFan();
  set(deck,'--pw',wideCard+'px');
  set(deck,'--ticket-width',cardW+'px');
  for(const a of stories)a.style.top=storyY+'px';
  for(const [i,d] of decals.entries()){
    if(!i){
      d.from=[W/2-.42123288*headlineWidth,headlineY,headlineWidth*.15753425,0];
    }else{
      const [x,y,w,r]=portrait?d.tall:d.wide;
      const span=portrait?min(W,830):min(W,H*2.12,2040);
      d.from=[W/2+(x-.5)*span,H*y,w*span,r];
    }
    d.basis=max(S*d.w,d.from[2],140);
    d.el.style.width=d.basis+'px';
    d.el.style.height=d.basis/d.ratio+'px';
  }
}
// Once every decal has landed, the seven stickers form one rigid surface.
// Move the parent through the zoom. Rebuild the local poses only when needed.
const originX=.1985, originY=.71775;
const landingTime=max(...decals.map(d=>d.stop));
function attachDecals(){
  for(const d of decals){
    const x=(d.u-originX)*S-d.basis/2, y=(d.v-originY)*S-d.basis/d.ratio/2;
    move(d.el,tr(x,y)+rot(d.rotEnd)+' scale('+(S*d.w/d.basis)+') matrix(1,0,'+d.skew+','+d.depth+',0,0)');
    d.el.classList.add('landed');
    d.landed=true;
    d.z=d.name==='queenstack'?3:2;
    d.el.style.zIndex=d.z;
  }
  visible(white,1);visible(front,0);
  grouped=true;
}
// Pointer parallax reuses the last scroll pose, including the in-flight rotations.
function placeSticker(d){
  move(d.el,tr(d.left+aimX*d.shiftX,d.top+aimY*d.shiftY)+d.pose);
}
function drawLaptop(t){
  const travelIn=ease(t,.026,1.05),out=1-travelIn;
  const angle=ease(t,.68,2.75);
  const lower=ease(t,2.07,3.14),zoom=ease(t,3.23,4.32),lift=ease(t,4.51,5.22);
  const flying=step(t,2.24,3.14),lay=ease(flying,0,.9),swing=sin(PI*flying*2.63)*pulse(flying);
  const idle=1-ease(t,0,.72);
  const intro=1-ease(t,.015,.345);
  visible(header,intro);
  if(intro>0){
    move(title,tr(.065*W*(1-intro),-(1-intro)*.118*H)+' rotateX('+(1-intro)*50+'deg)');
    move(campus,tr(0,H*.07*(1-intro)));
  }
  visible(scrollCue,1-ease(t,.004,.19));
  const base=min(1.07*S,min(W*1.035,H*1.16));
  const scale=mix(mix(base,S,lower)*(1-.12*out),wideCard/.172,zoom);
  const roll=mix(mix(-19,0,angle)+28*out,-66,zoom);
  const centerX=W*.5+(.5*W+.65*scale)*out;
  const centerY=H*.508+H*.08*out;
  const offset=turn(scale*mix(-.268,-.257,lower),scale*mix(.386,.249,lower),roll);
  // Follow the centre of the hanging card along an arc, independently of the lens zoom.
  const cardOffset=turn(0,scale*.172*.782,roll+66);
  const parked=turn(0,S*.172*.782,66);
  const focusX=mix(centerX-.257*S+parked[0],W*.5,zoom)+pulse(zoom)*.112*S;
  const focusY=mix(centerY+.249*S+parked[1],H*.516,zoom)-pulse(zoom)*.064*S;
  const clipX=zoom ? focusX-cardOffset[0] : centerX+offset[0];
  const clipY=zoom ? focusY-cardOffset[1]-lift*H*.59 : centerY+offset[1];
  function placeRig(el,x,y,rotation,k){
    move(el,tr(x-hRef*originX,y-hRef*originY)+rot(rotation)+' scale('+(scale*k/hRef)+')')
  }
  visible(lid,travelIn===0?0:1-ease(t,4.19,4.98));
  if(travelIn>0&&t<4.98)placeRig(lid,clipX,clipY,roll,1);
  const caption=ease(t,2.36,2.88)*(1-ease(t,3.18,3.385));
  visible(note,caption);
  if(caption>0)move(note,tr(0,-20*(1-caption)));
  visible(stickers,1-ease(t,4.19,4.98));
  if(t>=4.98){
    visible(white,0);visible(front,0);
    grouped=false;
  }else if(t>=landingTime){
    if(!grouped)attachDecals();
    move(stickers,tr(clipX,clipY)+rot(roll)+' scale('+(scale/S)+')');
  }else{
    grouped=false;
    move(stickers,'none');
    for(const [i,d] of decals.entries()){
      const [x,y,startSize,a]=d.from;
      const local=step(t,d.start,d.stop),land=smooth(local),alt=pulse(local),flat=ease(local,.52,1);
      const [dx,dy]=turn((d.u-originX)*scale,(d.v-originY)*scale,roll);
      const breath=i?min(7,H*.008)*idle:0;
      d.shiftX=(i%2?1:-1)*breath;
      d.shiftY=(i%3===0?-1:1)*breath;
      const expand=i?ease(t,.05,.93)*(1-land):0;
      const arcX=i?((x>W*.5?1:-1)*.097):.059;
      const arcY=i?((y>H*.58?1:-1)*.113):-.138;
      const tx=mix(x,clipX+dx-(i?0:(centerX-W*.5)*out**.18),land)+alt*arcX*S+(x-W*.5)*expand*.073;
      const ty=mix(y,clipY+dy,land)+alt*arcY*S+(y-H*.5)*expand*.071;
      const factor=(mix(startSize,scale*d.w,land)*(1+alt*(i?.26:.44)))/d.basis;
      const tilt=mix(a,d.rotEnd+roll,land)+alt*(i%2?18:-24);
      const az=alt*(i%2?28:-29);
      const ratio=mix(1,d.depth,flat);
      d.left=tx-d.basis*.5;
      d.top=ty-d.basis/d.ratio*.5;
      d.pose=rot(tilt)+' perspective(940px) rotateX('+az+'deg) rotateY('+(alt*(i?16:41))+'deg) scale('+factor+') matrix(1,0,'+(flat*d.skew)+','+ratio+',0,0)';
      placeSticker(d);
      const landed=flat>.6, z=alt>.001?4:i?2:3;
      if(d.landed!==landed){
        d.el.classList.toggle('landed',landed);
        d.landed=landed;
      }
      if(d.z!==z){d.el.style.zIndex=z;d.z=z}
      if(!i){
        visible(white,ease(local,.38,.78));visible(front,1-ease(local,.68,1))
      }
    }
  }
  const hookX=clipX+(.41*W+scale*.52)*(1-lay)+scale*.032*swing;
  const hookY=clipY+(.62*H+scale*.14)*(1-lay)-scale*.019*swing;
  const hookAngle=roll-36*(1-lay)+swing*5;
  const size=scale*.172*(1+.08*(1-lay)),rotCard=hookAngle+66+12*swing+18*(1-lay);
  visible(strap,(flying>0?1:0)*(1-ease(t,4.55,4.92)));
  if(flying>0&&t<4.92)placeRig(strap,hookX,hookY,hookAngle,1+.08*(1-lay));
  visible(ring,(flying>0?1:0)*(1-ease(t,4.54,4.82)));
  if(flying>0&&t<4.82)move(ring,tr(hookX-.066*wideCard,hookY-.0132*wideCard)+rot(rotCard)+' scale('+size/wideCard+')');
  const mid=turn(0,size*.782,rotCard);
  return [hookX+mid[0],hookY+mid[1]+lift*H*.59,rotCard,size];
}
function positionPass(pass,x,y,w,r,flip,glint=100,lean=0){
  // Regular passes are laid out at their reading size. Only scale while moving.
  const basis=pass===cover||pass===reverse?wideCard:cardW;
  const left=x-basis/2,top=y-basis/1.408;
  if(abs(w-basis)<.001&&abs(r)<.001){
    const pixels=window.devicePixelRatio||1;
    move(pass,tr(Math.round(left*pixels)/pixels,Math.round(top*pixels)/pixels));
  }else move(pass,tr(left,top)+rot(r)+' scale('+w/basis+')');
  // Keep the badge flip, but avoid projecting every incoming ticket into 3D on phones.
  if((compactFx.matches||lightMotion) && pass!==cover)lean=0;
  move(pass.firstElementChild,flip||abs(lean)>.001?
    'perspective('+(wideCard*4.3)+'px) rotateX('+lean+'deg) rotateY('+flip+'deg)':'none');
  // Updating an inherited property on a ticket used to restyle the whole subtree.
  if(!lightMotion && !compactFx.matches && pass.glint!==glint){
    pass.shine.style.transform='translateX('+(-.615385*glint)+'%)';
    pass.glint=glint;
  }
}
// The back of the stack stays visible as the front badge turns edge-on.
const reverse=document.createElement('div');
reverse.className='pass reverse';
reverse.setAttribute('aria-hidden','true');
reverse.innerHTML='<div class="plastic"><div class="face red"><div class="slot"></div><img class="stamp" src="assets/queenstack-mark.svg" alt=""><div class="barcode"></div></div></div>';
cover.before(reverse);
const compactFx=matchMedia('(pointer:coarse),(max-width:760px),(min-resolution:1.75dppx)');
for(const pass of [cover,reverse,...passes]){
  const shine=document.createElement('span');
  shine.className='glint';
  pass.querySelector('.face').append(shine);
  pass.shine=shine;
}
const settle=stories.map((_,i)=>firstPass+i*interval);
const pick=new Float64Array(stories.length);
let tone, fanLayout;
function layoutFan(){
  // Card offsets only depend on viewport dimensions and the event count.
  const rows=portrait&&stories.length>6?2:1, columns=Math.ceil(stories.length/rows);
  const gap=portrait?.82:.867;
  const width=min(W*.96/((columns-1)*gap+(portrait?1.24:1.5)),H*(rows>1?.137:portrait?.209:.247));
  return stories.map((_,i)=>{
    const row=Math.floor(i/columns), across=min(columns,stories.length-row*columns);
    const offset=i%columns-(across-1)/2, unit=offset/max(1,(across-1)/2);
    return {
      x:W*.5+offset*width*gap,
      y:H*(portrait?.492:.50)+((row-(rows-1)/2)*1.79+(portrait?.085:.31)*(unit*unit-.42))*width,
      width, turn:unit*(portrait?10:22), part:offset<0?-1:1
    };
  });
}
function drawArchive(t,lead){
  const turnPage=ease(t,4.48,5.07),flip=ease(t,4.675,5.145),clip=t>2.24;
  const [x,y,r,w]=lead;
  const finale=t-moreTime,last=stories.length-1;
  const spread=ease(finale,9.14,9.89),out=ease(finale,9.07,9.5);
  // Let the 2026 passes settle before they part for the new chapter.
  const leave=ease(finale,10.21,10.98),arrive27=ease(finale,10.49,11.34),copy27=ease(finale,10.93,11.45);
  const fanOpen=spread>.95 && !leave;
  if(fanOpen!==fanEnabled)deck.classList.toggle('fanned',fanOpen);
  visible(endBrand,finale<=9.43?0:1-ease(finale,10.22,10.65));
  move(endBrand,tr(0,-36*leave));
  visible(upcoming,arrive27);
  visible(nextCopy,copy27);
  if(arrive27>0){
    move(upcoming,tr(0,(1-arrive27)*H*.42)+rot((1-arrive27)*11)+' scale('+(1-.16*(1-arrive27))+')');
    move(nextCopy,tr(0,22*(1-copy27)));
  }
  const ready=arrive27>.97;
  if(keepsake.disabled===ready)keepsake.disabled=!ready;
  if(ready!==chapterReady){
    upcoming.classList.toggle('ready',ready);
    chapterReady=ready;
  }
  const midX=mix(x,cardX,turnPage),midY=mix(y,cardY,turnPage)-pulse(turnPage)*H*.052;
  const midW=mix(w,cardW,turnPage)*(1+.084*pulse(turnPage)),midR=r-pulse(turnPage)*7;
  const layer=ease(t,4.64,4.81);
  visible(reverse,layer*(1-ease(finale,9.14,9.36)));
  if(layer>0&&finale<9.36){
    const back=mix(.77,1,layer)-.06*turnPage;
    const slant=pulse(flip)*5;
    positionPass(reverse,midX-midW*.078*turnPage,midY-midW*.026*turnPage,midW*back,midR-8*turnPage-slant,0,113-92*turnPage);
  }
  visible(cover,clip&&flip<.5?1:0);
  if(clip&&flip<.5)positionPass(cover,midX,midY,midW,midR,-180*flip,mix(129,-30,ease(t,3.45,4.74)),8*pulse(turnPage));
  // During the lanyard zoom the cover is the only visible ticket.
  // On reverse scrubs, clear the outgoing cards once before skipping their loop.
  if(t<4.64 && lastScene>=0 && lastScene<4.64)return;
  visible(meta,ease(t,4.68,5.08)*(1-out));
  let peak=0,current=0;
  for(let i=last;i>=0;i--){
    pick[i]=i?ease(t,settle[i]-handoff,settle[i]):ease(t,4.678,5.095);
    const accent=pick[i]*(i===last?1-out:1-pick[i+1]);
    if(accent>=peak){peak=accent;current=i}
  }
  if(tone!==current){tone=current;set(wash,'--ink-tone',stories[current].dataset.paper)}
  visible(wash,peak*peak*.68);
  // Walking from the back keeps a running depth without slicing arrays.
  // Retain the upper part of the stack. The complete set spreads out in the finale.
  const depthLimit=compactFx.matches||lightMotion?2:3;
  let behind=0,selectedIndex=-1;
  for(let i=last;i>=0;i--){
    const pass=passes[i];
    const arrive=pick[i],exit=i===last?out:pick[i+1];
    const depth=min(behind,depthLimit),occluded=behind>=depthLimit+1;
    behind+=arrive;
    // Finish the text reveal even when scrolling stops mid-transition.
    const selected=arrive >= (i===0?.40:.535) && exit<.535;
    if(selected)selectedIndex=i;
    const progress=i?arrive:turnPage;
    // Older passes share the bottom pose and are completely covered.
    // Restore all eight before the fan starts moving.
    const live=(i?arrive>0:flip>=.5) && (!occluded || spread>0);
    visible(pass,live?1:0);
    if(!live)continue;
    const startX=i?cardX+W*(portrait?.94:.095)*(1-progress):midX;
    const startY=i?cardY+(H*.58+cardH*.56)*(1-progress):midY;
    const throwAngle=i?(i%2?15:-12)*(1-progress):midR;
    // Limit the footprint of the stack as the archive grows.
    const passW=(i?cardW:midW)*(1-depth*.028);
    const dx=passW*.048*depth,dy=passW*(portrait?.022:.042)*depth;
    const {x:fanX,y:fanY,width:fanW,turn:fanTurn,part}=fanLayout[i];
    const rank=i/max(1,last);
    const fan=ease(spread,rank*.30,1-(1-rank)*.225);
    const tx=mix(startX-dx,fanX,fan),ty=mix(startY-dy,fanY,fan)-pulse(fan)*fanW*.22;
    const angle=mix(throwAngle-(portrait?4.2:5.8)*depth,fanTurn,fan);
    const shine=110-120*progress+107*fan;
    const away=ease(leave,i===0||i===last?0:.12,1);
    positionPass(pass,tx+part*away*(W*.5+fanW),ty+away*fanW*.38,mix(passW,fanW,fan),angle+part*away*27,i?0:180*(1-flip),shine,pulse(progress)*(i?-23:8));
  }
  // Only touch the accessibility tree on an actual event or mode change.
  if(selectedIndex!==lastStory){
    if(lastStory!==-1)stories[lastStory].classList.toggle('showing',false);
    if(selectedIndex!==-1)stories[selectedIndex].classList.toggle('showing',true);
    lastStory=selectedIndex;
  }
  const nextReadable=flip>=.5?selectedIndex:-1;
  if(fanOpen!==fanEnabled||nextReadable!==readable){
    if(fanOpen!==fanEnabled){
      for(let i=0;i<passes.length;i++)canReadPass(i,i===nextReadable,fanOpen);
    }else{
      if(readable!==-1)canReadPass(readable,false,false);
      if(nextReadable!==-1)canReadPass(nextReadable,true,false);
    }
    readable=nextReadable;
    fanEnabled=fanOpen;
  }
  visible(end,ease(finale,9.43,9.9));
  move(end,tr(0,34*(1-spread)));
  const endEvents=spread>.9?'auto':'none';
  if(end.style.pointerEvents!==endEvents)end.style.pointerEvents=endEvents;
}
let lead, lastScene=-1;
let lastStory=-1, fanEnabled=false, readable=-1, chapterReady=false;
function archiveFrame(t){
  // Between cards the scene is stationary, even though the bar is moving.
  if(t<firstPass||t>lastPass)return t;
  const i=Math.floor((t-firstPass)/interval);
  return t<=settle[i]+interval-handoff?settle[i]:t;
}
function draw(clock){
  queued=0;
  if(document.hidden||session.open){prev=0;return}
  const remeasure=refreshNeeded;
  if(remeasure){
    const oldHeight=active?H:0;
    // Keep the same event in view when rotating into or out of the static layout.
    let inView=-1;
    if(!active&&!first&&!still.matches&&scrollY>0&&innerHeight>=470){
      inView=stories.findIndex(article=>{
        const box=article.getBoundingClientRect();
        return box.top<=innerHeight/2 && box.bottom>=innerHeight/2;
      });
    }
    measure();
    if(oldHeight&&!active){
      if(lastStory>=0)stories[lastStory].scrollIntoView({block:'center',behavior:'instant'});
      else if(p>total-.9)upcoming.scrollIntoView({block:'center',behavior:'instant'});
    }else if(!oldHeight&&active&&inView>=0){
      window.scrollTo(0,Math.round(distanceFor(settle[inView]+.13)*H));
    }
    // A window resize should keep the current card on screen.
    if(active&&oldHeight&&oldHeight!==H&&!closing){
      window.scrollTo(0,Math.round(distanceFor(p)*H));
    }
  }
  if(!active){
    if(introEffects.length)introEffects.splice(0).forEach(a=>a.cancel());
    prev=0;
    return;
  }
  const ratio=clamp(scrollY/travel);
  const target=timeFor(ratio*sceneLength);
  // A bookmark into an event can skip both large rig images. Load them on the way back.
  if(!lidReady&&target<5.23&&(!first||!location.hash||location.hash==='#home')){
    prepareRig(lid);
    lidReady=true;
  }
  if(!strapReady&&target>0&&target<5.1){
    prepareRig(strap);
    strapReady=true;
  }
  if(!postersReady&&target>2.25)preparePosters();
  const dt=prev?max(1,min(64,clock-prev)):16;
  const old=p, delta=target-p;
  // Use native scroll progress for touch, keyboard jumps and fast wheels.
  // Cap the fine-pointer easing tail in CSS pixels, including on tall displays.
  const gap=abs(delta)*H;
  p=remeasure||lightMotion||coarse.matches||gap>140||gap<.75 ? target :
    target-Math.sign(delta)*min(32/H,abs(delta)*Math.exp(-dt/24));
  let tracking=false;
  if(!lightMotion&&p<.72){
    const approach=(a,b)=>abs(a-b)<.004?b:mix(a,b,1-Math.exp(-dt/55));
    aimX=approach(aimX,pointerX);
    aimY=approach(aimY,pointerY);
    tracking=aimX!==pointerX||aimY!==pointerY;
  }
  if(!remeasure&&!first&&p===old&&p===target&&p<.72&&lastScene===0){
    for(const d of decals)if(d.shiftX||d.shiftY)placeSticker(d);
    prev=0;
    if(tracking){prev=clock;schedule()}
    return;
  }
  if(remeasure||p<5.22||old<5.22)lead=drawLaptop(p);
  if(remeasure||(p<.19)!==(old<.19))scrollCue.classList.toggle('rest',p>=.19);
  const scene=p<=2.24?0:archiveFrame(p);
  if(remeasure||scene!==lastScene){
    const hidden=scene===0||scene>=moreTime+10.98;
    if(deck.hidden!==hidden)deck.hidden=hidden;
    drawArchive(scene,lead);
    lastScene=scene;
  }
  move(bar,'scaleX('+ratio+')');
  if(first){first=false;if(p<.04 && !location.hash)appear()}
  else if(p>.04&&introEffects.length)introEffects.splice(0).forEach(a=>a.cancel());
  prev=0;
  if(p!==target||tracking){prev=clock;schedule()}
}
const introEffects=[];
function appear(){
  const items=[...document.querySelectorAll('.decal:not(.central) .lift')];
  items.forEach((el,i)=>introEffects.push(el.animate([{transform:'translateY(22px) rotate('+(i%2?-19:19)+'deg) scale(.78)',opacity:.12},{transform:'none',opacity:1}],{delay:50*i,duration:760,easing:'cubic-bezier(.16,.8,.3,1)',fill:'backwards'})));
  for(const [i,el] of [header,scrollCue].entries())introEffects.push(el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0px)'}],{duration:710,delay:i*340,easing:'ease-out',fill:'backwards'}));
}
function schedule(){if(!queued)queued=requestAnimationFrame(draw)}
function resize(){refreshNeeded=true;schedule()}
// Sample actual consecutive frames during scroll. Slow wheel events by
// themselves must not be mistaken for missed frames. No idle polling.
let sampleFrame=0,slowFrames=0,lastInput=0;
function checkPacing(start){
  sampleFrame=requestAnimationFrame(now=>{
    sampleFrame=0;
    if(document.hidden||!active||session.open||still.matches)return;
    const elapsed=now-start;
    if(elapsed>0 && elapsed<500){
      slowFrames=elapsed>32?slowFrames+1:Math.max(0,slowFrames-1);
      if(slowFrames>=4){
        lightMotion=true;
        root.classList.add('light-motion');
        lastScene=-1;
        schedule();
      }
    }
  });
}
window.addEventListener('scroll',()=>{
  if(!active||session.open)return;
  schedule();
  if(lightMotion||sampleFrame||document.hidden)return;
  const now=performance.now();
  if(now-lastInput>400)slowFrames=0;
  lastInput=now;
  sampleFrame=requestAnimationFrame(checkPacing);
},{passive:true});
// The address bar changes innerHeight during a mobile swipe, even when the
// stage (100svh) did not resize. Read the stories only on real size changes.
const stageObserver=new ResizeObserver(([entry])=>{
  const {width,height}=entry.contentRect;
  if(active&&(Math.round(width)!==W||Math.round(height)!==H))resize();
});
stageObserver.observe(stage);
narrow.addEventListener('change',resize);
compactFx.addEventListener('change',resize);
window.addEventListener('resize',()=>{
  if(!active&&!still.matches)resize();
},{passive:true});
window.addEventListener('pageshow',resize);
window.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!active||lightMotion||session.open||p>=.72)return;
  pointerX=e.clientX/W*2-1;
  pointerY=e.clientY/H*2-1;
  schedule();
},{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)resize()});
still.addEventListener('change',resize);
document.fonts.ready.then(resize);
draw(performance.now());

// Preserve existing bookmarks to the chapter, individual events and university credit.
// With reduced motion the document's normal anchors already target the full stories.
const landmarks = new Map([['home',0],['work',4.39],['about',10.05+moreTime],['chapter-2027',total]]);
stories.forEach((story,index)=>landmarks.set(story.id,settle[index]+.13));
function goToLandmark() {
  const target=location.hash.match(/^#([a-z]+)-(session|gallery|podcast)$/);
  const key=target?.[1];
  const direct=!!target&&Object.hasOwn(panels,key)&&(target[2]==='session'||key==='devcon'||(key==='gemini'&&target[2]==='gallery'));
  if(session.open){
    if(location.hash===sessionHash)return;
    if(direct&&panels[key]===paper){
      resetPodcast();
      sessionHash=location.hash;
      positionRecap();
      return;
    }
    exitSession();
    if(!direct)return;
  }
  const trigger=direct?$('#'+key+' .session-open'):null;
  if(direct&&history.state?.queenstackSession){
    enterSession(opener&&(opener.dataset.event||'gemini')===key?opener:trigger,false);
    fromArchive=true;
    return;
  }
  const locationInStory = landmarks.get(direct?key:location.hash.slice(1));
  if (locationInStory === undefined) return;
  if(refreshNeeded){
    if(queued)cancelAnimationFrame(queued);
    draw(performance.now());
  }
  if(active){
    window.scrollTo(0,Math.round(travel*distanceFor(locationInStory)/sceneLength));
    if(queued)cancelAnimationFrame(queued);
    prev=0;
    draw(performance.now());
  }else if(direct)$('#'+key).scrollIntoView();
  if(direct){
    const url=location.hash;
    requestAnimationFrame(()=>{if(location.hash===url)enterSession(trigger,false)});
  }
}
// A short path to the archive. Native vertical scroll, touch and browser
// history are left alone. The same event coordinates power deep links.
function visitEvent(index,focus){
  if(!active||session.open||index<0||index>=stories.length)return;
  const event=stories[index];
  const y=distanceFor(landmarks.get(event.id))*H;
  window.scrollTo({top:Math.round(y),behavior:'instant'});
  if(queued)cancelAnimationFrame(queued);
  prev=0;
  draw(performance.now());
  if(focus)event.querySelector('.session-open').focus({preventScroll:true});
}
scrollCue.addEventListener('click',()=>visitEvent(0,true));
window.addEventListener('keydown',e=>{
  if(!active||session.open||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  const current=stories.findIndex(story=>story.classList.contains('showing'));
  if(current<0)return;
  const next=current+(e.key==='ArrowRight'?1:-1);
  if(next<0||next>=stories.length)return;
  e.preventDefault();
  visitEvent(next,document.activeElement!==document.body);
});
window.addEventListener('hashchange', goToLandmark);
// The archive is ready at script execution. Slow image transfers must not delay links.
if(location.hash)requestAnimationFrame(goToLandmark);

// Open the whole frame, unfiltered. Keep the existing photo on screen until
// the larger file has decoded, and release it when the viewer closes.
const viewer=$('#photo-view'),zoomButton=viewer.querySelector('.photo-zoom');
const photoScroll=viewer.querySelector('.photo-scroll'),enlarged=zoomButton.querySelector('img');
let photoRequest=0;
function setPhotoScale(zoomed){
  zoomButton.setAttribute('aria-pressed',String(zoomed));
  zoomButton.setAttribute('aria-label',zoomed?'Fit photo to screen':'Zoom in');
}
async function showPhoto(image){
  if(!image||viewer.open)return;
  const id=++photoRequest;
  setPhotoScale(false);
  enlarged.alt=image.alt;
  enlarged.src=image.currentSrc||image.src||image.dataset.src;
  viewer.querySelector('.photo-label').textContent=image.alt;
  viewer.showModal();
  photoScroll.scrollTo(0,0);
  if(!image.dataset.full||image.currentSrc===new URL(image.dataset.full,document.baseURI).href)return;
  const master=new Image();
  master.src=image.dataset.full;
  try{await master.decode()}catch{return}
  if(id!==photoRequest||!viewer.open)return;
  const x=(photoScroll.scrollLeft+photoScroll.clientWidth/2)/photoScroll.scrollWidth;
  const y=(photoScroll.scrollTop+photoScroll.clientHeight/2)/photoScroll.scrollHeight;
  enlarged.src=master.src;
  if(zoomButton.getAttribute('aria-pressed')==='true')requestAnimationFrame(()=>{
    if(id===photoRequest&&viewer.open)photoScroll.scrollTo(photoScroll.scrollWidth*x-photoScroll.clientWidth/2,photoScroll.scrollHeight*y-photoScroll.clientHeight/2);
  });
}
zoomButton.addEventListener('click',event=>{
  const rect=enlarged.getBoundingClientRect();
  const x=event.detail?(event.clientX-rect.left)/rect.width:.5;
  const y=event.detail?(event.clientY-rect.top)/rect.height:.5;
  const zooming=zoomButton.getAttribute('aria-pressed')!=='true';
  setPhotoScale(zooming);
  photoScroll.scrollTo(zooming?photoScroll.scrollWidth*x-photoScroll.clientWidth/2:0,
    zooming?photoScroll.scrollHeight*y-photoScroll.clientHeight/2:0);
});
viewer.querySelector('.session-close').addEventListener('click',()=>viewer.close());
photoScroll.addEventListener('click',event=>{if(event.target===photoScroll)viewer.close()});
viewer.addEventListener('close',()=>{
  if(viewer.open)return;
  photoRequest++;
  enlarged.removeAttribute('src');
});
