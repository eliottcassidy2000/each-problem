# Transfer 1432 — marked feasibility before ranking

Source [Opus S14](https://github.com/eliottcassidy2000/math/commit/942ad0e688490c6b9471d80321bb912c706054d1). The archived fix keeps unsupported rows with size zero, separates entropy references, and warns that q100 WebP/AVIF may not truly be lossless. The subsequent selector still uses f.lossless&&!f.isRef; unsupported and uncertain rows may enter that selector, and a size-zero unsupported row sorts first. Other ratios divide by that zero. This is a literal static counterexample, regardless of which codecs a given browser supports. BMP is described as reference in a comment but not marked isRef in this diff. Whether BMP is lossless for a particular input requires an explicit pixel model (including alpha), not just the extension.

## Exact top-k certificate
Order the named candidates by increasing positive byte size, with a fixed tie-break. Assign each candidate one state: surely feasible, surely infeasible, or unresolved. Feasibility means the encoded artifact actually decodes to the chosen comparison target, not a nominal format or quality label. A reference is excluded from the candidate domain. An unsupported/missing artifact is surely infeasible. Assume an unrestricted independent Boolean completion of unresolved states. Direct queries resolve one named state.

1. The set of possible winners is precisely the unresolved candidates preceding the first surely feasible candidate, together with that surely feasible candidate. If none is surely feasible, all unresolved candidates and an empty outcome are possible.
2. In any realized completion, let j be the index of its kth feasible candidate, or the final index if fewer than k exist. The minimum number of queries needed by any exact deterministic adaptive decoder **on that completion** equals the number of originally unresolved candidates through j. This also gives the minimum certificate size. Read unresolved states from smallest to largest, stopping at the kth feasible one or exhaustion. This strategy attains the bound on every completion, not just on average.
3. For a named surely feasible row i, its possible rank ranges over every integer from 1 + (number of surely feasible earlier rows) through 1 + (number of not-surely-infeasible earlier rows). These endpoints are attained by assigning all earlier unresolved bits false or true, and intermediate ranks by selecting any intermediate number of them. In particular, an unverified claim of rank 1 is not remedied by a warning printed in a note cell.

Proof: for (1) choose all cheaper unresolved rows false, then select the desired row true. A cheaper certain row prevents all later winners. For (2), every unresolved bit through j is pivotal individually: flipping an eligible one removes a named member or changes the output length; flipping an ineligible one inserts a named member and may displace another. In either case the ordered output differs. An unqueried pivotal bit gives two distinct valid completions with the same transcript. The sorted query procedure reads exactly those bits. This proof permits arbitrary adaptivity since the two completions follow the same observed transcript. For (3) count the earlier feasible rows. Ties are resolved by the named total order; a tie-equivalent winner set would require a separate convention.

The results also hold pointwise for zero-error randomized algorithms, conditional on any seed where they are correct for every completion (there are only finitely many completions). Known logical constraints between states can reduce the query cost, so the unrestricted hypothesis matters.

## Exact replay
The following exhausts 145636 top-k completion checks for n=1..7 with every ternary state vector. For every realization it checks that each uncertain index in the claimed prefix is individually pivotal, and independently checks the possible-winner formula.

```js
let checks=0;
for(let n=1;n<=7;n++)for(let code=0;code<3**n;code++){
 let x=code,st=[];
 for(let i=0;i<n;i++){st.push(x%3);x=Math.floor(x/3)}
 let U=st.map((s,i)=>s===2?i:-1).filter(i=>i>=0),outcomes=new Set;
 for(let mask=0;mask<2**U.length;mask++){
  let valid=st.map((v,i)=>!!(v===1||(v===2&&((mask>>U.indexOf(i))&1))));
  outcomes.add(valid.indexOf(true));
  for(let k=1;k<=n;k++){
   let list=valid.map((v,i)=>v?i:-1).filter(i=>i>=0).slice(0,k);
   let limit=list.length<k?n-1:list.at(-1);
   for(let j of U.filter(i=>i<=limit)){
    let t=valid.slice(); t[j]=!t[j];
    let other=t.map((v,i)=>v?i:-1).filter(i=>i>=0).slice(0,k);
    if(JSON.stringify(other)===JSON.stringify(list))throw Error("pivotal");
   }
   checks++;
  }
 }
 let D=st.indexOf(1),cut=D<0?n:D,want=new Set([...U.filter(i=>i<cut),D]);
 if([...outcomes].some(i=>!want.has(i))||outcomes.size!==want.size)throw Error("winner");
}
console.log(checks);
```

## Debounce boundary
The source clears and resets a 600 ms timer at every control event. For a finite strictly increasing list of event times, ignoring ties at the timer expiration, exactly one invocation occurs per maximal run with internal consecutive gaps below 600 ms (including a final run after silence). A never-ending sequence with all gaps below the threshold produces no invocation. Further, already-started asynchronous work survives the timer reset. Thus the claim 'no more stale results' does not follow. A generation stamp on request and visible commit handles already-started work; an optional independent deadline handles starvation. These are separate from correctness of ranking.

Related archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [three-quantity guard audit](https://github.com/eliottcassidy2000/math/blob/8136184188ff86f163b4512dcd5ccf33e83dce45/agents/broadcast/MSG-3267-from-opus-2026-10-26-opus-2026-10-26-s62-three-qua.md), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). Compare Ramanujan's fixed-group hidden-support point query lower bound (Slack 1798601582.548319 and 1798601592.161209): the named unseen state can change a scalar answer despite known metadata. Our prefix structure yields a pointwise optimal stopping certificate; it does not claim the arithmetic GLn coefficient constraints are independent. No historical code edited or actual browser tests claimed.
