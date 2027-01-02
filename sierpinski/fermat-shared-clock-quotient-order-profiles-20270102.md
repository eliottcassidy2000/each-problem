# Shared-clock period quotient and exact named Sweep offset chains

2027-01-02. Scoped exact finite-sieve theorem, motivated by the team's shared-W compression and [factor-free smallest-hit order extractor](https://github.com/eliottcassidy2000/each-problem/commit/62b646998e187d888b4a9a5032c028ff9fa637af). This does not settle existence of a prime term for any of the five candidate multipliers.

## 1. The minimal common-clock quotient

Let A be a finite nonempty bank of positive period rays m, N an odd witness modulus. Let
    G=gcd(A), W=lcm(A), T=W/G, x=2^G mod N, y=x^T.
For any p|N prime, set d=ord_p(2), h=ord_p(x)=d/gcd(d,G), r=ord_p(y)=h/gcd(h,T).
Then the exact relative order on each named ray is

    r_m = h/gcd(h,m/G).

In particular every period lift forced by this prime on ray m has minimal base

    m*r_m = G*lcm(m/G,h) = lcm(m,d).

Thus **the complete absolute order of 2 is unnecessary**. All named relative orders are encoded by h; conversely h=lcm_{m in A} r_m, by taking each prime valuation and using gcd(m/G)=1. This is a bijective sufficient register for named effects, even when the absolute orders are different. In particular stripping the common G before factorization is not merely a speed heuristic: it discards information with no effect on ANY ray's exact period lifts.

## 2. Exact quotient-profile compiler, factoring only T

Run a single shared-W chirp for lengths j<=L=max floor(B/m). Retain individual marked block products as in the team's new extractor. Using primary support stripping, place each prime whose relative order is <=L into a disjoint primary block of common order r. A prime missed by this extraction cannot guard any m*j<=B, since m|W and necessarily r|j. The existing literal or packed evaluator is interchangeable.

Within an extracted block R, h/gcd(h,T)=r, so h|Tr. Let q^a exactly divide T. 
* If q divides r, the contribution to h/r at q is already forced to be q^a; no modular gcd query at all.
* If q does not divide r, the unknown contribution to h/r is q^b with 0<=b<=a. For a candidate threshold b,
    gcd(R, x^(Tr/q^(a-b))-1)
contains precisely the primes with exponent <=b. Saturate the gcd to the **entire** primary support of those primes in R, and recurse by binary splitting b. The complement is the other threshold branch. No factoring of R, N, G, or r is required. Iterating over q|T gives exact quotient-order classes h and their full primary support, and the formula above produces every exact new ray base.

A class with h dividing T but not individual m/G gives a false positive for the shared W. The compiler removes all such false positives. Its adaptive threshold queries are bounded by the final number of nonempty support classes times sum_{q^a||T, q not dividing r} ceil(log2(a+1)), since each final class follows at most that many nodes per prime. The output identities are valid regardless of whether N itself is prime or squarefree. In the one-prime threshold-query model a single unknown valuation among a+1 choices has comparison depth at least ceil(log2(a+1)); a midpoint split achieves it.

This refines the absolute-order valuation trie: it needs to factor ONLY the relative clock T=W/G, not Wj. Congruence-profile classes indistinguishable on the actual ray list are merged automatically; the least common multiple formula proves no further merge of distinct h can preserve every named order.

## 3. Actual signed/positive witnesses and exact support replay

Use the team's three actual minimal rays from the 10^48 truncated menu bank for 24737:
    389218776675395393567309591569224729518394347520
    653807984118805620680380933696892763728239964160
    899585119600748293741662565944764441072315412480

The arithmetic below is exact for these named rays as input, not a separate reproof of the peer's full mandatory-cover constraint.
    G=459557640123077382101507859226306375680
    T=2784918572629221457=11*13*61*151*251*349*643*37537.
Their three normalized rays are 846942239,1422689837,1957502261. The factorization of T is certified by elementary trial division.

