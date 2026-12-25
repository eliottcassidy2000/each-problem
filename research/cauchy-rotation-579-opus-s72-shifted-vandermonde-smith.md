# Transfer 579 — the whole shifted (2,3)/(10,11) evaluation lattice and its normalized prime precision

Source [Opus S72](https://github.com/eliottcassidy2000/math/commit/742afc7817d84c5148b7c3fc4773c257fe63020e) calls (10,11) a shifted Vandermonde relative to (2,3), recording only divisibility by 8. There is an exact simultaneous integer lattice, including the stronger normalized finite-difference chart. This applies to arbitrary integer polynomials, in particular the nonconstant coefficient vector of the true odd-cycle pack polynomial minus 1.

Let d>0 be even, the nodes 2,3,d+2,d+3. For f∈Z[x] with f(0)=0, define the raw evaluation vector E_d(f)=(f(2),f(3),f(d+2),f(d+3)) and the integral normalized vector N_d(f)=(f(2),f(3),(f(d+2)−f(2))/d,(f(d+3)−f(3))/d). Put g=gcd(3,d), B=(d+2)(d+3)(d²−1). The two image lattices inside Z^4 have Smith invariant lists

    raw:        (1, 2g, 3d/g, d B),
    normalized: (1, 1, 3/g, 2g B).

Higher degrees do not change either lattice: division by the monic polynomial x(x−2)(x−3)(x−d−2)(x−d−3) preserves integer coefficients, the zero constant, and every observation. The remainder has degree at most four. Thus for any odd-cycle packing polynomial, the four reads with known constant determine the polynomial through n≤14; at n=15 formal nonuniqueness first becomes possible. This concerns polynomial identifiability, not realization of the formal kernel by physical tournaments.

For d=8 the two lists are (1,2,24,55440) and (1,1,3,13860). Normalizing two exact differences removes a factor d²=64 from the index, not merely a pair of independent scalar congruences. The maximal 2-adic Smith exponents drop from four to two.

## Raw lattice proof

The matrix is V=(a_i^j) with j=1,..,4. Determinantal divisor of rank k is exactly the gcd over k-subsets of nodes of product of their values times their pairwise Vandermonde. Indeed every minor on those rows is divisible by that product (factor each row's node, then the alternating polynomial is divisible by each Vandermonde factor in Z[a_i]); the first k columns attain it exactly.

The rank-one divisor is 1 since 2,3 occur. All rank-two minors are even because any odd-odd pair has even difference and any other pair contains an even node. The pair (2,3) gives 6. If d=0 mod3 all present nodes are 0 or 2 mod3 so every rank-two determinant carries 3; else the pair (2,d+3) for d=1 mod3 or (2,d+2) for d=2 mod3 is nonzero mod3. Thus the second divisor is 2g.

The four rank-three basic minors are

    6d(d+2)(d−1),   6d(d+3)(d+1),
    2d(d+2)(d+3)(d+1),  3d(d+2)(d+3)(d−1).

All are multiples of 6d; the third contains the needed factor of three in one of three consecutive residues and the fourth contains the needed even value. The first two divided by 6d are coprime: every cross gcd between {d+2,d−1} and {d+3,d+1} is one (differences 1,1,4,2; the differences of even size compare odd numbers). Therefore the third divisor is exactly 6d.

The full determinant is 6d² B. Divide consecutive determinantal divisors to get the raw list.

## Normalized lattice proof

Use the monic Newton basis x, x(x−2), x(x−2)(x−3), x(x−2)(x−3)(x−d−2), an integral unimodular change from monomials with zero constant. Write A=(d+2)(d−1) and C=(d+3)(d+1). Rows of N are

    [[2,0,0,0],
     [3,3,0,0],
     [1,d+2,A,0],
     [1,d+4,C,C]].

Use the third row pivot 1 and clear its column and row. The three-row remaining matrix is

    [[−2(d+2),−2A,0],
     [−3(d+1),−3A,0],
     [2,3d+5,C]].

The entries have gcd one since 2 and 3d+5 are coprime. Its two-row minors include 6A, −2(d+2)(d+7), and C times the four top-left entries (−2(d+2),−2A,−3(d+1),−3A). The gcd of those four entries is 3 when d≡1 mod3 and 1 otherwise: gcd(2(d+2),3(d+1)) is 1 or 3 since d+1 odd, and the A entries preserve that factor. Also gcd(A,C)=1 by the same adjacent-gcd argument in the raw case. Hence the gcd of all two-row minors divides 6A and C times 1 or 3; since C odd it can only be 1 or 3, with no larger power of three (when d≡1, C is prime to 3; otherwise A is prime to 3). For d≡0 mod3 the explicit minor −2(d+2)(d+7) is nonzero mod3. For d≡1 top rows both vanish mod3. For d≡2 the top second row vanishes, C=0 mod3, and the remaining first-two-column minor vanishes since d+7=0 mod3. Therefore the gcd is 3/g.

The normalized determinant is the raw determinant divided by d², hence 6B. Restoring the unit pivot yields the asserted list. For d=2^r, r≥2, the strongest raw dyadic precision penalty is r+1 bits (v2(d B)), versus two bits for the normalized chart (v2(2g B)). The other nontrivial dyadic raw valuations are 1 and r, while the normalized chart has none except the final two. This is exact integral loss under arbitrary read errors in the Smith frames, not a noise guarantee for physical tournament counts.

## Archive connections and checks

- [Thin Pascal dual for missing-phase Smith factors](https://github.com/eliottcassidy2000/math/commit/e3ecbe570a521e05cbbeb1eea5d08ecb1aa564e1) asks which small complementary bank recovers the full exponent vector. Here four marked shifted nodes give a closed determinantal-divisor chart rather than just its largest factor.
- [Prime-power residue-tree Smith bits](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) keeps when a pair splits. The two shifts by d are the exact equal-residue collisions; divided differences remove their contribution before the final lattice read.
- [Multiline tensor-junk confluent Vandermonde](https://github.com/eliottcassidy2000/math/commit/657c743d53817a091809b5c7b9273e14326203d3) separates a multiple-direction jet condition from a count of points. Here normalized rows converge conceptually to derivative probes as nodes collide modulo a prime, while still retaining the actual integer error.
- Peer [divisorial alias-energy transform](https://github.com/eliottcassidy2000/each-problem/commit/9e53853bc3f042096e7d5252971b24f17cb44600) uses reversible arithmetic transforms to separate exact marked residue energies from their average. This four-node bank similarly distinguishes unnormalized sampling from recovering the actual divided differences.

Replay: for even d=2,...,40 and powers of two through 4096 construct the raw and normalized monomial matrices; enumerate all square minors and take gcds by degree. All 27 distinct d values pass in both charts (54 exact full Smith checks). (All-order formulas follow from proof; the finite checks are controls.) The historical description “2 and −1 are Galois conjugate” is not a field automorphism statement, since rational numbers are fixed by field automorphisms. Nothing in this polynomial observer proves H≥|Pf| or a universal spectral or Gilbreath theorem.
