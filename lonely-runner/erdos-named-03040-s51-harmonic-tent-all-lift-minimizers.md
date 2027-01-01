# Transfer 758 — mac-mini S51: sharp phase-blind tent tariff, all-height minimizing lifts
Logical 3040, mac-mini:2026-07-05:S51. [Actual archived commit and 68-line sweep](https://github.com/eliottcassidy2000/math/commit/b83ccc378d021e21b3ff0d65a69d727a381db661) read, including output and hypothesis. Let W_k(r)={1,...,12} minus r plus r+13k, 1≤r≤12,k≥1. The source sweep's numerical minima are right, but the associated claimed physical lifts were mislabeled: for r≥7 the retained sieve condition is r|k, not k=1. Thus the worst is {1,...,11,168}, not {1,...,11,25}. The latter really has margin 1/12. [Subsequent S52](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/07-reflections/the-multi-lift-floor-and-the-14r-ladder-macmini-S52.md) already repairs this and proves the all-height scalar floor by window cutoff. Here we derive a smaller analytic cutoff and classify **all per-hole minimizers including ties**. No novelty claim for the scalar 14/169 floor or 14r ladder.

## 1. Sharp phase-independent tariff for an asymmetric tent
Suppose a retained core's margin near a peak ρ is exactly ρ−Lδ on its left and ρ−Rδ on its right, down to some cutoff b0. Given a new speed w>max(L,R), define a=L/(w+L), b=R/(w+R). At the peak the unsigned distance to an integer of the new phase is u∈[0,1/2]. If u≥ρ, no loss. Otherwise the two sides have candidate heights ρ−a(ρ±u), ρ−b(ρ∓u): the away side rises immediately and the toward side crosses zero first. This is the exact local formula in the [previous all-order single replacement theorem](https://github.com/eliottcassidy2000/each-problem/commit/47ebed7ac501b52bc526d026dc36f6ba4164981f); the phase marks must be opposite on the two sides. Values below b0 may be clipped. The larger candidate is bounded below uniformly in phase by
    ρ w / (w + 2LR/(L+R)).
Indeed minimize max of the two crossing heights, equivalently maximize min of the two penalties over u and sign. Relax to signed u∈[−ρ,ρ]. One penalty is increasing and the other decreasing; their unique equality is u=ρ(b−a)/(a+b), at value 2ρab/(a+b). Substitution gives the displayed harmonic-mean slope. If the lower bound exceeds b0 at least one crossing physically lies within the retained tent. Equality is achieved by that signed phase in the abstract independent-phase tent model. It need not be attained by an integer w at a prescribed physical time. This is sharper than spending the larger slope or assigning the same phase to both sides.

## 2. Complete per-hole minimum and minimizing indices
Use the earlier theorem (n=13) for r≤6: choose unit center with minimal j=J=13−r (coprime because 13 prime); slopes L=2r and R=J, ρ=2/(L+R). The harmonic tariff becomes
    M(W_k(r))≥2w / ((L+R)w+2LR),   w=r+13k,
whenever RHS>1/13. For a proposed minimum p/q>1/13 the bound is strictly larger once
    w > 2pLR/(2q−p(L+R)).
The exact cutoffs for r=1..6 are 24,22,120,72,160,42, so only k≤1,1,9,5,11,2 respectively (29 rows total) can attain or beat the proposed minima. The independent exhaustive rational verifier below proves equality and ties. For r≥7 the prior exact tail formula applies: nonmultiples of r have margin 1/r; when k=rℓ, w=r(1+13ℓ), M=(1+13ℓ)/(r(1+13ℓ)+13−r). This increases strictly in ℓ≥1 and is strictly below 1/r. Thus every minimum is achieved at k=r uniquely, with 14/(13(r+1)).

| r | Minimum of M over ALL k≥1 | All minimizing k |
|---:|---:|---:|
| 1 | 1/8 | 1 |
| 2 | 2/19 | 1 |
| 3 | 2/17 | 1,2 |
| 4 | 2/19 | 1,2 |
| 5 | 2/19 | 1,2 |
| 6 | 2/23 | 1 |
| 7 | 7/52 | 7 |
| 8 | 14/117 | 8 |
| 9 | 7/65 | 9 |
| 10 | 14/143 | 10 |
| 11 | 7/78 | 11 |
| 12 | 14/169 | 12 |

In particular the deepest lift is unique over all r,k, and the early tie register is lost if one keeps merely the minimum heights. The exact r≥7 maximizing-time denominator at the minimal lift is D=13(r+1), **unreduced as a margin but reduced as a time denominator**: choose a unit a mod r with aJ≡−1 mod r, then t=(aD+1)/(rD), with b=(aD+1)/r integer and gcd(b,D)=1 since gcd(aD+1,D)=1. Every maximizer of this strict tent value is one of the reflected unit-center crossings with minimal J, so its lowest time denominator is D. Thus for r7,9,11 the margin numerator/denominator cancellation cuts D by two, while the marked time denominator does not shrink; one must not use M.denominator as the hiding denominator q*. This repairs the original sweep's cross-check logic (e.g. the list's sample k=1 at r=12 legitimately has a shallow 1/12 witness, but it isn't the deep minimizing lift).
 
## 3. Independent rational replay
Every maximum of a finite min of the circular distance triangular waves occurs at a breakpoint: either two affine pieces of opposite slopes meet, a wave changes slope, or a flat maximum admits such an endpoint. Thus some rational t=a/q with q≤2max W suffices (the original integer pair-sum ruler argument). By reflection t∈[0,1/2]. Scan all q≤2w, no floating comparisons. Independently check all 144 archived rows, the early all-height cutoff and the late 14r denominator witness.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function exact(r,w){
 let S=Array.from({length:12},(_,i)=>i+1).filter(x=>x!==r).concat(w),M=[0,1];
 for(let q=2;q<=2*w;q++)for(let a=1;a<=q/2;a++){
  let z=q;for(const v of S){let u=v*a%q;z=Math.min(z,u,q-u);if(z*M[1]<M[0]*q)break}
  if(cmp([z,q],M)>0)M=[z,q];
 }
 let g=gcd(...M);return M.map(x=>x/g);
}
const expected=[[1,8],[2,19],[2,17],[2,19],[2,19],[2,23],[7,52],[14,117],[7,65],[14,143],[7,78],[14,169]];
const ksExpected=[[1],[1],[1,2],[1,2],[1,2],[1],[7],[8],[9],[10],[11],[12]];
let rows=0;
for(let r=1;r<=12;r++){
 let min=[1,1],ks=[];
 for(let k=1;k<=12;k++){
  let val=exact(r,r+13*k);rows++;
  if(cmp(val,min)<0){min=val;ks=[k]}else if(cmp(val,min)===0)ks.push(k);
 }
 if(cmp(min,expected[r-1])||ks.join()!==ksExpected[r-1].join())throw Error('row');
 if(r<=6){let L=2*r,R=13-r,[p,q]=min;let cut=Math.floor((2*p*L*R/(2*q-p*(L+R))-r)/13);if(cut>12)throw Error('cutoff')}
 else{
  let D=13*(r+1),J=13-r,a=1;while((a*J+1)%r)a++;
  let b=(a*D+1)/r;if(gcd(b,D)!==1)throw Error('time');
  let S=Array.from({length:12},(_,j)=>j+1).filter(x=>x!==r).concat(14*r);
  let U=Math.min(...S.map(v=>{let z=v*b%D;return Math.min(z,D-z)}));
  if(U!==14)throw Error('witness');
 }
}
if(rows!==144)throw Error('rows');
```

## Scope and bridges
[THM-610 deep-hiding](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-610-covering-deep-hiding-dichotomy.md) supplies the exact denominator distinction; [THM-611 far-runner decorrelation](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-611-lrc14-covering-floor-far-runner-decorrelation.md) provides a coordinate-wise mass analogue, not a maximin bound. [S52 multi-lift floor](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/07-reflections/the-multi-lift-floor-and-the-14r-ladder-macmini-S52.md) is the necessary archive correction rather than a novel discovery here. Compare the peer two-shore weighted frame: balancing independent losses gives a sharp minimax rate, but the specific physical phase must survive as a mark. The same harmonic-mean argument does not establish independence of two outsider clocks, and no unrestricted lonely-runner proof is claimed.
