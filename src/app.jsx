import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {motion,AnimatePresence,useMotionValue,useTransform,useInView,animate} from 'framer-motion';
import A from './assets.js';
import I from './icons.js';

const LINK='https://bit.ly/portfolioikbarfirdaus';
const EMAIL='ikbarfr97@gmail.com';

const Reveal=({children,className='',delay=0})=>(
  <motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.6,delay,ease:'easeOut'}}>{children}</motion.div>
);
const Title=({k,t,s})=>(
  <Reveal className="mb-12 text-center">
    <span className="font-mono text-xs tracking-[.25em] uppercase text-ac">{k}</span>
    <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">{t}</h2>
    {s&&<p className="mt-3 text-fg/60 max-w-xl mx-auto">{s}</p>}
  </Reveal>
);
const NAV=[['top','Home'],['about','About'],['portfolio','Portfolio'],['contact','Contact']];

function Navbar(){
  const [act,setAct]=useState('top');
  useEffect(()=>{
    const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setAct(e.target.id)),{rootMargin:'-40% 0px -55% 0px'});
    NAV.forEach(([i])=>{const el=document.getElementById(i);el&&o.observe(el)});return()=>o.disconnect();
  },[]);
  return(
    <header className="fixed inset-x-0 z-50 flex justify-center px-3 pointer-events-none" style={{top:'calc(env(safe-area-inset-top,0px) + 14px)'}}>
      <nav className="pointer-events-auto flex gap-1 p-1.5 rounded-full border border-white/15 bg-white/[.06] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,.5),inset_0_1px_0_rgba(255,255,255,.12)]">
        {NAV.map(([i,l])=>(
          <a key={i} href={'#'+i} className="relative px-3.5 sm:px-5 py-2 text-[13px] sm:text-sm font-semibold">
            {act===i&&<motion.span layoutId="np" className="absolute inset-0 rounded-full bg-white/10 border border-white/20 shadow-[0_0_18px_rgba(59,130,246,.35)]" transition={{type:'spring',stiffness:380,damping:30}}/>}
            <span className={'relative '+(act===i?'text-white':'text-white/65')}>{l}</span>
          </a>))}
      </nav>
    </header>
  );
}

function Space(){
  const ref=useRef(null);
  useEffect(()=>{
    const c=ref.current,x=c.getContext('2d');let w,h,id,st=[],sh=[],last=0,t0=0;
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rs=()=>{const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);
      st=Array.from({length:Math.round(w*h/5200)},()=>{const z=.15+Math.random()*.85;return{x:Math.random()*w,y:Math.random()*h,z,r:z*1.5+.15,p:Math.random()*6.28,s:Math.random()*1.6+.4}})};
    const draw=t=>{
      const dt=Math.min(.05,(t-last)/1000)||.016;last=t;if(!still)t0+=dt;
      x.clearRect(0,0,w,h);const sy=scrollY;
      for(const s of st){
        if(!still){s.x-=s.z*22*dt;s.y+=s.z*9*dt;if(s.x<-3)s.x=w+3;if(s.y>h+3)s.y=-3}
        const y=(((s.y-sy*.18*s.z)%h)+h)%h;
        x.globalAlpha=.25+.75*Math.abs(Math.sin(s.p+t0*s.s));x.fillStyle=s.r>1.15?'#bfdbfe':'#fff';
        x.beginPath();x.arc(s.x,y,s.r,0,6.283);x.fill();
      }
      if(!still){
        if(sh.length<2&&Math.random()<dt/2.8)sh.push({x:Math.random()*w*.7,y:Math.random()*h*.45,l:0,v:760+Math.random()*340});
        for(const m of sh){m.l+=m.v*dt;const hx=m.x+m.l*.82,hy=m.y+m.l*.57,g=x.createLinearGradient(hx,hy,hx-135,hy-94);
          g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');
          x.globalAlpha=1;x.strokeStyle=g;x.lineWidth=1.6;x.beginPath();x.moveTo(hx,hy);x.lineTo(hx-135,hy-94);x.stroke()}
        sh=sh.filter(m=>m.l<Math.max(w,h)*.85);
      }
      x.globalAlpha=1;id=requestAnimationFrame(draw);
    };
    rs();id=requestAnimationFrame(draw);addEventListener('resize',rs);
    return()=>{cancelAnimationFrame(id);removeEventListener('resize',rs)};
  },[]);
  return(<>
    <div className="fixed inset-0 z-0 pointer-events-none" style={{background:'radial-gradient(ellipse 55% 55% at 12% 22%,rgba(29,78,216,.42),transparent 70%),radial-gradient(ellipse 45% 40% at 88% 85%,rgba(30,64,175,.28),transparent 70%),radial-gradient(ellipse 40% 30% at 70% 8%,rgba(37,99,235,.14),transparent 70%)'}}/>
    <canvas ref={ref} className="fixed inset-0 w-full h-full z-0 pointer-events-none"/>
  </>);
}

