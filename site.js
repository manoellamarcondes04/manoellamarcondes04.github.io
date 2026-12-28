{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,mouse=matchMedia('(hover:hover)').matches;

/* ---- conteúdo: para trocar um trabalho, edite só estas listas ---- */
const H=16/9,V=9/16;
const VIDEOS=[ // arquivo, cliente, tipo, detalhe, proporção
 ['mastertrip-sp','Masterboard','aftermovie','Mastertrip SP',H],['le-farma-mac','Le Farma + MAC Cosmetics','aftermovie','',V],['bosco-rhf','Bosco + RHF','aftermovie','',V],
 ['valor-real','Valor Real','stories','',V],['derma-pet','Derma Pet','stories','',V],['masterboard-maringa','Masterboard','aftermovie','Maringá',H],
 ['mireli-1','Mireli Borges','reels','',V],['krauss-patio','Instituto Krauss + Pátio Batel','reels','',V],['krauss-1','Instituto Krauss','reels','',V],['krauss-2','Instituto Krauss','reels','',V],['mireli-2','Mireli Borges','reels','',V],['krauss-3','Instituto Krauss','reels','',V],
 ['poker-night','Masterboard','aftermovie','Poker Night',H],['capital-concreto','Masterboard','aftermovie','Capital Concreto',H]
].map(([id,nome,tipo,extra,a])=>({id,nome,tipo,extra,a,video:1}));
const CORPORATIVOS=VIDEOS.filter(o=>o.tipo!=='reels'),REELS=VIDEOS.filter(o=>o.tipo==='reels');
const FOTOS=[['retrato-04',.714],['retrato-02',.714],['retrato-06',.714],['retrato-13',.714],['retrato-12',.8],['retrato-07',.75],['retrato-11',.563],['retrato-01',.714],['retrato-05',.714],['retrato-10',.714]].map(([id,a])=>({id,a,nome:''}));
const CASAMENTOS=[
 {id:'casamento-tg',a:V,video:1,nome:'Aftermovie do casamento de Thais e Guilherme'},{id:'noivos-sofa',a:1.5},{id:'noivos-pb',a:.66},
 {id:'noiva-escada',a:2/3,gif:1},{id:'noivos-dupla',a:2/3},
 {id:'casamento-stories',a:V,video:1,nome:'Stories para casamento'}];
const ESTRELA='.967,.5 .999,.535 .943,.578 .867,.605 .806,.624 .746,.642 .699,.656 .651,.668 .62,.679 .601,.708 .584,.759 .565,.808 .54,.884 .516,.956 .474,.999 .437,.95 .408,.87 .383,.791 .364,.736 .35,.679 .34,.627 .309,.602 .257,.579 .185,.556 .101,.528 .034,.5 .004,.465 .069,.424 .143,.397 .215,.373 .295,.351 .353,.336 .399,.325 .426,.27 .448,.207 .474,.131 .5,.051 .543,.003 .579,.049 .608,.123 .633,.201 .654,.27 .67,.334 .682,.395 .727,.417 .808,.446 .891,.473'.split(' ').map(p=>p.split(',').map(Number));

/* ---- enquadramento de cada imagem: x e y em %, z = zoom (inclui os ajustes que a Manoella fez) ---- */
const SITE={estado:{f:/*AJUSTES*/{"retrato-07":{"x":100,"y":74.2,"z":1.15},"retrato-10":{"x":14,"y":41.8,"z":1.66},"matheus":{"x":53.3,"y":82.8,"z":1.08},"maria":{"x":100,"y":89.6,"z":1.04},"guilherme":{"x":50,"y":50,"z":1.06}}/*FIM*/}};
const CELULAR=()=>innerWidth<innerHeight;
SITE.chave=el=>el.dataset.f==='capa'&&CELULAR()?'capa-celular':el.dataset.f;
SITE.padrao={capa:{x:50,y:60,z:1},'capa-celular':{x:4,y:100,z:1}};
SITE.quadra=el=>{const k=SITE.chave(el),s={x:50,y:50,z:1,...SITE.padrao[k],...SITE.estado.f[k]};
 for(const m of $$('img,video',el)){m.style.objectPosition=m.style.transformOrigin=`${s.x}% ${s.y}%`;m.style.transform=s.z===1?'':`scale(${s.z})`}};

/* ---- estrela do logo como caminho (curva suave pelos pontos) ---- */
const estrela=(cx,cy,s,g=0)=>{const c=Math.cos(g)*s,n=Math.sin(g)*s,P=ESTRELA.map(([x,y])=>[cx+(x-.5)*c-(y-.5)*n,cy+(x-.5)*n+(y-.5)*c]),L=P.length,f=v=>s>5?v.toFixed(1):v.toFixed(4);
 let d='M'+f(P[0][0])+' '+f(P[0][1]);
 for(let i=0;i<L;i++){const a=P[(i+L-1)%L],b=P[i],e=P[(i+1)%L],h=P[(i+2)%L];d+=`C${f(b[0]+(e[0]-a[0])/6)} ${f(b[1]+(e[1]-a[1])/6)} ${f(e[0]-(h[0]-b[0])/6)} ${f(e[1]-(h[1]-b[1])/6)} ${f(e[0])} ${f(e[1])}`}
 return d+'Z'};
$('.cursor path').setAttribute('d',estrela(.5,.5,1));

/* ---- abertura ---- */
const ab=$('.abertura'),lente=$('.lente'),filme=$('.lente video'),visao=$('.visao'),abrir=$('.abrir'),menu=$('.menu');
const mistura=(a,b,t)=>a+(b-a)*t,trava=v=>Math.min(1,Math.max(0,v));
let retrato=null,suave=null;
/* o vídeo da abertura toca sozinho; se o iPhone recusar (modo Pouca Energia), as cenas passam em fotos e o vídeo entra no primeiro toque */
filme.muted=filme.defaultMuted=true;filme.playsInline=true;filme.vista=true;
const reserva=document.createElement('div');reserva.className='reserva';filme.after(reserva);let troca=0;
const soltaReserva=()=>{clearInterval(troca);troca=0;reserva.replaceChildren()};
const usaReserva=()=>{if(troca||!filme.vista)return;let i=0;const poe=()=>{const m=new Image;m.alt='';m.src=`${reserva.nome}-${i}.webp?v=55511c39`;i=(i+1)%8;
  m.decode().then(()=>{if(!troca)return;reserva.append(m);m.animate([{opacity:0},{opacity:1}],{duration:700,easing:'ease'}).finished.then(()=>{while(reserva.firstChild&&reserva.firstChild!==m)reserva.firstChild.remove()}).catch(()=>{})}).catch(()=>{})};
 troca=setInterval(poe,2000);poe()};
const toca=()=>{if(!filme.vista||document.hidden)return;filme.play().catch(e=>{if(e.name==='NotAllowedError')usaReserva()})};
filme.addEventListener('timeupdate',()=>{if(troca&&!filme.paused&&filme.currentTime>.1)soltaReserva()});
for(const e of ['loadeddata','canplay'])filme.addEventListener(e,()=>{if(filme.paused)toca()});
for(const e of ['touchend','click','keydown'])addEventListener(e,()=>{if(filme.paused)toca()},{passive:true});
addEventListener('pageshow',()=>toca());document.addEventListener('visibilitychange',()=>toca());
setInterval(()=>{if(filme.vista&&!document.hidden&&filme.paused&&!troca)toca()},2500);
const menorSuave=(a,b)=>1.1*Math.pow(Math.pow(a,-8)+Math.pow(b,-8),-1/8); // o menor dos dois, sem quina no movimento
const cena=()=>{
 const w=innerWidth,h=$('.palco').clientHeight,ret=w<h;
 if(ret!==retrato){retrato=ret;const n=ret?'video/abertura-celular':'video/abertura';reserva.nome=n;soltaReserva();filme.poster=n+'.jpg?v=55511c39';filme.src=n+'.mp4?v=55511c39';toca()}
 if(suave===null||calmo||Math.abs(scrollY-suave)>h*3)suave=scrollY;suave+=(scrollY-suave)*(mouse?.16:.35);if(Math.abs(scrollY-suave)<.5)suave=scrollY;else pede();
 const y=scrollY,p=trava(suave/((ab.offsetHeight-h)*.7)),e=p*p*(3-2*p);
 const nome=$('.nome').getBoundingClientRect(),s0=nome.width*(ret?.32:.26);
 const x0=nome.right+s0*.5,y0=nome.top+nome.height*.44,s1=Math.hypot(w,h)*3.4;
 const s=s0*Math.pow(s1/s0,e),cx=mistura(x0,w/2,e),cy=mistura(y0,h/2,e);
 lente.style.clipPath=p>=1?'none':`path("${estrela(cx,cy,s)}")`;
 // o vídeo cresce junto: começa pequeno dentro da estrela e termina cobrindo a tela
 const r=ret?9/16:16/9,nw=menorSuave(s,2*Math.max(cx,w-cx)),nh=menorSuave(s,2*Math.max(cy,h-cy)),vh=Math.max(nh,nw/r),vw=vh*r;
 const B=Math.ceil(Math.max(w,h*r)),A=B/r;if(filme.base!==B){filme.base=B;for(const m of [filme,reserva]){m.style.width=B+'px';m.style.height=A+'px'}}
 // no celular o vídeo não muda de tamanho (mais leve): o meio dele começa atrás da estrela e volta ao lugar enquanto ela abre
 const dx=Math.min(cx-w/2,Math.max(0,cx-s/2)+(B-w)/2),dy=Math.min(cy-h/2,Math.max(0,cy-s/2)+(A-h)/2);
 filme.style.transform=reserva.style.transform=mouse?`translate(${cx-vw/2}px,${cy-vh/2}px) scale(${vw/B})`:`translate(${(w-B)/2+dx}px,${(h-A)/2+dy}px)`;
 const t=trava((p-.62)/.24);
 // nome e textos saem antes de a estrela passar por cima; a foto escurece junto
 const some=1-trava(p/.22);$('.nome').style.opacity=$('.oficio').style.opacity=some;$('.capa').style.setProperty('--escuro',trava(p/.5)*.6);
 visao.style.opacity=t;visao.style.visibility=t>.05?'visible':'hidden';visao.style.transform=`translateY(${(1-t)*40}px)`;lente.style.setProperty('--v',t*.38);
 Object.assign(abrir.style,{left:x0-s0*.5+'px',top:y0-s0*.5+'px',width:s0+'px',height:s0+'px',opacity:1-trava(p*6),pointerEvents:p>.1?'none':'auto'});
 $('span',abrir).style.marginTop='8px';
 const fim=ab.offsetHeight-h*.1;
 menu.classList.toggle('passou',y>fim);
 const topo=menu.offsetHeight,escuro=y<fim||$$('.noite').some(n=>{const b=n.getBoundingClientRect();return b.top<topo/2&&b.bottom>topo/2});
 menu.classList.toggle('claro',escuro);
};
let pedido=0;const pede=()=>{if(!pedido)pedido=requestAnimationFrame(()=>{pedido=0;cena()})};
addEventListener('scroll',pede,{passive:true});let larga=innerWidth;addEventListener('resize',()=>{pede();if(mouse||innerWidth!==larga){larga=innerWidth;monta()}}); // no celular a barra do navegador some e volta: não remonta por isso
$('.nome img').complete||$('.nome img').addEventListener('load',pede);
/* rolou para abrir: a página segue sozinha até o "olá" (ou volta à capa, se rolar para cima) */
let guia=0,lendo=false,dedo=false,ultimo=scrollY,rumo=1,espera=0;
const paraGuia=()=>{cancelAnimationFrame(guia);guia=0;lendo=false};
const leva=(fim,ms,depois)=>{paraGuia();clearTimeout(espera);const ini=scrollY;let antes=0,foi=0; // se o aparelho engasgar, continua de onde parou em vez de pular
 const passo=n=>{foi+=antes?Math.min(34,n-antes):16;antes=n;const q=trava(foi/ms),k=q<.5?2*q*q:1-2*(1-q)*(1-q);scrollTo({top:mistura(ini,fim,k),behavior:'instant'});guia=q<1?requestAnimationFrame(passo):0;if(q>=1)depois?.()};guia=requestAnimationFrame(passo)};
const LEITURA=2200; // quanto a frase fica parada na tela, em milissegundos
const segura=ms=>{lendo=true;const t0=performance.now();const passo=n=>{if(n-t0<ms)guia=requestAnimationFrame(passo);else{guia=0;lendo=false;if(scrollY<destino()-4)leva(destino(),1500)}};guia=requestAnimationFrame(passo)};
const entraFrase=()=>{const y=scrollY,f=(ab.offsetHeight-$('.palco').clientHeight)*.8;y<f?leva(f,Math.max(500,2200*(1-y/f)),()=>segura(LEITURA)):leva(destino(),1500)};
const destino=()=>$('#sobre').offsetTop;
const decide=()=>{const y=scrollY,d=destino();if(!mouse||calmo||guia||dedo||y<8||y>=d-4)return; // no celular quem abre é o dedo: nada de rolagem automática
 if(!rumo)return;if(rumo>0)entraFrase();else leva(0,Math.max(400,1300*y/d))};
addEventListener('scroll',()=>{if(guia){ultimo=scrollY;return}if(scrollY!==ultimo){rumo=scrollY>ultimo?1:-1;ultimo=scrollY}clearTimeout(espera);espera=setTimeout(decide,110)},{passive:true});
addEventListener('touchstart',()=>{dedo=true;paraGuia();ultimo=scrollY},{passive:true});
for(const e of ['touchend','touchcancel'])addEventListener(e,()=>{dedo=false;clearTimeout(espera);espera=setTimeout(decide,110)},{passive:true});
addEventListener('wheel',e=>{if(guia&&Math.sign(e.deltaY)!==rumo&&Math.abs(e.deltaY)>4){paraGuia();ultimo=scrollY}},{passive:true});
addEventListener('keydown',paraGuia);
abrir.onclick=()=>{rumo=1;entraFrase()};
$$('.menu a,.pedir').forEach(a=>a.addEventListener('click',()=>{paraGuia();clearTimeout(espera);rumo=0}));
new IntersectionObserver(([e])=>{filme.vista=e.isIntersecting;filme.vista?toca():filme.pause()}).observe(ab);

/* ---- mural justificado: linhas sempre completas, sem buracos ---- */
const arruma=(cx,itens,ideal,leg,linhas)=>{
 const W=cx.clientWidth,g=W<700?8:20,n=itens.length,best=[0],de=[];
 for(let j=1;j<=n;j++){best[j]=Infinity;for(let i=j-1,r=0;i>=0;i--){r+=itens[i].a;const c=best[i]+((r-ideal)/ideal)**2*(r<ideal?1.6:1);if(c<best[j]){best[j]=c;de[j]=i}if(r>ideal*2.4)break}}
 let cortes=[];for(let j=n;j>0;j=de[j])cortes.unshift([de[j],j]);if(linhas)cortes=linhas;
 let y=0;for(const [i,j] of cortes){const l=itens.slice(i,j),r=l.reduce((s,o)=>s+o.a,0),h=Math.min((W-g*(l.length-1))/r,innerHeight*1.1);let x=0;
  for(const o of l){const w=h*o.a;o.el.style.width=w+'px';$('.quadro',o.el).style.height=h+'px';o.el.style.transform=`translate(${x}px,${y}px)`;x+=w+g}
  y+=h+(leg?Math.max(...l.map(o=>$('.leg',o.el).offsetHeight))+(W<700?18:30):g)}
 cx.style.height=y-(leg?(W<700?18:30):g)+'px'};
const mural=$('#mural'),muralReels=$('#reels'),retratos=$('#retratos');let filtro='tudo';
const TOCA='<svg class="toca" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
const cria=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
const nomeTipo={aftermovie:'Aftermovie',stories:'Stories',reels:'Reels'};
for(const o of VIDEOS){o.el=cria('button','item video',`<span class="quadro" data-f="${o.id}"><img src="previa/${o.id}.jpg?v=ca19dbac" alt="" loading="lazy">${TOCA}</span><span class="leg"><b>${o.nome}</b><i>${o.extra||nomeTipo[o.tipo]}</i></span>`);
 o.el.setAttribute('aria-label',`Assistir: ${nomeTipo[o.tipo]} para ${o.nome} ${o.extra}`);const reel=o.tipo==='reels';o.el.onclick=()=>abre(reel?REELS.filter(vale):visiveis(),o);(reel?muralReels:mural).append(o.el)}
const criaFoto=o=>{const u=o.src||`img/${o.id}-p.webp?v=3da98eef`;o.el=cria('button','item foto',`<span class="quadro" data-f="${o.id}"><img class="pb" src="${u}" alt="Retrato" loading="lazy"></span>`);
 o.el.onclick=()=>abre(FOTOS.filter(vale),o);retratos.append(o.el);};
const vale=()=>true;
const visiveis=()=>CORPORATIVOS.filter(o=>vale(o)&&(filtro==='tudo'||o.tipo===filtro));
const monta=()=>{const W=innerWidth,f=W<620?.42:W<1000?.68:1;
 CORPORATIVOS.forEach(o=>o.el.classList.toggle('fora',!visiveis().includes(o)));REELS.forEach(o=>o.el.classList.toggle('fora',!vale(o)));FOTOS.forEach(o=>o.el.classList.toggle('fora',!vale(o)));
 arruma(mural,visiveis(),W<620?2.6:filtro==='tudo'||W<1000?3*f:filtro==='stories'?1.9:2.8,true,W<620&&filtro==='tudo'&&CORPORATIVOS.length===8?[[0,1],[1,4],[4,6],[6,8]]:null);arruma(muralReels,REELS.filter(vale),W<620?1.69:W<1000?3*f:3.3,true);arruma(retratos,FOTOS.filter(vale),W<620?2.15:W<1000?2.8:3.23)};
$('.filtros').innerHTML=[['tudo','Tudo'],['aftermovie','Aftermovies'],['stories','Stories']].map(([k,t])=>`<button data-k="${k}" aria-pressed="${k==='tudo'}">${t}</button>`).join('');
$('.filtros').onclick=e=>{const b=e.target.closest('button');if(!b)return;filtro=b.dataset.k;$$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));monta()};

