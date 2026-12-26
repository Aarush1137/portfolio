import {useEffect,useMemo,useState} from 'react'
import {Code2,Briefcase,Mail,Download,Search,X,ArrowUpRight,MapPin,Award,Copy,Check,Command,Sun,Moon} from 'lucide-react'

const EMAIL='aarushjain890@gmail.com'
type Repo={name:string,lang:string,desc:string,cat:string,url:string,live?:string,stars?:number}
const repos:Repo[]=[
{name:'WearID',lang:'TypeScript',cat:'AI & Web',desc:'Clothing identity and fitting platform — Next.js 14, Firebase phone auth, Supabase OTP, PWA, AES-256-GCM encryption for body measurements, 28-brand catalogue.',url:'https://github.com/Aarush1137/WearID',live:'https://wear-id.vercel.app'},
{name:'Scale100x',lang:'TypeScript',cat:'AI & Web',desc:'Franchise platform prototype — React 19, sales CRM, ROI engine, onboarding wizard, GitHub Actions to GitHub Pages.',url:'https://github.com/Aarush1137/Scale100x',live:'https://aarush1137.github.io/Scale100x/'},
{name:'VantaRead',lang:'Kotlin',cat:'Android',desc:'Kotlin Android project.',url:'https://github.com/Aarush1137/VantaRead',stars:1},
{name:'News_App',lang:'Kotlin',cat:'Android',desc:'Android application for keeping up with the latest headlines — Kotlin, Jetpack Compose, live API feeds.',url:'https://github.com/Aarush1137/News_App'},
{name:'WordleApp',lang:'Kotlin',cat:'Android',desc:'Four-letter word guessing game in Kotlin with feedback and score tracking.',url:'https://github.com/Aarush1137/WordleApp',stars:1},
{name:'QuizApp_AJ',lang:'Kotlin',cat:'Android',desc:'Quiz app in Kotlin with customisable categories and real-time scoring.',url:'https://github.com/Aarush1137/QuizApp_AJ',stars:1},
{name:'presspulse',lang:'JavaScript',cat:'AI & Web',desc:'MERN citizen-journalism platform with JWT authentication, role-based access and WebSocket live notifications.',url:'https://github.com/Aarush1137/presspulse'},
{name:'Dino-Game-AI',lang:'JavaScript',cat:'AI & Web',desc:'Chrome dino game with NEAT neuroevolution AI added.',url:'https://github.com/Aarush1137/Dino-Game-AI',live:'https://dino-game-ai.vercel.app/'},
{name:'DeFooocus',lang:'Python',cat:'AI & Web',desc:'Always focus on prompting and generating.',url:'https://github.com/Aarush1137/DeFooocus',stars:1},
{name:'ABInBev_LSTMmodel',lang:'Python',cat:'Core CS',desc:'LSTM model in Python.',url:'https://github.com/Aarush1137/ABInBev_LSTMmodel'},
{name:'java-practice',lang:'Java',cat:'Core CS',desc:'Java practice.',url:'https://github.com/Aarush1137/java-practice'},
{name:'sql-practice',lang:'SQL',cat:'Core CS',desc:'SQL practice.',url:'https://github.com/Aarush1137/sql-practice'},
{name:'dsa-preparation',lang:'DSA',cat:'Core CS',desc:'Data structures and algorithms preparation.',url:'https://github.com/Aarush1137/dsa-preparation'},
]
const featured=[
{title:'LoopForge',tag:'AI workflow compiler · Founder & Builder',desc:'Turns a natural-language goal into a structured, iterative workflow through a 7-stage pipeline: understand, decompose, design, verify, critique, iterate, finalise. Gemini 2.5 Pro and GPT-4o with provider auto-detection, demo-mode fallback, usage limits, Vitest + Playwright tests. Built and deployed with Vercel, Firebase and Razorpay payments.',stack:['Next.js','TypeScript','Gemini 2.5 Pro','GPT-4o','Firebase','Razorpay','Vercel AI SDK','Vitest','Playwright'],live:'https://loopforge-app.vercel.app',repo:''},
{title:'UnSmoke',tag:'Android + Wear OS · Quit-smoking companion',desc:'Kotlin, Jetpack Compose, MVVM and Clean Architecture, Hilt, Room with chained versioned migrations, Firebase, WorkManager and a Gemini-powered CBT coach. Quit timer, craving tracker, tapering schedules, peer-buddy sync, biometric protection and encrypted cloud backup. GitHub Actions release pipeline produces signed APKs with in-app updates (v3.2.1).',stack:['Kotlin','Jetpack Compose','Wear OS','Hilt','Room','Firebase','Gemini API','GitHub Actions'],live:'',repo:'https://github.com/Aarush1137/UnSmoke'},
]
const timeline=[
{when:'Dec 2025 — Present',title:'System Engineer (Data Engineering & Automation) · Infosys, Pune',points:['Production Apache Airflow DAGs for a US financial client (Capital Group); missing-file, ingestion and duplicate-record incidents across four data teams.','Shift handover automation: ~90 minutes → 10 minutes for a 24×7 team.','Roster tool for Pune + Hyderabad centres, adopted by 15 teams (~250 people) in the first three months.','ServiceNow INC/REQ agent with Microsoft Graph API: ~22 tickets/day (44+ peak), 15-minute SLA, 2-minute Power Automate acknowledgement.','Grafana, Autosys, Athena, ServiceNow; documentation and runbooks for every automation.']},
{when:'Oct 2023 — Aug 2024',title:'Software Engineer Intern · Techbins Solutions',points:['Redesigned a third-party API data pipeline: data processing time −25%.','Caching + network refactor across 5 Android apps: API latency −30%, app performance +20%.']},
{when:'Aug — Nov 2023',title:'Android & MERN Developer Intern · Smart Internz / Ethnus',points:['Real-time Android news app (Kotlin, Jetpack Compose): responsiveness +40%.','PressPulse MERN platform: JWT auth, role-based access, WebSocket notifications.']},
{when:'Graduated June 2025',title:'B.Tech CSE (Cyber Physical Systems) · VIT Chennai',points:['CGPA 8.56 / 10. Class XII Rashtriya Vidya Mandir, Bhopal (2021) · Class X Delhi Public School, Indore (2018).']},
{when:'Certifications',title:'Claude Certified Developer — Foundations (Anthropic, Nov 2026)',points:['GitHub Copilot Masterclass (Udemy, Nov 2026) · Big Data and Hadoop + PySpark and Spark (Infosys Lex Springboard, 2025) · Android Application Development (2023) · MERN Full Stack (Ethnus, 2023) · Network Defence (Cisco, 2023).']},
]
const skills:[string,string[]][]=[
['Data Engineering',['Python','SQL / PL-SQL','Apache Airflow','PySpark','Hadoop · HDFS · YARN · Hive','Athena','Autosys','Grafana','Power BI']],
['Software & Mobile',['Kotlin','Jetpack Compose','MVVM · Clean Architecture','Hilt · Room · WorkManager','Wear OS','Java (basics)','Next.js · React · TypeScript','Tailwind CSS']],
['AI & LLM Engineering',['Claude API','Gemini API','OpenAI API','Vercel AI SDK','Prompt & workflow design','AI coding agents','GitHub Copilot']],
['Cloud, Infra & Tooling',['Firebase','Vercel','GitHub Actions CI/CD','Razorpay','ServiceNow','Microsoft Graph API','Power Automate','MySQL · MongoDB','Linux · Git','Vitest · Playwright']],
]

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
<p className="mut lede">I’m Aarush Jain — System Engineer at Infosys, working as a data engineer for Capital Group. I keep production Airflow pipelines honest, automate the manual work out of 24×7 operations, and build Android + AI products like LoopForge and UnSmoke.</p>
<div className="ctarow">
<a className="btn" href="#work">Explore projects <ArrowUpRight size={16}/></a>
<a className="btn btn2" href="/portfolio/aarush_resume.pdf" download><Download size={16}/> Download resume</a>
<a className="btn btn2" href="https://github.com/Aarush1137" target="_blank" rel="noreferrer"><Code2 size={16}/> GitHub</a>
<a className="btn btn2" href="https://linkedin.com/in/aarush890" target="_blank" rel="noreferrer"><Briefcase size={16}/> LinkedIn</a>
</div></section>