const HIDE={backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden'};

function Lanyard(){
  const box=useRef(null),grp=useRef(null),p1=useRef(null),p2=useRef(null),dg=useRef({on:false});
  const [flip,setFlip]=useState(false);
  useEffect(()=>{
    const el=box.current,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const CW=250,N=7,D=270;
    const R=innerWidth<1024?110:Math.max(150,Math.min(330,innerHeight-520));
    const cx=(el.clientWidth||300)/2,ay=-24,L=R/N;
    const P=[];for(let i=0;i<=N;i++)P.push({x:cx,y:ay+i*L,px:cx,py:ay+i*L,w:i?1:0});
    const ang0=.5;P.push({x:cx+D*Math.sin(ang0),y:ay+R+D*Math.cos(ang0),px:0,py:0,w:.14});
    const B=P[N+1],A=P[N];B.px=B.x;B.py=B.y;dg.current.B=B;
    const links=[];for(let i=0;i<N;i++)links.push([i,i+1,L]);links.push([N,N+1,D]);
    const clamp=v=>Math.max(-38,Math.min(38,v));
    const step=()=>{
      const g=dg.current;
      for(let i=1;i<P.length;i++){const p=P[i];if(g.on&&i===N+1)continue;
        const vx=clamp((p.x-p.px)*.992),vy=clamp((p.y-p.py)*.992);p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+.55}
      if(g.on){let tx=g.x+g.ox,ty=g.y+g.oy;const dx=tx-cx,dy=ty-ay,dd=Math.hypot(dx,dy),mx=R+D-8;
        if(dd>mx){tx=cx+dx/dd*mx;ty=ay+dy/dd*mx}B.px=B.x;B.py=B.y;B.x=tx;B.y=ty}
      for(let k=0;k<14;k++)for(const[i,j,r]of links){
        const a=P[i],b=P[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1e-6,f=(d-r)/d;
        const wa=g.on&&i===N+1?0:a.w,wb=g.on&&j===N+1?0:b.w,s=wa+wb;if(!s)continue;
        a.x+=dx*f*wa/s;a.y+=dy*f*wa/s;b.x-=dx*f*wb/s;b.y-=dy*f*wb/s}
    };
    const draw=()=>{
      let d='M'+P[0].x+' '+P[0].y;
      for(let i=1;i<N;i++)d+=' Q'+P[i].x+' '+P[i].y+' '+(P[i].x+P[i+1].x)/2+' '+(P[i].y+P[i+1].y)/2;
      d+=' L'+A.x+' '+A.y;p1.current.setAttribute('d',d);p2.current.setAttribute('d',d);
      const a=Math.atan2(-(B.x-A.x),B.y-A.y)*180/Math.PI;
      grp.current.style.transform='translate('+(A.x-CW/2)+'px,'+A.y+'px) rotate('+a+'deg)';grp.current.style.opacity=1;
    };
    if(still){for(let i=0;i<700;i++)step();draw();return}
    let id,acc=0,last=0,vis=true;
    const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(el);
    const loop=t=>{
      const dt=Math.min(.05,(t-last)/1000||.016);last=t;
      if(vis){acc+=dt;let n=0;while(acc>=1/60&&n<5){step();acc-=1/60;n++}if(n===5)acc=0;draw()}
      id=requestAnimationFrame(loop);
    };
    id=requestAnimationFrame(loop);
    return()=>{cancelAnimationFrame(id);io.disconnect()};
  },[]);
  const pos=e=>{const r=box.current.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  const down=e=>{const g=dg.current,[x,y]=pos(e);g.x=x;g.y=y;g.ox=g.B.x-x;g.oy=g.B.y-y;g.on=true;g.sx=e.clientX;g.sy=e.clientY;g.t=performance.now();g.moved=0;e.currentTarget.setPointerCapture(e.pointerId)};
  const move=e=>{const g=dg.current;if(!g.on)return;const[x,y]=pos(e);g.x=x;g.y=y;g.moved=Math.max(g.moved,Math.hypot(e.clientX-g.sx,e.clientY-g.sy))};
  const up=()=>{const g=dg.current;if(!g.on)return;g.on=false;if(g.moved<6&&performance.now()-g.t<600)setFlip(f=>!f)};
  return(
    <div ref={box} className="absolute inset-0">
      <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" aria-hidden="true">
        <path ref={p1} fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="38" strokeLinejoin="round"/>
        <path ref={p2} id="lnyrope" fill="none" stroke="#0c1228" strokeWidth="35" strokeLinejoin="round"/>
        <text fontSize="10" fontWeight="700" letterSpacing="3.2" fill="rgba(255,255,255,.8)" dy="3.5"><textPath href="#lnyrope" startOffset="34">IKBAR FIRDAUS · DATA ANALYST · CYBER SECURITY · IKBAR FIRDAUS</textPath></text>
      </svg>
      <div ref={grp} className="absolute left-0 top-0" style={{width:250,transformOrigin:'125px 0',opacity:0,willChange:'transform'}}>
        <div className="mx-auto w-7 h-6 rounded-b-md bg-gradient-to-b from-slate-300 to-slate-500 shadow"/>
        <div className="relative z-10 mx-auto -mt-1 w-9 h-9 rounded-full border-[5px] border-slate-300 shadow-[0_2px_6px_rgba(0,0,0,.6)]"/>
        <div className="-mt-5" style={{perspective:1100}}>
          <motion.div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} animate={{rotateY:flip?180:0}} transition={{type:'spring',stiffness:110,damping:15}}
            style={{transformStyle:'preserve-3d',touchAction:'none'}} className="relative w-[250px] h-[390px] cursor-grab active:cursor-grabbing select-none">
            <div className="absolute inset-0 rounded-[22px] p-2 bg-gradient-to-b from-[#1a2347] to-[#070b1c] border border-white/20 shadow-[0_30px_90px_rgba(37,99,235,.4)]" style={HIDE}>
              <div className="relative h-full rounded-[16px] overflow-hidden bg-gradient-to-br from-[#1e40af] via-[#1d4ed8] to-[#0b1d52]">
                <div className="absolute inset-0 opacity-30" style={{backgroundImage:'repeating-linear-gradient(135deg,rgba(255,255,255,.14) 0 1px,transparent 1px 14px)'}}/>
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-3 rounded-full bg-[#050816] border border-white/10"/>
                <div className="absolute top-[44px] left-3.5 font-display text-[44px] leading-none tracking-wide text-[#f3eedd] whitespace-nowrap">DATA ANALYST</div>
                <div className="absolute right-2 top-[100px] font-display text-[26px] tracking-wider whitespace-nowrap [writing-mode:vertical-rl] rotate-180 text-transparent" style={{WebkitTextStroke:'1px rgba(255,255,255,.9)'}}>CYBER SECURITY</div>
                <div className="absolute left-3 right-10 top-[96px] bottom-[84px] overflow-hidden rounded-md bg-gradient-to-b from-[#3b82f6]/40 to-[#0b1d52]/60">
                  <img src={A.foto} alt="Foto Ikbar Firdaus" draggable="false" className="absolute inset-x-0 top-1 w-full h-[330px] object-cover object-top"/>
                </div>
                <div className="absolute left-3 right-10 bottom-[62px] bg-[#f3eedd] text-[#0b1d52] border-2 border-[#0b1d52] text-center text-[11px] font-extrabold tracking-[.18em] py-0.5">IKBAR FIRDAUS</div>
                <div className="absolute bottom-0 inset-x-0 h-[54px] bg-[#050816] px-3 flex items-center justify-between">
                  <span className="font-display text-[32px] leading-none text-white whitespace-nowrap">PORTFOLIO</span>
                  <span className="text-[8px] leading-tight text-right text-slate-400">S-1 Sistem Informasi<br/>Univ. Brawijaya</span>
                </div>
                <motion.div className="absolute inset-y-0 -left-24 w-20 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent" animate={{x:[0,420]}} transition={{duration:1.6,repeat:Infinity,repeatDelay:4,ease:'easeInOut'}}/>
              </div>
            </div>
            <div className="absolute inset-0 rounded-[22px] p-2 bg-gradient-to-b from-[#1a2347] to-[#070b1c] border border-white/20 shadow-[0_30px_90px_rgba(37,99,235,.4)]" style={{...HIDE,transform:'rotateY(180deg)'}}>
              <div className="relative h-full rounded-[16px] overflow-hidden bg-gradient-to-br from-[#1e40af] via-[#1d4ed8] to-[#0b1d52] flex flex-col items-center px-4">
                <div className="absolute inset-0 opacity-30" style={{backgroundImage:'repeating-linear-gradient(135deg,rgba(255,255,255,.14) 0 1px,transparent 1px 14px)'}}/>
                <div className="relative mt-2.5 w-14 h-3 rounded-full bg-[#050816] border border-white/10"/>
                <p className="relative mt-4 text-center font-display text-[32px] leading-[.95] tracking-wide text-[#f3eedd] uppercase whitespace-nowrap">Connect my<br/>LinkedIn</p>
                <div className="relative mt-3 rounded-2xl bg-white p-2.5 shadow-[0_10px_30px_rgba(0,0,0,.35)]"><img src={A.qr} alt="QR code LinkedIn Ikbar Firdaus" draggable="false" className="block w-[136px] h-[136px]" style={{imageRendering:'pixelated'}}/></div>
                <p className="relative mt-2 text-[10px] font-bold tracking-[.3em] text-white/75">SCAN ME</p>
                <div className="absolute bottom-0 inset-x-0 h-[46px] bg-[#050816] px-3 flex items-center justify-between">
                  <span className="font-display text-[26px] leading-none text-white">IKBAR FIRDAUS</span>
                  <span className="text-[8px] leading-tight text-right text-slate-400">Data Analyst<br/>Cyber Security</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <p className="absolute bottom-4 inset-x-0 text-center text-[11px] text-slate-500">Tarik kartu · klik untuk membalik</p>
    </div>
  );
}


const WORDS=['Data Analyst','Junior Cyber Security'];
function Typer(){
  const [t,setT]=useState(matchMedia('(prefers-reduced-motion: reduce)').matches?'Data Analyst & Junior Cyber Security':'');
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let wi=0,ci=0,del=false,id;
    const tick=()=>{const w=WORDS[wi];
      if(!del){ci++;setT(w.slice(0,ci));if(ci===w.length){del=true;id=setTimeout(tick,1700);return}id=setTimeout(tick,85)}
      else{ci--;setT(w.slice(0,ci));if(ci===0){del=false;wi=(wi+1)%WORDS.length;id=setTimeout(tick,380);return}id=setTimeout(tick,42)}};
    id=setTimeout(tick,700);return()=>clearTimeout(id);
  },[]);
  return <span>{t}<span className="inline-block w-[2px] h-[1.05em] ml-1 align-middle bg-blue-300 animate-pulse"/></span>;
}

const Ico=({href,l,children})=><a href={href} aria-label={l} target="_blank" rel="noopener" className="w-10 h-10 grid place-items-center rounded-xl border border-white/10 bg-white/5 text-sm font-bold text-blue-300 hover:border-blue-400 hover:-translate-y-0.5 transition">{children}</a>;

function Hero(){
  const up=d=>({initial:{opacity:0,y:26},animate:{opacity:1,y:0},transition:{delay:d,duration:.7,ease:'easeOut'}});
  return(
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 grid lg:grid-cols-2 gap-4 lg:min-h-screen items-center pt-28 lg:pt-0">
        <div>
          <motion.h1 {...up(.1)} className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08]"><span className="grad block pb-1 whitespace-nowrap">Welcome to</span>My Portfolio</motion.h1>
          <motion.p {...up(.25)} className="mt-5 text-xl font-semibold text-blue-300 min-h-[1.75rem]"><Typer/></motion.p>
          <motion.p {...up(.35)} className="mt-5 max-w-xl text-[17px] leading-relaxed text-slate-400">Berawal dari ketertarikan pada data dan keamanan sistem, kini menjadi arah karier saya. Saya senang membersihkan data, menemukan pola, dan memperkuat keamanan informasi, agar keputusan bisnis lebih akurat dan sistem lebih terlindungi.</motion.p>
          <motion.div {...up(.5)} className="mt-8 flex flex-wrap gap-3">
            <a href="#portfolio" className="px-6 py-3 rounded-xl bg-[#2f6df6] text-white text-sm font-semibold shadow-[0_0_30px_rgba(47,109,246,.5)] hover:-translate-y-0.5 transition">Lihat Proyek →</a>
            <a href="#contact" className="px-6 py-3 rounded-xl border border-white/15 bg-white/5 text-sm font-semibold hover:border-blue-400 hover:-translate-y-0.5 transition">Hubungi Saya ➤</a>
          </motion.div>
          <motion.div {...up(.65)} className="mt-9 flex items-center gap-3">
            <span className="text-[11px] font-bold tracking-[.2em] text-blue-400">TEMUKAN SAYA</span>
            <Ico href="https://linkedin.com/in/ikbarfr/" l="LinkedIn"><Ic k="linkedin" s={20}/></Ico>
            <Ico href={'mailto:'+EMAIL} l="Email"><Ic k="gmail" s={20}/></Ico>
            <Ico href="https://wa.me/6285710166427" l="WhatsApp"><Ic k="whatsapp" s={20}/></Ico>
          </motion.div>
        </div>
        <div className="relative h-[600px] lg:h-auto lg:self-stretch"><Lanyard/></div>
      </div>
    </section>
  );
}

