(()=>{
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  const sc=$('.scene'),pl=$('#plateau'),F=$$('.m-f'),E=$$('.etape'),mur=$('.mur'),bat=$('.batiment'),compte=$('#compte');
  const alea=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
  let k=-1,W=0,H=0,P={},role='architecte',pret=false,G=F;   // G : les tâches montrées (12 sur téléphone, 20 ailleurs)
  document.documentElement.classList.add('js');
  F.forEach((f,i)=>f.style.setProperty('--d',Math.round(alea(i+1)*280)+'ms'));
  const trait=(pts,g,c,cl)=>[0,1].map(p=>{let d='';pts.forEach((a,i)=>{if(!i){d+=`M${a[0].toFixed(1)} ${a[1].toFixed(1)}`;return}const b=pts[i-1],n=Math.max(2,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/22));for(let j=1;j<=n;j++){const t=j/n,r=(alea(g+p*50+i*9+j)-.5)*2.2;d+=`L${(b[0]+(a[0]-b[0])*t+r).toFixed(1)} ${(b[1]+(a[1]-b[1])*t+(alea(g+p*31+i*5+j*3)-.5)*2.2).toFixed(1)}`}});return `<path class="${cl}" pathLength="1" d="${d}" style="--w:${c*(p?.72:1)}"/>`}).join('');
  function mesurer(){
    W=pl.clientWidth;H=pl.clientHeight;if(!W)return;const petit=W<500||H<500,haut=petit?48:72,bas=petit?50:60,h=H-haut-bas,U=26,col=petit?3:4;
    const avant=G.length;G=petit?F.filter((f,i)=>METIERS[role].taches[i][2]):F;F.forEach(f=>f.classList.toggle('hors',!G.includes(f)));pl.classList.toggle('petit',petit);if(G.length!==avant)dire();
    const cw=W/col,ch=h/(petit?4:5),s=petit?Math.min(.82,(ch-36)/65):Math.min(1,(ch-40)/65),lw=pl.style.setProperty('--lw',Math.min(112,Math.floor(cw)-4)+'px'),cale=petit?v=>v:v=>Math.round(v/U)*U,pasY=ch>=104?Math.floor(ch/U)*U:ch,y0=Math.round((haut+(h-pasY*5)/2+6)/U)*U;
    P.grille=G.map((f,i)=>({x:cale(cw*(i%col+.5)-26)+26,y:petit?haut+ch*(Math.floor(i/col)+.5)-17:y0+pasY*Math.floor(i/4)+32.5*s,s}));
    const pas=petit?34:52,nx=Math.floor(W/pas),ny=Math.floor((H-haut)/(petit?42:65)),cs=[],sm=petit?.44:.62;
    for(let a=0;a<nx*ny;a++)cs.push({x:(a%nx+.5)*(W/nx),y:haut+(Math.floor(a/nx)+.5)*((H-haut)/ny),r:alea(a*3.7+2)});
    const q=[...cs].sort((a,b)=>a.r-b.r);P.mur=G.map((f,i)=>({x:q[i].x,y:q[i].y,s:sm}));
    mur.innerHTML=q.slice(G.length).filter(c=>c.r<.84).map((c,i)=>`<i class="f v" style="--l:${i%4};transform:translate(${(c.x-30).toFixed(1)}px,${(c.y-36.5).toFixed(1)}px) scale(${sm})"></i>`).join('');
    batir(petit,haut,bas,h);placer()}
  function batir(petit,haut,bas,h){
    const n5=petit?3:5,ty=Math.min(Math.min(W*.78,h*.9)/n5*1.24,h*(petit?.96:.84)/4.6),tx=petit?ty/1.18:Math.min(W*.78,h*.9)/n5,bw=tx*n5,x0=(W-bw)/2,sol=H-bas-10,sb=Math.min(tx/52,ty/65)*.8,rang={p:0,c:0,n:1,h:2};
    const v=G.map((f,i)=>i).sort((a,b)=>rang[G[a].dataset.g]-rang[G[b].dataset.g]||a-b),nv=G.filter(f=>'pc'.includes(f.dataset.g)).length;P.bat=[];
    v.forEach((i,r)=>{P.bat[i]={x:x0+tx*(r%n5+.5),y:sol-ty*4+ty*(Math.floor(r/n5)+.5),s:r<nv?sb*.88:sb*1.08}});
    const g=x0-10,d=x0+bw+10,t=sol-ty*4-8,l=sol-ty*(4-nv/n5);
    bat.setAttribute('viewBox',`0 0 ${W} ${H}`);
    bat.innerHTML=trait([[g,sol],[g,t],[W/2,t-ty*.6],[d,t],[d,sol]],1,3.4,'t')+trait([[g,t],[d,t]],2,3,'t')+trait([[g,l],[d,l]],3,4.6,'t')+trait([[Math.max(6,x0-60),sol],[Math.min(W-6,x0+bw+60),sol]],4,7,'s')}
  function placer(){const p=k<=0?P.mur:k>=7?P.bat:P.grille;if(!p)return;G.forEach((f,i)=>{const c=p[i];f.style.transform=`translate(${(c.x-f.offsetWidth/2).toFixed(1)}px,${c.y.toFixed(1)}px)`;f.style.setProperty('--s',c.s.toFixed(3));f.style.setProperty('--ly',(32.5*c.s+(pl.classList.contains('petit')?3:6)).toFixed(1)+'px')})}
  const violet=f=>'pc'.includes(f.dataset.g);
  function dire(){const n=G.filter(violet),g=n.filter(f=>f.classList.contains('garde')).length;compte.textContent=g?`Vous gardez ${g} tâche${g>1?'s':''} de plus. Calepin en prend ${n.length-g}.`:`Calepin en prend ${n.length}, vous gardez le reste.`}
  function boutons(){F.forEach(f=>{const b=f.firstElementChild,on=k===6&&violet(f);b.tabIndex=on?0:-1;if(on)b.setAttribute('aria-pressed',f.classList.contains('garde'));else b.removeAttribute('aria-pressed')})}
  function aller(n){if(n===k)return;k=n;pl.dataset.k=n;E.forEach((e,i)=>e.classList.toggle('ici',i===n));boutons();placer()}
  F.forEach(f=>f.firstElementChild.addEventListener('click',()=>{if(k!==6||!violet(f))return;const on=f.classList.toggle('garde');f.querySelector('.encre').className='f encre '+(on?'h':f.dataset.g);f.firstElementChild.setAttribute('aria-pressed',on);dire()}));
  function choisir(r,noter){const m=METIERS[r];if(!m)return;role=r;
    $$('[data-metier]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.metier===r));
    const z=$('.o-reponse');if(pret){z.classList.remove('entre');void z.offsetWidth;z.classList.add('entre')}
    $('#non').textContent=m.reponse;$('#pourquoi').textContent=m.pourquoi;
    E.forEach(e=>{const t=m[e.dataset.texte];if(t){e.querySelector('h3').textContent=t[0];e.querySelector('p').textContent=t[1]}});
    if(pret){pl.classList.add('change');void pl.offsetWidth}
    F.forEach((f,i)=>{const[g,t]=m.taches[i];f.className='m-f m-'+g;f.dataset.g=g;f.querySelector('.encre').className='f encre '+g;f.querySelector('span').textContent=t});
    requestAnimationFrame(()=>requestAnimationFrame(()=>pl.classList.remove('change')));
    mesurer();dire();boutons();if(noter)history.replaceState(null,'','#'+r)}
  $$('[data-metier]').forEach(b=>b.addEventListener('click',()=>choisir(b.dataset.metier,true)));

  let tic=0;const lire=()=>{tic=0;const large=getComputedStyle(sc).display==='grid',l=innerHeight*(large?.6:.88);let n=0;E.forEach((e,i)=>{if(e.getBoundingClientRect().top+(large?e.offsetHeight*.3:0)<l)n=i});aller(n)};
  addEventListener('scroll',()=>{if(!tic)tic=requestAnimationFrame(lire)},{passive:true});
  const d=location.hash.slice(1);choisir(METIERS[d]?d:'architecte');
  new ResizeObserver(()=>{mesurer();lire()}).observe(pl);lire();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{sc.classList.add('vif');pret=true}));
  const i1=$('#i1'),i2=$('#i2'),i3=$('#i3'),pile=$('#pile'),hm=v=>`${Math.floor(v)} h${v%1?' 30':''}`;
  function calcul(){const m=+i1.value,n=+i2.value,d=+i3.value,h=m*5*46+n*d*46/52*12,j=Math.round(h/8.4);
    $('#o1').textContent=hm(m);$('#o2').textContent=n;$('#o3').textContent=hm(d);
    [i1,i2,i3].forEach(x=>x.style.setProperty('--v',((x.value-x.min)/(x.max-x.min)*100)+'%'));
    $('#jours').textContent=`${j} journées par an`;$('#heures').textContent=`soit environ ${Math.round(h/10)*10} heures entre les e-mails et les PV.`;
    while(pile.children.length<j){const s=document.createElement('i');s.style.setProperty('--d',(pile.children.length%12)*12+'ms');pile.appendChild(s)}while(pile.children.length>j)pile.lastChild.remove()}
  [i1,i2,i3].forEach(x=>x.addEventListener('input',calcul));calcul();
})();
