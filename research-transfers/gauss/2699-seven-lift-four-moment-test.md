# S31af: exact four-moment detector at the seven-lift threshold

Source [S31af, THM-573 level-7 lift sieve](https://github.com/eliottcassidy2000/math/commit/bb66d715098ba9fb056163b01db0971022221cd8). For 13 speeds with at least seven divisible by7, the archive's subproblem lift leaves fewer than seven outsiders; a good phase for the divided inner speeds gives a lift surviving all outsiders. The next case has six multiples and seven outsiders. A finite field test exactly detects whether the possible lift disappears.

For each generic base phase u in [0,1), t=(u+a)/7, a in F7. A 7-coprime speed v forbids exactly one lift (threshold 1/14 with strict forbidden inequality), namely b_v(u)= -v^{-1} round(vu) mod7. Indeed v(u+a) must be within 1/2 of a multiple of 7, and nearest integer to vu is unique outside finitely many boundaries. All lifts fail iff the seven b_v form a permutation of F7. Thus define power reads M_j=sum_v b_v^j mod7, j=1,...,6. Permutation gives M_1...M_5=0, M_6=-1. This is exact with four of the six reads: {1,2,3,6}, {1,3,4,6}, {2,3,5,6}, or {3,4,5,6}. No bank of three unweighted power reads suffices on arbitrary length-seven words. This is not claimed to be an optimal arbitrary nonlinear or actual arithmetic-phase detector.

Proof by exhaustive count profiles: each word represented by seven nonnegative counts summing to7, exactly binom(13,6)=1716 profiles. The profile (1,...,1) is the target. Compute mismatch mask of each other profile and find all hitting banks. Exact replay:
```js
let comps=[];function rec(a,k){if(a.length===6){comps.push([...a,k]);return}for(let i=0;i<=k;i++)rec([...a,i],k-i)}rec([],7);
let bad=comps.filter(x=>x.some(v=>v!==1)).map(x=>{let mask=0;for(let j=1;j<=6;j++){let s=x.reduce((a,v,i)=>a+v*i**j,0)%7;if(s!==(j===6?6:0))mask|=1<<(j-1)}return mask});
let opt=[];for(let b=1;b<64;b++)if(bad.every(x=>x&b))opt.push(b);
let c=b=>b.toString(2).replace(/0/g,"").length,min=Math.min(...opt.map(c));
console.log(comps.length,min,opt.filter(b=>c(b)===min).map(b=>Array.from({length:6},(_,i)=>i+1).filter(i=>b>>i-1&1)));
```
At an exact half-integer vu tie there is no forbidden lift for that speed, so success is immediate. If all six inner divided speeds are odd, u=1/2 is good for them and the outsiders' forbidden lifts are either absent (odd v) or identical at a=3 (even v not divisible by7). Thus this is also an elementary sufficient family at the h=6 boundary, independent of large speeds. In general it remains to prove there is an inner-good u for which the four-moment test fails; the test itself does not imply LRC14.

Three archive links: [merge-grid attainment](https://github.com/eliottcassidy2000/math/commit/3ea8a1881b517acef9c8debb26ab224d15f7d634), [co-offset certificate failure](https://github.com/eliottcassidy2000/math/commit/fcc2a9c40278a6ce6f2dec3fb682052646cab6fb), [metagraph representation](https://github.com/eliottcassidy2000/math/commit/f96cca4733de3f6775545effd32804a40350f9dc). A finite moment test is a local arithmetic read, not a sufficient proof unless the physical phase is attainable.