const Logo=({src,m,c})=>(
  <span className="shrink-0 w-14 h-14 rounded-xl grid place-items-center overflow-hidden">
    {src?<img src={src} alt="" className="w-full h-full object-contain"/>:<span className={'w-full h-full grid place-items-center font-extrabold text-[13px] tracking-wide text-white bg-gradient-to-br '+c}>{m}</span>}
  </span>
);
const Item=({x,i})=>(
  <Reveal delay={i*.08}>
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0d1322]/80 p-5 backdrop-blur hover:border-blue-400/40 transition">
      <Logo src={x.l} m={x.m} c={x.c}/>
      <div className="min-w-0">
        <h4 className="text-lg font-bold leading-snug text-white">{x.n}</h4>
        <p className="text-[15px] leading-snug text-slate-400">{x.r}</p>
        <p className="mt-1 text-sm font-semibold text-blue-300">{x.y}</p>
      </div>
    </div>
  </Reveal>
);
const EDU=[
  {l:A.ub,n:'Universitas Brawijaya',r:'S-1 Sistem Informasi · IPK 3,52/4,00',y:'2021 – 2025'},
  {l:A.lg_hs,n:'HariSenin.com',r:'Data Analyst Bootcamp',y:'Jul – Sep 2026'},
  {l:A.lg_ppkd,n:'PPKD Jakarta Utara',r:'Junior Cyber Security',y:'Feb – Apr 2026'},
];
const EXP=[
  {l:A.lg_sid,n:'PT Semesta Integrasi Digital',r:'O2O Standarisasi Officer (Asset Management)',y:'Sep – Des 2024'},
  {l:A.lg_sf,n:'Sanber Foundation',r:'UI/UX Designer',y:'Feb – Jun 2024'},
  {l:A.lg_rkm,n:'Rakamin Academy × Kimia Farma',r:'Project-Based Internship Big Data Analytics',y:'Agu – Sep 2026'},
];
const ORG=[
  {l:A.lg_mmd,n:'Mahasiswa Membangun Desa UB',r:'Staf Divisi Transportasi dan Konsumsi',y:'Jun – Agu 2023'},
  {l:A.lg_sma,n:'Rohis SMAN 52 Jakarta',r:'Social Media Specialist',y:'Nov 2017 – Jun 2020'},
];
const Count=({to})=>{
  const r=useRef(null),v=useInView(r,{once:true}),[n,setN]=useState(0);
  useEffect(()=>{if(!v)return;const c=animate(0,to,{duration:1.4,ease:'easeOut',onUpdate:x=>setN(Math.round(x))});return()=>c.stop()},[v,to]);
  return <span ref={r}>{n}</span>;
};
const Stat=({icon,n,t,s,i})=>(
  <Reveal delay={i*.1}>
    <div className="rounded-3xl border border-white/30 bg-gradient-to-br from-[#121a30]/90 to-[#080d1c]/90 p-6 backdrop-blur shadow-[0_0_40px_rgba(37,99,235,.15)] hover:border-white/60 transition">
      <div className="flex items-start justify-between">
        <span className="w-12 h-12 rounded-xl border border-blue-400/25 bg-blue-500/10 grid place-items-center text-blue-300"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icon}</svg></span>
        <span className="text-6xl font-bold leading-none text-white"><Count to={n}/></span>
      </div>
      <p className="mt-6 text-sm font-extrabold tracking-wider">{t}</p>
      <p className="text-slate-400">{s}</p>
    </div>
  </Reveal>
);

