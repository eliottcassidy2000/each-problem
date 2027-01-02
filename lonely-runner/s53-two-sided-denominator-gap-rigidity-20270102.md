# S53: two-sided denominator rigidity and exact residue shadow at twice a prime

Actual source: [mac-mini S53 / HYP-2913](https://github.com/eliottcassidy2000/math/commit/307f3e998edbb3c65d08f441f90c36209ca14f8c). Its signed-unit necessary condition is too weak: at a true extremum one must keep both **oriented** binding classes. This proves a sharper gap bound for its non-covering branch and shows why that bound alone cannot classify physical tight sets.

## 1. Both signs, not a signed quotient

Let n>=3, V be positive integral speeds, M(V)=max_t min_v ||vt||. Suppose M(V)<=1/n and no v is divisible by n. For each unit a mod n, t=a/n has all distances >=1/n, so it is a true maximizing time with equality. Let r=a^{-1} mod n. The active speeds are precisely those congruent to +r or -r. If only +r is represented, all active distances increase strictly when t increases slightly; the other distances have positive slack. If only -r is represented, perturb in the other direction. Either contradicts M<=1/n. Thus every unit residue mod n **individually** occurs, not merely one representative per antipodal unit pair.

This also yields the exact one-sided slopes at a unit time. For sufficiently small s>0:
```
f(a/n+s)=1/n - s max{v : v == -r mod n}
f(a/n-s)=1/n - s max{v : v == +r mod n}.
```
The maximum speeds in those two oriented classes are the physical marks; the residue support cannot recover these slopes.

In addition, for every proper divisor d of n with 1<d<n, some speed must be divisible by d. Otherwise t=1/d has clearance at least 1/d>1/n.

## 2. Exact non-covering shadow at n=2p for odd prime p

Let V have n-1=2p-1 distinct positive speeds, none divisible by 2p. If M(V)<=1/(2p), the units all occur, and the test at t=1/p forces p mod 2p to occur. Hence **all p odd residues occur**. The test at t=1/2 forces at least one nonzero even residue.

Conversely, this literal support condition is exactly equivalent to the following finite test: at every grid time a/(2p) the clearance is <=1/(2p), and at every unit grid time it is a strict two-sided local maximum of height 1/(2p). Indeed, unit a has both binding signs, even a has the p class at zero, and a=p has an even class at zero. The finite test cannot assert the global inequality.

Including the observer's residue 0, the circular gap lengths are therefore only 1 or 2. This proves the source's proposed <=3-gap statement, sharpened to <=2, at unit-denominator maxima for n=14 **under its non-covering hypothesis**. It uses no classical Steinhaus theorem and does not prove that a genuine tight set must have such a maximizing time.

There are exactly 2^(p-1)-1 possible qualifying supports, having every odd residue and any nonempty selection of the p-1 nonzero evens. Exactly one support has only one distinct gap length; the others have two. If e evens occur, the number of residue multisets over that support with exactly 2p-1 speeds is binom(2p-2,p-1-e), by distributing the remaining p-1-e extra speeds among its p+e occupied classes. Thus the total number of residue multisets is
```
binom(3p-3,p-1) - binom(2p-2,p-1).
```
For p=7, there are 63 supports, 1 with gap spectrum {1}, 62 with {1,2}; 17,640 multisets, not just AP and GW.

## 3. The shadow is not a global classifier

In fact EVERY one of those residue multisets admits arbitrarily high physical realizations with strict global clearance well above 1/(2p): take a prime q<2p coprime to 2p (q=3 for p>=5, q=5 for p=3), and assign every actual speed v congruent to 1 mod q as well as its prescribed residue mod 2p. CRT and disjoint large shifts make them positive and distinct, and t=1/q gives clearance 1/q. Thus even the *oriented* grid test and the sharp two-gap spectrum together cannot imply global tightness. The source's inference from finite residue configurations to two physical families is invalid without additional global tests.

The general-n analogue cannot even force three gaps from these local conditions. At n=18, the marked support including observer is {0,1,2,5,6,7,9,11,13,17}. All units occur, and 6 and 9 handle every proper divisor d>1. All unit grid times are two-sided maxima, all other grid times have a zero, yet the circular gap spectrum is {1,2,3,4}. Repeat nonzero residues by distinct lifts to reach 17 actual speeds. This is a grid-test counterexample, not a genuine tight-set counterexample.

## Replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const choose=(n,k)=>{let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};
let p=7,n=2*p,counts={},multi=0n;
for(let m=0;m<(1<<(n-1));m++){
 let S=[];for(let r=1;r<n;r++)if(m>>(r-1)&1)S.push(r);
 let ok=true;
 for(let a=1;a<n;a++){
  let R=S.map(v=>v*a%n);
  if(gcd(a,n)===1){if(!R.includes(1)||!R.includes(n-1)){ok=false;break}}
  else if(!R.includes(0)){ok=false;break}
 }
 if(!ok)continue;
 let C=[0,...S,n],G=new Set(C.slice(1).map((v,i)=>v-C[i]));
 counts[G.size]=(counts[G.size]||0)+1;
 multi+=choose(n-2,n-1-S.length);
}
if(JSON.stringify(counts)!=='{"1":1,"2":62}'||multi!==17640n)throw Error("census");
```
8,192 residue supports tested. (The empty support cannot pass.) No unrestricted LRC claim. The next register is cross-denominator transport, not another count of distinct gaps.
