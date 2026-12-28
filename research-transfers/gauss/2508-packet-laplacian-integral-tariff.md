# Transfer 2508 — finite packet Laplacian: coercivity and integral correction group

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49503, pinned code above. The symmetric off-diagonal weights 0,1,8 and negative balancing loops form -L, the weighted graph Laplacian. In vertex order 0,2,3,4,5,6,
```
4   0  -1  -1  -1  -1
0  25  -8  -8  -8  -1
-1 -8  18  -8  -1   0
-1 -8  -8  25   0  -8
-1 -8  -1   0  18  -8
-1 -1   0  -8  -8  18
```
For every real vector x, x^T Lx=Σ_{a<b} w_ab(x_a−x_b)^2. Since w≥1 on the octahedral support, compare to unweighted K_{2,2,2}, whose Laplacian eigenvalues are 0,4 (three times),6 (twice): constants, antisymmetries inside opposite pairs, and constant-on-pair mean-zero modes respectively. Thus on sum-zero vectors x^TLx≥4||x||². In particular zero is simple, and an arbitrary zero-sum divergence d has a unique mean-zero potential solving Lx=d with ||x||≤||d||/4 and energy ≤||d||²/4. Nonzero total divergence is not a graph gradient and must be retained separately.

The exact characteristic polynomial is
λ(λ^5−108λ^4+4323λ^3−78478λ²+623480λ−1602882).
Delete row and column 0: determinant 267147=9·29683. Determinantal divisors of this reduced 5×5 matrix are 1,1,1,1,267147, so the integral critical group is cyclic of order267147. For integrally named demands whose total is zero, an integral potential exists iff their image in this cyclic quotient vanishes; real coercivity alone cannot certify it. Replay by enumerating all k-row and k-column subsets and taking the gcd of their signed k×k Leibniz determinants (k=1,…,5); characteristic coefficients by signed sums of principal minors of full L. This is the *weighted* Smith correction; the unweighted octahedron alone does not read it.

Separate from the oriented Laplacian, one may ask to remove a real lifted incidence defect while leaving all loop values unchanged. Let B be the unsigned vertex-edge incidence of the nonzero support (one at each endpoint). Then BB^T=4I+A_oct has eigenvalues 8,4,2 on constants, antipodal differences and pair-constant mean-zero respectively. Therefore the minimum Euclidean adjustment to edge values with Be=−d is e=−B^T(BB^T)^−1d. The actual squared cost equals ||P0d||²/8+||Pdiff d||²/4+||Ppair d||²/2, and integer corrections exist iff Σd is even: every column has even sum; paths give e_i±e_j, an odd cycle gives 2e_i, and connectedness then yields the full even-sum lattice. This is a projection/repair tariff for a given defect, not a proof that the actual lifted reciprocal sums remain balanced.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0658045d4de9241aab797848a1dc5dbc342a9d65 — spectral forbidden two-value theorem: distinct eigenvalues encode more than a degree sum
- https://github.com/eliottcassidy2000/math/commit/ecb0eaba706a4d3fb47271d471b71e2516304126 — exact Groebner finite-span certificates: finite algebraic closure is useful but distinct from the unrestricted conjecture
- https://github.com/eliottcassidy2000/math/commit/e89b29abc1411a30787972c849f9e14a3b1bfbcd — superseded solve record: carefully isolate the finite statement actually closed