function About(){
  const wrap=useRef(null),rImg=useRef(null),kImg=useRef(null),st=useRef({x:0,y:0,tx:0,ty:0,r:0,hov:false,auto:false,init:false});
  const FADE={WebkitMaskImage:'linear-gradient(#000 84%,transparent)',maskImage:'linear-gradient(#000 84%,transparent)'};
  useEffect(()=>{
    const s=st.current,still=matchMedia('(prefers-reduced-motion: reduce)').matches;let id,t2;
    const iv=setInterval(()=>{s.auto=true;t2=setTimeout(()=>{s.auto=false},1000)},5000);
    const loop=()=>{
      const el=wrap.current;
      if(el){
        const W=el.clientWidth,H=el.clientHeight;
        if(!s.init&&W){s.x=s.tx=W*.44;s.y=s.ty=H*.1;s.init=true}
        const tr=s.auto?Math.hypot(W,H)*1.9:(s.hov?W*.2:0);
        s.r=still?tr:s.r+(tr-s.r)*(tr>s.r?.14:.2);if(Math.abs(tr-s.r)<.5)s.r=tr;
        s.x+=(s.tx-s.x)*.3;s.y+=(s.ty-s.y)*.3;
        const m=s.r>.5?'radial-gradient(circle '+s.r+'px at '+s.x+'px '+s.y+'px,#000 62%,transparent 100%),linear-gradient(#000 56%,transparent 82%)':'none';
        const r=rImg.current;r.style.opacity=s.r>.5?1:0;r.style.webkitMaskImage=m;r.style.maskImage=m;
        kImg.current.style.opacity=1-Math.min(1,Math.max(0,(s.r-W*.55)/(W*.7)));
      }
      id=requestAnimationFrame(loop);
    };
    id=requestAnimationFrame(loop);
    return()=>{cancelAnimationFrame(id);clearInterval(iv);clearTimeout(t2)};
  },[]);
  const pt=e=>{const r=wrap.current.getBoundingClientRect(),s=st.current;s.tx=e.clientX-r.left;s.ty=e.clientY-r.top};
  const enter=e=>{if(e.pointerType!=='mouse')return;pt(e);const s=st.current;s.x=s.tx;s.y=s.ty;s.hov=true};
  const tap=()=>{const s=st.current;s.auto=true;setTimeout(()=>{s.auto=false},1000)};
  return(
    <section id="about" className="py-28 px-5">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center"><h2 className="text-5xl md:text-6xl font-extrabold tracking-tight">About Me</h2></Reveal>
        <div className="mt-14 grid lg:grid-cols-[1fr_auto_1fr] gap-12 items-center">
          <div className="relative mx-auto w-[280px] sm:w-[320px] lg:order-2 order-first">
            {[135,108].map((s,i)=>(
              <motion.div key={s} className="absolute left-1/2 top-[40%] aspect-square rounded-full border border-white/10" style={{width:s+'%',x:'-50%',y:'-50%'}} animate={{rotate:i?-360:360}} transition={{duration:i?45:70,repeat:Infinity,ease:'linear'}}>
                <span className="absolute -top-1 left-1/2 w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_#3b82f6]"/>
              </motion.div>))}
            <div className="absolute left-1/2 top-[32%] w-[130%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl pointer-events-none opacity-20" style={{background:'radial-gradient(circle,#3b82f6,transparent 65%)'}}/>
            <div ref={wrap} role="img" aria-label="Foto profil Ikbar Firdaus" onPointerEnter={enter} onPointerMove={e=>e.pointerType==='mouse'&&pt(e)} onPointerLeave={()=>{st.current.hov=false}} onClick={tap} className="relative block w-full cursor-pointer select-none">
              <img ref={kImg} src={A.foto} alt="" draggable="false" className="block w-full" style={FADE}/>
              <img ref={rImg} src={A.ron} alt="" draggable="false" className="absolute inset-0 w-full h-full object-cover pointer-events-none" style={{opacity:0,filter:'drop-shadow(0 0 12px rgba(59,130,246,.8))',WebkitMaskComposite:'source-in',maskComposite:'intersect'}}/>
            </div>
            <motion.p animate={{opacity:[.55,1,.55]}} transition={{duration:2.4,repeat:Infinity}} className="mt-3 text-center text-xs font-mono text-blue-300">✦ Arahkan kursor ke foto saya</motion.p>
          </div>
          <Reveal className="lg:order-1 text-center lg:text-left">
            <p className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.08]"><span className="grad block">Hi, I'm</span><span className="name">Ikbar<br/>Firdaus</span></p>
            <a href="#contact" className="inline-block mt-7 px-6 py-3 rounded-xl bg-[#2f6df6] text-white text-sm font-semibold shadow-[0_0_30px_rgba(47,109,246,.5)] hover:-translate-y-0.5 transition">Hubungi Saya</a>
          </Reveal>
          <Reveal className="lg:order-3 text-slate-300 leading-relaxed space-y-4 text-center lg:text-left">
            <p>Saya adalah <b className="text-white">Data Analyst</b> dan calon profesional <b className="text-white">Cyber Security</b>, lulusan S-1 Sistem Informasi Universitas Brawijaya, dengan fokus pada pengolahan data yang akurat dan sistem informasi yang aman.</p>
            <p>Dengan SQL, Python (Pandas), BigQuery, dan Looker Studio, saya mengubah data mentah menjadi dashboard dan insight yang mendukung keputusan bisnis. Pengalaman asset management serta sertifikasi Junior Cyber Security membekali saya dengan ketelitian dan pemahaman mitigasi risiko digital.</p>
            <a href="#portfolio" className="inline-block px-6 py-3 rounded-xl border border-blue-500/50 bg-blue-500/10 text-blue-300 text-sm font-semibold hover:bg-blue-500/20 transition">&lt;/&gt; Lihat Proyek ↗</a>
          </Reveal>
        </div>
        <div className="mt-24 grid md:grid-cols-2 gap-10">
          <div><Reveal><h3 className="mb-5 text-2xl font-bold">Pendidikan</h3></Reveal><div className="space-y-4">{EDU.map((x,i)=><Item key={x.n+x.r} x={x} i={i}/>)}</div></div>
          <div><Reveal><h3 className="mb-5 text-2xl font-bold">Pengalaman</h3></Reveal><div className="space-y-4">{EXP.map((x,i)=><Item key={x.n+x.r} x={x} i={i}/>)}</div></div>
        </div>
        <div className="mt-12">
          <Reveal><h3 className="mb-5 text-2xl font-bold">Organisasi</h3></Reveal>
          <div className="grid md:grid-cols-2 gap-4">{ORG.map((x,i)=><Item key={x.n} x={x} i={i}/>)}</div>
        </div>
        <div className="mt-16 grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          <Stat i={0} n={PROJ.length} t="PROJECTS" s="Karya yang dibuat" icon={<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>}/>
          <Stat i={1} n={CERT.length} t="CERTIFICATES" s="Skill yang divalidasi" icon={<><circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2.5L16 21l-1-7.5"/></>}/>
        </div>
      </div>
    </section>
  );
}

