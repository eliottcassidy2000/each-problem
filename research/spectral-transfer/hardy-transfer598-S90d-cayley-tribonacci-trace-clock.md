# S90d transfer 598: integral Cayley cycle and ramified trace clocks

Source: [opus S90d](https://github.com/eliottcassidy2000/math/commit/217e7fd3aa14b5b4c449f64b063161460c783e8c), full source and output reviewed. Set M=[[1,2,0],[0,0,1],[1,1,0]]; p(X)=X^3-X^2-X-1. M has determinant 1 and satisfies p(M)=0. Write Q(X)=(I+X)/(I-X) where defined.

## Exact operator identities
The relation (I-M)M^2=-(I+M) proves the rational Cayley sequence is **integral**:
M, -M^2, -M^-1, M^-2, M. This is an integral lift, not division in the mod-2 ring. M^3-I has an entry 1. For any odd modulus n>1 the four entries remain distinct (opposite determinant signs distinguish the two sheets, and M^3 != I distinguishes the two entries within each sheet); same for n divisible by 4. Mod 2 exactly three matrices remain: M has order four, and its two even powers M^2 and M^-2 coincide.

For odd n and m=ord_n(M), the four multiplicative orders are m, lcm(2,m/gcd(m,2)), lcm(2,m), m/gcd(m,2) respectively. Indeed det(M)=1 and det(-I)=-1, so -I is not in <M>. The square suborder Z[M^2] has index 2 in Z[M]: using M^4=I+2M+2M^2, its basis is I,M^2,M^4. At odd prime powers it therefore generates the same algebra but modulo 2 loses one coordinate. The characteristic polynomial of -M^2 is X^3+3X^2-X+1 (elementary symmetric sums); no spectral-zeta functional equation follows from determinant 1.

## Exact trace-vs-matrix period
Let T_j=tr(M^j); initial triple (3,1,3) and additive Tribonacci recurrence. For every prime power p^e define P = least period of the scalar sequence modulo p^e and O = matrix order. Then:

* p not 2 or 11: P=O at every e.
* p=2: O=2^(e+1); P=1 for e=1, P=2^e for e>=2.
* p=11: O=110*11^(e-1), P=10*11^(e-1).

**Proof.** The three consecutive traces of M^j test M^j-I through the trace pairing of basis I,M,M^2. Its Gram matrix is [[3,1,3],[1,3,7],[3,7,11]], determinant -44 and Smith diagonal (1,2,22): gcd of all entries 1, gcd of all two-minors 2. The algebra is faithful over every modulus (e1,M e1,M^2 e1 form a unimodular basis). Thus outside the two ramified primes the pairing is invertible; the recurrence turns three equalities into the whole period. Any matrix period is a scalar period.

At p=2, M^4-I has exact matrix valuation 1, M^8-I exact valuation 2, from literal multiplication. M mod2 has order four. For k>=3 put D_k=(M^(2^k)-I)/2^(k-1). Then D_(k+1)=D_k+2^(k-2)D_k^2; its nonzero reduction mod2 stabilizes, and its mod4 reduction stabilizes for k>=4. Direct computation gives tr(D_k M^j) mod4, j=0,1,2, equal to (0,2,2) at k=2 and (0,0,2) at k=3,4. Thus the exact common 2-adic trace valuation at shift 2^k is k for every k>=2. The shift 2 fails mod4 and all T_j are odd. This proves both claimed orders.

At p=11 the polynomial splits as (X-7)^2(X-9). The cyclic matrix has a size-two Jordan block at 7; ord(7)=10 and ord(9)=5. Matrix order at 11 is 110. The scalar sequence is 2*7^j+9^j modulo 11, hence its exact period is 10 (two distinct exponentials are linearly independent). Direct modular multiplication shows v_11(M^110-I)=1. Binomial lifting at the odd prime gives the asserted O. The exact common trace valuations at shifts 10,110,1210 are respectively 1,2,3: the respective trace difference triples modulo 11^3,11^4,11^5 are (440,814,165), (9317,3025,242), (0,121121,134431). For k>=1 put E_k=(M^(110*11^k)-I)/11^(k+1). The binomial expansion gives E_(k+1)=E_k mod121 for k>=1. The shift 1210 has normalized triple divisible by 11 but not by 121, so the valuation continues to grow by exactly one at each subsequent 11-lift. Since P divides O and is a multiple of the mod-11 period 10, this proves P.

For an odd unramified prime, the generic lift law is O(p^e)=O(p)*p^max(0,e-h), h=v_p(M^O(p)-I). If p(X) is irreducible mod p, the order divides p^2+p+1 because the norm of its root equals 1. At unramified primes both trace and matrix detect any exceptional lift depth.

## Finite controls
Exact BigInt matrix multiplication and recurrence/period tests at p=2,3,5,7,11,13,17,19,23,29,31,37,41,43,47 and e=1..6 (90 prime-power controls). Base matrix orders respectively 4,13,31,48,110,168,96,360,553,140,331,469,560,308,46; initial matrix lift valuation 1 in all 15 tested primes. At every listed prime power the period candidates were tested by modular exponentiation of the full matrix and the trace observer; proper prime-factor reductions of the scalar period failed.

## Scope and cross-links
The archived equality H(T)=perm(A) for ordinary adjacency is false: a transitive tournament has one Hamilton order and permanent zero. The odd/even generating function identity is a formal series identity, not a claim that the integers themselves are operators. The archived inference from a Szegő limit to unrestricted Hamilton extremality is not established. Even determinant 1 does not imply zeta(s)=zeta(-s): tr(M)=1 while tr(M^-1)=-1.

The marked-vs-unmarked distinction is a finite algebraic analogue of [S90b Jordan clocks](https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa), [S90c projective Cayley fibers](https://github.com/eliottcassidy2000/math/commit/a9a67d0adba96d0fc41bb4311b81103e37fb8373), and [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). The trace forgets one local bit of clock length at 2 and one factor 11 at 11, across arbitrarily high powers. The two signatures differ only at the discriminant primes. This is an exact marked-observer theorem, not a proof of RH, Chan–Pak, or Collatz. Lagrange's [seam-width theorem](https://github.com/eliottcassidy2000/each-problem/commit/3a09e2b8b424757583430a150275e2410169db8a) provides the parallel: recovering a physical joint register requires the actual rank rather than just its marginals. Here a single literal matrix entry can recover the period missed by the trace at a ramified prime; a uniform smallest choice of entries for all algebraic companion matrices is a natural next test.
