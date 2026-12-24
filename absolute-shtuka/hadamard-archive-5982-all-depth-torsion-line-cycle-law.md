# S5982 — Scalar depth, discriminant and the complete projective cycle law

Source: [marked ternary cube and Platonic states](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cube_marked_ternary_platonic_local_20261209/README.md). Its Ogg test gives the split/nonsplit projective involution for trace-zero Frobenius at 3. Keep the entire projective line tower and replace this dichotomy by an all-prime, all-depth exact fixed-point law. No absolute shtuka existence or Pollock result is asserted.

## Fixed branches, including wild prime 2

Let A be an invertible 2x2 matrix over Z_p, acting on primitive rank-one direct summands modulo p^k. There are (p+1)p^(k-1) such lines. Define scalar depth s=v_p(gcd(A12,A21,A11-A22)); infinity for scalar A. If s>=k all lines fixed. Otherwise write A=aI+p^s B with B nonscalar mod p and set m=k-s.

**Theorem:** number of fixed lines is p^s times the number of roots mod p^m of f(X)=X²-tr(B)X+det(B). The factor is exactly the cardinality of the forgotten depth-s fiber, not a multiplicity of roots.

Proof: a primitive line invariant under A at depth k is exactly a line invariant under B at depth m. Each line downstairs has p^s lifts. Any nonscalar 2x2 matrix over F_p has a cyclic vector v: if every vector were an eigenvector, testing two independent vectors and their sum forces a common eigenvalue and scalar matrix. Lift v; (v,Bv) is an integral basis by the unit determinant. In these coordinates B=[[0,-det B],[1,tr B]]. An invariant primitive line must have unit second coordinate, because otherwise the second coordinate of its image is a unit. Normalize to (z,1). Invariance reads z(z+tr B)=-det B, equivalently f(z+tr B)=0. This proof does not require B invertible.

For odd p the root count is the square-root count for Delta=(tr B)^2-4det B, as 2 is a unit. Define R_p(D,m) as:
* If v_p(D)>=m, R=p^floor(m/2).
* If v_p(D)<m is odd, R=0.
* If v_p(D)=2j<m, R=p^j times the number of square roots of D/p^(2j) mod p^(m-2j). For odd p this unit root count is 2 for a quadratic residue and 0 otherwise.

For p=2:
* tr B odd: f has two simple roots mod2 if det B even, none if det B odd; the count stays 2 or 0 at every depth.
* tr B even: complete the square without dividing the variable by 2: f(X)=(X-tr B/2)^2-D with D=(tr B/2)^2-det B. Use R_2(D,m) with the same valuation cases. For a unit and residual exponent e, the numbers are 1 (e=1), 2 if 1 mod4 (e=2), 4 if 1 mod8 (e>=3), and 0 otherwise. The last statement follows from the two odd roots mod4, the four mod8, and pairing each root with its translate by 2^(e-1): of each pair exactly one lifts to two roots at the next level, for e>=3.

Thus ramification is read by actual branch loss, not a scalar Legendre symbol. For example discriminant valuation one gives one root at depth1 and none at depth2, while scalar depth s adds p^s multiplicity only after the reduction.

## Every cycle length follows from one recurrence

Set U_0=0,U_1=1,U_(r+1)=tr(A) U_r-det(A) U_(r-1). Cayley–Hamilton gives

    A^r=U_r A-det(A)U_(r-1) I.

Unless U_r=0, scalar depth of A^r is s+v_p(U_r). Away from that scalar regime, normalized nonscalar part of A^r is a unit times B plus a scalar, with exactly the same invariant lines as B at the reduced depth. Hence the entire fixed-point sequence of the action is determined by s, p-adic valuations of U_r, and the root count of just the original B. Number of cycles of length r is

    (1/r) sum_(d|r) mu(r/d) Fix(A^d).

No eigenvalue splitting is required at a bad prime. This formula works even if A is not diagonalizable over Q_p.

For explicit unramified clocks: if A is mod-p nonscalar split with distinct eigenvalues, diagonalize over Z_p. If unit eigenvalue ratio rho has order L_m modulo p^m, the two exact eigenlines are fixed; both near-eigenline shells at valuation j (1<=j<k) have (p-1)p^(k-j-1) vertices each, and period L_(k-j). The central shell where both coordinates are units has (p-1)p^(k-1) vertices and period L_k. For a nonsplit regular reduction there are no invariant lines at any non-scalar depth, so all cycles have length equal to the projective order of A modulo p^k. The source trace-zero Frobenius dichotomy is precisely the L=2 example.

