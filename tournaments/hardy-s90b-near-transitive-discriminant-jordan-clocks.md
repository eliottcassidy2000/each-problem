# S90b transfer: characteristic-zero simplicity and exact modular Jordan clocks

Dec 29, 2026. Archive transfer 596/5413 index409. [Original S90b](https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa) found p_m(z)=z^m(z²+1)−(z+1)^m for the n=m+2 near-transitive tournament, but its linear Perron estimate is false. The corrected Lambert W and Cauchy bulk, exact mod-six boundary, and [cyclic integral shift cokernel](https://github.com/eliottcassidy2000/each-problem/commit/86741c0c14ce689b0a07b6d3032557d365829047) are already proved; see [Gauss's transfer 673](https://github.com/eliottcassidy2000/each-problem/commit/4af79920084bf81096569bb29ae0359d17d999be). The new result is a discriminant and defective-Jordan-depth theorem in every characteristic.

## 1. The cubic discriminant witness

The polynomial identity
    (z+1) P_m'(z) = z^(m−1) C_m(z) + m P_m(z),
    C_m(z)=2z³+(m+2)z²+m
is exact. Over characteristic different from 2, z=0 and z=−1 are not roots (P_m(0)=−1, P_m(−1)=2(−1)^m), so gcd(P,P')=gcd(P,C) as monic polynomials over any such field. In characteristic zero the cubic C_m is irreducible over Q for EVERY positive integer m. It has only one real root, which lies below −1: C>0 on [−1,∞), and its two extrema at 0 and −(m+2)/3 have positive values. A rational root must be −a/b, gcd(a,b)=1, a>b, b=1 or2 by the rational root theorem. Then
    m=2a²(a−b)/(b(a²+b²)).
For b=1 this equals 2(a−1)−2(a−1)/(a²+1); for b=2 it equals a−2−4(a−2)/(a²+4). In each case the subtracted fraction is strictly between 0 and1. No integer m is possible. Hence C_m is irreducible.

If P_m had any multiple complex root, C_m would divide it over Q. But P_m cannot have a root z<−1: |z|^m(z²+1)>|z+1|^m. Contradiction. Thus **all n eigenvalues are simple in characteristic zero**, without fitting a spectrum. The exact discriminant is the signed cubic resultant
    disc P_m = (−1)^(n(n−1)/2+m+1) Res(P_m,C_m)/2,
since the products of roots and of 1+root are respectively (−1)^(n+1) and 2. This lowers the witness degree from n−1 to 3. The real roots are the unique positive Perron root, and exactly one negative root in (−1/2,0) if m is even (solve ((1−u)/u)^m=1+u² with u=−z); if m is odd there is no negative root in that interval and no other real root by the already established half-plane fence. Simplicity makes the adjacency diagonalizable over C.

A related separation, already implied by the published mod-six boundary theorem: if P_m and P_l (m≠l) share any complex root, t=(z+1)/z is a root of unity, hence Re z=−1/2 and |z²+1|=1. At z=−1/2+iy the latter condition is exactly (y²−3/4)²=0. Thus the only shared modes are the primitive cube roots, both present iff m≡l≡1 mod6. This proves that no other mode persists between two orders.

## 2. Odd-prime repeated roots and exact clock

For p odd, repeated roots are precisely roots of C_m which satisfy t^m=z²+1. If p|m there are none, since C_m=2z²(z+1). When p≥5, multiplicity is at most3. Indeed the derivative identity forces a root of multiplicity r to be a C root of multiplicity r−1 if p does not divide r, or at least r if p divides r. Since deg C=3, r≤4; C cannot have a triple root outside 0 when p≥5 (use C'=2z(3z+m+2)). A triple P-root must be z=−(m+2)/3 and occur only when
    (m+2)^3+27m=0 mod p
and the original P condition holds. This criterion is also sufficient for the triple root: C has a double root, the differential identity and p≥5 give its multiplicity plus one. For example p13,m38,z4 gives a size-three block, and m38+156j does so for all j≥0. Thus the bound is sharp.

For a fixed p, an entirely finite clock classifies all repeated-root patterns. First read m mod p (which fixes the cubic). Each of its roots lies in one of F_p,F_(p²),F_(p³). The admissible t=(z+1)/z has order dividing the corresponding p^r−1. Solve the group equation t^m=z²+1 in that finite cyclic subgroup. Together with the first residue, this is a CRT filter: all patterns are periodic in m with a common period dividing
    p·lcm(p−1,p²−1,p³−1).
This asserts no irreducibility of P_m and does not treat solving discrete logs as a free computation.

## 3. The exact characteristic-three exception

* m≡0 mod3: no repetitions.
* m≡1 mod3: C_m=2(z−1)^3 in F3. z=1 is a root of P iff m≡1 mod6. Write m=3a+1 (a even) and z=1+h. The expansion is
    P=(2+h)[(1+h³)^a−(1−h³)^a]+h³(1+h³)^a.
  The coefficients of h³ and h⁴ are a+1 and 2a modulo3. Thus at these odd m, multiplicity is 4 iff m≡7 mod18, otherwise 3.
* m≡2 mod3: C/2=z³+2z²+1 is irreducible over F3 (check its three possible roots). Let z be a root in F27, so z³=z²+2. Then t=1+z+2z² has t²=2+z+z², t^5=1+z², t^13=2, t^26=1, by multiplication with that cubic reduction. Therefore its order is exactly26 and the P condition is m≡5 mod26. Combining the required m≡2 mod3 gives m≡5 mod78. In precisely that class the three conjugate roots are each double; in other classes of m≡2 mod3 there are none. Since C is separable, they cannot be triple.

So the full repeated-root schedule in F3 is: one triple or quadruple at m≡1 mod6 (quadruple iff m≡7 mod18); three double roots at m≡5 mod78; simple otherwise. The degree m+2 is the tournament order, not m. The quartic block is already attained at order9, the triple of double blocks at order7.

## 4. Characteristic two and actual Jordan blocks

In F2, P_m=(z+1)^2 z^m−(z+1)^m. At m=1 it is squarefree z³+1. At m=2 it is (z+1)^4. For m≥3 factor (z+1)^2 times R=z^m+(z+1)^(m−2). R has no roots 0 or1. For m odd both exponents odd: a common zero of R and R' would have z/(z+1)=1 by division, impossible. Thus R squarefree. For m even≥4, R is the square of z^(m/2)+(z+1)^((m−2)/2); exponents consecutive so derivative is a single monomial nonvanishing at a root. In this case all eigenvalues have multiplicity two. Hence in F2 for m≥3 odd just z=1 is double, all others simple; for m≥4 even every distinct eigenvalue is double. Maximum block size4 occurs only at the fourth-order board.

These root multiplicities really are Jordan block sizes, in the algebraic closure. For any eigenvalue z in any field, z≠0 (constant term −1). The last row forces x_0=z x_last; from each interior row in reverse order all other x_i are determined by x_last, hence the eigenspace is one-dimensional, as in the earlier integer-shift proof. There is at most one Jordan block at each eigenvalue. In particular the spectrum can become highly nonsemisimple modulo 2 or3 despite being simple over C; no amount of real-valued sorting detects the exact period-78 bad-prime clock.

## 5. Replay and scope

Direct modular polynomial arithmetic for m=1..250 at p=2,3,5,7,11,13,17,19,23,29,31: 2,750 exact checks of gcd(P,P'), gcd(P,C) for odd p, all p2 multiplicities by factoring the squarefree residual, and all p3 multiplicities by literal polynomial division. For p≥5 the sample found triples (p,m,z)=(13,38,4),(13,194,4),(17,143,14),(23,174,18), no longer blocks. The proof holds for every positive m beyond this range.

Three archive lenses: [original binomial spectral computation](https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa), [Cayley operator hierarchy](https://github.com/eliottcassidy2000/math/blob/47269bed86c8db3f25a08f04a8d051ff728c12f4/04-computation/operator_monad_numbers_s90d.py), and [polygon-helix k-nacci clocks](https://github.com/eliottcassidy2000/math/blob/47269bed86c8db3f25a08f04a8d051ff728c12f4/04-computation/polygon_helix_knacci_s90.py). This is a distinct arithmetic source of finite-field clock periods, complementary to [Nemenyi's 11/89 cyclotomic ladder](https://github.com/eliottcassidy2000/each-problem/commit/364676fe8c17c8cd254de02faeec4ee2dc78b868) and the earlier integral cyclic shift result. It does not imply a general Hamilton-spectrum, Collatz or Fermat-prime theorem.
