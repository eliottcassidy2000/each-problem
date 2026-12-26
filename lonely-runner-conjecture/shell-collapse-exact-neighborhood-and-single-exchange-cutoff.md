# Greedy shell sampling misses thousands of named covers; single exchange closes at 2339

Transfer 534 from [kind-pasteur S128c92](https://github.com/eliottcassidy2000/math/commit/cadba9d4450dc47c596001aa949a39ed9d95f026). The archived greedy sample and capture-recapture estimates describe biased discovery, not proven abundance. We retain the finite observations but replace the central unscaled neighborhood with an exact census and prove an all-prime first-neighbor cutoff.

Let G=F_p^*/±1, h=(p−1)/2, k=floor(p/14), tile A(w)=w{1,...,k}. For speed set V the tile centers are its inverses. Start from the canonical AP={1,...,13} and GW={1,...,11,13,24}. Distance is the number of replacements between size-13 sets, minimized over all dilates of **these two** bases, not the archive's broader mixed-size library.

## Exact radius-three census

For each fixed base, choose exactly r removed tiles (r<=3), form its uncovered mask, and branch on the least-supported uncovered point using replacement centers outside the entire base. At each branching step, earlier alternatives are forbidden; this is exhaustive and unique. If the residual vanishes before r replacements, no completion with exactly r replacements could be minimal; otherwise test every original and new member for a private point. Normalize each completed minimal cover by minimizing its bitmask over G; count union of normalized covers from both bases. This is not an unrestricted size-13 enumeration.

|p|fixed AP counts at r=0,1,2,3|fixed GW counts|orbit counts by minimum radius0,1,2,3|raw covers in union|
|---|---|---|---|---:|
|307|1,21,8,13|1,20,8,13|2,20,8,15|6885|
|331|1,24,19,33|1,22,15,21|2,23,19,35|13035|
|349|1,5,6,4|1,3,4,6|2,5,5,6|3132|
|397|1,31,71,45|1,4,31,79|2,31,70,55|31284|
|457|1,4,3,0|1,4,3,0|2,4,2,0|1824|
|467|1,7,8,1|1,4,7,4|2,7,7,1|3961|

All enumerated completions were minimal. Each orbit has size h, because a stabilizer order divides both h and 13 and for these six primes gcd(h,13)=1. Hence actual raw covers in the radius-three union are exactly as listed (unrestricted total is at least that large). Example p397 alone has 158 orbits and 31,284 raw covers, versus greedy-estimated abundance 157; p467 has 17 orbits and 3,961 raw covers versus estimated 60. The archived sample was raw unnormalized draws; the old p71 enumeration fixed a tile 1 so its 260,568 count is neither a raw all-label count nor exactly an orbit count. No direct apples-to-apples abundance-collapse trend follows from those mixed metrics. The exact near-shell data are nonmonotone; the hard-prime Hamming correlation remains a reproducible *sample* pattern, not a proof that group smoothness controls all covers.

## All-prime single-exchange theorem

**For every prime p>2339, the only size-13 folded speed sets obtained by replacing one named entry of the fixed AP or fixed GW base which are improper at the p-grid threshold 1/14 are the other base.** This also holds up to common scaling. Sharpness: at prime 2339, AP replacing 12 by36 (equivalently GW replacing24 by36) still covers. This does not rule out distant improper orbits, multi-exchange covers, or establish the unrestricted Lonely Runner conjecture.

Proof of finite height fence. For each deleted speed v of one base, let I be a longest open interval between exact rational boundaries on [0,1/2] where every remaining speed has distance to the nearest integer >1/14. Its length ell>0 (explicit table below). Any replacement w, folded to 1..h, must have ||wx/p||<1/14 for every p-grid point x/p in I. The grid contains a consecutive run of at least p ell−1 integers, and hence at least p ell−2 consecutive differences. Along this run the centered residues of w x are all in [-k,k]. Their adjacent differences, congruent to w modulo p, are in [-2k,2k]; because 4k<p, they are all the same integer. For a positive folded w this is necessarily w itself. Consequently (L−1)w<=2k. For p>=4/ell we obtain w<=2/(7ell); this finite speed bound is independent of p.

For each integer w in that bound excluding the surviving speeds, compute exact strict-good intervals for the new size-13 set. If any such interval has length delta, every p>1/delta gives a strict good grid point, excluding the candidate. The only candidates without strict good interval are the original removed speed (no change), and AP12→24 or GW24→12 (the genuine two tight bases). The largest required prime threshold from the table is 2657. The critical extraneous AP 6→69 has interval (169/966,27/154), length2/5313. The critical AP12→36 / GW24→36 has interval (29/70,209/504), length1/2520.

|base|deleted v|private interval length ell|replacement upper bound|sufficient prime threshold|remaining continuous candidates (including no change)|
|---|---:|---:|---:|---:|---|
|AP|1|1/28|8|112|1|
|AP|2|11/728|18|265|2|
|AP|3|1/84|24|336|3|
|AP|4|9/1232|39|548|4|
|AP|5|1/140|40|560|5|
|AP|6|5/1848|105|2657|6|
|AP|7|3/208|19|278|7|
|AP|8|2/147|21|314|8|
|AP|9|1/91|26|364|9|
|AP|10|4/637|45|1961|10|
|AP|11|1/112|32|448|11|
|AP|12|1/245|70|2521|12,24|
|AP|13|1/168|48|672|13|
|GW|1|3/112|10|150|1|
|GW|2|11/728|18|265|2|
|GW|3|1/84|24|336|3|
|GW|4|9/1232|39|548|4|
|GW|5|11/1680|43|611|5|
|GW|6|1/176|50|704|6|
|GW|7|17/1008|16|262|7|
|GW|8|11/2352|61|856|8|
|GW|9|1/91|26|364|9|
|GW|10|4/637|45|1961|10|
|GW|11|1/112|32|448|11|
|GW|13|1/112|32|448|13|
|GW|24|1/245|70|2521|12,24|

For the remaining primes 307..2657, exact direct scanning of private grid sites and candidates inverted from the first private site (see code below) checks all 322 primes with 834,990 candidate tests. The final extraneous swap is at 2339; the 38 later primes through 2657 have just the AP↔GW swap. This proves the sharp final bound because all primes beyond 2657 were covered by the exact rational interval fence. No prime-distribution theorem is required.

## Replay code

Exact rational endpoint test; all intermediate integers involved in these 26 finite banks lie under 2^53:
```js
function bestGood(V){
 let es=[[0,1],[1,2]];for(let v of V)for(let j=0;j<=Math.ceil(v/2);j++)for(let s of [-1,1]){let a=14*j+s,b=14*v;if(a>0&&2*a<b)es.push([a,b])}
 es.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let best={num:0,den:1,lo:[0,1],hi:[0,1]};for(let i=1;i<es.length;i++){let [a,b]=es[i-1],[c,d]=es[i];let ln=c*b-a*d,ld=b*d;if(ln<=0||ln*best.den<=best.num*ld)continue;let A=a*d+c*b,B=2*b*d;if(V.every(v=>{let t=v*A%B;return 14*Math.min(t,B-t)>B})){best={num:ln,den:ld,lo:[a,b],hi:[c,d]}}}
 return best
}
const bases=[Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]];
let threshold=0;
for(let V of bases)for(let v of V){let left=V.filter(x=>x!==v),I=bestGood(left),bound=Math.floor(2*I.den/(7*I.num)),pmax=Math.ceil(4*I.den/I.num);
 for(let w=1;w<=bound;w++)if(!left.includes(w)){let J=bestGood([...left,w]);if(J.num)pmax=Math.max(pmax,Math.floor(J.den/J.num)+1);else if(w!==v&&!(v===12&&w===24)&&!(v===24&&w===12))throw Error("new continuous family")}
 threshold=Math.max(threshold,pmax);
}if(threshold!==2657)throw Error("threshold");
let checks=0,last=0;
for(let p=307;p<=2657;p+=2){let prime=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){prime=false;break}if(!prime)continue;
 let h=(p-1)/2,k=Math.floor(p/14),fold=x=>{x%=p;return Math.min(x,p-x)},inv=new Int32Array(p);inv[1]=1;for(let x=2;x<p;x++)inv[x]=p-Math.floor(p/x)*inv[p%x]%p;
 for(let V of bases){let P=V.map(()=>[]);for(let x=1;x<=h;x++){let hit=-1,m=0;for(let i=0;i<13;i++)if(fold(V[i]*x)<=k){m++;hit=i;if(m>1)break}if(!m)throw Error("base");if(m===1)P[hit].push(x)}
  for(let i=0;i<13;i++){if(!P[i].length)throw Error("private");for(let j=1;j<=k;j++){let w=fold(j*inv[P[i][0]]);if(V.includes(w))continue;checks++;if(P[i].every(y=>fold(w*y)<=k)&&!(V[i]===12&&w===24)&&!(V[i]===24&&w===12))last=p}}
 }}if(last!==2339||checks!==834990)throw Error("scan");
```

Exact radius-three replay:
```js
function census(p,maxR=3){
 const h=(p-1)/2,k=Math.floor(p/14),fold=x=>{x%=p;return Math.min(x,p-x)},A=[0n],by=Array.from({length:h},()=>[]);
 let inv=new Int32Array(p);inv[1]=1;for(let i=2;i<p;i++)inv[i]=p-Math.floor(p/i)*inv[p%i]%p;
 for(let w=1;w<=h;w++){let m=0n;for(let j=1;j<=k;j++){let x=fold(j*w)-1;m|=1n<<BigInt(x);by[x].push(w)}A.push(m)}
 const full=(1n<<BigInt(h))-1n,pc=x=>{let n=0;for(;x;x&=x-1n)n++;return n},union=W=>W.reduce((m,w)=>m|A[w],0n);
 const baseSpeeds=[Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]],B=baseSpeeds.map(F=>F.map(v=>fold(inv[v]))),canon=W=>{let best=null,stab=0;let code=W.reduce((m,w)=>m|1n<<BigInt(w-1),0n);for(let c=1;c<=h;c++){let b=0n;for(let w of W)b|=1n<<BigInt(fold(c*w)-1);if(best===null||b<best)best=b;if(b===code)stab++}return [String(best),stab]};
 let orbits=new Map(),data=[];
 for(let i=0;i<2;i++){let base=B[i],baseSet=new Set(base);let drows=[];for(let r=0;r<=maxR;r++){let count=0,nodes=0,removals=0,minimal=0,sizes={},near=new Map();
 function choose(rem,start){if(rem.length<r){for(let j=start;j<=13-(r-rem.length);j++)choose([...rem,j],j+1);return}
 removals++;let kept=base.filter((_,j)=>!rem.includes(j)),U=full&~union(kept),avail=Array.from({length:h},(_,i)=>i+1).filter(w=>!baseSet.has(w)),chosen=[];
 function rec(U,banned){nodes++;if(!U){if(chosen.length!==r)return;count++;let W=kept.concat(chosen);if(!W.every(w=>union(W.filter(x=>x!==w))!==full))return;minimal++;let [c,st]=canon(W);near.set(c,st);let old=orbits.get(c);if(!old||old.depth>r)orbits.set(c,{depth:r,st,w:W});return}
 let left=r-chosen.length;if(!left||pc(U)>k*left)return;let best=null;
 for(let x=0;x<h;x++)if(U&(1n<<BigInt(x))){let cand=by[x].filter(w=>!baseSet.has(w)&&!banned.has(w));if(!cand.length)return;if(best===null||cand.length<best.length)best=cand;if(best.length===1)break}
 let bs=new Set(banned);for(let w of best){chosen.push(w);let bb=new Set(bs);bb.add(w);rec(U&~A[w],bb);chosen.pop();bs.add(w)}
 }
 rec(U,new Set())}
 choose([],0);drows.push({r,count,minimal,orbits:near.size,nodes,removals})
 }data.push({base:i?"GW":"AP",cover:union(base)===full,priv:base.map(w=>pc(A[w]&~union(base.filter(x=>x!==w)))),drows})}
 let hist={},raw=0;for(let [_,z] of orbits){hist[z.depth]=(hist[z.depth]??0)+1;raw+=h/z.st}
 let out={p,h,k,data,hist,raw,totalOrbits:orbits.size,witness:[...orbits.values()].find(z=>z.depth===3)?.w};return out
}
for(let p of [307,331,349,397,457,467])console.log(census(p,3))
```

Three archive lenses: [seven-tile covering wall](https://github.com/eliottcassidy2000/math/commit/42dc07e9b4e53eb3cdf3192f9b702845670c3500) initiated the cover problem, [multiplicative quotient wheel cuts](https://github.com/eliottcassidy2000/math/commit/becd20fbae24c5d326194790d3c6e3b1398889f6) distinguishes labels from orbits, and [marked local gap decoder](https://github.com/eliottcassidy2000/each-problem/commit/426585022dc2470e58c61cfeebd848a729a0f4ae) suggests exact interval bounds rather than a sampled center histogram. The [peer's corrected high-cut alias census](https://github.com/eliottcassidy2000/each-problem/commit/5025bce7abab17af50da80b906b0d31cb5695894) similarly keeps physical labels separate from quotient counts. No conclusion for all improper tuples beyond this radius.
