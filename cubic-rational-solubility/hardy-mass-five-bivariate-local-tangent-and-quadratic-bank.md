# Mass-five bivariate bank: exact quadratic closure, six local obstructions, and tangent origin of heights 35,36,56

30 December 2026. Extends the [proved fourth mass rung](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d8c42830a602f92fac830a8d013090ea7131557), Lagrange's bivariate census and Cauchy's three-variable shell. Here degree exactly 3 and degree ≤3 are explicitly separated. This is a partial mass-five cubic census, not a solution of H_3(5) in all arities.

## Exact finite-bank construction

After disposing of zero constant, linear-in-one-variable cases and inactive variables, take exactly two active variables, each occurring at individual degree at least two, coefficient norm S=5, constant C>0. For C=1,2,3 enumerate all nine integer coefficients of the nonconstant monomials in order (x,y,x²,xy,y²,x³,x²y,xy²,y³), with absolute sum 5−C. Reject unless both individual degrees are at least 2. Under each of the eight sign-change/swap combinations choose lexicographically least signed coefficient string. This is a complete group orbit representative; C is invariant.

The counts (raw, canonical) by constant are (2724,436), (432,83), (36,11), totaling 3192 raw, 530 canonical when all degrees≤3 are allowed. Of these 3024 raw and 483 canonical have exact degree3. Height-shell brute-force enumeration through 30 gives 370 positive canonical forms, including 344 exact cubics and 26 quadratics; 160 undecided after the search. The exact cubic counts agree with Lagrange's independent result. No rejection is based solely on a finite search.

## Six exact cubic exclusions modulo 4

For each homogeneous cubic F, every rational projective zero gives a primitive triple modulo4. Normalize the first odd coordinate to 1 by multiplying by its inverse; earlier coordinates are even and the remaining coordinates arbitrary. This tests all primitive triples up to units. Each of the following canonical cubics has no normalized triple satisfying its homogenization modulo4.

| p(x,y) | exclusion |
|---|---|
| 1−x−x³−2y³ | mod4 |
| 1−x+x³−2y³ | mod4 |
| 1−x²−x³−2y³ | mod4 |
| 1+y²−2x³−y³ | mod4 |
| 2−x³−x²y−y³ | mod4 |
| 2−x³−x²y+y³ | mod4 |

They account for 48 signed forms. The tested local moduli 2^6,3^4,5^3,7²,11²,13²,17²,19² gave no additional no-point certificates in this limited scan. This is not a claim of local solubility elsewhere.

## Complete degree-two subbank

There are 47 quadratic canonical forms (168 raw) in the 530 total forms. Exactly 26 canonical (97 raw) have an affine zero by height4. Every other form is excluded as follows. For a quadratic the homogenizer degree is TWO, not three; the extra Z-factor in cubic homogenization would create a false infinity solution. For each prime-power modulus in the table use the first unit coordinate normalization as above, now requiring earlier coordinates divisible by that prime.

| Canonical quadratic | exact exclusion |
|---|---|
| 1−x−y−x²−y² | mod 4 |
| 1−x−y+x²+y² | mod 4 |
| 1−x−x²−xy+y² | mod 4 |
| 1−x−x²−2y² | mod 4 |
| 1−x−x²+2y² | mod 4 |
| 1−x+x²−xy+y² | mod 4 |
| 1−x+x²−2y² | mod 4 |
| 1−x+x²+2y² | mod 4 |
| 1−x+2x²+y² | mod 49 |
| 1−3x²+y² | mod 4 |
| 1+x²−2xy+y² | 1+(x−y)²>0 |
| 1+x²−xy+2y² | mod 49 |
| 1+x²+3y² | mod 9 |
| 1+2x²+2y² | mod 16 |
| 2−x+x²+y² | mod 49 |
| 2−x²−xy−y² | mod 4 |
| 2−x²−xy+y² | mod 4 |
| 2+x²−xy+y² | mod 4 |
| 2+x²+2y² | mod 16 |
| 3−x²−y² | mod 4 |
| 3+x²+y² | mod 9 |

Thus the 21 remaining canonical forms (71 signed forms) are genuinely insoluble. The singular positive-square-plus-one case needs no modular rejection. For direct replay of the positive subbank, use the same representative construction, enumerate all reduced numerator-denominator pairs of height≤4, evaluate by clearing denominators b²d². For the negative table compute the quadratic form at all projective normalized triples modulo the listed modulus. This fully closes the quadratic portion of the hard bivariate mass-five bank.

## The heights 35,36,56 originate in a tangent, not arbitrary arithmetic

For a plane cubic F, take a rational point at infinity P=(p,q,0) and an affine-homogeneous point A with grad F(P)·A=0 and A_z≠0. Then F(A+tP)=F(A)+t grad F(A)·P because its quadratic and cubic coefficients vanish. If L=grad F(A)·P≠0, R=L A−F(A)P is a rational affine zero. This is the literal marked tangent residual, independent of a height search. If L=0 the formula has no defined affine output.

The following three higher-height witnesses previously found by Lagrange are independently reconstructed by that identity:

| p | P | A | (x,y) | height |
|---|---|---|---|---:|
| 1−x+y²−x³−y³ | (-1,1,0) | (-1,0,-3) | (29/36,-17/36) | 36 |
| 1−x+y²+x³−y³ | (1,1,0) | (-1,0,3) | (29/18,35/18) | 35 |
| 2+y²−x³−y³ | (-1,1,0) | (-1,0,-3) | (56/9,-53/9) | 56 |

In particular 2+y²−y³−x³=0 has its height-56 witness from the rational infinity point [-1:1:0]. The finite least-height assertion remains Lagrange's root-theorem replay; the tangent establishes actual existence independently.

## Replay details

For the finite search use reduced fractions (a,b),(c,d), positive denominators, height max(abs(a),b,abs(c),d), and calculate for degree≤3 exactly
    C b³ d³ + sum v_ij a^i b^(3−i)c^j d^(3−j).
All arithmetic at height30 is integer-exact in ordinary 53-bit arithmetic. Evaluate in increasing height shells; after finding one zero remove the form from unresolved bank. For residue tests evaluate F(X,Y,Z) with Z exponent d−i−j (d=degree of actual polynomial), not a padding homogenizer. Normalize pivot j to 1, earlier coordinates multiples of prime p, remaining coordinates in 0,...,m−1. No normalized solution implies no primitive integral zero mod m.

After the 344 exact cubic successes through height30, three additional tangent successes and six local exclusions, 130 exact cubic canonical forms remain needing independent arithmetic analysis. This agrees with the independent count 136 after height100 before local exclusions. The remaining 130 are **not** asserted insoluble.

Three archive lenses: [marked Hodge tangent direction](https://github.com/eliottcassidy2000/math/commit/f2f8f8166f1987f3caf362b7cfe4f52ee2dba10b), [sparse grounded-rook repair](https://github.com/eliottcassidy2000/abstract-structures/commit/3bd82d570a8d2a3771c95f467e7e7fca8f4264e1), [native cubic field descents](https://github.com/eliottcassidy2000/each-problem/commit/539d1cbb552be9b6af84b5308294336c1df6d235). The next high-value bank sorts the 130 by smoothness, rational flex or tangent at infinity, and quadratic-in-one-variable discriminants, not by a larger blind height search.
