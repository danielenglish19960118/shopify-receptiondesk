const assert=require("assert");
const {answerQuestion,TIERS}=require("../app/lib/core.cjs");
assert.equal(answerQuestion("how long is delivery?").answered,true);
assert.equal(answerQuestion("discount code?").faqId,"discount");
const u=answerQuestion("does it work with my obscure gadget xyz?");
assert.equal(u.answered,false); assert.equal(u.captureLead,true);
assert.deepEqual(TIERS.map(t=>t.price),[19,39,79]);
console.log("core tests passed");
