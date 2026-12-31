import {getEvidence} from "./archive.ts";
export const replays = [
  {id:"cloudops",title:"A grader contract correction",context:"The public CloudOps commit documents a grader correction. Imagine you are reviewing a similar environment before submission.",question:"Which verification would you prioritize?",choices:[{id:"contract",label:"Check the validator's actual response contract and add a regression test.",feedback:"A contract test checks what the grader consumes, not just whether the local function runs."},{id:"happy-path",label:"Trust the local happy path and postpone the validator check.",feedback:"This leaves the integration boundary untested. A local success cannot establish that the grader accepts the response."}],recommended:"contract",exercise:"Write one failing test for a grader whose response shape differs from the platform contract, then fix the smallest interface mismatch."},
  {id:"clarity54",title:"A Windows CI correction",context:"The public Clarify PR documents a Windows regression and contributor attribution. Imagine you are preparing a similar cross-platform contribution.",question:"What would you do when Windows verification fails?",choices:[{id:"verify",label:"Reproduce the Windows failure and preserve contributor attribution.",feedback:"A platform-specific regression test and accurate attribution make the repair independently reviewable."},{id:"skip",label:"Disable the Windows check and remove the attribution issue from scope.",feedback:"Skipping the check hides the failure rather than demonstrating compatibility; contributor provenance still matters."}],recommended:"verify",exercise:"Create a tiny command invocation test that works on both Windows and Linux without shell-specific assumptions, and document source attribution."}
] as const;
export type ReplayResult={mode:"local"|"gemini";feedback:string;exercise:string;citations:string[]};
export function replayData(id:unknown,choice:unknown){
  const record=replays.find(r=>r.id===id);
  const selected=record?.choices.find(c=>c.id===choice);
  if(!record||!selected)return null;
  return {record,selected};
}
export function replayFallback(id:unknown,choice:unknown):ReplayResult|null {
  const found=replayData(id,choice);
  return found?{mode:"local",feedback:found.selected.feedback,exercise:found.record.exercise,citations:[found.record.id]}:null;
}
export function replayPayload(id:unknown,choice:unknown,approved:string){
  const found=replayData(id,choice);
  if(!found||!approved.split(",").map(s=>s.trim()).includes(found.record.id))return null;
  const source=getEvidence(found.record.id);
  if(!source||source.privacy!=="public"||!source.url.startsWith("https://github.com/"))return null;
  return {scenario:found.record.title,context:found.record.context,choice:found.selected.label,baselineFeedback:found.selected.feedback,baselineExercise:found.record.exercise,evidence:{id:source.id,title:source.title,summary:source.summary,url:source.url}};
}
export function parseReplayOutput(value:unknown,id:string):ReplayResult|null{
  if(!value||typeof value!=="object")return null;
  const x=value as Record<string,unknown>;
  if(typeof x.feedback!=="string"||!x.feedback.trim()||x.feedback.length>550||typeof x.exercise!=="string"||!x.exercise.trim()||x.exercise.length>450||!Array.isArray(x.citations)||x.citations.length!==1||x.citations[0]!==id)return null;
  return {mode:"gemini",feedback:x.feedback,exercise:x.exercise,citations:[id]};
}