/* ---- prévia em movimento: só com o cursor em cima; no celular, só tocando para assistir ---- */
const roda=(alvo,id)=>{if(calmo)return;let v=$('video',alvo);if(!v){v=document.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,src:`previa/${id}.mp4`});v.onplaying=()=>v.classList.add('vai');$('img',alvo)?.after(v);SITE.quadra(alvo.matches('[data-f]')?alvo:$('[data-f]',alvo))}v.play().catch(()=>{})};
const para=alvo=>{const v=$('video',alvo);if(v){v.pause();v.classList.remove('vai')}};
const cur=$('.cursor'),rotulo=t=>{$('span',cur).textContent=t;cur.classList.add('on')};
const liga=(el,alvo,id)=>{el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){roda(alvo,id);rotulo('assistir')}});el.addEventListener('pointerleave',()=>{if(mouse){para(alvo);cur.classList.remove('on')}});el.addEventListener('focus',()=>el.matches(':focus-visible')&&roda(alvo,id))};
addEventListener('pointermove',e=>{cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`},{passive:true});
VIDEOS.forEach(o=>liga(o.el,$('.quadro',o.el),o.id));
FOTOS.forEach(criaFoto);
/* ---- laboratório: as fotos ficam vermelhas até o botão acender a luz; nada muda sozinho ---- */
{const sf=$('#fotos'),luz=$('.luz');
luz.onclick=()=>{const on=sf.classList.toggle('aceso');luz.setAttribute('aria-pressed',on);luz.textContent=on?'Apagar a luz':'Acender a luz';}}

/* ---- rolo de casamentos ---- */
const tira=$('.tira'),rolo=$('.rolo');
const criaCasamento=o=>{const el=cria('button','fotograma',`<img src="${o.video||o.gif?`previa/${o.id}.jpg?v=ca19dbac`:o.src||`img/${o.id}-p.webp?v=3da98eef`}" alt="${o.nome||'Noivos no ensaio de casamento'}" loading="lazy">`+(o.video?`<span>${o.nome}</span>`:'')+(o.video||o.gif?TOCA:''));
 el.dataset.f=o.id;el.style.setProperty('--a',o.a);tira.append(el);o.el=el;el.onclick=()=>abre(CASAMENTOS,o);
 if(o.video||o.gif)liga(el,el,o.id);el.draggable=false;};CASAMENTOS.forEach(criaCasamento);
const anda=d=>rolo.scrollBy({left:d*rolo.clientWidth*.6,behavior:calmo?'auto':'smooth'});
// computador: setas dos dois lados, cada uma some quando não há mais nada para aquele lado; no celular é o dedo
const setas=$$('.esteira .seta'),pontas=()=>{const x=rolo.scrollLeft,fim=rolo.scrollWidth-rolo.clientWidth;setas[0].classList.toggle('some',x<8);setas[1].classList.toggle('some',x>fim-8)};
setas.forEach(b=>b.onclick=()=>anda(+b.dataset.d));
rolo.addEventListener('scroll',pontas,{passive:true});new ResizeObserver(pontas).observe(rolo);new ResizeObserver(pontas).observe(tira);
rolo.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();anda(d)}};

/* ---- sala de projeção ---- */
const sala=$('dialog'),tela=$('.tela');let lista=[],k=0;
const mostra=()=>{const o=lista[k];tela.replaceChildren();let m;
 if(o.video||o.gif){m=document.createElement('video');Object.assign(m,{controls:!o.gif,loop:!!o.gif,muted:!!o.gif,playsInline:true,src:o.gif?`previa/${o.id}.mp4`:`video/${o.id}.mp4`});if(o.video)m.poster=`previa/${o.id}.jpg?v=ca19dbac`}
 else{m=new Image;m.src=o.src||`img/${o.id}.webp`;m.alt=o.nome||'Fotografia de Manoella Marcondes'}
 tela.append(m);m.play?.().catch(()=>{});$('.sala-pe p').textContent=[o.nome,o.extra].filter(Boolean).join(', ')};
const abre=(l,o)=>{lista=l;k=l.indexOf(o);cur.classList.remove('on');sala.showModal();document.documentElement.style.overflow='hidden';mostra()};
const passa=d=>{k=(k+d+lista.length)%lista.length;mostra()};
sala.onclose=()=>{tela.replaceChildren();document.documentElement.style.overflow=''};
sala.onclick=e=>{const b=e.target.closest('button');if(b?.dataset.d)passa(+b.dataset.d);else if(b||e.target===tela)sala.close()};
sala.onkeydown=e=>{if(e.target.tagName==='VIDEO')return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d)passa(d)};

/* ---- pilha de fotos do "olá" ---- */
{const pilha=$('.pilha'),TEMPO=3400,giro=[0,3.2,-2.6,4.4,-3.6];let ordem=$$('img',pilha),indo=false,vista=false,sobre=false,relogio=0;
const lugar=i=>{const d=Math.min(i,4);const c=innerWidth<760;return`translate(${d*(c?5:9)}px,${-d*(c?5:7)}px) rotate(${giro[d]}deg)`};
const arranja=()=>ordem.forEach((m,i)=>{m.style.zIndex=ordem.length-i;m.style.transform=lugar(i);m.style.opacity=i<5?1:0;m.alt=i?'':'Manoella Marcondes'});
const agenda=()=>{clearTimeout(relogio);if(vista&&!sobre&&!calmo&&!document.hidden)relogio=setTimeout(()=>vira(-1),TEMPO)};
const vira=async lado=>{if(indo)return;indo=true;clearTimeout(relogio);const m=ordem[0];
 if(!calmo){const fora=`translate(${lado*72}%,-2%) rotate(${lado*8}deg)`;
  m.style.transition='none';await m.animate([{transform:lugar(0)},{transform:fora}],{duration:520,easing:'cubic-bezier(.5,0,.4,1)',fill:'forwards'}).finished;
  ordem.push(ordem.shift());arranja();
  await m.animate([{transform:fora,opacity:1},{transform:lugar(4),opacity:1}],{duration:620,easing:'cubic-bezier(.3,.6,.2,1)',fill:'forwards'}).finished;
  m.getAnimations().forEach(a=>a.cancel());requestAnimationFrame(()=>m.style.transition='')}
 else{ordem.push(ordem.shift());arranja()}
 indo=false;agenda()};
let ini=null,arrastou=false;
pilha.onpointerdown=e=>{ini=e.clientX;arrastou=false};
pilha.onpointerup=e=>{const d=e.clientX-(ini??e.clientX);ini=null;if(Math.abs(d)>24){arrastou=true;vira(Math.sign(d))}};
pilha.onclick=()=>{if(!arrastou)vira(-1);arrastou=false};
pilha.onpointerenter=e=>{if(e.pointerType==='mouse'){sobre=true;agenda()}};pilha.onpointerleave=()=>{sobre=false;agenda()};
new IntersectionObserver(([e])=>{vista=e.isIntersecting;agenda()},{threshold:.35}).observe(pilha);document.addEventListener('visibilitychange',agenda);
arranja()}

/* ---- três círculos ---- */
const saida=$('.venn output');let base='';
$('.circulos').onclick=e=>{const b=e.target.closest('button');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';if(!$('.circulos [aria-pressed=true]'))base=saida.textContent;$$('.circulos button').forEach(x=>x.setAttribute('aria-pressed',on&&x===b));saida.textContent=on?b.dataset.frase:base};

/* ---- celular: depoimento dos noivos abre inteiro no toque ---- */
$('.mais').onclick=e=>{e.target.closest('.noivos').classList.add('inteiro')};

/* ---- depoimentos: filme 35 mm. Três voltas do mesmo filme, para nunca aparecer a ponta ---- */
{const caixa=$('.filme35'),fita=$('.tira35'),orig=$$('.q35',fita),N=orig.length;
orig.forEach((q,k)=>[['n1',k+1],['n2',k+1+'A'],['n3','MANOELLA 400'],['n4','▸ '+(k+1)]].forEach(([c,s])=>{const i=document.createElement('i');i.className=c;i.textContent=s;i.setAttribute('aria-hidden',true);q.append(i)}));
const copia=()=>orig.map(q=>{const c=q.cloneNode(true);c.setAttribute('aria-hidden',true);$$('[data-t]',c).forEach(x=>x.removeAttribute('data-t'));return c});
fita.prepend(...copia());fita.append(...copia());
const qs=$$('.q35',fita);let i=N,parou=calmo,relogio=0,vista=false,sobre=false,x0=null,dx=0;
const poe=(ja)=>{fita.classList.toggle('ja',!!ja);fita.style.transform=`translateX(calc(var(--q)*${-i} + ${dx}px))`;qs.forEach((q,k)=>q.classList.toggle('vez',k%N===i%N));if(ja){fita.offsetWidth;fita.classList.remove('ja')}};
const centra=()=>{const n=N+((i%N)+N)%N;if(n!==i){i=n;poe(true)}};
const vai=d=>{centra();i+=d;dx=0;poe();marca()};
const marca=()=>{clearTimeout(relogio);if(vista&&!sobre&&!parou&&!document.hidden)relogio=setTimeout(()=>vai(1),3200+$('blockquote',qs[i]).textContent.length*34)};
fita.addEventListener('transitionend',e=>{if(e.target===fita)centra()});
$$('.seta',caixa).forEach(b=>b.onclick=()=>{parou=true;vai(+b.dataset.d)});
caixa.addEventListener('pointerdown',e=>{if(e.target.closest('.seta')||e.button)return;centra();x0=e.clientX;dx=0;clearTimeout(relogio)});
addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;if(Math.abs(dx)>6){caixa.classList.add('puxa');poe()}});
const solta=()=>{if(x0===null)return;x0=null;caixa.classList.remove('puxa');const d=Math.abs(dx)>40?-Math.sign(dx):0;dx=0;if(d){parou=true;i+=d}poe();marca()};
addEventListener('pointerup',solta);addEventListener('pointercancel',solta);
caixa.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){sobre=true;marca()}});caixa.addEventListener('pointerleave',()=>{sobre=false;marca()});
new IntersectionObserver(([e])=>{vista=e.isIntersecting;marca()},{threshold:.4}).observe(caixa);document.addEventListener('visibilitychange',marca);
poe(true)}

/* ---- orçamento ---- */
const junta=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a.at(-1);
const dia=$('.dia input'),hoje=new Date;
dia.min=new Date(hoje-hoje.getTimezoneOffset()*6e4).toISOString().slice(0,10);dia.max=hoje.getFullYear()+5+'-12-31';
const dataEscolhida=()=>dia.value&&dia.validity.valid?new Date(dia.value+'T12:00').toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'}).replace(/^1 /,'1º '):'';
const quando=()=>{const d=dataEscolhida();return d?`, no dia ${d}.`:'.'};
const mostraData=()=>{const d=dataEscolhida();$('.dia').classList.toggle('tem',!!d);$('.dia span').textContent=d||'Escolher a data';recado()};
dia.oninput=dia.onchange=mostraData;dia.onclick=()=>{try{dia.showPicker()}catch{}};
const recado=()=>{const v=s=>$$(s+' [aria-pressed=true]').map(b=>b.dataset.v),q=v('#oque'),p=v('#para');
 const t=`Oi, Manoella! Quero um orçamento${q.length?' de '+junta(q):''}${p.length?' para '+p[0]:''}${quando()}`;$('.recado').textContent=t;$('.zap').href='https://wa.me/5541991946939?text='+encodeURIComponent(t)};
$$('.op button').forEach(b=>{b.setAttribute('aria-pressed',false);b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';if(b.parentNode.id==='para')$$('#para button').forEach(x=>x.setAttribute('aria-pressed',false));b.setAttribute('aria-pressed',on);recado()}});

$$('[data-f]').forEach(SITE.quadra);addEventListener('resize',()=>SITE.quadra($('.capa')));
recado();monta();cena();document.fonts.ready.then(()=>{monta();cena()});
}

// celular: "Pedir orçamento" acompanha a leitura e some na abertura e no próprio orçamento
{const q=s=>document.querySelector(s),pedir=q('.pedir'),abre=q('.abertura'),orca=q('#orcamento');
const olha=()=>{const fora=abre.getBoundingClientRect().bottom<innerHeight*.5;
 document.body.classList.toggle('passou-capa',fora);
 pedir.classList.toggle('on',fora&&orca.getBoundingClientRect().top>innerHeight*.75)};
addEventListener('scroll',olha,{passive:true});addEventListener('resize',olha);olha()}

/* ---- fotos e vídeos protegidos: sem botão direito, sem arrastar, sem "baixar" no player ---- */
{const midia=e=>document.elementsFromPoint(e.clientX,e.clientY).some(x=>x.matches('img,video'));
 addEventListener('contextmenu',e=>{if(e.target.matches?.('img,video')||midia(e))e.preventDefault()},true);
 addEventListener('dragstart',e=>{if(e.target.matches?.('img,video')||e.target.querySelector?.('img,video'))e.preventDefault()},true);
 const tranca=v=>{v.setAttribute('controlslist','nodownload noremoteplayback');v.disablePictureInPicture=true};
 document.querySelectorAll('video').forEach(tranca);
 new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.matches('video'))tranca(n);n.querySelectorAll('video').forEach(tranca)}))).observe(document.body,{childList:true,subtree:true})}
