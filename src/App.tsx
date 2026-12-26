import {useEffect,useMemo,useState} from 'react'
import {Code2,Briefcase,Mail,Download,Search,X,ArrowUpRight,MapPin,Award,Copy,Check,Command} from 'lucide-react'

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
const themes=[['copper','Obsidian Copper'],['teal','Midnight Teal'],['paper','Paper Grain']] as const

export default function App(){
const [theme,setTheme]=useState(()=>localStorage.getItem('theme')||'copper')
const [filter,setFilter]=useState('All')
const [open,setOpen]=useState<number|null>(null)
const [palette,setPalette]=useState(false)
const [copied,setCopied]=useState(false)
const [time,setTime]=useState('')
useEffect(()=>{localStorage.setItem('theme',theme)},[theme])
useEffect(()=>{const f=()=>setTime(new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'}));f();const i=setInterval(f,1000);return()=>clearInterval(i)},[])
useEffect(()=>{const h=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setPalette(p=>!p)}if(e.key==='Escape'){setPalette(false);setOpen(null)}};addEventListener('keydown',h);return()=>removeEventListener('keydown',h)},[])
const copy=async()=>{await navigator.clipboard.writeText(EMAIL);setCopied(true);setTimeout(()=>setCopied(false),2000)}
const shown=useMemo(()=>filter==='All'?repos:repos.filter(r=>r.cat===filter),[filter])
const go=(id:string)=>{setPalette(false);document.getElementById(id)?.scrollIntoView({behavior:'smooth'})}
return <div className={`app theme-${theme}`}><div className="mesh"/><div className="grain"/>
<header className="wrap" style={{position:'sticky',top:12,zIndex:20}}><nav className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 18px',borderRadius:999,backdropFilter:'blur(14px)'}}>
<strong className="serif" style={{fontSize:22}}>Aarush Jain</strong>
<div style={{display:'flex',gap:14,alignItems:'center',flexWrap:'wrap'}} className="mono">
{['work','experience','skills','contact'].map(s=><a key={s} href={`#${s}`} style={{textDecoration:'none',fontSize:13,textTransform:'capitalize'}}>{s}</a>)}
<button onClick={()=>setPalette(true)} aria-label="Command palette" style={{background:'none',border:'1px solid var(--line)',color:'inherit',borderRadius:8,padding:'5px 9px',cursor:'pointer'}}><Command size={13}/> K</button>
<select aria-label="Theme" value={theme} onChange={e=>setTheme(e.target.value)} style={{background:'transparent',color:'inherit',border:'1px solid var(--line)',borderRadius:8,padding:5}}>{themes.map(([v,l])=><option key={v} value={v} style={{color:'#111'}}>{l}</option>)}</select>
<a className="btn" style={{padding:'8px 14px'}} href="/portfolio/aarush_resume.pdf" download><Download size={15}/> Resume</a>
</div></nav></header>

<main className="wrap">
<section className="reveal" style={{padding:'90px 0 60px',maxWidth:900}}>
<p className="mono acc" style={{letterSpacing:2}}>PUNE, INDIA · {time} IST</p>
<h1 className="serif" style={{fontSize:'clamp(48px,9vw,104px)',lineHeight:.95,margin:'14px 0'}}>Data pipelines by day.<br/><em className="acc">Products</em> by obsession.</h1>
<p className="mut" style={{fontSize:19,lineHeight:1.6,maxWidth:680}}>I’m Aarush Jain — System Engineer at Infosys, working as a data engineer for Capital Group. I keep production Airflow pipelines honest, automate the manual work out of 24×7 operations, and build Android + AI products like LoopForge and UnSmoke.</p>
<div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:26}}>
<a className="btn" href="#work">Explore projects <ArrowUpRight size={16}/></a>
<a className="btn btn2" href="/portfolio/aarush_resume.pdf" download><Download size={16}/> Download resume</a>
<a className="btn btn2" href="https://github.com/Aarush1137" target="_blank" rel="noreferrer"><Code2 size={16}/> GitHub</a>
<a className="btn btn2" href="https://linkedin.com/in/aarush890" target="_blank" rel="noreferrer"><Briefcase size={16}/> LinkedIn</a>
</div></section>

