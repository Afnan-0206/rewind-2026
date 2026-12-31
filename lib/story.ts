// Editorial structure selected by the entrant: experiments to impact, achievements, and setbacks.
export type Chapter = {
 id:string; number:string; title:string; subtitle:string; period:string; accent:string;
 description:string; artifact:string; lesson:string; evidence:string[];
};
export const chapters:Chapter[]=[
  {
    id:"first",number:"01",title:"From experiments to impact",subtitle:"The experiments",period:"ACT I · EXPLORE",accent:"#d0ec9a",
    description:"The public record starts with a CloudOps grader correction and BizPilot inventory alerts, then expands into agent workflows and applied AI projects. These source records trace experiments becoming concrete software.",
    artifact:"Inspect dated public records for the systems, features and product ideas.",lesson:"Entrant reflection: which experiment changed your direction most?",evidence:["cloudops","bizpilot","autofix","fieldnote","scopesentry","classtrace","sethu"]
  },
  {
    id:"build",number:"02",title:"The achievements, in receipts",subtitle:"The milestones",period:"ACT II · CONTRIBUTE",accent:"#ffd28c",
    description:"Publicly observed merged PRs stretch from July to December. The archive includes contributions to other repositories and evidence-backed project milestones, without inventing rankings or impact metrics.",
    artifact:"Each milestone points to a public commit, merged PR or published article.",lesson:"Entrant reflection: which contribution made you most proud, and why?",evidence:["firstpr","cna","github-snapshot","entiregraph","dagu5373","clarity55"]
  },
  {
    id:"fail",number:"03",title:"The setbacks that teach",subtitle:"The corrections",period:"ACT III · REFINE",accent:"#f5a2aa",
    description:"A grader correction, nested-loop artifact fix, root-run ID concurrency fix and Windows regression correction form an evidence-backed sequence of technical challenges. The personal lessons must come from the entrant.",
    artifact:"Trace the source, inspect the correction, and reflect on what a stronger implementation needs.",lesson:"Entrant reflection: what did a setback teach you that success could not?",evidence:["cloudops","dagu5373","dagu5377","clarity54","clarity55"]
  },
];
export type Evidence = {id: string; label: string; url: string; observedAt: string; privacy: "public" | "private"; approved: boolean; note: string};
export const isPublicApproved = (e: Evidence) => {
  try { return e.approved && e.privacy === "public" && new URL(e.url).protocol === "https:"; } catch { return false; }
};
export const approvedEvidence = (e: Evidence[]) => e.filter(isPublicApproved);
export const safeEvidence = (e: Evidence[]) => approvedEvidence(e).map(({id,label,url,observedAt,note}) => ({id,label,url,observedAt,note}));
