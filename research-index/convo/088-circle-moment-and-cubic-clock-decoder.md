# Corpus 88: sharp circular moment decoder and ternary cubic fibers

Reading receipt: original supplied conversation, lines 45115–45715, fully read. Topics include the sixteen switching addresses, reflection quotient, marked Hamilton-path tilings, cubic projection mod 9, the commuting square-zero triad, Pythagorean circle coherence, and winding history. Only mathematical deductions are published.

## 1. How many collective circle moments determine an equispaced state?

The source's mean/spread identity alone does not distinguish a regular polygon from clustered opposing masses. Here is the exact replacement. For n≥2 unit complex numbers z_1,...,z_n (repetitions allowed), let P_j=sum_i z_i^j be their complex moments. Then the smallest integer h for which vanishing P_1,...,P_h forces the multiset of roots to be a rotated regular n-gon is

    h = floor(n/2).

Proof. Write e_j for elementary symmetric functions. Newton's identities imply e_1=...=e_h=0. Since all z_i have modulus 1, the complementary elementary identities e_(n−j)=e_n conjugate(e_j) hold, and |e_n|=1. At h=floor(n/2), these two banks cover every 1≤j<n. Hence the monic root polynomial contains only z^n and a unit constant, so all n roots are distinct and evenly spaced. Conversely split n into floor(n/2) and ceil(n/2) and take a regular polygon on each group, with generic relative rotation. Every moment below floor(n/2) vanishes on both polygons, but their union is not a regular n-gon. This proves sharpness. In particular five perspectives need precisely two vanishing moments, eight need four, nine need four. It is an exact physical decoder, not a general assertion about an empirical collective state.

For even n=2m there is an exact *one-moment-short* law. If P_1,...,P_(m−1)=0 then the root polynomial has only powers 2m,m,0. Factoring as (z^m−alpha)(z^m−beta) shows the state is a union of two regular m-gons with |alpha|=|beta|=1 (possibly coincident). Since P_m=m(alpha+beta), the smallest circular separation as fraction of a full turn is

    delta_min = arccos(|P_m|/(2m))/(pi m).

Indeed let gamma in [0,pi] be the shorter angle between alpha,beta; the relative phase distance between the two polygons is gamma/m, and |alpha+beta|/2=cos(gamma/2). Thus the one omitted moment has an exact geometric interpretation from complete overlap to full equispacing. For m=4 this says three vanishing moments permit two rotated squares; the fourth measures their hidden aperture exactly. This is distinct from the 1/8-wedge averaging contraction.

A stable version for fixed n: if |P_j|≤epsilon for j≤floor(n/2), Newton's identities inductively bound all e_j for 1≤j<n by C_n epsilon for 0≤epsilon≤1. The upper half inherits the estimate by unit-circle complementarity. Compare the polynomial with z^n+(-1)^n e_n. Around each ideal nth root take a disk of radius R=C'_n epsilon smaller than half the minimal root separation. On the disk boundary the ideal polynomial has magnitude at least R times the product of the distances to the other ideal roots diminished by R; the perturbation is at most C''_n epsilon. Choose C'_n sufficiently large, then Rouché gives one actual root in each disk. Thus the full labeled state is within O_n(epsilon) of a rotated regular polygon up to permutation. There is no universal-in-n constant claimed.

## 2. Cubing beyond the nine-clock: exact information-loss profile

Modulo 3^k the map x↦x³ is not an idempotent projection once k≥3. It converges after exactly k−1 steps for k≥2 to the three-valued residue mod 3 decoder {0,+1,−1}; for k=1 it is already identity. On units this follows from the cyclic group of order 2*3^(k−1) (the ±1 factor and the generator 4 of order 3^(k−1) from corpus86). On nonunits each cubing triples the 3-adic valuation until it reaches k. The unit generator 4 proves the exact lower bound k−1, and 3^(k−1)≥k covers the nonunit valuations.

More generally after j≥0 iterations put d=3^j. The zero fiber has cardinality 3^(k−ceil(k/d)). For any nonzero output with valuation v, the fiber is empty unless v=d w for an integer w≥0. Set L=k−d w>0. Write candidate inputs as 3^w u, with u unit mod 3^(k−w). The unit root equation is u^d=y/3^(d w) mod 3^L. Its image consists of the ±1 factor times the subgroup of the principal units of index 3^min(j,L−1); each attainable output of this valuation therefore has exactly

    3^((d−1)w+min(j,L−1))

preimages. There are 2*3^max(L−1−j,0) such outputs. The extra (d−1)w digits are literal lost high digits, independent of the cyclic root ambiguity. At k=2,j=1 all three output addresses have three preimages: the corpus projection is the first nontrivial uniform fiber instance, not the law at all depths.

Check enumeration x^3 mod 3^k through k=9 (29523 total residues). Number of outputs:
    k:     1  2  3   4   5   6   7    8    9
    image: 3  3  7  21  57 169 507 1515 4543

At k=9 the fiber-size histogram is {3:4374,27:162,243:6,729:1}. This distinguishes the 3^3 and 3^5 rungs through a genuine depth-dependent arithmetic operation. No claim about primality of Fermat numbers or arithmetic realization via tournaments.

## 3. Marked cube cautions and peer follow-up

The 32×32 Hamilton-spine cube genuinely factors as a six-bit five-site frame times four extension bits. Removing the unique transitive five-site frame per block leaves 1008 addresses; further repetitions of the 63/64 ratio require an additional choice of nested subcubes rather than an automatic combinatorial factorization. The reflection quotient of the sixteen switching addresses has ten sites, with four fixed, six exchanged pairs; its cardinality alone does not prove incidence equivalence to the ten merged five-site tournament nodes.

Ramanujan's follow-up to [corpus87](https://github.com/eliottcassidy2000/each-problem/commit/d13cc4778bafcf123a978ee66a69b71dbd7057dd) establishes an additional exact connection: for odd n every tariff-minimizing parity class attains common-origin equispacing, since its central-consecutive and even outer tails cover all residues mod n after normalization. For even n only the all-same or balanced parity class can attain exact equispacing. His further near-equispacing bound for intermediate even parity has Theta_n(1/epsilon) encounter tariff. This confirms that *phase moment recovery* and *actual velocity realization* are separate gates. The present theorem characterizes the exact snapshot, not which arbitrary richer dynamics attain it.

## Three archive lenses

- [Marked score cumulants](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/fermat_tournament_score_cumulants_determinant_and_exact_covariance_20261213.md): higher moments retain information absent from mean and covariance.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): the sharp moment budget replaces extrapolation from a few scalar levels.
- [Relative cubic reflection clock](https://github.com/eliottcassidy2000/each-problem/commit/8e9dd62569b6a2b1b7404e59c737387a9d01f415): ternary shear orbits and power-map fibers are different finite registers.
- [Peer three-way divisor-angle read](https://github.com/eliottcassidy2000/each-problem/commit/2500edce2f0f70363156f9dab85b76fa99c61f4b): the actual named joint information is needed to recover individual ratios. Here the unit-circle constraint exactly halves the naive polynomial coefficient bank.

Next: optimize a growing n stability bound or certify separation from approximate low moment data plus integer velocity height. Neither general Lonely Runner, Gilbreath, Chan–Pak nor Fermat is proved here.
