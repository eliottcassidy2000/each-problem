# Late-debt tensor scales: half the bank suffices, and the logarithmic loss is sharp under monotone receipts

Source [S5929 Catalan tensor fidelity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tensor_fidelity_late_debt_grh_20261208/README.md) and [Vitali late-transport atlas](https://github.com/eliottcassidy2000/math/blob/7ab8cfe07846483df74bc8da9606c92d324bab57/05-knowledge/results/grh_vitali_late_transport_atlas_20261208/README.md). The earlier [aligned single-clock prime area](https://github.com/eliottcassidy2000/each-problem/commit/f5bcb1a74548137b25f56817ca81b3b453a91492) exploits actual knot labels. The chronological neighbor [ternary anchor bucket](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_anchor_bucket_tetrahedron_20261208/README.md) keeps the relative orientation bit instead of multiplying marginal totals. Here too the temporal mark is retained: cumulative actual receipts are monotone. Peer Cauchy's [S19 height-conditioned witness law](https://github.com/eliottcassidy2000/each-problem/commit/047209bbc3cd3870df3b8509c2f3639c39798c76) separates an aggregate certificate from its physical address distribution.

Let v(t)=ct for fixed c>0, a(t)>=0 nondecreasing, d=(v−a)_+, w=v+min(a,v), and y=(d/w)^2. Define A_k(Z)=∫_[Z,2Z] w[1−(1−y)^k] dt and D(Z)=∫d dt. The archived target D≪Z^(3/2+ε) for every ε>0 is equivalent to GRH for its specified admissible prime-weight family. Our results are deterministic and add no prime estimates.

## 1. The upper half of the degree band is enough

**Theorem.** Suppose the source's estimate A_k(Z)≪_ε sqrt(k) Z^(3/2+ε) for all bands holds only for dyadic k in [sqrt(Z),2Z]. Then D(Z)≪_ε Z^(3/2+ε) for every ε>0; hence this reduced bank is equivalent to the same GRH criterion in that family. The discarded lower half of the dyadic degrees follows from monotone receipts, not from a new estimate on primes. The number of required dyadic levels drops from log2 Z+O(1) to (1/2)log2 Z+O(1).

Proof, first recover an absolute-height bound from one lowest-degree read. For V=d(t)>0, nondecreasing a implies d(u)>= V−c(t−u) for u<=t. In particular on [t−V/(2c),t] one has d>=V/2. Since V<=ct, this interval lies in [t/2,t]. Throughout, ct/2<=w<=2ct. Select the smallest dyadic k0>=sqrt(t/2). If V>=t^(3/4), then k0 y on this interval is bounded below by a positive constant depending only on c. Thus A_k0(t/2)>=C_c t V. The assumed estimate A_k0≪ t^(7/4+ε) forces V≪ t^(3/4+ε). The same upper bound trivially covers V<t^(3/4). This holds pointwise, including near band endpoints because the backward interval was taken in the *previous* band.

Now take k0 the smallest dyadic >=sqrt Z; for t in [Z,2Z], the pointwise bound gives k0 y(t)≪_ε Z^(2ε). For any lower degree k<k0,
```
1−(1−y)^k <= k y,
1−(1−y)^k0 >= (1−e^(−1)) min(1,k0 y).
```
Consequently A_k <= C (k/k0)(1+sup k0 y) A_k0 ≪_ε sqrt(k) Z^(3/2+3ε), using k/k0 times sqrt(k0)<=sqrt(k). Since the input estimates hold for every ε, renormalize ε. The source's dyadic Catalan summation recovers D, absorbing its O(log Z) factor. Conversely D implies every A_k bound by the source's elementary inequality. No low-degree tests need be supplied separately.

A sharper reading using k approximately (t/V)^2 in the allowed full bank gives V²≪ t^(3/2+ε) (when V>=sqrt t); this also follows from D and the backward triangle. The exponent 3/4 for pointwise debt is sharp for arbitrary monotone receipts, as below. In particular the transport budget alone cannot yield the GRH pointwise error of size sqrt(t) without prime-specific input.

## 2. Even monitoring every degree cannot remove the logarithmic loss

We construct explicit nondecreasing receipts, balanced at both ends of the band, with
```
A_k(Z) <= C sqrt(k) Z^(3/2)       for EVERY k>=1,
D(Z) >= c0 Z^(3/2) log Z.
```
The monotonicity and exact boundary balance do not save an O(log Z) loss in aggregating the source's pointwise-in-degree tests.

Set c=1 (a constant scaling gives any c), Z=2^(4J) for J>=4, B=Z^(3/2), b=B/16. For i=0,...,J−3 set V_i=2^(2J+i), L_i=b/V_i. The intervals fit: sum L_i<=2b/sqrt Z=Z/8, and L_i>=4 V_i. Inside [Z,2Z], place disjoint successive blocks of lengths L_i. On block i start with d=0, ramp at slope one to V_i over V_i units of time, remain at V_i for the rest, and drop instantaneously to zero as the block ends. Outside the blocks set d=0. Define actual receipts a(t)=t−d(t), including a(t)=t outside the whole band. This is nonnegative and nondecreasing (slope zero on ramps, one on plateaus, with positive jumps at block ends); it matches expected receipts at both endpoints. Its area in each block is V_i L_i−V_i²/2 >= b/2, yielding D>=b(J−2)/2.

For tensor loss, w<=4Z and y<=V_i²/Z² in block i. Therefore
```
A_k <= 4 Z sum_i L_i min(1,kV_i²/Z²)
    = 4 b sum_i min(Z/V_i,k V_i/Z)
    <= 16 b sqrt(k).
```
Indeed for each i use ratio u_i=V_i sqrt(k)/Z; they are successive powers of two times a common constant, and the two geometric sums of min(1/u_i,u_i) total <=4. This covers even degrees beyond the source cutoff, not just its dyadic bank.

The maximum V_(J−3)=Z^(3/4)/8. Thus the pointwise exponent cannot improve in this class. If integer step receipts are preferred, replace a by floor(a), increasing debt by at most one; monotonicity remains, endpoints at integral Z,2Z remain equal, and using (V+1)^2<=2V^2+2, the extra unit-debt proxy contributes O(min(k,Z²)) on the whole band. This is ≤O(Z sqrt(k)) and therefore absorbed by B sqrt(k). The plateau control may also simply be recomputed with V_i+1. This is a deterministic sharpness example, **not** asserted to have the prime-power jumps or logarithmic weights of the arithmetic family. Families on widely separated bands can coexist in a single nondecreasing profile.

The structural obstruction is therefore precise: a Catalan bank certifies the maximum scale-weighted debt, but multiple disjoint time intervals of different debt height can each spend the same area. An arithmetic proof eliminating the logarithmic aggregation would have to couple those intervals, not just tighten an individual tensor bound. For the original ε-loss criterion the logarithm is harmless; this example does not refute GRH or the reduced-bank equivalence.

## Exact replay

```js
for(let J=4;J<=20;J++){
 const Z=2n**BigInt(4*J),B=2n**BigInt(6*J),b=B/16n,blocks=[];
 let L=0n,area2=0n;
 for(let i=0;i<=J-3;i++){let V=2n**BigInt(2*J+i),T=b/V;if(T<2n*V)throw Error("plateau");L+=T;area2+=2n*V*T-V*V;blocks.push([V,T])}
 if(L>Z/8n||area2<b*BigInt(blocks.length))throw Error("area");
 // Exact upper-bound proxy U=4Z sum T min(1,kV²/Z²), denominator Z².
 for(let r=0;r<=8*J;r++){let k=2n**BigInt(r),num=0n;for(let [V,T] of blocks)num+=4n*Z*T*(k*V*V>Z*Z?Z*Z:k*V*V);
  if(num*num>256n*b*b*k*Z**4n)throw Error("tensor proxy");}
}
console.log("17 exact monotone constructions; all dyadic proxy bounds passed");
```