const Ic=({k,s=22})=>I[k]?<span className="inline-block shrink-0" style={{width:s,height:s}} dangerouslySetInnerHTML={{__html:I[k].s.replace('<svg ','<svg width="100%" height="100%" ')}}/>:null;
const Chip=({k})=><span className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/10 bg-[#0b1226] text-[15px] font-semibold"><Ic k={k} s={22}/>{I[k]?I[k].n:k}</span>;

const PROJ=[
  {id:'dash-coffee-shop',n:'Dashboard Kinerja Coffee Shop 2025',o:'PPKD Jakarta Barat × Hacktiv8 · Nov 2026',im:[A.pp_cs],tech:['python','colab','sheets','looker'],l:'https://datastudio.google.com/reporting/3a244f74-5f41-4e0c-9c3e-b95d3890ef0a',
   s:'Dashboard interaktif proyek akhir untuk menganalisis kinerja coffee shop selama tahun 2025, mencakup total revenue, net sales, transaksi, program loyalty, pendapatan per outlet, produk terlaris, dan omzet berdasarkan waktu menggunakan Looker Studio.',
   d:'Dashboard Kinerja Coffee Shop 2025 merupakan proyek akhir dari program PPKD Jakarta Barat × Hacktiv8. Data transaksi coffee shop diolah menggunakan Python di Google Colab dan Google Sheets, kemudian divisualisasikan dalam dashboard Looker Studio. Dashboard menampilkan KPI utama (total revenue, net sales, total transaksi, rata-rata transaksi berbayar, redeem loyalty, dan nilai produk gratis), pendapatan bulanan per outlet, jumlah transaksi per metode pembayaran, produk terlaris per kategori, omzet berdasarkan waktu, serta tabel detail kinerja tiap outlet, dengan filter produk, rentang tanggal, outlet, metode pembayaran, dan jenis produk.'},
  {id:'dash-makmur-jaya',n:'Dashboard Penjualan Makmur Jaya 2025',o:'PPKD Jakarta Barat × Hacktiv8 · Nov 2026',im:[A.pp_3],tech:['postgres','looker'],l:'https://datastudio.google.com/reporting/c16e92ce-11f9-4ca9-bfaa-1f46e18005ce',
   s:'Dashboard interaktif untuk menganalisis performa penjualan Makmur Jaya, mencakup total omzet, jumlah transaksi, rata-rata per transaksi, barang terjual, omzet per kota dan kategori, porsi metode pembayaran, tren omzet bulanan, serta produk teratas berdasarkan omzet menggunakan Looker Studio.',
   d:'Dashboard penjualan Makmur Jaya 2025 yang dibangun dengan Looker Studio dari data yang diolah di PostgreSQL. Dashboard menampilkan total omzet, jumlah transaksi, rata-rata per transaksi, dan total barang terjual, serta omzet per kota, per kategori, porsi metode pembayaran, tren omzet bulanan, dan lima produk teratas, dengan filter rentang tanggal, kategori, dan kota.'},
  {id:'dash-media-sosial',n:'Dampak Media Sosial Terhadap Kehidupan Pelajar',o:'PPKD Jakarta Barat × Hacktiv8 · Nov 2026',im:[A.pp_2],tech:['looker'],l:'https://datastudio.google.com/u/0/reporting/b569b150-b924-4df5-b04f-704ed2752189/page/Y8pCG',
   s:'Dashboard interaktif untuk menganalisis dampak penggunaan media sosial terhadap kehidupan pelajar, mencakup kesehatan mental, durasi tidur, penggunaan platform, dan performa akademik berdasarkan data pelajar.',
   d:'Dashboard analisis dampak penggunaan media sosial terhadap kehidupan pelajar yang dibuat di Looker Studio. Dashboard menghubungkan jam pemakaian dengan Mental Health Index dan rata-rata GPA, menampilkan distribusi overall impact, jumlah pelajar per platform, serta sebaran kategori GPA, dilengkapi indikator rata-rata tidur, stres tinggi, dan hutang tidur, dengan filter gender dan level akademik.'},
  {id:'dash-toko-makmur',n:'Dashboard Penjualan Toko Makmur Jaya',o:'PPKD Jakarta Barat × Hacktiv8 · Okt 2026',im:[A.pp_1],tech:['tableau','postgres'],l:'https://public.tableau.com/app/profile/ikbar.firdaus/viz/DashboardMakmurVictory/DashboardPenjualanStoreProsperousandVictory',
   s:'Dashboard interaktif untuk menganalisis performa penjualan Toko Makmur Jaya selama tahun 2025 menggunakan Tableau, mencakup total transaksi, produk terjual, revenue dan profit, distribusi per wilayah, produk terlaris dan terendah, tren transaksi bulanan, serta nett sales dan profit per cabang berdasarkan data transaksi toko.',
   d:'Dashboard penjualan Toko Makmur Jaya periode 2025 yang dibangun dengan Tableau dari data yang dikelola di PostgreSQL. Dashboard menampilkan KPI utama (total transaksi, produk terbeli, revenue, dan profit), distribusi transaksi per region, produk terlaris dan penjualan terendah dengan filter jumlah, tren transaksi bulanan, serta nett sales dan profit per cabang, lengkap dengan filter tanggal, kategori, dan kota.'},
  {id:'kimia-farma',n:'Analisis Kinerja Bisnis Kimia Farma',o:'Rakamin Academy × Kimia Farma · Agu – Sep 2026',im:[A.kf1],l:'https://drive.google.com/file/d/1NfFXm5RHRvBrIekj7j60K_yyNRDnlHpc/view?usp=sharing',tech:['sql','bigquery','looker'],
   s:'Dashboard interaktif untuk menganalisis kinerja bisnis Kimia Farma periode 2020–2023 dari empat dataset yang diintegrasikan.',
   d:'Proyek analisis kinerja bisnis Kimia Farma periode 2020–2023 pada program Project-Based Internship Big Data Analytics. Empat dataset relasional diintegrasikan dengan SQL di Google BigQuery menjadi tabel analisis agregat berisi perhitungan profit margin dan net sales. Hasilnya divisualisasikan dalam dashboard Looker Studio yang memuat perbandingan pendapatan tahunan, analisis rating cabang terhadap rating transaksi, serta peta profit per provinsi, lengkap dengan rekomendasi strategi bisnis.'},
  {id:'suryahub',n:'SuryaHub Customer Analytics',o:'HariSenin.com · Jul – Sep 2026',im:[A.sh1],l:'https://drive.google.com/file/d/1JMbku6bpbZto3kZHr4u8Mj-s6pP778AZ/view?usp=sharing',tech:['sql','bigquery','python','pandas','numpy','matplotlib','seaborn','colab','looker'],
   s:'Analisis perilaku pelanggan e-commerce untuk mengevaluasi efektivitas kampanye digital marketing dan peluang personalisasi.',
   d:'Proyek end-to-end analisis data e-commerce SuryaHub pada Data Analyst Bootcamp. Data transaksi pelanggan diekstrak dan dibersihkan dengan SQL di Google BigQuery, lalu dianalisis menggunakan Python (Pandas) untuk mengidentifikasi produk terlaris, tren tahunan, dan efektivitas promo musiman. Dashboard interaktif di Looker Studio memantau perilaku pelanggan dan menyoroti peluang personalisasi kampanye, dilengkapi laporan analis berisi rekomendasi strategis untuk leadership.'},
  {id:'sirindo',n:'SIRINDO',o:'PT Semesta Integrasi Digital · 2024',im:[A.si1,A.si2],tech:['html','css','js','php','postgres','vscode'],
   s:'Website terintegrasi untuk mengelola 1.200+ data aset, arsip desain, administrasi bisnis, dan riset pasar.',
   d:'SIRINDO (Sistem Integrasi Informasi Data O2O) adalah website internal yang dibangun selama magang di PT Semesta Integrasi Digital (Sekolah.mu). Platform ini mengintegrasikan modul administrasi bisnis, inventaris aset, arsip dan realisasi desain, serta riset pasar untuk mengelola 1.200+ data aset secara sistematis, meningkatkan keterlacakan aset, dan mempercepat validasi administrasi internal.'},
  {id:'operke',n:'OperKe Marketplace',o:'Sanber Foundation · 2024',cv:A.ok_cover,im:[A.ok_1,A.ok_2,A.ok_3,A.ok_4,A.ok_5,A.ok_6],l:'https://bit.ly/Proto-Operke',tech:['figma'],
   s:'Prototipe aplikasi e-commerce barang bekas dengan 45+ interactive screen berbasis riset pengguna.',
   d:'Proyek akhir Sanber Foundation berupa prototipe aplikasi marketplace barang bekas OperKe dengan 45+ interactive screen yang mensimulasikan alur transaksi digital dari awal hingga akhir. Desain berangkat dari riset pengguna: wawancara 25 responden, survei kebutuhan, analisis pain points, 6 user persona, 4 user journey map, dan usability testing terhadap 18 partisipan.'},
  {id:'mtix',n:'Redesain Alur Booking MTix',o:'Sanber Foundation · 2024',cv:A.mt1,im:[A.m6,A.m5,A.m10,A.mt1,A.mt2,A.m7,A.m8,A.m9],l:'https://www.behance.net/gallery/200488421/Redesigning-Mtixs-Booking-Flow',tech:['figma'],
   s:'Redesain alur pemesanan tiket bioskop melalui 35+ high-fidelity screen dengan pendekatan user centered design.',
   d:'Redesain antarmuka alur pemesanan tiket MTix dengan 35+ high-fidelity screen menggunakan pendekatan user centered design, untuk meningkatkan konsistensi visual dan kemudahan pemesanan tiket film. Desain mencakup beranda, daftar bioskop, detail film, pemilihan kursi, konfirmasi pesanan, pembayaran melalui QR code, hingga halaman pembayaran berhasil.'},
  {id:'oncustom',n:'onCustom Fashion Platform',o:'Proyek UI/UX · Aplikasi Mobile',cv:A.oc_cover,im:[A.oc_1,A.oc_2,A.oc_3,A.oc_4,A.oc_5,A.oc_6,A.oc_7,A.oc_8,A.oc_9,A.oc_10,A.oc_11,A.oc_12],l:'https://www.figma.com/proto/WOdT2wAuhjYEi4WmqXj6Gg/Techno---OnCustom-Design?node-id=282-1483&p=f&t=oPioVhtNKf9I1QYm-1&scaling=scale-down&content-scaling=fixed&page-id=286%3A52&starting-point-node-id=426%3A906',tech:['figma'],
   s:'Aplikasi fashion dengan konsultasi ahli, request desain pakaian sesuai keinginan, dan paket langganan berbenefit.',
   d:'onCustom adalah aplikasi mobile belanja fashion yang dilengkapi layanan konsultasi dengan ahli fashion. Pengguna dapat menjelajahi produk dan kategori, memilih ukuran serta warna, lalu menambahkannya ke keranjang. Pengguna juga dapat merancang pakaian sendiri melalui editor desain (warna, pola, teks) atau mengajukan request desain lewat chat, panggilan suara, dan video dengan konsultan, sehingga pakaian dibuat sesuai permintaan. Tersedia paket langganan 1, 3, 6, dan 12 bulan dengan benefit bantuan ahli dan kebebasan mendesain di luar template, serta halaman admin untuk menambahkan preset baju.'},
  {id:'cryptotrack',n:'CryptoTrack',o:'Proyek UI/UX · Website',cv:A.ct_cover,im:[A.ct_1,A.ct_2,A.ct_3,A.ct_4,A.ct_5,A.ct_6,A.ct_7,A.ct_8],l:'https://www.figma.com/proto/h72N0hnJv2ZkGdOdzBLbIl/DDAP-KEL-7?node-id=378-1125&p=f&t=lnb9vYRA0j0DK9bo-1&scaling=scale-down&content-scaling=fixed&page-id=146%3A7&starting-point-node-id=378%3A1252',tech:['figma'],
   s:'Website investasi reksadana untuk transaksi beli dan jual, dilengkapi edukasi risiko dan analisis kinerja berbahasa awam.',
   d:'CryptoTrack adalah website yang menghubungkan pengguna dengan produk investasi reksadana yang dikelola perusahaan. Pengguna dapat membeli maupun menjual produk melalui alur detail produk, keranjang, checkout, dan pilihan metode pembayaran bank. Website ini juga dirancang menyediakan video interaktif untuk edukasi risiko dan jenis investasi, serta analisis kinerja produk dengan bahasa yang mudah dipahami masyarakat awam, agar berinvestasi terasa aman dan mudah.'},
];
const CERT=[
  {t:'Data Analyst Bootcamp',i:'HariSenin.com',y:'Sep 2026',m:A.c_hs},
  {t:'Project-Based Internship Big Data Analytics',i:'Rakamin Academy × Kimia Farma · Skor 92,07',y:'Sep 2026',m:A.c_kf},
  {t:'Belajar Dasar AI',i:'Dicoding Indonesia',y:'Jul 2026',m:A.c_ai},
  {t:'Memulai Pemrograman dengan Python',i:'Dicoding Indonesia',y:'Jul 2026',m:A.c_py},
  {t:'Fundamental Database MySQL',i:'Coding Studio',y:'Jul 2026',m:A.c_my},
  {t:'Fundamental Python',i:'Coding Studio',y:'Jul 2026',m:A.c_fp},
  {t:'Junior Cyber Security',i:'PPKD Jakarta Utara',y:'2026',m:A.c_cs},
  {t:'MSIB Angkatan 7 – O2O Standarisasi Officer',i:'Kampus Merdeka · PT Semesta Integrasi Digital',y:'2024',m:A.c_m7},
  {t:'MSIB Angkatan 6 – UI/UX Designer',i:'Kampus Merdeka · Sanber Foundation',y:'2024',m:A.c_m6},
];
const STACK=['python','n8n','claude','slack','postgres','sql','bigquery','looker','tableau','powerbi','excel','sheets','colab','figma','vscode','kali','burp','trello'];
const CARD='group flex flex-col text-left rounded-3xl border border-white/25 bg-[#0b1226]/90 p-3.5 shadow-[0_20px_50px_rgba(0,0,0,.4)] hover:border-white/60 hover:shadow-[0_20px_60px_rgba(37,99,235,.3)] transition-all';

function Detail({p,back}){
  const [ix,setIx]=useState(0),[zm,setZm]=useState(false);
  return(
    <div>
      <div className="flex items-center gap-3 text-sm">
        <button onClick={back} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 font-semibold hover:border-blue-400 transition">← Kembali</button>
        <span className="text-slate-500 ml-2">Projects</span><span className="text-slate-600">›</span><span className="font-semibold truncate">{p.n}</span>
      </div>
      <div className="mt-12 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">{p.n}</h2>
          <p className="mt-4 font-mono text-sm text-blue-300">{p.o}</p>
          <p className="mt-6 text-lg leading-relaxed text-slate-300/90">{p.d}</p>
          <h3 className="mt-9 mb-4 flex items-center gap-3 text-xl font-bold"><span className="font-mono text-base text-slate-400">&lt;/&gt;</span>Teknologi yang Digunakan</h3>
          <div className="flex flex-wrap gap-3">{p.tech.map(k=><Chip key={k} k={k}/>)}</div>
          {p.l&&<a href={p.l} target="_blank" rel="noopener" className="inline-block mt-8 px-6 py-3 rounded-xl bg-[#2f6df6] text-white text-sm font-semibold shadow-[0_0_30px_rgba(47,109,246,.5)] hover:-translate-y-0.5 transition">Lihat Proyek ↗</a>}
        </div>
        <div>
          <motion.div key={ix} initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} className="rounded-2xl overflow-hidden border border-white/15 bg-black/40 shadow-[0_20px_60px_rgba(37,99,235,.25)]">
            <div className="max-h-[560px] overflow-y-auto"><img src={p.im[ix]} alt={p.n} onClick={()=>setZm(true)} title="Klik untuk memperbesar" className="block mx-auto max-w-full h-auto cursor-zoom-in"/></div>
          </motion.div>
          {p.im.length>1&&<div className="mt-4 flex flex-wrap gap-3">{p.im.map((m,i)=>(
            <button key={i} onClick={()=>setIx(i)} aria-label={'Gambar '+(i+1)} className={'w-24 aspect-video rounded-lg overflow-hidden border-2 transition '+(i===ix?'border-blue-500':'border-white/10 opacity-60 hover:opacity-100')}><img src={m} alt="" className="w-full h-full object-cover object-top"/></button>))}</div>}
        </div>
      </div>
      <AnimatePresence>{zm&&(
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setZm(false)} className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out">
          <motion.img initial={{scale:.92}} animate={{scale:1}} exit={{scale:.92}} src={p.im[ix]} alt={p.n} className="max-h-[92vh] max-w-full rounded-xl"/>
        </motion.div>)}
      </AnimatePresence>
    </div>
  );
}

