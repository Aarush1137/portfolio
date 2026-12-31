import {useEffect,useMemo,useRef,useState} from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {Code2,Briefcase,Mail,Download,Search,X,ArrowUpRight,MapPin,Award,Copy,Check,Command,Sun,Moon} from 'lucide-react'

const EMAIL='aarushjain890@gmail.com'
type Repo={name:string,lang:string,desc:string,cat:string,url:string,live?:string,stars?:number}
const repos:Repo[]=[
{name:'dupefinder',lang:'Rust',cat:'Rust',desc:'Fast duplicate file finder — three-stage hashing, parallel rayon, CLI + TUI, report-only so nothing is ever deleted.',url:'https://github.com/Aarush1137/dupefinder',live:'https://aarush1137.github.io/dupefinder/'},
{name:'loglens',lang:'Rust',cat:'Rust',desc:'Gigabyte log analyzer — streaming + parallel analysis, error rates, top messages/IPs/status codes, CLI + TUI.',url:'https://github.com/Aarush1137/loglens',live:'https://aarush1137.github.io/loglens/'},
{name:'pixsqueeze',lang:'Rust',cat:'Rust',desc:'Parallel batch image compressor — JPEG/PNG/WebP resize and re-encode, originals never overwritten, savings report.',url:'https://github.com/Aarush1137/pixsqueeze',live:'https://aarush1137.github.io/pixsqueeze/'},
{name:'UnSmoke',lang:'Kotlin',cat:'Android',desc:'Quit-smoking companion — Jetpack Compose, Wear OS, MVVM, Hilt, Room, Firebase, Gemini CBT coach, GitHub Actions releases v3.2.1.',url:'https://github.com/Aarush1137/UnSmoke'},
{name:'WearID',lang:'TypeScript',cat:'Web',desc:'Clothing identity and fitting platform — Next.js 14, Firebase phone auth, Supabase OTP, PWA, AES-256-GCM encryption for body measurements, 28-brand catalogue.',url:'https://github.com/Aarush1137/WearID',live:'https://wear-id.vercel.app'},
{name:'Scale100x',lang:'TypeScript',cat:'Web',desc:'Franchise platform prototype — React 19, sales CRM, ROI engine, onboarding wizard, GitHub Actions to GitHub Pages.',url:'https://github.com/Aarush1137/Scale100x',live:'https://aarush1137.github.io/Scale100x/'},
{name:'News_App',lang:'Kotlin',cat:'Android',desc:'Android application for keeping up with the latest headlines — Kotlin, Jetpack Compose, live API feeds.',url:'https://github.com/Aarush1137/News_App'},
{name:'PressPulse',lang:'JavaScript',cat:'Web',desc:'MERN citizen-journalism platform with JWT authentication, role-based access and WebSocket live notifications.',url:'https://github.com/Aarush1137/presspulse'},
]
const featured=[
{title:'LoopForge',tag:'AI workflow compiler · Founder & Builder',desc:'Turns a natural-language goal into a structured, iterative workflow through a 7-stage pipeline: understand, decompose, design, verify, critique, iterate, finalise. Gemini 2.5 Pro and GPT-4o with provider auto-detection, demo-mode fallback, usage limits, Vitest + Playwright tests. Built and deployed with Vercel, Firebase and Razorpay payments.',stack:['Next.js','TypeScript','Gemini 2.5 Pro','GPT-4o','Firebase','Razorpay','Vercel AI SDK','Vitest','Playwright'],live:'https://loopforge-app.vercel.app',repo:''},
{title:'UnSmoke',tag:'Android + Wear OS · Quit-smoking companion',desc:'Kotlin, Jetpack Compose, MVVM and Clean Architecture, Hilt, Room with chained versioned migrations, Firebase, WorkManager and a Gemini-powered CBT coach. Quit timer, craving tracker, tapering schedules, peer-buddy sync, biometric protection and encrypted cloud backup. GitHub Actions release pipeline produces signed APKs with in-app updates (v3.2.1).',stack:['Kotlin','Jetpack Compose','Wear OS','Hilt','Room','Firebase','Gemini API','GitHub Actions'],live:'',repo:'https://github.com/Aarush1137/UnSmoke'},
]
const timeline=[
{when:'Dec 2025 — Present',title:'System Engineer · Infosys, Pune — EDO Data Engineer for client Capital Group (CGC)',points:['Employed by Infosys; client role: EDO Data Engineer for Capital Group (CGC). Production Apache Airflow DAGs; missing-file, ingestion and duplicate-record incidents across four data teams.','Shift handover automation (Infosys / Capital Group project): ~90 minutes → ~2 minutes for a 24×7 team.','Roster maker for the 24×7 Capital Group project: multiple shifts across Pune + Hyderabad centres, adopted by 15 teams (~250 people) in the first three months, ensuring 100% shift coverage.','Email automation: identifies SLA breaches and automatically contacts the relevant teams every week — fully automating a process that previously took the team ~500 manual emails a week.','ServiceNow INC/REQ agent with Microsoft Graph API: ~22 tickets/day (44+ peak), 15-minute SLA, 2-minute Power Automate acknowledgement.','Grafana, Autosys, Athena, ServiceNow; documentation and runbooks for every automation.']},
{when:'May 2026 — Present',title:'DC transfer to Pune · Infosys',points:['Transferred from Mysuru DC to Pune DC in May 2026; joined Capital Group (CGC) project as EDO Data Engineer (Jun 2026).']},
{when:'Dec 2025 — May 2026',title:'System Engineer Trainee · Infosys, Mysuru',points:['Enterprise training in Mysuru — PySpark ETL pipelines on Hadoop (HDFS, YARN, Hive), RDD and DataFrame processing, Big Data foundations.']},
{when:'Oct 2023 — Aug 2024',title:'Software Engineer Intern · Techbins Solutions',points:['Redesigned a third-party API data pipeline: data processing time −25%.','Caching + network refactor across 5 Android apps: API latency −30%, app performance +20%.']},
{when:'Aug — Nov 2023',title:'Android & MERN Developer Intern · Smart Internz / Ethnus',points:['Real-time Android news app (Kotlin, Jetpack Compose): responsiveness +40%.','PressPulse MERN platform: JWT auth, role-based access, WebSocket notifications.']},
{when:'Graduated June 2025',title:'B.Tech CSE (Cyber Physical Systems) · VIT Chennai',points:['CGPA 8.56 / 10. Class XII, Rashtriya Vidya Mandir, Indore (2021) · Class X, Delhi Public School, Indore (2018).']},
{when:'Certifications',title:'Claude Certified Developer — Foundations (Anthropic, Nov 2026)',points:['GitHub Copilot Masterclass (Udemy, Nov 2026) · Big Data and Hadoop + PySpark and Spark (Infosys Lex Springboard, 2025) · Android Application Development (2023) · MERN Full Stack (Ethnus, 2023) · Network Defence (Cisco, 2023).']},
]
const skills:[string,string[]][]=[
['Data Engineering',['Python','SQL / PL-SQL','Apache Airflow','PySpark','Hadoop · HDFS · YARN · Hive','Athena','Autosys','Grafana','Power BI']],
['Software & Mobile',['Kotlin','Jetpack Compose','MVVM · Clean Architecture','Hilt · Room · WorkManager','Wear OS','Java','HTML/CSS/JS · React · Node (basic, AI-assisted)']],
['AI & LLM Engineering',['Claude API','Gemini API','OpenAI API','Vercel AI SDK','Prompt & workflow design','AI coding agents','GitHub Copilot']],
['Cloud, Infra & Tooling',['Firebase','Vercel','GitHub Actions CI/CD','Razorpay','ServiceNow','Microsoft Graph API','Power Automate','MySQL · MongoDB','Linux · Git','Vitest · Playwright']],
]

