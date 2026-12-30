# Transfer 1430 — isolated fault handling does not imply independent observation

Source [Opus S12](https://github.com/eliottcassidy2000/math/blob/33b4e1f8b1d31fd541fc00d55d6b6d31902246ae/04-computation/tc_unified.html). It starts nine encoder tasks, catches each exception, then awaits Promise.all(tasks) before computing formats=results.filter(r=>r&&r.size>0). Catching errors makes completed failure of one task nonfatal to other results, but the final observer has two exact limitations.

## Completion barrier

Model each task as an asynchronous result with a (possibly infinite) completion time T_i measured from launch. No successful table observation can appear before max_i T_i in this source, even if an individual format finished much earlier: the code following the single await cannot execute until every input promise settles successfully or its caught rejection resolves. A permanently pending task makes this table permanently pending as well. A caught rejection is not the same as a pending task. In contrast, a progressive observer has first-result time min_i T_i over successful qualifying tasks and can reveal each at its own completion time; its final complete-result time remains max_i T_i. No assumption of independent completion times or multiple CPU cores is needed. The source also uses synchronous JavaScript encoding work inside async calls; Promise.all by itself does not establish parallel CPU execution.

Minimal deterministic Promise witness to the actual barrier:

```js
let finish;
const slow=new Promise(r=>{finish=r});
const fast=Promise.resolve({name:"PNG",size:100});
let shown=false;
const all=Promise.all([fast,slow]).then(r=>{
  shown=true;return r.filter(x=>x&&x.size>0);
});
await fast;await Promise.resolve();
console.log(shown); // false, even though fast finished
finish({name:"TIC",size:0,note:"error"});
console.log(await all,shown); // [{name:"PNG",size:100}], true
```

This is a replay of the aggregation semantics, not a timing estimate for any browser.

## Exact status erasure and survivor bias

There are nine source task names. A disabled encoder returns null. A caught TIC or QOI error returns an object with size0 and diagnostic note, and other caught errors return null. The entropy calculator can validly return size0 (e.g. the all-zero RGB residual histogram). The shared filter removes all three cases. Consequently the rendered table cannot distinguish a disabled task, a caught failure, or a legitimately zero-sized estimate from one another solely via missing rows. The plan's advertised error note is not rendered for those size-zero entries.

For an abstract status bank with k omitted binary-status rows (disabled or error), the exact observer fiber has 2^k possible status vectors; if one omitted row admits a third value (valid zero), its factor is 3 rather than 2. Recovering which of these possible outcomes occurred needs at least ceil(log2 of the fiber size) bits in the worst case, and a fixed status tag per row suffices (ceil(log2 3)=2 bits for the three-way tag). Existing task-enable selections already supply part of this information, so the bound is on the *table-only* observer, not a claim about the whole UI. A robust table can retain each requested identity and distinguish disabled, pending, failure, successful zero and successful positive; rank only the actual comparable successful results. The literal source additionally still labels successful positive sizes with RT FAIL as lossless, so validation status must be retained separately when claiming a lossless optimum.

The [common-support benchmark audit](https://github.com/eliottcassidy2000/each-problem/commit/b1b43eb3b7aedcc5e822eb9666031c22a80d0449) is the quantitative analogue: an aggregate computed after omitting failed measurements only ranks the survivors. Three older archive lenses: [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The peer [all-type additive chart](https://github.com/eliottcassidy2000/each-problem/commit/efa44592a9712825bbe91450e06a7ab48e22e049) is another case in which forgetting a status coordinate changes what the chart can certify. No claim about universal codec efficiency or a major open conjecture follows.
