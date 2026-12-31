# Transfer 626 — S30: a two-owner slack lattice for the final marked multiple

## Source and gap
[Actual S30 consolidation](https://github.com/eliottcassidy2000/math/commit/7eb3c5794c782e7b13b8bec460401ed29b8dec5b), and [LRCFarPeelGood.lean, frozen archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCFarPeelGood.lean), read. The actual file includes the later density bridge and quantitative floor (citation conditional), and the bound from pieces. The final finite window is the real issue. Complement [Cauchy's truncated CRT ray](https://github.com/eliottcassidy2000/each-problem/commit/3ce30453153dda6f5e217219692f6ba99fcb9374) by eliminating the unknown multiplier from *both* marked contacts, with an exact denominator-sensitive cap. This is an independent ordinary proof, not a Lean replay.

## The two-owner compiler
Let h=H/d, 0<2H<d, and take one positive-width open safe component with left and right owners u,v, endpoints a=(dk+H)/(du), b=(dl-H)/(dv). Write Delta=d(lu-kv)-H(u+v)>0, so b-a=Delta/(duv). Test whether speed M w, w a positive integer, covers the entire open component by its CLOSED danger set. Necessarily it fits one tooth around integer j, since the teeth have disjoint components and positive intervening gaps. Its endpoints must lie in that same tooth (equality allowed).

Define integer slack marks
A=du j-Mw(dk+H), B=Mw(dl-H)-dv j.
Then |A|<=Hu, |B|<=Hv, and vA+uB=Mw Delta. Let gA=gcd(du,M(dk+H)), gB=gcd(dv,M(dl-H)). Both slacks lie in their respective divisible lattices. In particular define U=gA floor(Hu/gA), V=gB floor(Hv/gB). Every blocker satisfies
w <= floor((vU+uV)/(M Delta)).
This improves the raw width cap floor(2Huv/(M Delta)); if the corrected cap is zero there are no candidate multipliers.

Enumerate ONLY A in {-U,-U+gA,...,U}, B in {-V,-V+gB,...,V}. Retain a pair iff (1) T=vA+uB is a positive multiple of M Delta and (2) du divides A+M w(dk+H) for w=T/(M Delta). Then j=(A+Mw(dk+H))/(du) is an integer, and the second endpoint equation follows exactly from the identity for T. Thus every listed pair is a real block and every block is listed. Distinct retained pairs give distinct w because any particular w has at most one tooth containing the positive-width interval. The candidate bound is (2 floor(Hu/gA)+1)(2 floor(Hv/gB)+1), independent of any imposed multiplier search height. Intersect lists from multiple components, or test the list from just the most economical component against all others. This avoids constructing a potentially enormous common CRT modulus; no uniformly short total core search has been claimed.

For the exact floor h=1/14 and M=14, cancel the common factor 14 in both slacks. If both owners are <14, both marks must vanish, impossible since w Delta>0. This is a two-sided pin even when the unrounded width cap permits a nonzero multiplier. Actual example: u=1, v=12, k=0, l=1; the core {1,12} has the component (1/14,13/168). Delta=1, raw w cap=1, rounded cap=0. No multiple of 14 blocks that component. General h=2/27 and M=14 is covered by the same uncancelled formula, retaining the actual denominators rather than treating that threshold as 1/14.

The method also gives the divisibility filter M Delta | (vA+uB) and hence gcd(u gB,v gA) | M w Delta. This restriction may be imposed before CRT merging; the actual two endpoints, not merely the span, enforce the last integrality test. A fixed known core can be tested exactly even when its wheel has many components. It does not exhaust all unrestricted variable cores.

## Reproducible checks
Independent arithmetic replay at n=3..15, h=1/n, M=n: 3,365 direct tooth comparisons (125 positives). Separate 10,000 deterministic endpoint pairs alternating h=1/14 and 2/27, M=14, gives 11,860 exact direct comparisons, 29 positives, and 27 components with strict improvement in the integer cap. Integers are small enough for exact JS arithmetic in this replay; general implementation uses arbitrary integers.
```js
let seed=132951,checks=0,positive=0,sharpen=0;
const rand=m=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%m;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
for(let s=0;s<10000;s++){
 const d=s%2?27:14,h=s%2?2:1,m=14,u=1+rand(80),v=1+rand(80),k=rand(u),l=1+rand(v);
 const D=d*(l*u-k*v)-h*(u+v);if(D<=0)continue;
 let ga=gcd(d*u,m*(d*k+h)),gb=gcd(d*v,m*(d*l-h));
 let U=Math.floor(h*u/ga)*ga,V=Math.floor(h*v/gb)*gb;
 let stop=Math.floor((v*U+u*V)/(m*D)),cap=Math.floor(2*h*u*v/(m*D));if(stop<cap)sharpen++;
 let seen=new Set;
 for(let A=-U;A<=U;A+=ga)for(let B=-V;B<=V;B+=gb){
  let t=v*A+u*B;if(t<=0||t%(m*D))continue;let w=t/(m*D);
  if((A+m*w*(d*k+h))%(d*u))continue;if(seen.has(w))throw Error("dup");seen.add(w);
 }
 for(let w=1;w<=cap+2;w++){
  let p=m*w*(d*k+h),q=m*w*(d*l-h),j=Math.floor(p/(d*u));
  let direct=[j,j+1].some(z=>Math.abs(d*u*z-p)<=h*u&&Math.abs(q-d*v*z)<=h*v);
  if(direct!==seen.has(w))throw Error("mismatch");checks++;if(direct)positive++;
 }
}
console.log({checks,positive,sharpen})
```

## Connections
[Common endomorphism order of the prime-determinant family](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f): retain the integral lattice, not just the rational clearance. [Anchored spread-AP residual](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4): physically finite residuals require the anchor, not just a finite state label. [Two-and-three Vandermonde extraction, H-lambda fibers](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): two named endpoint reads recover the hidden multiplier exactly. These are structural analogies. The new two-slack theorem prices the final marker in the fixed-core Cprime/LRC search; not an unrestricted LRC theorem.
