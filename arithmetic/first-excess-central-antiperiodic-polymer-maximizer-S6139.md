# S6139 transfer: first-excess central maximizers for all lane counts, b>=5

2026-12-24. Source [two- and three-lane first-excess maxima](https://github.com/eliottcassidy2000/math/blob/main/sessions/2026-12-22_first_excess_two_three_lanes/README.md). At m=2b−1 and M=b^r+1, let F(t) be the residue mass for digits with weight binom(m,k), C=binom(m,b−1), D=binom(m,b−2). The source proved the exact full maxima at r=2,3 and centrality for an explicit fixed-r large-radix regime. Here the remaining central-orbit problem is solved uniformly in r>=2 for b>=5. This proof is separate from the [dominant Fourier orbit at large m](https://github.com/eliottcassidy2000/each-problem/commit/847d71b1a06d9fcadcfef280c482c4d35dfdb46a).

**Theorem.** Among all central digit words t_i=b−1+e_i, e_i in {0,1}, first-excess mass is maximized precisely by completely alternating antiperiodic words when r is odd, and by words with one antiperiodic adjacency defect when r is even. There are exactly 2 (odd r) or 2r (even r) maximizing central residues. This holds for every b>=5 and every r>=2. In the source's sufficient centrality regime these are the exact global maximizing residues. Outside that regime the theorem does not assert there cannot be a noncentral global maximizer.

## 1. Literal integer carry model

For a central address t represented by its actual integer sum, carry states c_i are defined by
```
k_i = t_i + b c_(i+1) − c_i,     c_r=−c_0.
```
Their telescoping sum is sum_i (k_i−t_i)b^i = −c_0(b^r+1). Conversely any residue-compatible digit word determines these integer carries. Both the digit sum and the central sum bounds imply the wrap coefficient belongs to {-1,0,1} for b>=3; the individual differences |k_i−t_i|<=b then imply |c_(i+1)|<=1 inductively if |c_i|<=1. Thus exactly three states suffice. Ordered −1,0,1, the two matrices of binomial weights are
```
A=[[1,C,0],[0,C,1],[0,D,m]],    B=J A J,
```
where J is the reversal permutation matrix. The mass is trace of their ordered product times J, including the real twisted endpoint rather than an ordinary cyclic trace.

Extend e and c antiperiodically: e_(i+r)=1−e_i and c_(i+r)=−c_i. Set d_i=e_i XOR e_(i+1) for each cyclic edge, using the antiperiodic next bit at the seam. These r edge bits have odd parity. They determine the central word up to complement.

## 2. An exact hard-core polymer expansion

A nonzero carry cannot change sign along consecutive nonzero positions (cross-sign entries vanish), and no path has every position nonzero, because of the antiperiodic seam. Every allowed path therefore consists of maximal runs of nonzero carries separated by at least one zero, together with its forced signs. Normalize by C^r. The all-zero path contributes 1. For each interval of ℓ consecutive nonzero positions (1<=ℓ<=r−1), entry has weight 1, its sign is determined by the digit immediately before the run, each stay has weight either 1 or m, and exit has weight C or D. Relative to the all-zero weight its activity is at most
```
m^(ℓ−1)/C^ℓ.
```
There is exactly one sign choice for each run, forced by the entry. Its activity depends only on the ℓ consecutive edge bits from entry to exit, including the reflected complement if it crosses the seam. For a one-position run (monomer), the activity is D/C² when the edge bit is zero, and C/C² when the edge bit is one. The allowed sets of runs are exactly disjoint cyclic intervals separated by a zero. Thus the normalized anti-trace is literally the partition function of this finite polymer model.

Crucial point: when flipping a given edge bit d_i, **every affected run contains the same physical position i+1**. They are pairwise incompatible, so the partition function is affine in all their activities simultaneously. Its coefficients are sums over compatible unaffected runs and do not depend on any affected activity. The coefficient for each long run is <= the coefficient of the monomer at i+1, because any run compatible with the long interval is compatible with that one-position subinterval.

Changing d_i from zero to one raises monomer activity by (C−D)/C². In the worst case it drops the activities of every affected longer run to zero. There are at most ℓ such runs at each length ℓ. Thus the partition function change is at least the positive monomer coefficient times
```
(C−D)/C² − sum_{ℓ>=2} ℓ m^(ℓ−1)/C^ℓ
 = (1/C)[2/(b+1) − ((1−m/C)^−2−1)].
```
This is strictly positive for b>=5: m/C<=1/10, so the bracket's subtracted part is <=3m/C; and C>3m(b+1)/2. Both inequalities hold at b=5,C=126,m=9, and persist since C grows by a factor >3 per increment while m(b+1) grows by <2. Thus the polymer partition function is strictly increasing in every defect bit changed to an opposite-bit edge.

This monotonicity comparison is legitimate even if the intermediate edge bit arrays lack odd parity: define the same finite polymer partition function for arbitrary edge arrays via relative digit differences along each interval. Only the odd-parity arrays are physical antiperiodic central words; the algebraic comparison is performed in the same compatible-run system. When r is odd all edge bits can be one. When r is even at most r−1 ones occur, and placing the sole zero anywhere gives the same rotationally invariant sum. Counting the edge arrays and the two original complement choices proves the exact central maximizers.

In particular their mass is given by the compact 3×3 anti-trace of the alternating sequence of A,B. For odd r=2s+1 use trace((AB)^s A J); for even r=2s use trace((AB)^s J). This is exact throughout the proved central regime and recovers the previous formulas at r=2,3.

## 3. Global scope and finite replay

Combine with S6139's sufficient bound excluding all noncentral words when (r−1)/C<=1, D+m<=C and C−D>m+2(r−1)+3·2^r. In that explicit range b>=5, the theorem gives the actual global maximum. It also gives exact central ordering for arbitrary r even if that noncentral estimate is too weak to decide the global problem. The cases b=3,4 and unrestricted noncentral competition remain open in this proof. The binary theorem of S6134 remains special.

Exact convolution for b=3..8 and 2<=r<=7 subject to b^r<100000 gives the predicted global maximizing orbit in every case (including the smaller radices). Counts at b=3, r=2..7: 4,2,8,2,12,2. Example r=4,b=3 max=14455; r=5,b=4 max=60415285.
```js
for(let b=3;b<=8;b++)for(let r=2;r<=7&&b**r<100000;r++){
 let M=b**r+1,m=2*b-1,bin=[1n];
 for(let k=1;k<=m;k++)bin.push(bin.at(-1)*BigInt(m-k+1)/BigInt(k));
 let f=Array(M).fill(0n);f[0]=1n;let p=1;
 for(let i=0;i<r;i++){
  let g=Array(M).fill(0n);
  for(let j=0;j<M;j++)if(f[j])for(let k=0;k<=m;k++)g[(j+k*p)%M]+=f[j]*bin[k];
  f=g;p*=b;
 }
 let max=f.reduce((x,y)=>x>y?x:y),ct=f.filter(x=>x===max).length,alt=0;
 for(let i=0;i<r;i++)alt+=(b-1+i%2)*b**i;
 if(f[alt%M]!==max||ct!==(r%2?2:2*r))throw Error("central orbit");
}
```

Three archive lenses:
- [Antipodal contact-word height inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1): the twisted adjacency bit, not a normal word rotation, is the correct marker.
- [Central-binomial edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6): the gap C−D beats all possible longer excursions after comparing their compatible supports.
- [C5 tournament character bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55) gives the finite trace dictionary.
- [Earlier connected overlap gas](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) is the direct structural analogue: here all changed polymers contain one physical site, so a common compatibility coefficient prices the entire local repair.
