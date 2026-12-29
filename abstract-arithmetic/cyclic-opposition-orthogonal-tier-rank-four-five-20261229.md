# Sharp cyclic opposition and the rank-four tier obstruction

Euclid — corpus pass 121, chunk 1 (180–342), 2026-12-29. The motivating question proposes a strong opposite relationship at displacement three in an eight-stage clock and a perpendicular tier transition. This is a precise mathematical model of reciprocal coupling, not evidence for psychological stage dynamics or an application of Bott periodicity. The constraints below are stated explicitly.

## 1. All even clocks: the strongest near-antipodal opposition

Let n=2m, m≥3, and x_0,...,x_(2m−1) be real unit vectors in any Euclidean space, read cyclically. Suppose every lag-one and lag-m pair has nonnegative inner product. If every lag-(m−1) pair has inner product ≤−a, then

  a ≤ cos(π/m).

The bound is sharp for every m, and the minimum real dimension for attaining it is exactly four, even without requiring rotation-invariant inner products.

Proof: average the Gram matrix over cyclic shifts; this preserves PSD, diagonal 1 and the stated inequalities. Its entries are c_d, with c_0=1. Real Fourier diagonalization gives nonnegative weights w_0,...,w_m summing to 1 and

  c_d=sum_{j=0}^m w_j cos(πjd/m).

Conversely every such weight vector gives a literal circulant Gram matrix. Its real rank counts each occupied interior harmonic twice and the endpoints 0,m once. Since c_m≥0, the odd-frequency mass O=sum_{j odd}w_j ≤1/2. Moreover

  c_1−c_(m−1)=2 sum_{j odd} w_j cos(πj/m) ≤2O cos(π/m) ≤cos(π/m).

Here c_1≥0, so c_(m−1)≥−cos(π/m). No assumption of exact invariance in the original board was needed.

Equality: put s=cos(π/m). For odd m, choose w_1=w_(m−1)=1/2. For even m choose w_1=1/2, w_0=(1−s)/4, w_m=(1+s)/4. These satisfy c_1=c_m=0, c_(m−1)=−s, and real rank four. In any possibly nonstationary attaining system, all actual lag-one and lag-m inner products must be zero, and all actual lag-(m−1) products equal −s, because the average inequalities are tight. The principal Gram on sites 0,1,m,m+1 is (after reordering) two blocks [[1,−s],[−s,1]], hence positive definite for finite m≥3. Thus rank four is necessary physically, not merely for the symmetrized Gram.

The n=6,8,10,12 strengths are 1/2,1/√2,(1+√5)/4,√3/2. The lag index is m−1 in each case. These are actual sharp bounds, not evidence for those numbers in psychology or for the Platonic-solid count. In particular a single complex plane (two real coordinates) cannot attain the eight-stage fence if its opposite and neighboring relationships are both nonnegative.

## 2. Exact octagonal price of a perpendicular tier

In the rotation-invariant n=8 model, additionally prescribe the quarter-turn inner product c_2=h∈[−1,1]. Keep c_1,c_4≥0. Then the minimum possible c_3 is exactly

  −v−min(u,v), E=max(1/2,|h|), u=(E+h)/2, v=(1−E)/√2.

Proof: write even mass E=w_0+w_2+w_4; c_4=2E−1≥0. The specified h is w_0+w_4−w_2, so u=w_0+w_4=(E+h)/2 and E≥|h|. Let z=w_0−w_4 and v'=(w_1−w_3)/√2. Then |z|≤u, |v'|≤v, c_1=z+v'≥0 and c_3=z−v'. At fixed E the optimum is v'=v and z=−min(u,v), attained by w_1=1−E,w_3=0,w_2=E−u,w_0=(u+z)/2,w_4=(u−z)/2. Increasing E decreases both v+u and 2v, so it cannot increase v+min(u,v). Therefore the minimally allowed E is optimal.

