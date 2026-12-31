import { safeEvidence, type Evidence } from "./story.ts";

// Public-source candidate evidence, researched 2026-12-30. It is not approved for
// public reuse or third-party transmission until the entrant reviews individual records.
export type ArchiveItem = Evidence & {
  date: string; category: "build" | "opensource" | "challenge"; title: string; summary: string; tags: string[];
};
function item(id:string,date:string,category:ArchiveItem["category"],title:string,summary:string,url:string,tags:string[]): ArchiveItem {
  return {id,date,category,title,summary,url,tags,label:title,observedAt:"2026-12-30",note:summary,privacy:"public",approved:false};
}
export const archive: ArchiveItem[] = [
  item("cloudops","2026-04-12","build","CloudOps Responder","A grader correction in the cloud incident response environment is documented in this commit.","https://github.com/Afnan-0206/cloud-incident-openenv/commit/8c7cdeda1f1b9043b796f736a87965a01f6aa527",["Python","FastAPI","OpenEnv","testing"]),
  item("bizpilot","2026-07-18","build","BizPilot","The linked commit adds inventory availability and alerts.","https://github.com/Afnan-0206/BizPilot/commit/62448e4044cb357945c8df20f257d5c7344e5793",["inventory","full stack"]),
  item("firstpr","2026-07-20","opensource","First observed merged public contribution","The first merged PR observed in the accessible 2026 search, not a claim that this was the first contribution ever.","https://github.com/firstcontributions/first-contributions/pull/120965",["GitHub","open source"]),
  item("cna","2026-07-24","opensource","Maintainer documentation","A public contribution to Create Node App templates documentation.","https://github.com/Create-Node-App/cna-templates/pull/331",["documentation","open source"]),
  item("autofix","2026-09-21","build","AutoFix AI","A multi-agent observability workflow appears in this commit.","https://github.com/Afnan-0206/autofix-ai-incidents/commit/ec92f1ba44fb30ba11723bad7fd105ac60ba16ac",["agents","observability","Node.js"]),
  item("inferload","2026-10-03","build","InferLoad","The linked public commit records inference-testing work.","https://github.com/Afnan-0206/inferLoad/commit/20591acc312e2e2d1afc2ff2843a58b5b8d81566",["inference","testing"]),
  item("fieldnote","2026-10-09","challenge","FieldNote","A DEV Hacktoberfest submission describes an AI-powered nature journal.","https://dev.to/afnan0206/fieldnote-an-ai-nature-journal-that-helps-you-touch-grass-3h82",["AI","DEV","hackathon"]),
  item("isocheck","2026-10-12","build","IsoCheck","A public commit documents an isolation anomaly simulator.","https://github.com/Afnan-0206/IsoCheck/commit/209788f68fe7cf75267c7edde344a98b6c8e39da",["C++20","simulation"]),
  item("scopesentry","2026-10-13","challenge","ScopeSentry","A published DEV submission describes evidence-aware freelance scope analysis using open-weight AI.","https://dev.to/afnan0206/scopesentry-local-catch-freelance-scope-creep-with-open-weight-ai-39ff",["AI","evidence","DEV"]),
  item("privacyagent","2026-10-31","challenge","Privacy audit agent","A public commit in the October HackerRank project documents an audit agent.","https://github.com/Afnan-0206/HackerRank-oct26/commit/8de3bbc79c5d1e60b93585241695ea4091b59daa",["agents","privacy","HackerRank"]),
  item("classtrace","2026-11-08","build","ClassTrace","A public release record concerns multilingual lecture retrieval.","https://github.com/Afnan-0206/ClassTrace/commit/125b3279470544b82922e79d73c5077a0246e647",["retrieval","multilingual"]),
  item("bolkhata","2026-11-30","build","BolKhata","The public repository describes a multilingual voice ledger.","https://github.com/Afnan-0206/BolKhata",["voice","multilingual"]),
  item("sethu","2026-12-14","build","Sethu","The linked commit documents an offline-first learning library.","https://github.com/Afnan-0206/Sethu/commit/66b95dbfc3e0f9e52a65a571334c3b49bc97e870",["offline first","learning"]),
  item("entiregraph","2026-12-20","opensource","Entire Graph statistics fix","A merged PR corrects statistics behavior.","https://github.com/entireio/entire-graph/pull/446",["testing","open source"]),
  item("dagu5373","2026-12-22","opensource","Dagu nested-loop artifact fix","A merged Dagu PR addresses nested-loop artifacts.","https://github.com/dagucloud/dagu/pull/5373",["Go","artifacts","open source"]),
  item("dagu5377","2026-12-22","opensource","Dagu root-run concurrency fix","A merged Dagu PR addresses root-run ID concurrency.","https://github.com/dagucloud/dagu/pull/5377",["Go","concurrency","open source"]),
  item("clarity54","2026-12-29","opensource","Clarify by Example — cross-platform correction","A merged PR addresses a Windows regression and contributor attribution.","https://github.com/Afnan-0206/clarify-by-examples/pull/54",["Windows","CI","testing","attribution"]),
  item("clarity55","2026-12-29","opensource","Clarify by Example — verification","A public PR documents intent contracts, PR Guardian and a 64-test verification workflow.","https://github.com/Afnan-0206/clarify-by-examples/pull/55",["TypeScript","testing","CI","developer experience"]),
];