<section style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16,marginBottom:70}}>
<div className="card"><p className="mono mut">CURRENT ROLE</p><h3>System Engineer, Infosys</h3><p className="mut">Data engineering & automation for Capital Group. Airflow · SQL · Python · Athena · Grafana · ServiceNow.</p></div>
<div className="card"><p className="mono mut">FOUNDER & BUILDER</p><h3>LoopForge</h3><p className="mut">AI workflow compiler — natural language to structured workflow in 7 stages.</p><a className="acc" href="https://loopforge-app.vercel.app" target="_blank" rel="noreferrer">loopforge-app.vercel.app ↗</a></div>
<div className="card"><Award className="acc"/><h3>Claude Certified Developer</h3><p className="mut">Foundations — Anthropic, Nov 2026.</p></div>
<div className="card"><MapPin className="acc"/><h3>Pune, Maharashtra</h3><p className="mut mono" style={{fontSize:22}}>{time} IST</p><p className="mut">51 public GitHub repos · Kotlin, TypeScript, Python, JavaScript.</p></div>
<div className="card"><p className="mono mut">IMPACT</p><h3 className="serif" style={{fontSize:36,margin:6}}>90 → 10 min</h3><p className="mut">Shift handover automation. Roster tool adopted by 15 teams (~250 people).</p></div>
<div className="card"><p className="mono mut">EDUCATION</p><h3>VIT Chennai</h3><p className="mut">B.Tech CSE (Cyber Physical Systems), 2025 · CGPA 8.56</p></div>
</section>

<section id="work" style={{marginBottom:70}}>
<h2 className="serif" style={{fontSize:'clamp(36px,6vw,60px)'}}>Featured work</h2>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:16}}>
{featured.map((f,i)=><article key={f.title} className="card" onClick={()=>setOpen(i)} style={{cursor:'pointer'}}>
<p className="mono acc">{f.tag}</p><h3 className="serif" style={{fontSize:40,margin:'8px 0'}}>{f.title}</h3><p className="mut" style={{lineHeight:1.6}}>{f.desc}</p>
<div>{f.stack.map(s=><span key={s} className="pill mono">{s}</span>)}</div>
<p className="acc" style={{marginTop:14}}>Open case study →</p></article>)}
</div>
<h3 className="serif" style={{fontSize:32,marginTop:44}}>GitHub archive</h3>
<div style={{marginBottom:14}}>{['All','AI & Web','Android','Core CS'].map(c=><button key={c} onClick={()=>setFilter(c)} className="pill" style={{cursor:'pointer',background:filter===c?'var(--acc)':'transparent',color:filter===c?'#171310':'inherit',fontWeight:700}}>{c}</button>)}</div>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:14}}>
{shown.map(r=><article key={r.name} className="card"><p className="mono mut">{r.lang} · {r.cat}{r.stars?` · ★ ${r.stars}`:''}</p><h4 style={{margin:'6px 0'}}>{r.name}</h4><p className="mut" style={{fontSize:14,lineHeight:1.55}}>{r.desc}</p>
<a className="acc" href={r.url} target="_blank" rel="noreferrer">Repo ↗</a>{r.live&&<> · <a className="acc" href={r.live} target="_blank" rel="noreferrer">Live ↗</a></>}</article>)}
</div></section>

<section id="experience" style={{marginBottom:70}}>
<h2 className="serif" style={{fontSize:'clamp(36px,6vw,60px)'}}>Experience & education</h2>
{timeline.map(t=><div key={t.title} className="card" style={{marginBottom:14,borderLeft:'3px solid var(--acc)'}}>
<p className="mono acc">{t.when}</p><h3 style={{margin:'6px 0'}}>{t.title}</h3>
<ul className="mut" style={{lineHeight:1.65,paddingLeft:18}}>{t.points.map(p=><li key={p}>{p}</li>)}</ul></div>)}
<a className="btn btn2" href="/portfolio/aarush_resume.pdf" download><Download size={16}/> View / print clean resume (PDF)</a>
</section>

<section id="skills" style={{marginBottom:70}}>
<h2 className="serif" style={{fontSize:'clamp(36px,6vw,60px)'}}>Skills & capabilities</h2>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',gap:16}}>
{skills.map(([h,items])=><div key={h} className="card"><h3>{h}</h3>{items.map(s=><span key={s} className="pill">{s}</span>)}</div>)}
</div></section>

