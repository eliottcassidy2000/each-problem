# All four mass-six locally-soluble flexless pure-head cubics are Hasse failures

30 December 2026. Continues the four everywhere-local candidates in https://github.com/eliottcassidy2000/each-problem/commit/c56481499e4d120103bd2c18627c5b710e30b51e and the no-flex rank-zero criterion in https://github.com/eliottcassidy2000/each-problem/commit/39919cd03b8556edfe68fef8a36d462d7e9b04131 . This proves global insolubility of these four, not all mass six or the uniform PR question.

The four forms, in order, are x³−2y³−x²−y+1, x³−2y³−y²−x+1, x³−2y³+xy+x+1, x³−2y³+x²+xy+1. The last two have exactly the same Jacobian. For a transparent independent calculation let t³=2, and in homogeneous coordinates replace x=tX+Y, y=X, z=Z. Write transformed F=X²L+XQ+C. The quartic Q²−4LC has coefficients in Q[t]; calculate standard binary quartic I=12ae−3bd+c² and J=72ace+9bcd−27ad²−27b²e−2c³ for descending coefficients. This is a determinant-one substitution over Q[t] and the Jacobian invariants descend to Q; the change to the double-cover coordinate 2LX+Q identifies the curve with the binary quartic. Exact reduction t³=2 gives:

| form | I | J |
| -- | --: | --: |
| 1 | −96 | 43200 |
| 2 | 48 | 38016 |
| 3,4 | 433 | 55726 |

For replay, the quartic coefficients in ascending powers of Y (the triples are coefficients of 1,t,t²) are
1: (1,0,4),(0,4,−12),(0,−6,0),(0,0,4),(0,0,−3).
2: (4,0,1),(−4,0,−12),(0,0,6),(4,0,0),(0,0,−3).
3: (0,−4,1),(0,−2,−12),(1,0,−6),(0,2,0),(0,0,−3).
4: (0,−4,−4),(0,0,−12),(1,0,0),(0,2,−4),(0,0,−3).

The Jacobian has c4=I,c6=J/2, since the usual short model (−27I,−27J) scales by 6. The following generalized minimal models have exactly those invariants:
- 270512w1: [0,0,0,2,−25].
- 209024d1: [0,0,0,−1,−22].
- 402294e1: [1,0,0,−9,−33].
Their exact conductor/model rows are in the pinned Cremona [270000](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allcurves/allcurves.270000-279999), [200000](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allcurves/allcurves.200000-209999), and [400000](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allcurves/allcurves.400000-409999) files, all rank0. Independent point counts on each literal cubic and each Jacobian agree at the eight good primes 5,7,13,17,19,31,37,41. For clarity about descent, the quartic calculation first identifies the Jacobian over the cubic field Q(t). None of these j-invariants is 0 or 1728, so two Q-elliptic curves becoming isomorphic there can differ at most by a quadratic twist; an odd-degree extension cannot split a nontrivial quadratic twist. Therefore the displayed models are also the native Jacobians over Q. The point-count agreement is a separate check, not the twist proof.

## Independent rank certificate

Modularity plus the Fricke fixed-point test gives sign + if f(i/√N) is nonzero. Let q=exp(−2π/√N). Exact q intervals, endpoints divided by 10^12:
[987992129816,987992129818], [986350996262,986350996264], [990142682219,990142682222].
These follow from integer sqrt bounds scaled by 10^15, π in (3141592653589793,3141592653589794)/10^15, and alternating Taylor orders 9,8 for exp(−x). Use coefficients a_n through 6500, counting every prime residue curve and using the usual Euler recurrence; at additive prime 2 on the first two models set a_2=0 (the singular count gives this as well). The multiplicative Euler rule at a bad prime drops the p a_(n/p²) term. At good odd p count via the quadratic character of (a1 x+a3)²+4(x³+a2 x²+a4 x+a6).

Each q^k is bounded outward by repeated multiplication at precision 10^-20, each negative coefficient evaluated at the upper endpoint, positive at the lower; divide each signed term a_k q^k by k rounding down for the L series. Strict computed lower bounds for the two sums (rounded downward to denominator 10^6):
N=270512: f≥149.527675, L(1)/2 series≥6.543558;
N=209024: f≥141.311135, series≥6.443807;
N=402294: f≥100.034110, series≥5.598234.
For M=6500, the bound |a_n|≤2n gives tails 2q^(M+1)((M+1)−Mq)/(1−q)² and 2q^(M+1)/(1−q), both <10^-10 at every upper q. Thus the true f and the signed central value are positive. The Fricke relation and modularity imply L(E,1)>0; Kolyvagin gives algebraic rank zero for all three. This does not rely on BSD or a rank label.

The rational 3-torsion is trivial (the counts at p=5 or 7 in the peer certificate exclude it). If any cubic had a Q point P, its degree-three hyperplane divisor would satisfy H−3P∈J(Q), and multiplication by 3 is bijective in the finite rank-zero group. A third root yields a rational Q with H~3Q, hence a rational flex. The peer's exact good-reduction no-flex certificates contradict this. Hence all four have no rational point even though the peer proved everywhere-local solubility. The twelve signed projective variants in the earlier classification are likewise excluded. This is a genuine finite mass-six proof, not a conjecture about global height.

Archive lenses: [native paired cofactor field](https://github.com/eliottcassidy2000/math/commit/f2f8f8166f1987f3caf362b7cfe4f52ee2dba10b) preserves exact twist; [marked split-line cube](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e) keeps the literal descent guard; [three-cube full denominators](https://github.com/eliottcassidy2000/math/commit/b2327e473a09abbe6d6e8886b6f6ad1ac415997b) motivates projection over the cubic leading-root field rather than a falsely assumed rational flex.

## Scope clarification after independent audit
The four literal pure-head polynomials in this note represent **three** projective equivalence classes: the last two are related by exchanging X and Z in their homogeneous equations. Do not identify them with all four projective orbits of the larger bivariate bank. The fourth distinct orbit (representative 1−x−y−x³−xy²+y³) has Jacobian the exact model [0,−1,1,4,−11], conductor 42067; see the independently proved, database-free [four-orbit closure](https://github.com/eliottcassidy2000/each-problem/commit/fce5afe3540af50c24047f5d7132000e04a284ed). It gives the exact labels and proofs through the Hessian pencil and covers all twelve variants. Our calculation is an independent three-orbit audit by binary quartic projection. The larger bank closure relies on that fourth-orbit proof.
