import { test } from "node:test";
import assert from "node:assert/strict";
import { approvedEvidence, safeEvidence } from "../lib/story.ts";

const base = {id:"1",label:"example",url:"https://example.com",observedAt:"2026-12-31",privacy:"public",approved:true,note:"Example"};
test("evidence must be explicitly approved, public and https", () => {
  assert.deepEqual(approvedEvidence([
    base,
    {...base,id:"2",privacy:"private"},
    {...base,id:"3",approved:false},
    {...base,id:"4",url:"javascript:alert(1)"},
    {...base,id:"5",url:"http://example.com"},
    {...base,id:"6",url:"not-a-url"}
  ]), [base]);
});
test("safe evidence strips flags and any unrecognized properties",()=>{
  assert.deepEqual(safeEvidence([{...base,secret:"not passed"}]), [{id:base.id,label:base.label,url:base.url,observedAt:base.observedAt,note:base.note}]);
});
