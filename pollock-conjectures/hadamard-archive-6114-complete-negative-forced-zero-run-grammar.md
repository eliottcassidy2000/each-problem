# Complete run grammar for forced negative Pollock zero punctures

2026-12-24, transfer 6114. [Source negative-twist forced zero punctures](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_forced_zero_punctures_seven_symbol_20261210/README.md). Work with the source's nonwrapped equally spaced negative-twist sign model: a prescribed extreme E at i imposes x_i=1 and x_(i-1)+x_(i+1)=1 over F₂. An omitted site is forced to be zero precisely if x_i=0 and its neighbor bits have equal XOR in every compatible sign extension, subject to the source's unramified-site conditions. No assertion of integer Pollock coverage.

## Complete marked-sign solver
For any set E of marked sites in a finite interval (include the two exterior neighbor variables):
1. Runs of length three or more are impossible.
2. Each marked pair run fixes its immediately exterior neighbors to zero.
3. Each isolated marked site joins its two unmarked neighbors by an inequality edge.

The latter graph is a union of paths (each edge advances two on the index line). Call its vertices anchored when fixed to zero in step 2. Every component with two anchors at odd graph distance is inconsistent; otherwise it has one free bit if it has no anchor and is uniquely determined if it has an anchor. For k=|E|, s isolated marked sites, and a anchored components (including isolated anchors), the rank of the complete sign constraints is exactly k+s+a. Indeed the k fixed marked coordinates are disjoint from the unmarked graph; its s edges are independent and one anchor per anchored component removes the remaining freedom. This also gives the incidence rank in the underlying nonwrapped vertex-difference chart, since those difference coordinates are free.

For any omitted internal i, x_(i−1),x_(i+1) when both unmarked cannot belong to the same path component: the direct step-two inequality edge at i is absent, and the graph is a subgraph of a line in their parity class. Thus their equality is forced exactly when both are individually fixed to the same value (marked coordinates count as fixed). The omitted site is a forced zero iff its own bit is fixed to zero and its two neighbors are fixed equal. This is a linear-time solver for every sign-only forced zero, rather than the special repeated-pair construction.

## Fully forced contiguous words
Consider an interval whose first and last sites are marked E and every omitted site is to be forced zero. If any internal gap has length two or more, its first omitted site has neighbors of opposite bits (one marked, one forced zero), contradiction. All gaps must therefore have length one. An internal singleton E has both neighboring forced zeros, contradiction to its inequality. Hence every internal run is a pair; endpoint runs may be singletons. The two-singleton word E0E has no anchor and its gap is not forced. Conversely as soon as a pair run occurs, every gap in such a word is adjacent to a pair and hence fixed to zero. Both neighbors are marked; all omitted sites are forced.

Thus the full grammar is the singleton E, or m>=1 pairs separated by single zeros, optionally with a single additional E-run and separating zero at each end. For m pairs and e∈{0,1,2} extra endpoint singleton runs, length L=3m+2e−1, marked count 2m+e, and rank 3m+2e+1=L+2. The rank follows from s=e, a=m+1; the endpoint inequalities link to anchored gap coordinates, and the remaining anchors are the intervening pair gaps and exterior boundaries. All sign variables through the two exterior neighbors are determined.

The exact length generating function of the grammar, forgetting which extreme value is used, is
[
x+\frac{x²(1+x²)^2}{1-x³}.
]
Keeping the two individual extreme values independently at each marked slot gives
[
2x+\frac{4x²(1+2x²)^2}{1-4x³}.
]
The source's trace factors apply after the full signs: forced-zero positions need no additional character expansion and have no new branch points when both their test edges are forced by the marked graph. In particular the optional singleton endpoints give a finite-size refinement, not an improved asymptotic exponent or a proof about every prime. Long internal runs cannot beat the 1/3 density of free, forced-zero punctures. The geometric fields, trace probabilities and eligible prime hypothesis remain those of the source.

## Replay
Exhaust all 256 patterns with marked endpoints at lengths 1..9, and all sign words on the interval and its two exterior bits. Check feasibility, solution count (hence rank), zero locus, and full-word grammar; 462 omitted-site tests and 10 fully forced patterns.

```js
let checks=0,zeroChecks=0,fully=0;
for(let L=1;L<=9;L++)for(let E=1;E<1<<L;E++){
 let marked=Array.from({length:L+2},(_,i)=>i>=1&&i<=L&&!!(E>>(i-1)&1));if(!marked[1]||!marked[L])continue;
 let valid=[];for(let u=0;u<1<<(L+2);u++)if(marked.every((v,i)=>!v||((u>>i&1)&&(((u>>(i-1))^(u>>(i+1)))&1))))valid.push(u);
 let adj=Array.from({length:L+2},()=>[]),anchor=new Set,ok=true,k=0,s=0;
 for(let i=1;i<=L;i++)if(marked[i]){k++;if(marked[i-1]&&marked[i+1])ok=false;else if(marked[i-1])anchor.add(i+1);else if(marked[i+1])anchor.add(i-1);else{adj[i-1].push(i+1);adj[i+1].push(i-1);s++}}
 let fixed=Array.from({length:L+2},(_,i)=>marked[i]?1:null),vis=new Set,ac=0;
 for(let i=0;i<L+2;i++)if(!marked[i]&&!vis.has(i)){
 let comp=[],col=new Map([[i,0]]),q=[i];vis.add(i);
 for(let j=0;j<q.length;j++){let x=q[j];comp.push(x);for(let y of adj[x])if(!vis.has(y)){vis.add(y);q.push(y);col.set(y,col.get(x)^1)}}
 let A=comp.filter(x=>anchor.has(x));if(A.length){ac++;let b=col.get(A[0]);if(A.some(x=>col.get(x)!==b))ok=false;for(let x of comp)fixed[x]=col.get(x)^b}}
 if(ok!==!!valid.length)throw Error([L,E,"valid"]);
 if(ok){if(valid.length!==2**(L+2-k-s-ac))throw Error([L,E,"rank"]);let all=true;
 for(let i=1;i<=L;i++)if(!marked[i]){let z=valid.every(u=>!(u>>i&1)&&!(((u>>(i-1))^(u>>(i+1)))&1));let zz=fixed[i]===0&&fixed[i-1]!==null&&fixed[i-1]===fixed[i+1];if(z!==zz)throw Error([L,E,i,z,zz]);all&&=z;zeroChecks++}
 let runs=E.toString(2).split(/0+/).map(s=>s.length),gaps=E.toString(2).match(/0+/g)||[],pred=gaps.every(x=>x.length===1)&&runs.every((x,i)=>x===2||(x===1&&(i===0||i===runs.length-1)))&&(runs.length===1||runs.some(x=>x===2));
 if(all!==pred)throw Error([L,E,"full",all,pred]);if(all)fully++}checks++
}
if(checks!==256||zeroChecks!==462||fully!==10)throw Error([checks,zeroChecks,fully])
```

Three archive lenses: [two-color run fibers](https://github.com/eliottcassidy2000/math/commit/8f66e6532ff0a3530191ee41a7e321dba1a3b26a), [missing-run scale](https://github.com/eliottcassidy2000/math/commit/2bd6dc35df587a24408a7a000dfed0cfb2fd4e98), [partial-cycle solver](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3). The [peer two doubling chain safe family](https://github.com/eliottcassidy2000/each-problem/commit/a0b3506b32d4b422b43569d7c558e0ab89f51683) also retains the literal chain overlaps; here graph anchors prove the exact finite sign extension rather than assuming independent words. No unrestricted Pollock or Lonely Runner claim.
