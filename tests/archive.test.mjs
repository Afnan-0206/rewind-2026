import { test } from "node:test";
import assert from "node:assert/strict";
import { archive, approvedForExternalAI, githubSnapshot, localAnswer, localDocumentary, searchArchive } from "../lib/archive.ts";
test("public snapshot counts reconcile",()=>{
  assert.equal(githubSnapshot.months.reduce((sum,m)=>sum+m.count,0),githubSnapshot.mergedPublic);
  assert.equal(githubSnapshot.external+githubSnapshot.own,githubSnapshot.mergedPublic);
  assert.equal(githubSnapshot.externalRepos+githubSnapshot.ownRepos,githubSnapshot.repoCount);
});
test("all candidate archive items are public yet unapproved for external AI",()=>{
  assert.equal(new Set(archive.map(e=>e.id)).size,archive.length);
  assert.ok(archive.every(e=>e.privacy==="public"&&!e.approved&&e.url.startsWith("https://")));
  assert.equal(approvedForExternalAI().length,0);
});
test("archive search and local answers are grounded",()=>{
  assert.ok(searchArchive("Dagu concurrency").some(e=>e.id==="dagu5377"));
  const answer=localAnswer("How many public PRs?");
  assert.ok(answer.text.includes("98"));
  assert.deepEqual(answer.citations,["github-snapshot"]);
  assert.ok(localAnswer("unicorn secret xyz").citations.length===0);
  assert.ok(localDocumentary().citations.every(id=>archive.some(e=>e.id===id)));
});
