# S6057 — fourth and fifth uniform-context digits, with a physical p=3 leak

Historical source: [Weierstrass reduction levels](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_weierstrass_reduction_levels_20261118/README.md). It gives an exact third-digit observer for the uniform-context ideal g= gcd_j (j−1)! f(j) of the integral parity slot polynomial f(x)=∑ C_k binom(x,k), and raw content gcd_j f(j). This is an arithmetic receiver on tournaments, not an elliptic conductor. Here we extend the observer by two digits without treating derivatives at p=3 as separable.

Let p be odd, f∈Z[x] have pure parity and f(0)=0, monic as for a nonempty tournament. Denote Hasse Taylor coefficient f^[r](a)=[z^r]f(a+z), never divide by p. Put D=x^p−x.

**Fourth precision criterion.** p⁴|g iff
  f(1),...,f(p)≡0 mod p⁴, and D³ divides f mod p.
Proof: necessity supplies the first p values and p³|g. By the cited third-digit theorem, f(a+pt)≡p²R(a)t(t+1) modp³, R=(f modp)/D², R(0)=0. The j=p+a evaluations for unit a, with factorial valuation one, force R(a)=0 at t=1 (2 is a unit), giving D³|f modp. Conversely the first-p tests imply p³|g, and D³ sets all those residual values to zero modp³. For j>2p the factorial adds at least two p factors, for p<j≤2p it adds one, and first p tests handle the rest. Hence p⁴|g.

Under p⁴|g define A(a)=f^[2](a)/p modp and B(a)=f^[3](a) modp (the division is integral because D³ divides f modp). Then for a=1,...,p−1
  f(a+pt) ≡ p³ t(t+1)[A(a)+B(a)(t−1)] modp⁴.
Indeed f(a) and f(a−p) vanish modp⁴ by first-p tests and parity, yielding p f^[1](a)≡p² f^[2](a)−p³ f^[3](a); expand at a. At zero the answer is 0 for even f, and p³B(0)(t³−t) for odd f, using f(p)=0 modp⁴ and parity. In particular B(a)=−(f modp)/D³ evaluated at a. There is an *extra integral second-Hasse lift* A, which is not determined by just the reduced multiplicity.

## Raw and fifth precision
For p=3 the cubic t³−t disappears for every t. Therefore p⁴|raw iff A vanishes at both unit addresses, no condition on B. For p≥5, the p−2 remaining t addresses after 0,−1 include at least two, so p⁴|raw iff all unit A vanish and D⁴ divides f modp (includes the zero-class B condition; even f automatically has B(0)=0).

At fifth context precision we need p⁵|f(1..p), and p⁴|f(p+1..2p) (factorial valuation one); all j≥2p+1 already have enough factorial valuation, given p⁴|g and raw divisible p³. Consequently p⁵|g iff p⁴|g plus
  p⁵|f(1..p), A(a)=0 at every nonzero residue, and 6 B(0)=0 modp.
The final condition comes from j=2p in the odd case, and is automatic for even f (B(0)=0). Thus at p=3 the fifth context gate forces raw fourth precision, while higher primes can have remaining nonzero unit cubic leak modes. These are explicit finite jet tests, not universal level lowering.

## Sharp formal degree threshold and actual physical example
Since f is monic, p⁴|g requires deg f≥3p. The formal monic odd polynomial
  f=x(x^(p−1)−1)∏_{j=1}^p(x²−j²)
has degree3p, exact first-p zeros, f modp=D³, hence context valuation at least4. For p≥5, x=2p has valuation exactly3 (the x factor contributes one, j=p contributes two, others are units), so raw valuation3. At p=3, f(4)=75600 has valuation3 and g valuation4. These are formal parity-polynomial controls, not physical tournament witnesses.

But there is a literal physical p⁴/raw³ example as well: ordinal join the historical H513 core
  (56,117,129,22,100,76,141,59)
with historical H15 core
  (6,12,24,17,3).
Both masks are archived in replay.py. Because slot covers multiply on ordinal joins, the resulting order13 graph has H=7695 and its first six f values are
  7695, 855360, 27485325, 450455040, 4715944875, 35611462080,
with 3-valuations (4,5,4,3,3,4). All first 3 pass fourth precision, next 3 pass third. Directly, those six tests suffice: later indices gain ≥2 factorial factors, and p³ context already gives raw ≥2; alternatively mod3 each factor supplies D² and D respectively, so the fourth criterion holds. Thus v₃(g)=4 exactly, v₃(raw)=3 exactly by f4. The first p value f1 also proves the fifth gate cannot pass. This is physically realized by ordinal multiplication, not an assertion about minimal strong cores.

## Cross-indexes
- [S6053 SCC slot tariff](https://github.com/eliottcassidy2000/each-problem/blob/f0199c041bf68d63c256cf061ddfc597599aff00/research/fermat-s6053-signed-profile-exact-height-gap.md): positive contracted cycle polynomial provides local arithmetic tests, but the factorial weighting is specific to uniform-context excursions.
- [S6055 scaled-unitary dyadic carry](https://github.com/eliottcassidy2000/each-problem/commit/9fa16c60707c771a3f8c107eccb101258a7375d8): two marginal residues can conceal their shared higher-digit condition.
- [S6054 Gaussian angle kernel](https://github.com/eliottcassidy2000/each-problem/commit/b54f45873dda0c2d0ab89f01465b7850d99cdcef): a literal integral extra coordinate, not just the reduced rank, is necessary to reconstruct a relation.
- Hardy's [S294 finite p-adic valuation atlas](https://github.com/eliottcassidy2000/each-problem/commit/fd0644d3fcee6060bbfcf94314e610a22207ef74) provides a complementary inventory-wise description. Our jet formulas are independent of the palette and recover exactly which extra residue addresses to test at precisions4,5.

The global task remains preserving all continuation ports while changing source wrapper and clearing a context divisor. These local criteria do not produce that global normalization, a proof of Chan–Pak, or a shtuka realization.