function Portfolio(){
  const [tab,setTab]=useState('p'),[sel,setSel]=useState(null),[z,setZ]=useState(null);
  const go=()=>setTimeout(()=>document.getElementById('portfolio')?.scrollIntoView({behavior:'smooth'}),60);
  const TABS=[['p','Projects','</>'],['c','Certificates','★'],['s','Tech Stack','▦']];
  return(
    <section id="portfolio" className="py-28 px-5 bg-white/[.02]">
      <div className="mx-auto max-w-6xl">
        {!sel&&<>
          <Title k="Portofolio" t="Karya & Kompetensi" s="Proyek pilihan, sertifikasi, dan teknologi yang saya gunakan."/>
          <div className="flex justify-center mb-12">
            <div className="flex gap-1 p-1.5 rounded-2xl border border-white/10 bg-white/[.04] backdrop-blur">
              {TABS.map(([k,l,i])=>(
                <button key={k} onClick={()=>setTab(k)} className="relative px-4 sm:px-6 py-2.5 rounded-xl text-sm font-semibold">
                  {tab===k&&<motion.span layoutId="pill" className="absolute inset-0 rounded-xl bg-[#2f6df6] shadow-[0_0_24px_rgba(47,109,246,.5)]" transition={{type:'spring',stiffness:400,damping:32}}/>}
                  <span className={'relative flex items-center gap-2 '+(tab===k?'text-white':'text-slate-400')}><span className="font-mono text-xs">{i}</span>{l}</span>
                </button>))}
            </div>
          </div>
        </>}
        <AnimatePresence mode="wait">
          <motion.div key={sel?sel.id:tab} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:.25}}>
            {sel?<Detail p={sel} back={()=>{setSel(null);go()}}/>
            :tab==='p'?<div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:-mx-8 gap-6">
              {PROJ.map((p,i)=>(
                <motion.button key={p.id} onClick={()=>{setSel(p);go()}} initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:i*.07}} whileHover={{y:-6}} className={CARD}>
                  <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-black/40"><img src={p.cv||p.im[0]} alt={p.n} loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"/></div>
                  <h3 className="mt-5 px-2 text-2xl xl:text-[22px] font-bold leading-tight">{p.n}</h3>
                  <p className="mt-2 px-2 text-[15px] leading-relaxed text-slate-400 flex-1">{p.s}</p>
                  <span className="mt-5 ml-2 mb-1 self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-sm font-bold group-hover:border-blue-400 transition">Details <span className="group-hover:translate-x-1 transition">→</span></span>
                </motion.button>))}
            </div>
            :tab==='c'?<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CERT.map((x,i)=>(
                <motion.button key={x.t} onClick={()=>setZ(x)} initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:i*.07}} whileHover={{y:-6}} className={CARD}>
                  <div className="h-52 w-full rounded-2xl overflow-hidden bg-white/90 flex items-center justify-center"><img src={x.m} alt={x.t} loading="lazy" className="h-full w-full object-contain"/></div>
                  <span className="mt-5 px-2 font-mono text-[11px] text-blue-300">{x.y}</span>
                  <h3 className="px-2 text-lg font-bold leading-snug">{x.t}</h3>
                  <p className="mt-1 mb-2 px-2 text-sm text-slate-400">{x.i}</p>
                </motion.button>))}
            </div>
            :<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 max-w-5xl mx-auto">
              {STACK.map((k,i)=>(
                <motion.div key={k} initial={{opacity:0,scale:.85}} animate={{opacity:1,scale:1}} transition={{delay:i*.035}} whileHover={{y:-6}} className="aspect-square rounded-2xl border border-white/10 bg-[#0b1020] flex flex-col items-center justify-center gap-4 px-2 hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,.25)] transition-all cursor-default">
                  <Ic k={k} s={54}/><span className="font-bold text-[15px] text-slate-200 text-center leading-tight">{I[k].n}</span>
                </motion.div>))}
            </div>}
          </motion.div>
        </AnimatePresence>
      </div>
      <AnimatePresence>{z&&(
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setZ(null)} className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-5 cursor-zoom-out">
          <motion.img initial={{scale:.9}} animate={{scale:1}} exit={{scale:.9}} src={z.m} alt={z.t} className="max-h-[85vh] max-w-full rounded-xl bg-white"/>
        </motion.div>)}
      </AnimatePresence>
    </section>
  );
}

