# Erdős #25: logarithmic density of surviving residue classes

## Target and scope

For arbitrary increasing positive moduli and residue labels (with activation only once the integer reaches the modulus), show the survivor set has logarithmic density. [Formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/25.lean). The [two-private-prime star-forest theorem](https://github.com/eliottcassidy2000/math/commit/8c5251cd68a7b0f1e88903f780612c6c4c5a46b1) is restricted.

## Next proof test

At a shared prime control the union within each fixed residue before averaging components; identify an additional bound sufficient for cycles in the private-prime incidence graph.

## Fractional ownership with an unpaid baseline

[Truncated conditional gcd budget](https://github.com/eliottcassidy2000/math/commit/4b7c8d7fdbcb36be707fb24e6a3d2dc465fea1ad): in a class with Haar tail mass β, low gcd labels up to D are absorbed into the quadratic term; only the excess on larger labels is charged. The sufficient class-average criterion uses (1+2B_D)β/(1−Dβ). Projective-plane pencil boards separate the bound quantitatively from the untruncated LP. The next falsifiable test is a board whose remaining excess budget fails to decay after every possible truncation and prefix conditioning.

## Vanishing Haar exceptions still read the Turán constant

[Critical-packet theorem](https://github.com/eliottcassidy2000/math/commit/857de5bf8874094d1497513eca9afa28553b4c0a): narrow guard costs grow logarithmically with exact integral and fractional coefficients. The integral coefficient for three-prime guards of four-prime rows is equivalent to the ordinary tetrahedron Turán constant. This is a statement about restricted certificates; the density theorem for arbitrary delayed residue rules remains open.

## Omitted-one pair guards: a single optimal cutoff

[Convex prefix theorem](https://github.com/eliottcassidy2000/math/commit/20051a49bbaef589692c3e0a2e1db0e7d956da93): the arbitrary-weight fractional matching formula has one interval of minimizing prefixes. Binary search finds the cutoff, and arithmetic weights have an explicit square-root transition. This is an exact finite cost calculation, not a density criterion.

## Overlapping prime supports with reciprocal links

[Exact-intersection variance proof](https://github.com/eliottcassidy2000/math/blob/8b43581f152dab66d840098dcd1d401528b0d231/research/erdos25_overlapping_prime_supports_reciprocal_links_20261214.md): after conditioning on the core, bounded-size outside supports with uniformly bounded reciprocal links have covariance O(total row mass). Natural density equals Haar even for arbitrary exponents and finite delays. At support size two the weighted-degree condition allows cycles, infinite overlap, and the connected graph p<q<p². Arbitrary residue systems remain open.

## Packing and summable-core reduction

- [At most two outside primes](https://github.com/eliottcassidy2000/math/blob/f3ffa5c530afa7cb74fe1e33b3e7e57e90756a42/research/erdos25_two_outside_primes_no_overlap_restrictions_20261214.md): natural density for all arbitrary powers, residues, overlaps and finite delays with bounded core precision. Supports need not form a forest, packet system, or bounded reciprocal-link graph. Polynomial-root labels allow unbounded core precision.
- [Bounded total outside prime multiplicity](https://github.com/eliottcassidy2000/math/blob/f0bc00035e6266565725dbf65c22ad5a01d5435a/research/erdos25_bounded_prime_multiplicity_divisor_packing_induction_20261214.md): natural density for any fixed bound on Ω, with arbitrary labels and overlap. Polynomial-root systems need only bound the number of distinct outside prime factors. Neither result settles the unrestricted problem.

[Bounded local crossing width](https://github.com/eliottcassidy2000/math/blob/6fab7ddf03ad06f58a08980bc18b0c6bbd5c3e3a/research/erdos25_bounded_local_crossing_width_unbounded_depth_20261214.md): unbounded prime powers need not be synchronized. Uniform width of pairwise incomparable projected boxes through each point, with a vanishing deep-address tail at each fixed prime, controls both the covariance and the rounded addressed cover. Global exponent width may be unbounded.