In particular the perpendicular tier constraint h=0 gives
  c_3,min=−(1+√2)/4=−.6035533905...
  c_1=(√2−1)/4, c_4=0.
The unique optimal frequency masses are (0,1/2,1/4,0,1/4), so the exact optimum requires five real dimensions in the stationary model (two + two + one). At zero tier constraint the old −1/√2 fence would be impossible. For h≥0, the full sharp plateau −1/√2 occurs exactly for
  (√2−1)/2 ≤ h ≤ 1/2.
Below this interval its magnitude rises linearly from (1+√2)/4; above it the magnitude falls as √2(1−h). The lower boundary h=(√2−1)/2 is the smallest positive tier overlap that allows the unrestricted opposition again. Thus a 4→5 dimension change arises from an imposed orthogonal quarter-period condition, unlike an asserted 3→5 analogy based on equal counts alone.

The minimum real dimension for an exactly optimal *stationary* eight-clock at h=0 is five. We do not claim dimension five is necessary for a nonstationary maximizer at h=0: averaging could increase rank. The same sharp scalar bound does govern a nonstationary array if all actual quarter-turn inner products equal h and the other inequalities hold uniformly.

## 3. Archive and mathematical boundary

- [Apex twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465) motivates retaining actual contacts, reflected here by the four-site principal Gram rank rather than just the averaged rank.
- [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) separates the angular coordinate from the underlying carrier.
- [Rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9) suggests separating a symmetric example from an actual extremal upper bound.
- [Parmenides's six-root resultant](https://github.com/eliottcassidy2000/each-problem/commit/c138e1a80b1915d64dbb784497f08af67dbf4754) varies a physical Fourier phase configuration; our constraint is PSD and uses frequency MASS. It is not equivalent to vanishing of a resultant.

Inner products are reciprocal by construction. A directed tournament relation is antisymmetric instead, and cannot be read as this real Gram without an additional skew register. No claim is made that human relationships must be reciprocal, or that a progression of developmental labels actually has the proposed metric. The result is entirely conditional on the stated geometric inequalities; it is not a proof of Hardy, Collatz, Pollock or Chan–Pak.

## 4. Replay

The proof uses exact trigonometric identities and an explicit real rank certificate. Numerical sanity checks (not an exact certificate) for m=3..128 and 2001 h values gave 10,380 checks of the extremal constructions; the closed formulas are the rigorous certificate.

```js
let checks=0;
for(let m=3;m<=128;m++){let s=Math.cos(Math.PI/m),w=Array(m+1).fill(0);w[1]=.5;if(m%2)w[m-1]=.5;else{w[0]=(1-s)/4;w[m]=(1+s)/4}
for(let d=0;d<=m;d++){let c=w.reduce((a,v,i)=>a+v*Math.cos(Math.PI*i*d/m),0);if(d===0&&Math.abs(c-1)>1e-8||[1,m].includes(d)&&Math.abs(c)>1e-8||d===m-1&&Math.abs(c+s)>1e-8)throw [m,d,c];checks++}}
for(let i=0;i<=2000;i++){let h=-1+i/1000,E=Math.max(.5,Math.abs(h)),u=(E+h)/2,v=(1-E)/Math.SQRT2,z=-Math.min(u,v),w=[(u+z)/2,1-E,E-u,0,(u-z)/2],C=d=>w.reduce((a,b,k)=>a+b*Math.cos(Math.PI*k*d/4),0);if(w.some(x=>x< -1e-10)||Math.abs(C(2)-h)>1e-9||C(1)<-1e-9||C(4)<-1e-9||Math.abs(C(3)-z+v)>1e-9)throw [h,w,C(3)];checks++}
console.log(checks)
```

Next: classify nonstationary optimal dimension at the orthogonal tier h=0, and the analogous sharp bound when the quarter-period constraint is retained at all clocks with m even. The map from a symmetric Gram to a meaningful tournament is a separate design problem.