const SOC=[['linkedin','LinkedIn','linkedin.com/in/ikbarfr','https://linkedin.com/in/ikbarfr/'],['gmail','Email',EMAIL,'mailto:'+EMAIL],['whatsapp','WhatsApp','+62 857-1016-6427','https://wa.me/6285710166427'],['↗','Portofolio','bit.ly/portfolioikbarfirdaus',LINK]];
const inp='w-full rounded-xl bg-fg/5 border border-fg/10 px-4 py-3 outline-none focus:border-ac transition placeholder:text-fg/35';

function Contact(){
  const [v,setV]=useState({n:'',e:'',s:'',m:''}),[err,setErr]=useState(''),[ok,setOk]=useState(false);
  const set=k=>x=>setV({...v,[k]:x.target.value});
  const send=()=>{
    if(!v.n.trim()||!/^\S+@\S+\.\S+$/.test(v.e)||!v.m.trim()){setErr('Mohon lengkapi nama, email yang valid, dan pesan.');return}
    setErr('');setOk(true);
    location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(v.s||'Pesan dari website portofolio')+'&body='+encodeURIComponent(v.m+'\n\n— '+v.n+' ('+v.e+')');
  };
  return(
    <section id="contact" className="py-28 px-5">
      <div className="mx-auto max-w-6xl">
        <Title k="Kontak" t="Mari Bekerja Sama" s="Terbuka untuk peluang di bidang Data Analyst dan Cyber Security."/>
        <div className="grid lg:grid-cols-2 gap-8">
          <Reveal>
            <div className="rounded-3xl border border-fg/10 bg-fg/5 backdrop-blur p-6 md:p-8 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4"><input className={inp} placeholder="Nama lengkap" value={v.n} onChange={set('n')}/><input className={inp} placeholder="Email" type="email" value={v.e} onChange={set('e')}/></div>
              <input className={inp} placeholder="Subjek" value={v.s} onChange={set('s')}/>
              <textarea className={inp+' min-h-[150px] resize-y'} placeholder="Tulis pesan Anda…" value={v.m} onChange={set('m')}/>
              <AnimatePresence>{err&&<motion.p initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="text-sm text-red-400">{err}</motion.p>}</AnimatePresence>
              <motion.button whileHover={{scale:1.02}} whileTap={{scale:.97}} onClick={send} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-ac to-ac2 text-white font-semibold">{ok?'Membuka aplikasi email…':'Kirim Pesan'}</motion.button>
              <p className="text-xs text-fg/45 text-center">Pesan akan dibuka di aplikasi email Anda dan ditujukan ke {EMAIL}.</p>
            </div>
          </Reveal>
          <div className="space-y-4">
            {SOC.map(([i,n,h,u],k)=>(
              <Reveal key={n} delay={k*.08}>
                <a href={u} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-2xl border border-fg/10 bg-fg/5 p-4 hover:border-ac/60 hover:translate-x-1 transition">
                  <span className="w-12 h-12 rounded-xl grid place-items-center border border-white/10 bg-white/5">{I[i]?<Ic k={i} s={28}/>:<span className="font-bold text-blue-300">{i}</span>}</span>
                  <span><span className="block font-semibold">{n}</span><span className="text-sm text-fg/55">{h}</span></span>
                </a>
              </Reveal>))}
            <Reveal delay={.4}><div className="rounded-2xl border border-fg/10 bg-fg/5 p-4 text-sm text-fg/60">📍 Jakarta Utara, DKI Jakarta, Indonesia</div></Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const App=()=>(<><Space/><Navbar/><main className="relative z-10"><Hero/><About/><Portfolio/><Contact/></main><footer className="relative z-10 py-8 text-center text-sm text-fg/45 border-t border-fg/10">© 2026 Ikbar Firdaus · Data Analyst | Cyber Security</footer></>);
createRoot(document.getElementById('root')).render(<App/>);