const journey=[
{city:'Indore',desc:'DPS Indore · Class X, 2018 · Rashtriya Vidya Mandir, Indore · Class XII, 2021',lat:22.7196,lng:75.8577},
{city:'Chennai',desc:'VIT Chennai · B.Tech CSE, 2021–2025',lat:13.0827,lng:80.2707},
{city:'Remote',desc:'Techbins internship · 2023–2024',lat:null,lng:null},
{city:'Mysuru',desc:'Infosys training · Dec 2025–May 2026',lat:12.2958,lng:76.6394},
{city:'Pune',desc:'Infosys DC · Capital Group project · May 2026–now',lat:18.5204,lng:73.8567},
] as const
function JourneyMap(){
const [active,setActive]=useState<number>(4)
const ref=useRef<HTMLDivElement>(null); const mapRef=useRef<L.Map|null>(null); const markers=useRef<L.Marker[]>([])
useEffect(()=>{
 if(!ref.current||mapRef.current) return
 const map=L.map(ref.current,{scrollWheelZoom:false}).setView([17.5,77.5],5); mapRef.current=map
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; OpenStreetMap contributors',maxZoom:19}).addTo(map)
 const pts=journey.filter(j=>j.lat!==null).map(j=>[j.lat,j.lng] as [number,number])
 L.polyline(pts,{color:'#e8b07d',weight:2,dashArray:'6 6'}).addTo(map)
 journey.forEach((j,i)=>{ if(j.lat===null) return
  const icon=L.divIcon({className:'jmarker',html:`<span>${i+1}</span>`,iconSize:[30,30],iconAnchor:[15,15]})
  const m=L.marker([j.lat,j.lng],{icon}).addTo(map).bindPopup(`<strong>${j.city}</strong><br/>${j.desc}`)
  m.on('click',()=>setActive(i)); markers.current[i]=m })
 return ()=>{map.remove();mapRef.current=null}
},[])
useEffect(()=>{ const j=journey[active]; const map=mapRef.current; if(!map) return
 if(j.lat!==null){ map.flyTo([j.lat,j.lng],10,{duration:1.2}); markers.current[active]?.openPopup() }
 else map.flyTo([17.5,77.5],5,{duration:1.2})
},[active])
return <div className="journeymap">
<div ref={ref} className="mapbox leafmap" aria-label="Interactive street map of journey stops"/>
<div className="journey">
{journey.map((j,i)=><button key={j.city} type="button" onClick={()=>setActive(i)} aria-pressed={i===active} className={`jstop${i===active?' jstop-on':''}`}>
<span className="jpin">{i+1}</span><span><h3>{j.city}</h3><p className="mut">{j.desc}</p></span></button>)}
</div></div>
}

