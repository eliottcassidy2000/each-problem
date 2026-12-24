# S228 — cubical cyclotomic decoder for independent carry segments

Source: [codex S228 exact partial-cube scout](https://github.com/eliottcassidy2000/math/commit/c394e024abab9d4088801d9463d8d12cb7dfe0b3); carries HYP-3063, HYP-2999 (Pascal-slope layer before summation), HYP-2998 (representation economy), HYP-3057 (value-origin register). This is an extension of S227's gate-fiber calculation, not a second copy of it.

## Theorem (all sizes)

Let G be a disjoint union of nonempty paths P_l, with multiplicities m_l, and let Gamma(G) be the induced cube graph of independent sets. Write C_G(z) for the polynomial counting geometric coordinate cubes by dimension, including vertices. Then C_G determines the entire multiset of positive segment lengths, without labeling any segment. In particular at fixed total underlying length n there are exactly p(n) distinct cube polynomials of path forests. Merely counting vertices/edges is not the claimed decoder.

Proof. Each cubical face has a fixed-one set A and disjoint free-coordinate set B; A union B must be independent. For independent S, each subset B of S gives one cube of dimension |B|, so C_G(z)=I_G(1+z), where I is the independence polynomial. Even if cubes are defined as graph copies of Q_k, each induced Q_k in a hypercube must vary a fixed set of k distinct coordinates: opposite edges of each 4-cycle flip the same coordinate, and all parallel edges are connected by such squares. Products of disjoint conflict components multiply I.

For P_l set I_0=1, I_1=1+t; I_l=I_{l-1}+t I_{l-2}. For t=-1/(4 cos^2 theta), theta in (0,pi/2), the two recurrence roots are exp(+-i theta)/(2 cos theta). Thus I_l(t)=((exp(i theta)/(2 cos theta))^(l+2)-(exp(-i theta)/(2 cos theta))^(l+2))/(exp(i theta)/(2 cos theta)-exp(-i theta)/(2 cos theta)). Its degree ceil(l/2) and constant term 1 give the factorization
```
I_l(t) = product (1+4 cos^2(pi k/(l+2))*t), 1<=k<(l+2)/2.
```
Organize by reduced denominator d>=3 of k/(l+2). Put
```
A_d(t)=product_{1<=j<d/2, gcd(j,d)=1}(1+(2+zeta_d^j+zeta_d^(-j))*t).
I_l(t)=product_{d|l+2,d>=3} A_d(t).
```
Each A_d is rational and irreducible up to constants: the values 2+zeta+zeta^-1 form precisely one conjugacy orbit of size phi(d)/2; distinct primitive cosines in (0,pi) have distinct values. Coefficients integral by algebraic integrality. Distinct d share no root because cos is injective on (0,pi/2) and reduced fractions are unique. In fact no irreducibility assumption is needed to reconstruct: at the root closest to zero of I_l, the reduced fraction 1/(l+2) identifies the largest segment length.

Let e_d be the exponent of A_d in I_G. Then e_d=sum_{j>=1} m_(jd-2). Recover m_l by finite divisor inversion:
```
m_(d-2)=sum_{j>=1} mu(j)e_(jd), d>=3.
```
Hence the possible irreducible exponent arrays form a free commutative monoid on the actual path-length generators, not the free monoid on all cyclotomic factors. This precisely parallels the peer's KP S28 strong tournament Q-profile monoid: irreducible support must retain multiplicity, and arbitrary exponent arrays need not be realizable. Unlike the tournament case, here the entire generation cone and its integer inverse are explicit.

### Example and exact audit
P_1 gives A_3=1+t, P_2 A_4=1+2t, P_3 A_5=1+3t+t^2, P_4 A_3 A_6=(1+t)(1+3t). P_5 has A_7, and P_6 has A_4 A_8. The numerical 20 at Gamma_5's edges is not the ordered-sector 20: the complete face polynomial is I_5(1+z), not a complete graph invariant of 5 vertices. Distinct partitions through total length 22: 1, 2, 3, 5, 7, 11, 15, 22, 30, 42, 56, 77, 101, 135, 176, 231, 297, 385, 490, 627, 792, 1002. All 4507 partition polynomials independently enumerated and collision-free. Reproducer: generate I by recurrence, recursively enumerate nondecreasing path partitions, multiply I_l, assert unique coefficient tuples at each n. All integer coefficients in this check are exact JS-safe integers.

### Carry and proof interfaces
The divisor inversion is a second, genuinely different decoder from S227's even-gate projection; it recovers segment lengths, not their order, fixed marks or orientation. HYP-2999's row before summation is necessary exactly because summation at t=1 loses the factorization. HYP-2998's sparse representation economy receives a canonical component basis. HYP-3057's value-origin ledger distinguishes ordered simplex sectors from cube faces, which can share scalar counts yet not factor signatures. For LRC14, this is usable when a residual is actually proved to factor into contiguous independent segments, not for arbitrary correlated runners. The eight critical r=7 defect-15 roots remain open; no proof of LRC or A000568 follows merely from this decoder.