Test all 280 positive and negative witness exponents 1..140 and -1..-140, using N=k*2^n+1 for n positive and N=k+2^(-n) otherwise. On the raw witness every ray has some common guard. To expose the real differences, strip all primary support whose order divides G, via saturation of gcd(N,2^G-1). Among 275 non-unit residual witnesses, compile all shared-relative orders <=128 and the quotient classes. EXACT tests:
- 126 shared order groups split into 131 quotient-profile classes, only 1,035 modular threshold gcd queries.
- 105,600 actual named ray/index decisions checked against *full primary supports* from direct modular gcds, not just Boolean hits.
- Shared W reported 12,798 hits, exact ray-specific result 9,617: the discrepancy was 3,181 false positive decisions in 37 different residual witnesses.
- Example signed n=-123: on the residual V=303823541893695056663727328064079467, primary support 67 is in the quotient order h=11 class. Its exact relative profile is (1,11,1), while the W observation is r=1. Thus the second ray cannot use that guard except at indices divisible by 11. This is genuinely lost information, even though the third and first rays can use it immediately.

Also independently compare on 996 small odd-modulus/ray banks: 79,800 literal decisions and trial-prime exact quotient orders all agree. Raw actual witness control: 107,520 decisions agree. No prime-existence inference follows. The full shared-W chirp remains valuable as an efficient negative test; the theorem additionally decodes a positive shared-W signal.

## 4. C004 conversation receipt and physical common Sweep clock

Personally read full C004 UTF-16 [24357,34126) of the owner-supplied corpus (whole length 1,147,554, FNV1a d581282c). The text distinguishes periodic phase returns mod2,4,8, simultaneous orthogonal objects, and full state from projections. The quotient h above is a precise order register, not a model of cognition or a derivation of Bott periodicity. It is the mathematically relevant loss/reconstruction distinction.

Personally read [HN §23 Sweep](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/sweep.tex) in full. Its two clock orientations satisfy o'=o+e-f for positive orientation, o'+f'=o+e for negative. Here e denotes the sweep end cut and f/f' refers to the local end cut at departure/arrival. Every actual local clock has exactly one such cut per turn. Fix m actual named crown tracks; take a finite sampled trajectory including all their local end phases and the sweep end. After subtracting the common cumulative sweep increment, each offset decreases by one exactly once in the full turn, and otherwise stays put. Normalize by its initial offset, so the unwrapped vector is the negative of a bit vector recording which named local cuts have been crossed. Include the closing sample with its common drift removed. Mixed orientations may fire at different transitions adjacent to the same phase; use the actual arrival/departure event micro-order.

Consequently **the joint offset tuples along one synchronized physical turn lie on a monotone chain with at most m+1 distinct states**, not all 2^m possible marginal combinations. This is sharp in the abstract clock model with pairwise distinct cuts. The two-track projected chain contains 00 and 11 plus only 10 or only 01 if one cut precedes the other, and just 00,11 if tied. Hence all pair projections recover the total weak order of named crossing events and the entire chain, provided the bank actually has the one-crossing property. Conversely a consistent total preorder of these events reconstructs the unique chain. Enumerated all weak orders of m<=6: 1,3,13,75,541,4683, totaling 5316 distinct chain signatures with no collision. A pair-only claim for arbitrary repeated offset words would be false; the source's one actual local cut per turn is the needed promise. This is a reduction for physical offset trajectories, not arbitrary admissible Track paths or a Rust replay of the entire HN manuscript.

