"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { chapters } from "@/lib/story";
import { ArchiveMuseum, Documentary, EngineeringReplay, FailureMuseum, GitHubStats, SkillMap, SourceLink } from "@/components/archive";
import { githubSnapshot } from "@/lib/archive";

const capsuleKey = "rewind-draft-capsule-v1";
const initialLetter = "";

function Download({letter}: {letter: string}) {
  function downloadLetter() {
    const url = URL.createObjectURL(new Blob([letter], {type:"text/plain;charset=utf-8"}));
    const a = document.createElement("a");
    a.href = url;
    a.download = "rewind-future-letter.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <button className="button secondary" disabled={!letter.trim()} onClick={downloadLetter}>Download letter →</button>;
}

function downloadCard() {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle="#f8f5ed"; ctx.fillRect(0,0,1080,1350);
  ctx.strokeStyle="#252923"; ctx.lineWidth=3; ctx.strokeRect(65,65,950,1220);
  ctx.fillStyle="#913a2e"; ctx.font="26px monospace";
  ctx.fillText("REWIND / THE DEVELOPER TIME CAPSULE",105,140);
  ctx.fillStyle="#354b3d"; ctx.fillRect(105,195,870,370);
  ctx.strokeStyle="#e4e6da"; ctx.lineWidth=1; ctx.strokeRect(120,210,840,340);
  ctx.fillStyle="#fff9ed"; ctx.font="250px Georgia"; ctx.fillText("2026",145,475);
  ctx.fillStyle="#252923"; ctx.font="86px Georgia";
  ctx.fillText("A year in code.",105,700);
  ctx.fillStyle="#913a2e"; ctx.font="30px sans-serif";
  ctx.fillText("BUILD. BREAK. BEGIN AGAIN.",105,770);
  ctx.fillStyle="#252923"; ctx.font="bold 56px sans-serif";
  ctx.fillText(githubSnapshot.mergedPublic+" merged public PRs",105,920);
  ctx.font="31px sans-serif";ctx.fillText(githubSnapshot.external+" external · "+githubSnapshot.own+" owned",105,975);
  ctx.fillStyle="#53594f";ctx.font="26px monospace";
  ctx.fillText("PRIVATE DRAFT / PUBLIC SOURCE SNAPSHOT",105,1140);
  ctx.fillText("AS OF "+githubSnapshot.asOf,105,1180);
  const a = document.createElement("a");
  a.download = "rewind-draft-card.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
}

export default function Rewind() {
  const [active,setActive] = useState(0);
  const [letter,setLetter] = useState(initialLetter);
  const [feedback,setFeedback] = useState("");
  const [stored,setStored] = useState(false);
  const [ready,setReady] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement|null>>([]);
  const reduceMotion = useReducedMotion();
  const current = chapters[active];
  useEffect(() => {
    try {
      const existing = localStorage.getItem(capsuleKey);
      if (existing !== null) {setLetter(existing);setStored(true);}
    } catch {setFeedback("Browser storage is unavailable. You can still download your letter.");}
    setReady(true);
  },[]);
  function saveCapsule() {
    try { localStorage.setItem(capsuleKey,letter);setStored(true);setFeedback("Saved in this browser only."); }
    catch { setFeedback("Could not save here. Download your letter to keep a copy."); }
  }
  function deleteCapsule() {
    try { localStorage.removeItem(capsuleKey);setLetter("");setStored(false);setFeedback("Letter removed from this browser."); }
    catch {setFeedback("Could not clear browser storage.");}
  }
  return (
    <main>
      <a href="#story" className="skip">Skip to story</a>
      <nav className="topbar wrap" aria-label="Main navigation">
        <a href="#top" className="wordmark"><span className="logo">▸▸</span> REWIND</a>
        <div className="navlinks"><a href="#stats">Receipts</a><a href="#story">Timeline</a><a href="#museum">Museum</a><a href="#replay">Replay</a><a href="#documentary">Documentary</a><a href="#capsule">Capsule</a></div>
        <span className="draft-indicator"><span className="pulse"/> PRIVATE DRAFT / 002</span>
      </nav>
      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span>●</span> THE DEVELOPER TIME CAPSULE <span className="hairline"/></div>
          <motion.h1 initial={reduceMotion ? false : {opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:0.7}}>
            A year<br/>in <em>code.</em>
          </motion.h1>
          <p className="lede">365 days. Countless experiments. One developer’s journey.</p>
          <p className="muted small">A cinematic archive of the things we made, the things we broke, and the person we’re becoming.</p>
          <div className="actions"><a className="button primary" href="#story">Enter the story <span>→</span></a><button className="button secondary" onClick={downloadCard}>Export draft card →</button></div>
        </div>
        <div className="visual" aria-hidden="true">
          <div className="visual-caption"><span>THE YEARBOOK / VOL. 01</span><span>DEC 2026</span></div>
          <div><span className="cover-type">A DEVELOPER’S PUBLIC RECORD</span><div className="visual-year">20<span>26</span></div></div>
          <div className="visual-bottom"><span><strong>{githubSnapshot.mergedPublic}</strong> MERGED PUBLIC PRs</span><span className="cover-index">THREE CHAPTERS<br/>PUBLIC-SOURCE EDITION</span></div>
        </div>
      </section>
      <aside className="notice wrap" aria-label="Prototype data status"><span className="notice-label">EDITOR'S NOTE</span><p>Private review candidate with public-source research through Dec 30, 2026. Entrant approval is pending; no private correspondence, sensitive details, or unsupported rankings are included.</p></aside>
      <GitHubStats/>
      <section id="story" className="section wrap">
        <header className="section-head"><div><div className="eyebrow"><span>02</span> / THE CHAPTERS</div><h2>Every year has<br/>a <em>plot twist.</em></h2></div><p className="muted">Choose a chapter. Each story is designed to lead back to a real artifact, not a manufactured statistic.</p></header>
        <div role="tablist" aria-label="Story chapters" className="chapter-tabs">
          {chapters.map((c,i)=><button type="button" key={c.id} ref={el=>{tabRefs.current[i]=el;}} role="tab" id={"tab-"+c.id} aria-controls="chapter-panel" aria-selected={i===active} tabIndex={i===active?0:-1} className={"chapter-tab "+(i===active?"selected":"")} onClick={()=>setActive(i)} onKeyDown={e=>{
            let next: number | undefined;
            if(e.key==="ArrowRight")next=(i+1)%chapters.length;
            else if(e.key==="ArrowLeft")next=(i+chapters.length-1)%chapters.length;
            else if(e.key==="Home")next=0;
            else if(e.key==="End")next=chapters.length-1;
            if(next!==undefined){e.preventDefault();setActive(next);tabRefs.current[next]?.focus();}
          }}><span>{c.number}</span><strong>{c.subtitle}</strong><span>{i===active?"→":"→"}</span></button>)}
        </div>
        <motion.article key={current.id} role="tabpanel" id="chapter-panel" aria-labelledby={"tab-"+current.id} className="chapter-panel" initial={reduceMotion?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.28}}>
          <div className="panel-art" style={{"--chapter-color":current.accent} as React.CSSProperties}><span>{current.period}</span><strong>{current.number}<small>.</small></strong><span>PUBLIC RECEIPTS</span></div>
          <div className="panel-body"><div className="eyebrow">SCENE / {current.number} &nbsp; · &nbsp; REVIEW CANDIDATE</div><h3>{current.title}</h3><p>{current.description}</p><div className="receipt"><span className="micro">EVIDENCE RECEIPTS · REVIEW PENDING</span><p>{current.artifact}</p><div className="receipt-list">{current.evidence.slice(0,4).map(id=><SourceLink key={id} id={id}/>)}</div></div><div className="reflection"><span>Reflection prompt:</span> {current.lesson}</div></div>
        </motion.article>
        <div className="chapter-pagination"><span>{current.number} / 03</span><div className="track"><div style={{width:((active+1)/chapters.length*100)+"%"}}/></div><button className="textbutton" onClick={()=>setActive((active+1)%chapters.length)}>Next scene →</button></div>
      </section>
      <ArchiveMuseum/>
      <FailureMuseum/>
      <EngineeringReplay/>
      <SkillMap/>
      <Documentary/>
      <section className="section wrap" id="capsule">
        <header className="section-head"><div><div className="eyebrow"><span>07</span> / THE FUTURE CAPSULE</div><h2>Open in<br/><em>2027.</em></h2></div><p className="muted">A letter to the version of you that will make the next choice. Keep it private, export it, or start over.</p></header>
        <div className="capsule"><div className="capsule-side"><span className="eyebrow">PERSONAL / LOCAL ONLY</span><span className="capsule-date">20<br/>27<span>→</span></span><p>No network, blockchain, account or AI service receives your letter. This draft does not lock or encrypt it.</p></div><form className="capsule-form" onSubmit={e=>{e.preventDefault();saveCapsule();}}><label htmlFor="letter">Dear future me,</label><textarea id="letter" maxLength={4000} value={letter} onChange={e=>{setLetter(e.target.value);setFeedback("");}} placeholder="When you open this, remember why you started…" rows={7}/><div className="letter-meta"><span>{letter.length}/4000 characters</span><span>{stored?"Saved version exists":"Not saved"}</span></div><div className="actions"><button type="submit" className="button primary" disabled={!ready||!letter.trim()}>Save locally</button><Download letter={letter}/><button type="button" className="textbutton" onClick={deleteCapsule} disabled={!ready||(!letter&&!stored)}>Clear</button></div><p className="feedback" role="status">{feedback}</p></form></div>
      </section>
      <footer className="footer wrap"><div><span className="wordmark"><span className="logo">▸▸</span> REWIND</span><p>AI-assisted private candidate · entrant review and substantive authorship required</p></div><a href="#top" className="textbutton">Back to top ↑</a></footer>
    </main>
  );
}