export default function App(){
const [theme,setTheme]=useState<'dark'|'light'>(()=>{const t=localStorage.getItem('theme');return t==='light'||t==='paper'?'light':'dark'})
const [filter,setFilter]=useState('All')
const [open,setOpen]=useState<number|null>(null)
const [palette,setPalette]=useState(false)
const [copied,setCopied]=useState(false)
const [time,setTime]=useState('')
useEffect(()=>{localStorage.setItem('theme',theme);document.documentElement.style.colorScheme=theme},[theme])
useEffect(()=>{let raf=0;const f=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const m=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--scroll',(m>0?Math.min(1,Math.max(0,scrollY/m)):0).toFixed(3))})};f();addEventListener('scroll',f,{passive:true});addEventListener('resize',f);return()=>{removeEventListener('scroll',f);removeEventListener('resize',f);cancelAnimationFrame(raf)}},[])
useEffect(()=>{const f=()=>setTime(new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'}));f();const i=setInterval(f,1000);return()=>clearInterval(i)},[])
useEffect(()=>{const h=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setPalette(p=>!p)}if(e.key==='Escape'){setPalette(false);setOpen(null)}};addEventListener('keydown',h);return()=>removeEventListener('keydown',h)},[])

useEffect(()=>{const els=document.querySelectorAll('h2.section,.card,.jstop,.hero h1');const io=new IntersectionObserver(es=>{es.forEach(e=>e.target.classList.toggle('inview',e.isIntersecting))},{threshold:.25,rootMargin:'-8% 0px -8% 0px'});els.forEach(el=>io.observe(el));return()=>io.disconnect()},[filter])
const copy=async()=>{await navigator.clipboard.writeText(EMAIL);setCopied(true);setTimeout(()=>setCopied(false),2000)}
const shown=useMemo(()=>filter==='All'?repos:repos.filter(r=>r.cat===filter),[filter])
const go=(id:string)=>{setPalette(false);document.getElementById(id)?.scrollIntoView({behavior:'smooth'})}
return <div className={`app theme-${theme}`}><div className="mesh"/><div className="grain"/>
<header className="wrap navwrap"><nav className="nav" aria-label="Main">
<a className="brand serif" href="#top">Aarush Jain</a>
<div className="navlinks mono">{['work','experience','skills','contact'].map(s=><a key={s} href={`#${s}`}>{s}</a>)}</div>
<div className="navactions">
<button className="iconbtn mono" onClick={()=>setPalette(true)} aria-label="Open command palette"><Command size={14}/> K</button>
<button className="iconbtn" onClick={()=>setTheme(t=>t==='dark'?'light':'dark')} aria-label={theme==='dark'?'Switch to light mode, Paper Grain':'Switch to dark mode, Obsidian Copper'} title={theme==='dark'?'Light - Paper Grain':'Dark - Obsidian Copper'}>{theme==='dark'?<Sun size={16}/>:<Moon size={16}/>}<span>{theme==='dark'?'Light':'Dark'}</span></button>
<a className="btn btn-sm" href="/portfolio/aarush_resume.pdf" download><Download size={15}/> Resume</a>
</div></nav></header>

<main className="wrap" id="top">
<section className="reveal hero">
<p className="mono acc eyebrow">PUNE, INDIA · {time} IST</p>
<h1 className="serif">Data pipelines by day.<br/><em className="acc">Products</em> by obsession.</h1>
<p className="mut lede">I’m Aarush Jain — System Engineer at Infosys, working as an EDO Data Engineer for client Capital Group (CGC). I keep production Airflow pipelines honest, automate the manual work out of 24×7 operations, and build Android + AI products like LoopForge and UnSmoke.</p>
<div className="ctarow">
<a className="btn" href="#work">Explore projects <ArrowUpRight size={16}/></a>
<a className="btn btn2" href="/portfolio/aarush_resume.pdf" download><Download size={16}/> Download resume</a>
<a className="btn btn2" href="https://github.com/Aarush1137" target="_blank" rel="noreferrer"><Code2 size={16}/> GitHub</a>
<a className="btn btn2" href="https://linkedin.com/in/aarush890" target="_blank" rel="noreferrer"><Briefcase size={16}/> LinkedIn</a>
</div></section>

<section className="grid sectionblock" aria-label="Snapshot">
<div className="card"><p className="mono mut">CURRENT ROLE</p><h3>System Engineer, Infosys</h3><p className="mut">EDO Data Engineer for client Capital Group (CGC). Airflow · SQL · Python · Athena · Grafana · ServiceNow.</p></div>
<div className="card"><p className="mono mut">FOUNDER & BUILDER</p><h3>LoopForge</h3><p className="mut">AI workflow compiler — natural language to structured workflow in 7 stages.</p><a className="acc" href="https://loopforge-app.vercel.app" target="_blank" rel="noreferrer">loopforge-app.vercel.app ↗</a></div>
<div className="card"><Award className="acc"/><h3>Claude Certified Developer</h3><p className="mut">Foundations — Anthropic, Nov 2026.</p></div>
<div className="card"><MapPin className="acc"/><h3>Pune, Maharashtra</h3><p className="mut mono" style={{fontSize:22}}>{time} IST</p><p className="mut">51 public GitHub repos · Python, SQL, Java, Kotlin.</p></div>
<div className="card"><p className="mono mut">IMPACT · INFOSYS / CLIENT CAPITAL GROUP (CGC)</p><h3 className="serif" style={{fontSize:36,margin:6}}>90 → 2 min</h3><p className="mut">Shift handover automation. Roster maker ensuring 100% coverage for a 24×7 project — 15 teams (~250 people). Email automation replacing ~500 manual emails a week on SLA breaches.</p></div>
<div className="card"><p className="mono mut">EDUCATION</p><h3>VIT Chennai</h3><p className="mut">B.Tech CSE (Cyber Physical Systems), 2025 · CGPA 8.56</p></div>
</section>

<section id="work" className="sectionblock">
<h2 className="serif section">Featured work</h2>
<div className="grid grid-wide">
{featured.map((f,i)=><article key={f.title} className="card" onClick={()=>setOpen(i)} style={{cursor:'pointer'}}>
<p className="mono acc">{f.tag}</p><h3 className="serif featured-title">{f.title}</h3><p className="mut" style={{lineHeight:1.6}}>{f.desc}</p>
<div>{f.stack.map(s=><span key={s} className="pill mono">{s}</span>)}</div>
<p className="acc" style={{marginTop:14}}>Open case study →</p></article>)}
</div>
<h3 className="serif" style={{fontSize:32,marginTop:44}}>Selected projects</h3>
<div style={{marginBottom:14}}>{['All','Rust','Web','Android'].map(c=><button key={c} onClick={()=>setFilter(c)} className="pill" aria-pressed={filter===c}>{c}</button>)}</div>
<div className="grid">
{shown.map(r=><article key={r.name} className="card"><p className="mono mut">{r.lang} · {r.cat}{r.stars?` · ★ ${r.stars}`:''}</p><h4 style={{margin:'6px 0'}}>{r.name}</h4><p className="mut" style={{fontSize:14,lineHeight:1.55}}>{r.desc}</p>
<a className="acc" href={r.url} target="_blank" rel="noreferrer">Repo ↗</a>{r.live&&<> · <a className="acc" href={r.live} target="_blank" rel="noreferrer">Live ↗</a></>}</article>)}
</div></section>


<section className="sectionblock" aria-label="Journey map">
<h2 className="serif section">The map so far</h2>
<JourneyMap/>
</section>
<section id="experience" className="sectionblock">
<h2 className="serif section">Experience & education</h2>
{timeline.map(t=><div key={t.title} className="card timeline-card">
<p className="mono acc">{t.when}</p><h3 style={{margin:'6px 0'}}>{t.title}</h3>
<ul className="mut">{t.points.map(p=><li key={p}>{p}</li>)}</ul></div>)}
<a className="btn btn2" href="/portfolio/aarush_resume.pdf" download><Download size={16}/> View / print clean resume (PDF)</a>
</section>

<section id="skills" className="sectionblock">
<h2 className="serif section">Skills & capabilities</h2>
<div className="grid">
{skills.map(([h,items])=><div key={h} className="card"><h3>{h}</h3>{items.map(s=><span key={s} className="pill">{s}</span>)}</div>)}
</div></section>

<section id="contact" className="card contact sectionblock">
<h2 className="serif">Let’s build something<br/><em className="acc">that ships.</em></h2>
<p className="mut email-line">{EMAIL} · Pune, India</p>
<div className="ctarow">
<button className="btn" onClick={copy} style={{border:0,cursor:'pointer'}}>{copied?<Check size={16}/>:<Copy size={16}/>} {copied?'Copied!':'Copy email'}</button>
<a className="btn btn2" href={`mailto:${EMAIL}`}><Mail size={16}/> Email me</a>
<a className="btn btn2" href="https://github.com/Aarush1137" target="_blank" rel="noreferrer"><Code2 size={16}/> GitHub</a>
<a className="btn btn2" href="https://linkedin.com/in/aarush890" target="_blank" rel="noreferrer"><Briefcase size={16}/> LinkedIn</a>
</div><p className="mono mut" style={{marginTop:22,fontSize:12}}>Press Cmd+K / Ctrl+K anywhere · © {new Date().getFullYear()} Aarush Jain</p>
</section>
</main>

{open!==null&&<div className="overlay" role="dialog" aria-modal="true" onClick={()=>setOpen(null)}>
<aside className="drawer" onClick={e=>e.stopPropagation()}>
<button className="closebtn" onClick={()=>setOpen(null)} aria-label="Close"><X/></button>
<p className="mono acc">{featured[open].tag}</p><h2 className="serif">{featured[open].title}</h2>
<h3>Overview</h3><p className="mut" style={{lineHeight:1.7}}>{featured[open].desc}</p>
<h3>Architecture / stack</h3>{featured[open].stack.map(s=><span key={s} className="pill mono">{s}</span>)}
<h3>Links</h3>{featured[open].live&&<p><a className="acc" href={featured[open].live} target="_blank" rel="noreferrer">Live site ↗</a></p>}
{featured[open].repo&&<p><a className="acc" href={featured[open].repo} target="_blank" rel="noreferrer">GitHub repo ↗</a></p>}
</aside></div>}

{palette&&<div className="palettewrap" role="dialog" aria-modal="true" onClick={()=>setPalette(false)}>
<div onClick={e=>e.stopPropagation()} className="card palette">
<p className="mono mut"><Search size={14}/> Jump to…</p>
{[['work','Featured work'],['experience','Experience'],['skills','Skills'],['contact','Contact']].map(([id,l])=><button key={id} onClick={()=>go(id)}>{l}</button>)}
<button onClick={()=>{copy();setPalette(false)}}>Copy email</button>
<a href="/portfolio/aarush_resume.pdf" download>Download resume PDF</a>
<a href="https://github.com/Aarush1137" target="_blank" rel="noreferrer">GitHub ↗</a>
<a href="https://linkedin.com/in/aarush890" target="_blank" rel="noreferrer">LinkedIn ↗</a>
<button onClick={()=>{setTheme(t=>t==='dark'?'light':'dark');setPalette(false)}}>{theme==='dark'?'Switch to light mode (Paper Grain)':'Switch to dark mode (Obsidian Copper)'}</button>
</div></div>}
</div>
}
