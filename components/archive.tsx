"use client";
import { useState } from "react";
import {replays,replayFallback,type ReplayResult} from "@/lib/replay";
import { archive, failureCases, getEvidence, githubSnapshot as stats, skills, localAnswer, localDocumentary, type StoryAnswer } from "@/lib/archive";

function source(id:string) {
  if(id==="github-snapshot")return {title:"Public GitHub PR search",url:stats.source};
  return getEvidence(id);
}
export function SourceLink({id}:{id:string}){
  const entry=source(id);
  return entry?<a className="source-link" href={entry.url} target="_blank" rel="noreferrer">{entry.title} →</a>:null;
}
export function GitHubStats(){
  return <section className="section wrap" id="stats"><header className="section-head"><div><div className="eyebrow"><span>01</span> / THE PUBLIC RECORD</div><h2>A year in<br/><em>receipts.</em></h2></div><p className="muted">Snapshot through {stats.asOf}. Counts are distinct merged public pull request records matched by the author query, not total commits, contributions, or all activity.</p></header>
    <div className="stats-grid"><div className="stat-card stat-main"><span className="micro">MERGED PUBLIC PRs / 2026</span><strong>{stats.mergedPublic}<small>→</small></strong><span>Across {stats.repoCount} observed repositories</span></div><div className="stat-card"><span className="micro">EXTERNAL</span><strong>{stats.external}</strong><span>Across {stats.externalRepos} repositories</span></div><div className="stat-card"><span className="micro">OWNED</span><strong>{stats.own}</strong><span>Across {stats.ownRepos} repositories</span></div></div>
    <div className="stat-chart"><div className="stat-chart-header"><span className="micro">PUBLIC MERGED PRs BY MONTH</span><span>One bar = observed monthly records</span></div><div className="stat-bars" aria-label="Monthly public merged pull request records">{stats.months.map(m=><div key={m.name} className="stat-bar"><span>{m.count}</span><div style={{height:Math.max(3,m.count/50*125)}}/><span>{m.name}</span></div>)}</div><p className="muted small">15 Dagu PRs and 6 Entire Graph PRs observed in the merged public records. A zero bar means none matched this query, not that no work happened.</p><SourceLink id="github-snapshot"/></div>
  </section>;
}
export function ArchiveMuseum(){
  const [filter,setFilter]=useState("all");
  const [search,setSearch]=useState("");
  const [selected,setSelected]=useState(archive[0].id);
  const visible=archive.filter(e=>(filter==="all"||e.category===filter)&&[e.title,e.summary,e.tags.join(" "),e.date].join(" ").toLowerCase().includes(search.toLowerCase()));
  const project=visible.find(e=>e.id===selected)||visible[0];
  return <section id="museum" className="section wrap"><header className="section-head"><div><div className="eyebrow"><span>03</span> / PROJECT MUSEUM</div><h2>Artifacts,<br/>not <em>trophies.</em></h2></div><p className="muted">Public commits, merged PRs and published articles. Dates are source records, not necessarily project starts. Select any exhibit to inspect the receipt.</p></header>
    <div className="filter-row"><div className="filter-chips" aria-label="Filter archive">{[["all","All"],["build","Projects"],["opensource","Open source"],["challenge","Challenges"]].map(([value,label])=><button type="button" className={filter===value?"chip selected":"chip"} key={value} aria-pressed={filter===value} onClick={()=>setFilter(value)}>{label}</button>)}</div><label className="search-label"><span className="micro">SEARCH</span><input type="search" placeholder="e.g. concurrency" value={search} onChange={e=>setSearch(e.target.value)}/></label></div>
    <div className="archive-grid">{visible.map((entry,i)=><button key={entry.id} aria-pressed={project?.id===entry.id} className={"archive-exhibit "+(project?.id===entry.id?"active":"")} onClick={()=>setSelected(entry.id)}><div className="archive-art"><span>{String(i+1).padStart(2,"0")}</span><span>{entry.category==="build"?"◇":entry.category==="opensource"?"⟷":"◎"}</span></div><div className="archive-label"><span className="micro">{entry.date}</span><h3>{entry.title}</h3><span className="micro">INSPECT →</span></div></button>)}</div>
    {project?<article className="exhibit-inspect" aria-live="polite"><div><span className="eyebrow">{project.category.toUpperCase()} / {project.date}</span><h3>{project.title}</h3><p>{project.summary}</p><div className="tag-list">{project.tags.map(t=><span key={t}>{t}</span>)}</div></div><div className="receipt"><span className="micro">PUBLIC SOURCE RECEIPT / ENTRANT REVIEW PENDING</span><p>Read the source record before treating this description as your own retrospective.</p><SourceLink id={project.id}/></div></article>:<p className="empty-state" role="status">No matching public archive items.</p>}
  </section>;
}
export function FailureMuseum(){
  const [selected,setSelected]=useState(0), item=failureCases[selected];
  return <section id="failure" className="section wrap"><header className="section-head"><div><div className="eyebrow"><span>04</span> / FAILURE ARCHIVE</div><h2>The proof<br/>of <em>learning.</em></h2></div><p className="muted">Not all progress is a release. These public fixes are observable turning points. Lessons are editorial prompts, not claimed personal feelings.</p></header>
    <div className="filter-chips failure-chips" aria-label="Select correction">{failureCases.map((f,i)=><button key={f.evidence} type="button" aria-pressed={i===selected} className={"chip "+(i===selected?"selected":"")} onClick={()=>setSelected(i)}>{f.title}</button>)}</div>
    <div className="failure-grid" aria-live="polite">{[{icon:"×",name:"The observed problem",copy:item.symptom},{icon:"⌕",name:"The source & next step",copy:item.next},{icon:"→",name:"The potential lesson",copy:item.lesson}].map((s,i)=><article key={s.name} className="failure-step"><span className="step-num">0{i+1} / EVIDENCE CHAIN</span><span className="step-icon">{s.icon}</span><h3>{s.name}</h3><p>{s.copy}</p>{i===1&&<SourceLink id={item.evidence}/>}</article>)}</div>
  </section>;
}
export function SkillMap(){
  return <section id="skills" className="section wrap"><header className="section-head"><div><div className="eyebrow"><span>05</span> / THE LEARNING MAP</div><h2>Skills,<br/><em>made visible.</em></h2></div><p className="muted">The map links work to documented capabilities. No invented proficiency ratings or experience scores.</p></header><div className="skills-grid">{skills.map((skill,i)=><article className="skill-card" key={skill.title}><span className="micro">0{i+1} / {skill.evidence.length} RECEIPTS</span><h3>{skill.title}</h3><p>{skill.detail}</p><ul>{skill.evidence.map(id=><li key={id}><SourceLink id={id}/></li>)}</ul></article>)}</div></section>;
}
export function Documentary(){
  const [question,setQuestion]=useState("");
  const [answer,setAnswer]=useState<StoryAnswer|null>(null);
  const [consent,setConsent]=useState(false);
  const [loading,setLoading]=useState(false);
  async function requestArchive(task:"question"|"documentary",q=question){
    setLoading(true);
    try{
      const response=await fetch("/api/archive",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({task,question:task==="question"?q:undefined,consent})});
      if(!response.ok)throw new Error("Could not fetch");
      setAnswer(await response.json());
    }catch{setAnswer(task==="documentary"?localDocumentary():localAnswer(q));}
    finally{setLoading(false);}
  }
  return <section className="section wrap" id="documentary"><header className="section-head"><div><div className="eyebrow"><span>06</span> / THE DOCUMENTARY</div><h2>Ask the<br/><em>archive.</em></h2></div><p className="muted">Local grounded search for questions. Optional Gemini documentary is disabled unless the entrant explicitly approves public records and configures the server.</p></header>
    <div className="documentary"><form className="documentary-controls" onSubmit={e=>{e.preventDefault();if(question.trim()){if(consent)void requestArchive("question");else setAnswer(localAnswer(question));}}}><label htmlFor="question">What would you like to explore?</label><div className="question-box"><input id="question" maxLength={500} placeholder="e.g. How many public PRs?" value={question} onChange={e=>setQuestion(e.target.value)}/><button type="submit" disabled={!question.trim()||loading} className="button primary">{consent?"Ask archive →":"Ask locally →"}</button></div><div className="suggestions">{["How many public PRs?","Dagu concurrency","Agentic AI","Testing"].map(q=><button type="button" className="chip" key={q} onClick={()=>{setQuestion(q);setAnswer(localAnswer(q));}}>{q}</button>)}</div><label className="consent-label"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> Allow optional external Gemini summary request using only individually approved public evidence. No questions, letters or private data are sent to Google.</label><button className="button secondary" type="button" disabled={loading} onClick={()=>requestArchive("documentary")}>{loading?"Generating…":"Generate documentary recap"}</button><p className="muted small">Draft archive content is not yet approved for external AI; the local recap works without a key or account.</p></form><div className="documentary-output" aria-live="polite">{answer?<><span className="eyebrow">{answer.mode==="gemini"?"AI-GENERATED · GEMINI":"LOCAL GROUNDED SUMMARY"}</span><p className="output-text">{answer.text}</p>{answer.citations.length>0&&<><h3>Source receipts</h3><ul>{answer.citations.map(id=><li key={id}><SourceLink id={id}/></li>)}</ul></>}</>:<><span className="eyebrow">ARCHIVE READY / OFFLINE</span><h3>The receipts tell the story.</h3><p className="muted">Select a sample question or generate an evidence-linked recap.</p></>}</div></div>
  </section>;
}