<section id="contact" className="card" style={{textAlign:'center',padding:'56px 22px',marginBottom:50}}>
<h2 className="serif" style={{fontSize:'clamp(36px,7vw,68px)',margin:0}}>Let’s build something<br/><em className="acc">that ships.</em></h2>
<p className="mut">{EMAIL} · Pune, India</p>
<div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
<button className="btn" onClick={copy} style={{border:0,cursor:'pointer'}}>{copied?<Check size={16}/>:<Copy size={16}/>} {copied?'Copied!':'Copy email'}</button>
<a className="btn btn2" href={`mailto:${EMAIL}`}><Mail size={16}/> Email me</a>
<a className="btn btn2" href="https://github.com/Aarush1137" target="_blank" rel="noreferrer"><Code2 size={16}/> GitHub</a>
<a className="btn btn2" href="https://linkedin.com/in/aarush890" target="_blank" rel="noreferrer"><Briefcase size={16}/> LinkedIn</a>
</div><p className="mono mut" style={{marginTop:22,fontSize:12}}>Press Cmd+K / Ctrl+K anywhere · © {new Date().getFullYear()} Aarush Jain</p>
</section>
</main>

{open!==null&&<div role="dialog" aria-modal="true" onClick={()=>setOpen(null)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.65)',zIndex:50,display:'flex',justifyContent:'flex-end'}}>
<aside onClick={e=>e.stopPropagation()} style={{background:'var(--bg)',color:'var(--fg)',width:'min(520px,92vw)',height:'100%',overflow:'auto',padding:28}}>
<button onClick={()=>setOpen(null)} aria-label="Close" style={{float:'right',background:'none',border:0,color:'inherit',cursor:'pointer'}}><X/></button>
<p className="mono acc">{featured[open].tag}</p><h2 className="serif" style={{fontSize:48}}>{featured[open].title}</h2>
<h3>Overview</h3><p className="mut" style={{lineHeight:1.7}}>{featured[open].desc}</p>
<h3>Architecture / stack</h3>{featured[open].stack.map(s=><span key={s} className="pill mono">{s}</span>)}
<h3>Links</h3>{featured[open].live&&<p><a className="acc" href={featured[open].live} target="_blank" rel="noreferrer">Live site ↗</a></p>}
{featured[open].repo&&<p><a className="acc" href={featured[open].repo} target="_blank" rel="noreferrer">GitHub repo ↗</a></p>}
</aside></div>}

{palette&&<div role="dialog" aria-modal="true" onClick={()=>setPalette(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.6)',zIndex:60,display:'flex',justifyContent:'center',alignItems:'flex-start',paddingTop:'12vh'}}>
<div onClick={e=>e.stopPropagation()} className="card" style={{width:'min(520px,92vw)',background:'var(--bg)'}}>
<p className="mono mut"><Search size={14}/> Jump to…</p>
{[['work','Featured work'],['experience','Experience'],['skills','Skills'],['contact','Contact']].map(([id,l])=><button key={id} onClick={()=>go(id)} style={{display:'block',width:'100%',textAlign:'left',background:'none',border:0,color:'inherit',padding:12,cursor:'pointer',fontSize:16}}>{l}</button>)}
<button onClick={()=>{copy();setPalette(false)}} style={{display:'block',width:'100%',textAlign:'left',background:'none',border:0,color:'inherit',padding:12,cursor:'pointer',fontSize:16}}>Copy email</button>
<a href="/portfolio/aarush_resume.pdf" download style={{display:'block',padding:12,textDecoration:'none'}}>Download resume PDF</a>
<a href="https://github.com/Aarush1137" target="_blank" rel="noreferrer" style={{display:'block',padding:12,textDecoration:'none'}}>GitHub ↗</a>
<a href="https://linkedin.com/in/aarush890" target="_blank" rel="noreferrer" style={{display:'block',padding:12,textDecoration:'none'}}>LinkedIn ↗</a>
{themes.map(([v,l])=><button key={v} onClick={()=>{setTheme(v);setPalette(false)}} style={{display:'block',width:'100%',textAlign:'left',background:'none',border:0,color:'inherit',padding:12,cursor:'pointer',fontSize:16}}>Theme: {l}</button>)}
</div></div>}
</div>
}