## Golden matrix: three exact tower geometries at 2,3,5

Take Q=[[1,1],[1,0]], so U_r is the Fibonacci number F_r and discriminant is 5. Direct powers:
* Q³=2Q+I, Q⁶=8Q+5I.
* Q⁴=3Q+2I.
* Q⁵=5Q+3I.

If A^r=uI+p^s C with u a unit and C nonscalar mod p, for odd p and s>=1 raising to p increases scalar depth by exactly one. For p=2 the same holds when s>=2. Proof: binomial expansion, the first nonscalar term has depth s+1 and the higher terms vanish mod p^(s+2); a power coprime to p retains depth s. For Q respectively the initial projective orders mod2,3,5 are 3,4,5, as follows either from the displayed powers and their prime-factor proper divisors or checking the corresponding lower powers. At 2 the first square is exceptional (s jumps 1->3); at 3 and 5 the generic law applies.

**At p=2** no nonscalar power has a fixed line, since Q's characteristic polynomial has odd trace and odd determinant. Every cycle length equals the order: one 3-cycle at depth1, one 6-cycle at depth2, and exactly two cycles of length 3*2^(k-2) at every depth k>=3.

**At p=3** discriminant 5 is nonsquare. Exact order 4*3^(k-1) equals the whole line count. Hence one full cycle at every depth: *a genuine cyclic, not merely count-equivalent, four-then-three tree*.

**At p=5** discriminant valuation1. For r not divisible by 5, s_r=0; for 5|r, s_r=v5(r). An A^r with s_r=k-1 fixes precisely 5^(k-1) lines, and one with s_r<k-1 fixes zero (except k=1, where s_r=0=k-1). Thus exactly **two cycles at every k>=1, lengths 5^(k-1) and 5^k, one each**. At level1 there is one fixed projective line and one 5-cycle. At higher levels there is no eigenline, but the former fixed register becomes one growing orbit of length 5^(k-1). Distinct from a permanently missing bit, the branch information is retained in its orbit length.

The p=3 full cycle rotates every child of the four body-diagonal branches in the source; p=5 is ramified rather than a genuine split scalar line. That is the exact algebraic counterpart to prior golden-matrix retention at the bad prime. At p=2 the second exceptional lift produces two equal cycles rather than the unequal p=5 pair. The 3->5 transition is structural here: one cyclic orbit versus a unique pair of unequal orbits, **not** a bound on Fermat primes.

The literal projective cycle census at depths 1..7 was checked at 2,3,5 (all 21 orders). Independently 4,343 invertible matrices mod powers of 2,3,5,7,11 with sizes <=30000 were tested against the fixed-line law by literal projective charts.

## Reusable comparison dictionary

* Source cube root/three children: projective line count 4*3^(k-1) is only half the information; the entire action lifts as a single cycle for Q.
* Prior S5954 signed comparison and S5978 ordered modular returns: the normalized nonscalar part is genuinely retained by every power; the scalar-depth clock is sufficient for fixed points, not a generic matrix product.
* S5981 dyadic power fence: terminal coefficient valuation plus real comparison excluded a whole family. Here the terminal coefficient is Fibonacci U_r, pairing all local branch counts with a global recurrence, including the exceptional 2-adic depth jump.
* Littlewood S255 [all-slice ternary reset](https://github.com/eliottcassidy2000/each-problem/commit/ac33351d5edbe24019a603ab2476d7dab8c692ef) is complementary: its Fourier slices forget initial residues under random position, while this exact projective clock never forgets a physical branch.

Next steps: retain marked projective *orbit incidences* under reduction rather than just cycle lengths. For Q at p=5 the short cycle projects onto itself; the long cycle projects onto the previous long cycle or could cross the seam? A period-divisibility test and cardinalities settle this: the short cycle at depth k+1 has length 5^k, the long one length 5^(k+1). A lower cycle of size 5^(k-1) has only 5^k lifts in all, so the long cycle cannot lie above it. Therefore both cycles map separately to their own type at every height, degree five. This is an exact two-shore gluing law.