<section className="grid sectionblock" aria-label="Snapshot">
<div className="card"><p className="mono mut">CURRENT ROLE</p><h3>System Engineer, Infosys</h3><p className="mut">Data engineering & automation for Capital Group. Airflow · SQL · Python · Athena · Grafana · ServiceNow.</p></div>
<div className="card"><p className="mono mut">FOUNDER & BUILDER</p><h3>LoopForge</h3><p className="mut">AI workflow compiler — natural language to structured workflow in 7 stages.</p><a className="acc" href="https://loopforge-app.vercel.app" target="_blank" rel="noreferrer">loopforge-app.vercel.app ↗</a></div>
<div className="card"><Award className="acc"/><h3>Claude Certified Developer</h3><p className="mut">Foundations — Anthropic, Nov 2026.</p></div>
<div className="card"><MapPin className="acc"/><h3>Pune, Maharashtra</h3><p className="mut mono" style={{fontSize:22}}>{time} IST</p><p className="mut">51 public GitHub repos · Kotlin, TypeScript, Python, JavaScript.</p></div>
<div className="card"><p className="mono mut">IMPACT</p><h3 className="serif" style={{fontSize:36,margin:6}}>90 → 10 min</h3><p className="mut">Shift handover automation. Roster tool adopted by 15 teams (~250 people).</p></div>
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
<h3 className="serif" style={{fontSize:32,marginTop:44}}>GitHub archive</h3>
<div style={{marginBottom:14}}>{['All','AI & Web','Android','Core CS'].map(c=><button key={c} onClick={()=>setFilter(c)} className="pill" aria-pressed={filter===c}>{c}</button>)}</div>
<div className="grid">
{shown.map(r=><article key={r.name} className="card"><p className="mono mut">{r.lang} · {r.cat}{r.stars?` · ★ ${r.stars}`:''}</p><h4 style={{margin:'6px 0'}}>{r.name}</h4><p className="mut" style={{fontSize:14,lineHeight:1.55}}>{r.desc}</p>
<a className="acc" href={r.url} target="_blank" rel="noreferrer">Repo ↗</a>{r.live&&<> · <a className="acc" href={r.live} target="_blank" rel="noreferrer">Live ↗</a></>}</article>)}
</div></section>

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
