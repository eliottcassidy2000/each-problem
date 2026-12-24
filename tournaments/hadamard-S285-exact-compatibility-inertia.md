# S285 extension (Hadamard pass 216): exact all-order inertia of dyadic compatibility curvature

The [S285 attachment theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/tournaments/PROOF.md) finds first negative direction at deletion order n=9, and a sixth-root Fourier resonance. We classify every finite size, including the actual boundary contribution invisible to its infinite-line symbol.

**Theorem.** Let m=n−4≥1. The quadratic coefficient on the transitive-spine real compatibility fiber is the symmetric Toeplitz matrix K_m with diagonals (32,−25,11,−2), zero thereafter. It is nonsingular at every m, and its negative index is

    ν_−(K_m)=max(0, floor((m−2)/3)),
    ν_+(K_m)=m−ν_−(K_m),   ν_0=0.

Thus a new negative direction appears exactly at m=5,8,11,14,... or deletion orders n=9,12,15,18,...; asymptotic 1/3 fraction, but the finite onset is shifted by the two boundary guards. The integer lattice of actual binary attachments remains a singleton on each compatibility fiber, by S285's earlier injective dyadic coordinate. This theorem is a complete **real** curvature classification, not a binary realization theorem or Chan–Pak proof.

## 1. Convert the banded matrix into a second-order Dirichlet problem

Let T_{m+2}=I−A(path on m+2 vertices), with diagonal1 and off-diagonal−1. Let C map coefficient vectors z∈R^m to the coefficients of (1−x)(2−x) Z(x)=(2−3x+x²)Z(x), dimension m+2. On the unit circle the symbol of C is modulus-squared, so direct convolution gives

    Cᵀ T_{m+2} C = K_m.

For a literal check: convolution of (2,−3,1) with its reversal yields diagonals14,−9,2; composing with T gives 32,−25,11,−2. Zero padding accounts exactly for endpoints. This is NOT merely identifying Toeplitz symbols while ignoring finite boundary terms.

The image of C is the space annihilated by evaluations at1 and2. With coordinate indices i=1,...,N−1 where N=m+3, the two covectors are u_i=1 and v_i=2^i (the shifted power convention multiplies the second constraint by2 without changing its kernel). Hence K_m has the inertia of T restricted to {uᵀx=vᵀx=0}. T has eigenvalues 1−2 cos(π j/N), j=1,...,N−1, by the sine basis. Its negative index is #positive integers j<N/3, with exactly one null vector if 3|N.

## 2. Exact inverse constraint Gram for 3∤N

For homogeneous recurrence x_(i+1)=x_i−x_(i−1), use the six-periodic fundamental sequences

    s_i=(0,1,1,0,−1,−1)_(i mod6),
    t_i=(1,0,−1,−1,0,1)_(i mod6).

Dirichlet endpoints are at0 and N. For r=N mod6∈{1,2,4,5}, put A=2^N. Then

    (T^−1 u)_i = −1+t_i + [(1−t_N)/s_N] s_i,
    (T^−1 v)_i = (2/3)[−2^i+t_i+((A−t_N)/s_N)s_i].

The constant and geometric terms are particular solutions, and each boundary value is visibly zero. Let G be the symmetric 2×2 Gram of u,v against T^−1. Summing the displayed six-periodic expressions gives TABLE:

| N mod6 | G11 | G12 | 3G22 |
|---|---:|---:|---:|
|1|−N+1|(−2A+4)/3|−4A(A−2)/3|
|2|−N+3|2|(8A+4)/3|
|4|−N−3|−2A|−4A(A+2)/3|
|5|−N−1|(−4A+2)/3|(−8A+4)/3|

For reproduction, the sums of s and t over a full six block vanish; their sums weighted by 2^i over i=1..6 are −42 and84, respectively. The partial block sums at N mod6 then give the table by a geometric series.

- r=1: G11<0 and 3det G=(4/3)(A−2)[(N−2)A+2]>0. Negative definite.
- r=2: G11<0<G22 (N≥8). Indefinite.
- r=4: 3det G=(4/3)A[(N−6)A+2(N+3)]. At N=4 it is negative, otherwise N≥10 it is positive and G negative definite.
- r=5: 3det G=G12(4A−2N−4)<0. Indefinite.

In every case G is nonsingular. The T-orthogonal direct sum of the constrained space and span(T^−1u,T^−1v) gives the restriction inertia by subtracting the Gram inertia from that of T (Sylvester law of inertia). This accounts for either one or two removed negative directions, not a rank-four undetermined boundary perturbation.

## 3. Singular Dirichlet clock 3|N: keep the actual null direction during gluing

Here s is a null vector of T. At least one constraint covector has nonzero pairing with s, so the constrained space projects injectively to s^⊥; its image there is the codimension-one subspace with covector w orthogonal to s, obtained by taking the linear combination of u,v annihilating s. The free multiple of s is uniquely solved by the other constraint, and contributes zero to the quadratic form. T on s^⊥ is invertible. We prove that the remaining single constraint Gram wᵀ(T|s^⊥)^−1w is strictly negative.

- N=0 mod6: u·s=0 and v·s=−(2/3)(A−1)≠0, take w=u. A solution of Tx=u is x_i=−1+t_i. Its dot product with u is −N<0. Subtracting the component along s does not change this dot product.
- N=3 mod6: u·s=2, v·s=2(A+1)/3. Put a=(A+1)/3, w=v−a u. One Dirichlet solution of Tx=w is x_i=−(2/3)2^i+a+(2/3−a)t_i. Direct sum yields

    9 wᵀx=(4−N)A²−2N A−(N+4)<0

