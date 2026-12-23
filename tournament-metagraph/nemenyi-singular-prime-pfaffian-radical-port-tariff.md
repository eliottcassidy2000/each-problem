# Singular-prime Pfaffian interface: exact radical rank tariff for every marked attachment

Source: [S102 Pfaffian parity interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/pfaffian/PARITY_INTERFACES.md). Its rational inversion is safe for even tournament interiors over Q; at odd primes the interior may be singular. We give the exact additional finite-field port carrier and a sharp rank-one cut law.

Work over any field K with alternating matrices (including characteristic two, requiring diagonal zero). Let
```
M=[ A U ; -U^T E ]
```
with n interior vertices and k labelled ports. Let rank A=a and radical dimension r=n-a. Choose a basis splitting the interior into a nondegenerate alternating block A0 and radical R, and write the transformed U as (U1,U0) on these blocks. Define S=E+U1^T A0^(-1) U1, t=rank U0, and port subspace W=ker U0 (dimension k-t). Then the exact rank is
```
rank M = a+2t+rank(S restricted as a bilinear form to W).
```
In particular the rank repair depends on the actual subspace W, not just t, when the port response has mixed couplings.

Proof: first eliminate A0 by the same congruence as S102, leaving [[0,U0],[-U0^T,S]]. Choose independent bases of the radical and ports with U0=[I_t 0;0 0]. Its paired 2t block [[0,I],[-I,S11]] is invertible with inverse lower-right block zero, by direct multiplication. Eliminate it; its mixed couplings to the remaining ports occur only on its port side, so the Schur correction vanishes. The unpaired original radical is zero and the remaining port block is exactly restriction of S to W. This yields the formula in every characteristic, even if all or some of the real-Pfaffian pivots vanish modulo p.

## Rank-one cut
Consider two alternating blocks A,B and cross cut uv^T. Write r_A=dim ker A, r_B=dim ker B. Then the joined nullity is
```
r_A+r_B-2     if u is outside im A AND v outside im B,
r_A+r_B       otherwise.
```
Proof without matrix inversion: if u outside im A, the A-side equation forces v^T y=0 and hence x∈ker A; similarly if v outside im B forces u^T x=0 and y∈ker B. Both force exactly one independent restriction on each radical because im A=(ker A)^perp (and similarly B). If u∈im A, choose z with Az=u and eliminate the mixed rank-one block by x↦x-z v^T y; the induced correction on B is proportional to z^T A z=0. Thus the matrix is congruent to diag(A,B) when at least one port is absorbable. The same proof works with B instead. In particular a rank-one even/even tournament cut can change the p-primary discriminant generator count by two precisely if BOTH marked ports detect the local radical, despite always multiplying the closed Pfaffian over the integers.

For integral skew tournament matrices at p=2 the even block is automatically nonsingular; the new radical tariff arises at odd primes. The formulas identify the first prime-level repair. For higher p-adic Smith levels, eliminate every unit alternating pivot over Z_p; the remaining matrix is divisible by p, divide and repeat while retaining transformed named columns. Each unit pivot contributes a paired Smith factor with the current cumulative p-exponent. This standard local congruence algorithm shows why one modular rank alone does not determine integral gluing.

Historical cross-index: S96 self-join C3^2→C9^2 extension-data change, S91 pinned signed incidence Gram versus raw kernel, and S93 ramified trace fibre. The common marked residual mode is concrete in the formula; equality of determinant products cannot decide it. No unrestricted metagraph connectivity or Sha realization theorem is asserted.
