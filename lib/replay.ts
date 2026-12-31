import {getEvidence} from "./archive.ts";
export const replays = [
  {id:"cloudops",title:"A grader contract correction",context:"The public CloudOps commit documents a grader correction. Imagine you are reviewing a similar environment before submission.",question:"Which verification would you prioritize?",choices:[{id:"contract",label:"Check the validator's actual response contract and add a regression test.",feedback:"A contract test checks what the grader consumes, not just whether the local function runs."},{id:"happy-path",label:"Trust the local happy path and postpone the validator check.",feedback:"This leaves the integration boundary untested. A local success cannot establish that the grader accepts the response."}],recommended:"contract",exercise:"Write one failing test for a grader whose response shape differs from the platform contract, then fix the smallest interface mismatch."},
  {id:"clarity54",title:"A Windows CI correction",context:"The public Clarify PR documents a Windows regression and contributor attribution. Imagine you are preparing a similar cross-platform contribution.",question:"What would you do when Windows verification fails?",choices:[{id:"verify",label:"Reproduce the Windows failure and preserve contributor attribution.",feedback:"A platform-specific regression test and accurate attribution make the repair independently reviewable."},{id:"skip",label:"Disable the Windows check and remove the attribution issue from scope.",feedback:"Skipping the check hides the failure rather than demonstrating compatibility; contributor provenance still matters."}],recommended:"verify",exercise:"Create a tiny command invocation test that works on both Windows and Linux without shell-specific assumptions, and document source attribution."}
] as const;
export type ReplayFallbackReason="consent-required"|"disabled"|"unconfigured"|"source-unapproved"|"local-quota"|"provider-rate-limit"|"provider-http"|"provider-timeout"|"provider-unavailable"|"provider-json"|"provider-invalid"|"provider-echo";
export type ReplayResult={mode:"local"|"gemini";feedback:string;exercise:string;failCriteria:string;passCriteria:string;citations:string[];fallbackReason?:ReplayFallbackReason};
const criteria:Record<string,{failCriteria:string;passCriteria:string;fixture:string}>={
 cloudops:{failCriteria:"A hypothetical grader returning an incompatible response shape fails the test.",passCriteria:"The same test passes after adapting the response to the declared contract, and rejects malformed responses.",fixture:"A fictional validator accepts a score number in [0,1]; consider a response object versus the declared scalar contract."},
 clarity54:{failCriteria:"A command fixture with a space in its path fails the initial Windows invocation test.",passCriteria:"The identical fixture succeeds on Windows and Linux, and the contributor fixture still records the original author.",fixture:"A fictional cross-platform CLI launches a script whose path contains spaces; a contributor fixture retains an original author identifier."}
};
export function replayData(id:unknown,choice:unknown){
  const record=replays.find(r=>r.id===id);
  const selected=record?.choices.find(c=>c.id===choice);
  if(!record||!selected)return null;
  return {record,selected};
}
export function replayFallback(id:unknown,choice:unknown):ReplayResult|null {
  const found=replayData(id,choice);
  return found?{mode:"local",feedback:found.selected.feedback,exercise:found.record.exercise,failCriteria:criteria[found.record.id].failCriteria,passCriteria:criteria[found.record.id].passCriteria,citations:[found.record.id]}:null;
}
export function replayPayload(id:unknown,choice:unknown,approved:string){
  const found=replayData(id,choice);
  if(!found||!approved.split(",").map(s=>s.trim()).includes(found.record.id))return null;
  const source=getEvidence(found.record.id);
  if(!source||source.privacy!=="public"||!source.url.startsWith("https://github.com/"))return null;
  return {scenario:found.record.title,context:found.record.context,choice:found.selected.label,fixtureSeed:criteria[found.record.id].fixture,evidence:{id:source.id,title:source.title,summary:source.summary,url:source.url}};
}
function normalized(text:string){return text.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();}
function sameText(a:string,b:string){return normalized(a)===normalized(b);}
export function validateReplayOutput(value:unknown,id:string,choice:unknown):{result:ReplayResult|null;reason?:"provider-invalid"|"provider-echo"}{
  const fallback=replayFallback(id,choice);
  if(!fallback||!value||typeof value!=="object"||Array.isArray(value))return {result:null,reason:"provider-invalid"};
  const x=value as Record<string,unknown>;
  const fields=["feedback","exercise","failCriteria","passCriteria"] as const;
  const limits={feedback:550,exercise:450,failCriteria:300,passCriteria:300};
  if(fields.some(f=>typeof x[f]!=="string"||!(x[f] as string).trim()||(x[f] as string).length>limits[f])||!Array.isArray(x.citations)||x.citations.length!==1||x.citations[0]!==id)return {result:null,reason:"provider-invalid"};
  const [feedback,exercise,failCriteria,passCriteria]=fields.map(f=>(x[f] as string).trim());
  if(fields.some(f=>sameText(x[f] as string,fallback[f])))return {result:null,reason:"provider-echo"};
  if(new Set([feedback,exercise,failCriteria,passCriteria].map(normalized)).size!==4)return {result:null,reason:"provider-invalid"};
  return {result:{mode:"gemini",feedback,exercise,failCriteria,passCriteria,citations:[id]}};
}
export function parseReplayOutput(value:unknown,id:string,choice:unknown):ReplayResult|null{return validateReplayOutput(value,id,choice).result;}