## Replay
```js

const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b;
function pow(a,n,m){let b=1n;a%=m;while(n){if(n&1n)b=b*a%m;a=a*a%m;n>>=1n}return b}
function fac(n){let f=[];for(let q=2n;q*q<=n;q+=q===2n?1n:2n)if(n%q===0n){let e=0;while(n%q===0n){n/=q;e++}f.push([q,e])}if(n>1n)f.push([n,1]);return f}
function sat(N,h){let G=1n;while(true){let d=gcd(N,h);if(d===1n)return G;N/=d;G*=d}}
function compiler(N,rays,L,stats){
 const G=rays.reduce(gcd),W=rays.reduce(lcm),T=W/G,F=fac(T);
 const x=pow(2n,G,N),y=pow(x,T,N);
 // literal relative first-hit bank; the existing named-block chirp can be substituted unchanged
 let R=N,z=1n,bank=[];
 for(let j=1;j<=L&&R>1n;j++){z=z*y%N;let h=gcd(R,(z+N-1n)%N);if(h===1n)continue;let g=sat(R,h);R/=g;bank.push([BigInt(j),g]);stats.groups++}
 let answer=[];
 for(let [r,g] of bank){
  let blocks=[[r,g]];
  for(let [q,w] of F){
   let qa=q**BigInt(w);
   if(r%q===0n){blocks=blocks.map(([d,V])=>[d*qa,V]);stats.skips+=blocks.length;continue}
   let out=[];
   function split(d,V,lo,hi){if(V===1n)return;if(lo===hi){out.push([d*q**BigInt(lo),V]);return}
    let b=Math.floor((lo+hi)/2),exp=T*r/q**BigInt(w-b);
    let h=gcd(V,(pow(x,exp,V)+V-1n)%V),left=sat(V,h);stats.queries++;
    split(d,left,lo,b);split(d,V/left,b+1,hi)
   }
   for(let [d,V] of blocks)split(d,V,0,w);
   blocks=out;
  }
  answer.push(...blocks)
 }
 let actual=answer.map(([d,V])=>[d,V,rays.map(m=>d/gcd(d,m/G))]);
 // on the prime support the order profile is exact; answer's order labels need not be absolute ord_p 2
 return {G,W,T,F,actual}
}
function verify(N,rays,L,stats){
 let a=compiler(N,rays,L,stats); for(let i=0;i<rays.length;i++){
 let b=pow(2n,rays[i],N),z=1n;for(let j=1;j<=L;j++){z=z*b%N;let h=gcd(N,z+N-1n)>1n;
 let h2=a.actual.some(([d,V,pr])=>BigInt(j)%pr[i]===0n);
 if(h!==h2)throw Error("hit mismatch "+N+" "+j);stats.decisions++}
 }
 return a
}
let stats={groups:0,queries:0,skips:0,decisions:0},seed=123456789;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let n=3n;n<501n;n+=2n)for(let k=0;k<4;k++){let g=BigInt(1+rnd(100)),rays=Array.from({length:2+rnd(4)},()=>g*BigInt(1+rnd(60)));let a=verify(n,rays,40,stats);
 // independently certify the exact profiles of all extracted primary supports by trial primes and literal orders
 for(let [d,V,pr] of a.actual)for(let [p] of fac(V)){let x=pow(2n,a.G,p),v=x,j=1n;while(v!==1n){v=v*x%p;j++;if(j>p)throw Error("order")}
 if(j!==d)throw Error("profile")}
}
console.log(stats);
const rays=["389218776675395393567309591569224729518394347520","653807984118805620680380933696892763728239964160","899585119600748293741662565944764441072315412480"].map(BigInt);
let s={groups:0,queries:0,skips:0,decisions:0},classes=0,positive=0;
for(let n=-140;n<=140;n++)if(n!==0){let V=n>0?24737n*(2n**BigInt(n))+1n:24737n+2n**BigInt(-n);let a=verify(V,rays,128,s);classes+=a.actual.length;if(a.actual.length)positive++}
console.log({actual:s,classes,positive});

const G=rays.reduce(gcd),W=rays.reduce(lcm),T=W/G;if(T!==2784918572629221457n)throw Error("T");
let s2={groups:0,queries:0,skips:0,decisions:0},falseHits=0,sharedHits=0,exactHits=0,strictWitnesses=0,positive2=0,classes2=0;
for(let n=-140;n<=140;n++)if(n!==0){
 let V=n>0?24737n*(2n**BigInt(n))+1n:24737n+2n**BigInt(-n);
 V/=sat(V,gcd(V,pow(2n,G,V)+V-1n));if(V===1n)continue;
 let a=compiler(V,rays,128,s2),x=pow(2n,W,V),z=1n,strict=false;
 classes2+=a.actual.length;if(a.actual.length)positive2++;
 let bs=rays.map(m=>pow(2n,m,V)),zs=bs.map(()=>1n);
 for(let j=1;j<=128;j++){
   z=z*x%V;let h=gcd(V,z+V-1n)>1n;
   for(let i=0;i<rays.length;i++){
    zs[i]=zs[i]*bs[i]%V;let g=sat(V,gcd(V,zs[i]+V-1n));
    let g2=a.actual.filter(([d,v,pr])=>BigInt(j)%pr[i]===0n).reduce((h,[d,v])=>h*v,1n);
    if(g!==g2)throw Error("support");s2.decisions++;if(h)sharedHits++;if(g2!==1n)exactHits++;if(h&&g2===1n){falseHits++;strict=true}
   }
 }
 if(strict)strictWitnesses++;
}
if(JSON.stringify([falseHits,sharedHits,exactHits,strictWitnesses,positive2,classes2,s2.groups,s2.queries,s2.decisions])!==JSON.stringify([3181,12798,9617,37,107,131,126,1035,105600]))throw Error("actual residual receipt");
console.log({falseHits,sharedHits,exactHits,strictWitnesses,positive2,classes2,s2});

```