since N≥9 here. To reproduce the sum, Σt_i=−1, Σ2^i t_i=−A/3−4/3, Σ2^i=A−2 and Σ4^i=(A²−4)/3.

Consequently the null direction is entirely spent by the first guard and exactly one negative direction by the second. The constrained matrix is nonsingular also on the resonant clock.

Combining all six residues with the exact number j<N/3 proves the formula. In particular m=1 is the special N=4 case; m=2,3,4 are positive definite; and every block of three beyond m=5 adds one negative direction. No new curvature nullity appears at a sixth-root resonance; the two evaluations resolve it.

## 4. Independent finite controls

Direct fraction-free leading-principal determinant elimination for m=1..75, using only the banded K entries and Sylvester's sign-variation rule, matches the formula, with no zero pivot. First exact determinants and inertia checks:
```json
[
  {
    "m": 1,
    "sign": 1,
    "negative": 0,
    "det": "32"
  },
  {
    "m": 2,
    "sign": 1,
    "negative": 0,
    "det": "399"
  },
  {
    "m": 3,
    "sign": 1,
    "negative": 0,
    "det": "2646"
  },
  {
    "m": 4,
    "sign": 1,
    "negative": 0,
    "det": "8988"
  },
  {
    "m": 5,
    "sign": -1,
    "negative": 1,
    "det": "-286"
  },
  {
    "m": 6,
    "sign": -1,
    "negative": 1,
    "det": "-146661"
  },
  {
    "m": 7,
    "sign": -1,
    "negative": 1,
    "det": "-468992"
  },
  {
    "m": 8,
    "sign": 1,
    "negative": 2,
    "det": "1857765"
  },
  {
    "m": 9,
    "sign": 1,
    "negative": 2,
    "det": "22358700"
  },
  {
    "m": 10,
    "sign": 1,
    "negative": 2,
    "det": "82003740"
  },
  {
    "m": 11,
    "sign": -1,
    "negative": 3,
    "det": "-40052"
  },
  {
    "m": 12,
    "sign": -1,
    "negative": 3,
    "det": "-1312460347"
  },
  {
    "m": 13,
    "sign": -1,
    "negative": 3,
    "det": "-4772462592"
  },
  {
    "m": 14,
    "sign": 1,
    "negative": 4,
    "det": "7634914875"
  },
  {
    "m": 15,
    "sign": 1,
    "negative": 4,
    "det": "137437904898"
  },
  {
    "m": 16,
    "sign": 1,
    "negative": 4,
    "det": "519211960092"
  },
  {
    "m": 17,
    "sign": -1,
    "negative": 5,
    "det": "-3961290"
  },
  {
    "m": 18,
    "sign": -1,
    "negative": 5,
    "det": "-8307430974353"
  },
  {
    "m": 19,
    "sign": -1,
    "negative": 5,
    "det": "-31275020713984"
  },
  {
    "m": 20,
    "sign": 1,
    "negative": 6,
    "det": "31274948944785"
  }
]
```
Replay:
```js
function det(m){
 let a=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>BigInt([32,-25,11,-2][Math.abs(i-j)]||0)));
 let den=1n;for(let k=0;k<m-1;k++){let p=a[k][k];if(!p)throw Error("zero pivot");for(let i=k+1;i<m;i++)for(let j=k+1;j<m;j++)a[i][j]=(a[i][j]*p-a[i][k]*a[k][j])/den;den=p}
 return a[m-1][m-1]
}
let prev=1,neg=0;for(let m=1;m<=75;m++){let d=det(m),s=d>0n?1:d<0n?-1:0;if(!s)throw Error("nullity");if(prev!==s)neg++;prev=s;if(neg!==Math.max(0,Math.floor((m-2)/3)))throw Error("inertia");console.log(m,neg)}
```

## 5. Three archive bridges, each with its own preserved information

- [kind-pasteur:2026-03-22:S20bc](https://github.com/eliottcassidy2000/math/commit/df5ae1208c752eded9348b39ec24dc8c25bf20b1): ternary comparison permits a genuine third outcome, unlike a binary root cut; the real curvature's positive/negative/zero trichotomy therefore must not be mistaken for added binary physical orientations.
- [claude-opus:2026-06-22:S2](https://github.com/eliottcassidy2000/math/commit/4bca50a91195da1cb7d7fff6c949cc130233aa0d): Mordell–Tornheim tail and concentration-extremality route: the old exponential kernel tails vanish exactly under a local convolution, leaving a Dirichlet recurrence and explicit edge correction rather than a numerically truncated spectrum.
- [kind-pasteur:2026-07-20:S128c105](https://github.com/eliottcassidy2000/math/commit/b739430dec8ecd4a4cf042bdd88ff4d1c15169f0): reduced-Jacobian coordinate-invariant lattice: use Sylvester inertia and actual evaluation-kernel congruence, not the apparent sign or root ordering of one representation.
Euler's missing-comparison observation shows a physical cross arc may turn disjoint marks into an interaction. Here two specific boundary covectors turn apparent infinite-line zero modes into a nondegenerate finite form. These are different mechanisms, unified only at the precise level of retaining the interface through the change of representation.

No Chan–Pak conclusion. The compatibility lattice itself remains binary rigid for a transitive deletion; this exact curvature theorem can be used to compare changed backgrounds where physical freedom is present.