export const githubSnapshot = {
  asOf:"2026-12-30",
  mergedPublic:98,
  external:27,
  own:71,
  repoCount:12,
  externalRepos:6,
  ownRepos:6,
  dagu:15,
  entireGraph:6,
  publicOwnedAccessible:29,
  source:"https://github.com/search?q=author%3AAfnan-0206+is%3Apr+is%3Apublic+is%3Amerged+merged%3A2026-01-01..2026-12-30&type=pullrequests",
  months:[{name:"Jan",count:0},{name:"Feb",count:0},{name:"Mar",count:0},{name:"Apr",count:0},{name:"May",count:0},{name:"Jun",count:0},{name:"Jul",count:3},{name:"Aug",count:0},{name:"Sep",count:9},{name:"Oct",count:50},{name:"Nov",count:2},{name:"Dec",count:34}]
} as const;

export const failureCases = [
  {title:"A grader needed correction",symptom:"A grader correction was committed in the cloud incident response environment.",next:"Inspect the correction and describe how its behavior changed.",lesson:"Candidate reflection: validate the actual platform interface, not only the local happy path.",evidence:"cloudops"},
  {title:"Nested loops left artifacts",symptom:"A Dagu issue was addressed in a merged nested-loop artifact fix.",next:"Inspect the PR and compare nested-loop lifecycle behavior.",lesson:"Candidate reflection: test workflow composition, not just individual tasks.",evidence:"dagu5373"},
  {title:"Root-run IDs collided",symptom:"A merged Dagu PR addressed root-run ID concurrency.",next:"Inspect the fix and its test coverage; avoid claiming undocumented root causes.",lesson:"Candidate reflection: identity and concurrency boundaries deserve explicit tests.",evidence:"dagu5377"},
  {title:"Windows changed the assumptions",symptom:"A merged Clarify by Example PR addressed a Windows regression and contributor attribution.",next:"Compare the corrected workflow and the following public validation PR.",lesson:"Candidate reflection: correct cross-platform checks and preserve attribution rather than bypassing validation.",evidence:"clarity54"},
];
export const skills = [
  {title:"Agentic systems",detail:"Agent workflow and observability evidence",evidence:["autofix","privacyagent","scopesentry"]},
  {title:"Concurrency & workflow design",detail:"Public Go workflow fixes",evidence:["dagu5373","dagu5377"]},
  {title:"Testing & developer experience",detail:"Grader correction, inference testing, public verification",evidence:["cloudops","inferload","clarity55"]},
  {title:"Retrieval & multilingual software",detail:"Multilingual lecture retrieval and voice ledger projects",evidence:["classtrace","bolkhata"]},
  {title:"Simulation & systems thinking",detail:"Isolation anomaly simulation",evidence:["isocheck"]},
  {title:"Product-oriented engineering",detail:"Inventory alerts and offline-first learning",evidence:["bizpilot","sethu"]},
];
export const getEvidence = (id:string) => archive.find(e=>e.id===id);
export const approvedForExternalAI = () => safeEvidence(archive);
export const publicEvidenceSnapshot = () => archive;

export function searchArchive(query:string) {
  const terms = query.toLowerCase().split(/[^a-z0-9]+/).filter(s=>s.length>2);
  const ignored = new Set(["what","where","which","how","about","tell","did","the","that","does","and","was","were","this","with","year","2026"]);
  const keys=terms.filter(word=>!ignored.has(word));
  return archive.map(entry => {
    const haystack=(entry.title+" "+entry.summary+" "+entry.tags.join(" ")+" "+entry.date+" "+entry.category).toLowerCase();
    return {entry,score:keys.reduce((score,word)=>score+(haystack.includes(word)?1:0),0)};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||b.entry.date.localeCompare(a.entry.date)).slice(0,5).map(x=>x.entry);
}

export type StoryAnswer={text:string;citations:string[];mode:"local"|"gemini"};
export function localAnswer(question:string):StoryAnswer {
  if (/\b(merge[d]?|pr[s]?|pull request[s]?|stats|statistics|count|contribution[s]?)\b/i.test(question) && /\b(how many|count|stats|statistics|total|number)\b/i.test(question)){
    return {text:"The Dec 30 public GitHub search snapshot found 98 distinct merged public PR records across 12 repositories: 27 external and 71 in owned repositories. These are observed public PRs, not all commits or contributions.",citations:["github-snapshot"],mode:"local"};
  }
  const hits=searchArchive(question);
  if(!hits.length)return {text:"The candidate archive does not contain matching evidence. Try a project name, Go, concurrency, AI, testing, or a month. Personal motivations and private achievements must come from the entrant.",citations:[],mode:"local"};
  return {text:hits.slice(0,3).map(h=>h.title+": "+h.summary).join("\n\n"),citations:hits.slice(0,3).map(h=>h.id),mode:"local"};
}
export function localDocumentary(): StoryAnswer {
  return {
    text:"ACT I — Prototype. The April CloudOps correction and July BizPilot commit document early experimentation with systems and product functionality.\n\nACT II — Explore. The public AutoFix AI, FieldNote and ScopeSentry records connect agent workflows, applied AI and evidence-aware product ideas.\n\nACT III — Refine. December’s Dagu fixes and Clarify by Example PRs provide concrete examples of maintainability, concurrency and cross-platform verification.\n\nTHE NEXT FRAME — The entrant should add their own goals, personal reflections and context. This documentary is an editorial summary of public receipts, not a claim about private feelings.",
    citations:["cloudops","bizpilot","autofix","fieldnote","scopesentry","dagu5373","dagu5377","clarity54","clarity55"],mode:"local"
  };
}
