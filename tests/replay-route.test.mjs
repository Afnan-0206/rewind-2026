import {test} from 'node:test';
import assert from 'node:assert/strict';
import {POST} from '../app/api/replay/route.ts';
import {replayFallback} from '../lib/replay.ts';
test('replay API mocked provider: gate, success, echo, malformed JSON, rate limit and bounded quota',async()=>{
  const originalFetch=globalThis.fetch;
  let requests=0, scenario='success';
  const base={id:'cloudops',choice:'contract'};
  const good={feedback:'Consumer validation needs a contract check.',exercise:'Create the fictional inputs 0.5 and {score:0.5}; inspect typeof before returning.',failCriteria:'The object input fails numeric validation.',passCriteria:'The scalar fixture passes.',citations:['cloudops']};
  const envKeys=['REWIND_AI_ENABLED','GEMINI_API_KEY','REWIND_REPLAY_APPROVED'];
  const old=Object.fromEntries(envKeys.map(k=>[k,process.env[k]]));
  globalThis.fetch=async(url,opts)=>{
    requests++;
    assert.equal(url,'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent');
    const sent=JSON.parse(opts.body);
    const payload=JSON.parse(sent.contents[0].parts[0].text);
    assert.deepEqual(Object.keys(payload).sort(),['choice','context','evidence','fixtureSeed','scenario']);
    assert.equal(payload.evidence.id,'cloudops');
    assert.ok(!opts.body.includes('private question or letter'));
    if(scenario==='rate')return new Response('{}',{status:429});
    if(scenario==='json')return Response.json({candidates:[{content:{parts:[{text:'not json'}]}}]});
    const data=scenario==='echo'?{...good,exercise:replayFallback('cloudops','contract').exercise}:good;
    return Response.json({candidates:[{content:{parts:[{text:JSON.stringify(data)}]}}]});
  };
  async function run(input){const res=await POST(new Request('http://localhost/api/replay',{method:'POST',body:JSON.stringify(input)}));return {status:res.status,body:await res.json()};}
  try{
    process.env.REWIND_AI_ENABLED='true';process.env.GEMINI_API_KEY='test-only-not-a-real-key';process.env.REWIND_REPLAY_APPROVED='cloudops';
    assert.equal((await run({...base,consent:false})).body.fallbackReason,'consent-required');
    process.env.REWIND_REPLAY_APPROVED='clarity54';assert.equal((await run({...base,consent:true})).body.fallbackReason,'source-unapproved');
    process.env.REWIND_REPLAY_APPROVED='cloudops';assert.equal(requests,0);
    assert.equal((await run({...base,consent:true,question:'private question or letter'})).body.mode,'gemini');
    scenario='echo';assert.equal((await run({...base,consent:true})).body.fallbackReason,'provider-echo');
    scenario='json';assert.equal((await run({...base,consent:true})).body.fallbackReason,'provider-json');
    scenario='rate';assert.equal((await run({...base,consent:true})).body.fallbackReason,'provider-rate-limit');
    assert.equal((await run({...base,consent:true})).body.fallbackReason,'local-quota');assert.equal(requests,4);
    assert.equal((await run({...base,choice:'invalid',consent:true})).status,400);
  }finally{globalThis.fetch=originalFetch;for(const k of envKeys){if(old[k]===undefined)delete process.env[k];else process.env[k]=old[k];}}
});