export function EngineeringReplay(){
  const [caseId,setCaseId]=useState<string>(replays[0].id);
  const [choice,setChoice]=useState("");
  const [result,setResult]=useState<ReplayResult|null>(null);
  const [consent,setConsent]=useState(false);
  const [busy,setBusy]=useState(false);
  const scenario=replays.find(r=>r.id===caseId)||replays[0];
  function reset(id:string){setCaseId(id);setChoice("");setResult(null);}
  async function coach(){
    if(!choice)return;
    setBusy(true);
    try{const r=await fetch("/api/replay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:caseId,choice,consent:true})});if(!r.ok)throw Error();setResult(await r.json());}
    catch{setResult(replayFallback(caseId,choice));}finally{setBusy(false);}
  }
  return <section className="section wrap" id="replay"><header className="section-head"><div><div className="eyebrow">04B / ENGINEERING REPLAY</div><h2>Make the<br/><em>next decision.</em></h2></div><p className="muted">Two hypothetical choices drawn from real public corrections. These are training scenarios, not a claim about how events unfolded. Compare the tradeoff and carry one concrete practice exercise into 2027.</p></header>
    <div className="filter-chips">{replays.map(r=><button key={r.id} disabled={busy} type="button" aria-pressed={caseId===r.id} className={"chip "+(caseId===r.id?"selected":"")} onClick={()=>reset(r.id)}>{r.title}</button>)}</div>
    <div className="documentary"><div className="documentary-controls"><span className="eyebrow">PUBLIC RECEIPT / HYPOTHETICAL DECISION</span><h3>{scenario.title}</h3><p>{scenario.context}</p><SourceLink id={scenario.id}/><h3>{scenario.question}</h3>{scenario.choices.map(c=><button type="button" disabled={busy} key={c.id} aria-pressed={choice===c.id} className={"button "+(choice===c.id?"primary":"secondary")} onClick={()=>{setChoice(c.id);setResult(replayFallback(caseId,c.id));}}>{c.label}</button>)}<label className="consent-label"><input type="checkbox" disabled={busy} checked={consent} onChange={e=>setConsent(e.target.checked)}/> Allow Gemini to coach this fixed public exercise. No private letter, free-text question or personal data is sent.</label><button type="button" className="button secondary" disabled={!choice||!consent||busy} onClick={coach}>{busy?"Coaching…":"Get Gemini practice feedback"}</button></div>
    <div className="documentary-output" aria-live="polite">{result?<><span className="eyebrow">{result.mode==="gemini"?"GEMINI · AI-GENERATED COACHING":"LOCAL · DETERMINISTIC FEEDBACK"}</span><h3>Review the tradeoff</h3><p>{result.feedback}</p><h3>2027 practice exercise</h3><p>{result.exercise}</p><h3>Expected failure before the fix</h3><p>{result.failCriteria}</p><h3>Expected pass after the fix</h3><p>{result.passCriteria}</p><SourceLink id={scenario.id}/></>:<><span className="eyebrow">REPLAY READY / OFFLINE</span><h3>Choose a decision.</h3><p className="muted">The local feedback works without an API key. Gemini is optional and requires approved source records and an enabled server.</p></>}</div></div>
  </section>;
}
