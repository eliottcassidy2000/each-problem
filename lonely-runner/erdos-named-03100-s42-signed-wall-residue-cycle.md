# S42 transfer 818: signed residue-cycle criterion at the 2/25 wall

Source: [kind-pasteur:2026-07-06:S42](https://github.com/eliottcassidy2000/math/commit/3255fd1cf88b391761a00d0e1f522f119d57fef9), logical index 3100 of the reconciled named rotation. Read actual [search code](https://github.com/eliottcassidy2000/math/blob/3255fd1cf88b391761a00d0e1f522f119d57fef9/04-computation/lrc_gauntlet_k1wall_kps_S42.py). S42 reports 35,897 sampled families and no open-gap hit. Its claim that strict subwall families are *exactly* mod-25-non-clearable is not valid: nonclearability is only necessary (and also occurs whenever a speed is divisible by 25). The earlier S41 transfer gave the explicit false-converse control {1,2,3,4,6,7,8,9,11,12,26,31}, with margin 1/5. Here is an independent exact refinement at the closed wall, not a height bound.

## The signed successor criterion

For positive integer speeds V let f(t)=min_{v in V} ||vt||. Let q>=5 be odd, no v divisible by q. On U=(Z/q)^*/{+/-1}, let B be the set of missing unit sign classes of the speeds and D the classes in which BOTH residues occur. Then the following are equivalent:

1. f(t)<=2/q on some neighborhood of every unit point a/q (the neighborhoods may depend on a and V).
2. 2B is a subset of D.

Indeed at a/q, if the class of a^{-1} is present, f(a/q)=1/q, so the strict bound persists on a neighborhood. Otherwise the minimum is at least 2/q. If the class of 2a^{-1} is absent, it is strictly larger. If only one sign of that class occurs, all binding functions have the same strictly nonzero slope (positive at residue 2, negative at residue q-2); continuity and strict slack of the nonbinding functions give a one-sided increase above 2/q. If both signs occur, one of the two binding affine functions decreases on either side, giving a strict local maximum of value 2/q. The nonunit residues cannot equal +/-1 or +/-2 because q is odd. This proves the equivalence.

Thus missing classes form an independent set on the cycles of multiplication by 2, and every missing class has a marked two-sign successor. In particular, at least |U| unit speed occurrences are required: each missing class saves one but forces one extra copy in its distinct successor. If B is empty the unit grid gives only 1/q, not a global upper bound. If a speed is divisible by q, all unit points already have f=0 and this separate branch is not subject to the criterion.

For q=25, the ten classes form one cycle, with representatives 1,2,4,8,9,7,11,3,6,12. Let h=|B|. For M(V)<=2/25, absence of multiples of 25 forces the above independent-set condition. Moreover a multiple of 5 must appear, since otherwise t=1/5 gives f>=1/5. Thus for 12 speeds there are exactly 10 or 11 unit occurrences. If M(V)<2/25 then h=0. If h>0 and the local criterion holds, each missing class produces exactly one reflected pair of unit-grid strict local maxima at height 2/25.

## Exact residue-multiset ledger

Let I_h be the number of independent h-subsets of C10: I_0=1 and I_h=10/(10-h) binom(10-h,h), 1<=h<=5. For a fixed B, give each forced double class the ordinary multiplicity series z^2/(1-z)^2, and each of the remaining 10-2h covered classes (2z-z^2)/(1-z)^2. Their product is

z^10 (2-z)^(10-2h)/(1-z)^(20-2h).

Consequently the numbers of unit multisets of sizes 10 and 11 are respectively I_h 2^(10-2h) and I_h 2^(10-2h)(15-h). The four nonzero multiples of 5 give 10 two-element multisets or 4 one-element multisets, respectively. Therefore the literal number of twelve-residue multisets satisfying the unit-neighborhood condition and the nonzero-multiple-of-5 condition is

I_h 2^(10-2h)(70-4h).

h | 0 | 1 | 2 | 3 | 4 | 5
--|--:|--:|--:|--:|--:|--:
unit size 10 |1024|2560|2240|800|100|2
unit size 11 |15360|35840|29120|9600|1100|20
total |71680|168960|138880|46400|5400|100

Total 431420 residue multisets. Only the 71680 h=0 rows are possible strict subwall cases without a multiple of 25. These are residue multisets, not distinct speed sets, and the condition is exactly local at the unit grid, not sufficient for M<=2/25.

## Reproducible exhaustive check (JavaScript)

```js
let reps=[1,2,4,8,9,7,11,3,6,12], u=Array.from({length:24},(_,i)=>i+1).filter(a=>a%5);
let m10=Array(6).fill(0),m11=Array(6).fill(0),checked=0;
for(let x=0;x<4**10;x++){
 let h=0,k=0,arr=[],s=[];
 for(let j=0;j<10;j++){let a=x>>(2*j)&3;s.push(a);if(!a)h++;
 if(a&1){k++;arr.push(reps[j])}if(a&2){k++;arr.push(25-reps[j])}}
 if(k<10||k>11||h>5)continue;
 let direct=u.every(a=>{let p=false,n=false;for(let v of arr){let r=v*a%25;
 if(r===1||r===24)return true;if(r===2)p=true;if(r===23)n=true}return p&&n});
 let criterion=s.every((a,j)=>a||s[(j+1)%10]===3);
 if(direct!==criterion)throw Error("selector mismatch");checked++;
 if(!direct)continue;
 if(k===10){m10[h]++;m11[h]+=10;} // one duplicate any of the ten occupied literal residues
 else m11[h]++;
}
let totals=m10.map((v,h)=>10*v+4*m11[h]);
if(checked!==352716||totals.join()!=[71680,168960,138880,46400,5400,100].join())throw Error("count");
console.log(checked,m10,m11,totals);
```

## Cross-archive relationships

* [Witness-first band enumeration](https://github.com/eliottcassidy2000/math/commit/8837fd75c00c3e519fce3425bc1ebe2b0bbe545b): a band check is unary; the present independence graph instead lives on missing antipodal unit classes, with literal successor constraints, not arbitrary pairwise speed differences.
* [Named lambda loses arc orientation](https://github.com/eliottcassidy2000/math/commit/62be2508392f457c9ab8eb75c0dbfa6f5f6ba94c): keeping the support alone cannot tell which side of a physical peak increases. Here opposite sign marks are essential, even at fixed residue counts.
* [Partition versus odd-cycle block types](https://github.com/eliottcassidy2000/math/commit/146b7752ecb3b83cd8fbd742ad015d948df1cd93): the relevant independent set has an exact occupancy series with one forced multiplicity per missing site. The argument here uses no claimed Walsh/OCF correspondence.

The recent peer leading-mask selector similarly depends on actual support shape rather than size. This is a local unary-cycle counterpart, not an equivalence between tournaments and LRC. Open: add non-unit grids and other denominators, or local physical inequalities to exclude all non-AP h=0 cards, INCLUDING the separate 25-divisible branch. No unrestricted LRC or gap resolution.
