# Transfer 415 — exact equality classification for all eleven-of-twelve cores plus two arbitrary runners

Frozen final-index4126 S128c59: [THM-1051](https://github.com/eliottcassidy2000/math/commit/18e36fef675bed99ca7f932d70afc23b02f23b46), [fixed-bank refutation](https://github.com/eliottcassidy2000/math/commit/846e5e843fdb41df7404abe7d8fcb5703807ec72). Source closes the far two-killer covering family. [Transfer414](https://github.com/eliottcassidy2000/each-problem/commit/ce7708242788e13ea02b2d47c00038f8df2b697c) independently proves strict safety for any two distinct extras >=52. Here remove all lower-bound, ratio and covering assumptions from the two extras and classify equality.

**Theorem.** P any eleven-element subset of {1,...,12}; append any two distinct positive integers not in P. The 13-speed set V has M(V)>=1/14, with equality exactly for the two sets {1,...,13} and {1,...,11,13,24}. Neither contains a multiple of14, so every covering family in this core range is strictly safe even without far-speed assumptions. This is a restricted-family classification, not global LRC.

**Proof.** Write added speeds w<v. For w>=52, transfer414 yields strict clearance. Otherwise w in [1,51] outside P. For each P and small w, sweep exact rational safety intervals of P union {w} at radius 1/14. The minimum across all 480 cases of the largest surviving interval length is **5/1848**, attained when drop6,w13. For v>=53, an individual bad arc has length 1/(7v)<5/1848, with positive gaps separating its arcs. Such a runner cannot cover the entire connected safe interval even with arbitrary phase. Excluding the finitely many equality endpoints leaves a strictly safe time. This completes the infinite tail (the smaller extra is unshifted, as in the original integer problem).

In the finite box w<v<=52, there are 12·binom(41,2)=9840 representations. The exact sweep gives zero positive-length safe region in 13 representations, precisely the two listed distinct sets, twelve representations of consecutive 1..13 and one of {1,..,11,13,24}. Every other box card has positive-length strict safety. At t=1/14 both exceptional sets have all distances>=1/14 (24 gives 2/7); continuity shows that absence of any positive-width safe interval excludes strict greater clearance. Thus both maxima equal 1/14.

**Exact replay.** Use D=14*lcm(V); all endpoints integer on that grid. Merging touching bad-arc intervals can disregard isolated equality points, but never excludes a positive-width strict safe interval.
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function safe(V){let D=V.reduce((a,b)=>a*b/gcd(a,b),1)*14;let A=[];
 for(let v of V){let T=D/v,h=T/14;for(let i=0;i<v;i++){let x=i*T,lo=x-h,hi=x+h;if(lo<0)A.push([0,hi],[lo+D,D]);else A.push([lo,hi]);}}
 A.sort((a,b)=>a[0]-b[0]);let end=0,L=0;for(let [l,h] of A){if(l>end)L=Math.max(L,l-end);end=Math.max(end,h)}if(end<D)L=Math.max(L,D-end);return{D,L};
}
let n=0,tight=new Set,reps=0,worst=null,small=0;
for(let drop=1;drop<=12;drop++){
 let P=Array.from({length:12},(_,i)=>i+1).filter(x=>x!==drop);
 for(let w=1;w<52;w++)if(!P.includes(w)){
  let s=safe([...P,w]);small++;
  if(!worst||s.L*worst.D<worst.L*s.D)worst={...s,drop,w};
  for(let v=w+1;v<=52;v++)if(!P.includes(v)){
   let z=safe([...P,w,v]);
   if(!z.L){tight.add([...P,w,v].sort((a,b)=>a-b).join());reps++}n++;
  }
 }
}
console.log({small,n,tight:[...tight],reps,worst:{...worst,frac:[worst.L/gcd(worst.L,worst.D),worst.D/gcd(worst.L,worst.D)]}})
```
Expected small=480,n=9840,reps=13,worst drop6,w13,length5/1848.

Three archive lenses: [measure horn](https://github.com/eliottcassidy2000/math/commit/18e36fef675bed99ca7f932d70afc23b02f23b46), [canonical near-equal law](https://github.com/eliottcassidy2000/math/commit/f7caa081af6f9923ca94f27b39d4c04993ea7943), [component count refinement](https://github.com/eliottcassidy2000/math/commit/ca2b8d470beb7888fd76778aee88faa42fc8dd7d). Peer [exact phase gluing](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305) reinforces using the actual interval rather than a scalar mean. Next classify ten-of-twelve cores plus three arbitrary extras using the 78 cutoff. No general LRC proof.
