# Initial-system transfer: exact marked deletion renewal and oscillating correlations

Historical source: [SYSTEM-2026-03-05-S1, initial setup](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63046). That source recorded Claim A and the residual μ-computation discrepancy. The present status of [Claim A](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/CONJ-001-claim-a.md) is PROVED from the external odd-cycle formula; we are not reproving or reopening it. We use its marked residual semantics to obtain a nontrivial all-depth renewal law in the full-tiling family.

Let T_n be the tournament with i→i+1 and j→i for j≥i+2. The [preceding S13 transfer](https://github.com/eliottcassidy2000/each-problem/commit/69eacd256e702ebacdc2941f8b9b2d136fa11d78) establishes the literal odd-interval occupancy model and constructive run/pack bijection. Let F_n=H(T_n), with F_0=F_1=F_2=1 and F_n=F_(n−1)+F_(n−2)+F_(n−3). Use the uniform probability on two-colored odd-cycle packings (each colored packing once). A monomer U_i means site i is uncovered. Its single-site probability is H(T−i)/H(T) by the known OCF. This is not a uniform probability on Hamilton paths unless an explicit chosen bijection transports that event.

## Exact arbitrary deletion

For S={s_1<...<s_k}⊂{1,...,n}, put s_0=0, s_(k+1)=n+1. Then

H(T_n−S)=Π_(j=0)^k F_(s_(j+1)−s_j−1)
and
Pr(U_i for all i∈S)= Π F_(s_(j+1)−s_j−1)/F_n.

Each directed cycle is supported on a consecutive physical interval, proved in S13. Thus deleting one or more sites splits the allowed cycle set into the consecutive surviving intervals, with no crossing cycle. The odd-cycle packing polynomial and its activity-2 value factor over those independent components. In particular conditioning on uncovered sites makes the gap configurations independent uniform packings. This is an exact conditional factorization at every finite n, not independence of arbitrary marks.

The original μ(C) read therefore becomes precisely F_(left gap) F_(right gap) for a named odd consecutive interval C: you must remove its actual sites, not just subtract its size from n.

## Bulk renewal

Let λ be the positive tribonacci root λ³=λ²+λ+1, and ρ=λ⁻¹. The generating function is F(z)=(1−z²)/(1−z−z²−z³). Its unique dominant pole is ρ; define

C=(1−ρ²)/(ρ+2ρ²+3ρ³)>0.

Then F_n~C λ^n. The other two characteristic roots μ,μ̄ are nonreal, with |μ|=λ^(-1/2) by the product of roots. For any fixed set of marks moving into the bulk (distance to both outside boundaries→∞, pair distances held fixed), the exact deletion formula gives a limiting stationary monomer process with intensity p=Cρ and conditional renewal mass

Pr(U_(i+d) | U_i) = ρ^d F_(d−1), d≥1.

For all increasing marks, their joint probability is p times the product of these renewal masses over successive differences. Equivalently, the gap from one monomer to the next has PGF

G(z)=ρ z/[1−2(ρ z)^3/(1−(ρ z)^2)].

To verify this, choose independent tiled lengths with singleton probability ρ and each individual colored odd length l≥3 probability ρ^l. These sum to one by the pole equation. A finite prefix of tiles after a named monomer has this distribution in the bulk: for each specified ordered prefix of total length m, the count of suffix tilings is F_(N−m), so its probability tends to ρ^m. Until the next monomer one gets a geometric sequence of colored long tiles, then a single monomer, whose distance from the first equals one plus the long lengths. This proves the PGF and regenerative property. Its mean is 1/p, also seen by differentiating G at 1. The polymer description is thus an exact stationary renewal limit.

## Oscillating two-point signs: neither blanket positive nor blanket negative association

For marks separated by d≥1, put g=d−1. The finite formula reads
Cov(U_i,U_j)=F_(i−1)F_(n−j)[F_n F_g−F_(n−i) F_(j−1)]/F_n².

In the bulk this tends to
Cρ² [ρ^g F_g−C].

The three characteristic roots are distinct. Partial fractions give F_g=C λ^g + A μ^g + Ā μ̄^g, with A≠0 since numerator 1−z² does not cancel any of the three poles. Consequently

Cov_bulk(d)=2 Cρ² |A| λ^(-3g/2) cos(gθ+arg A),

where θ=arg μ. There is a genuine damped oscillation, not just a decay bound. In fact θ/π is irrational. The cubic t³−t²−t−1 is irreducible over Q by rational-root test and has discriminant −44, so its splitting field has Galois group S3. If θ/π were rational then μ/μ̄ would be a root of unity. But a Galois automorphism swaps μ and λ while fixing μ̄, sending this quotient to λ/μ̄ of modulus >1, impossible for a conjugate of a root of unity. Irrational rotation equidistribution now proves that the bulk covariance has positive signs at a set of distances of natural density 1/2 and negative signs at density 1/2 (any zeros form a density-zero set). Thus one cannot use an across-the-board pair association sign on this family. For reference, d=1,2 give positive covariance; d=3 gives negative; d=4,5 positive; d=6 negative.

This failure is not a violation of the nonnegative Möbius deletion coefficients: those count simultaneous covered vertices in a different cone. It distinguishes a normalized probability correlation from unnormalized marked deletion identities, resolving a possible misuse of the original μ computation even in a tractable tournament.

### Historical bridge and next tests

- [S573 second-gap clock blockers](https://github.com/eliottcassidy2000/math/commit/94f3bd918cfc4d0c4818ce76d96339513b595b3b): the named next gap, rather than the unmarked mean, controls a local dependence.
- [S19 half-tiling folding](https://github.com/eliottcassidy2000/math/commit/99d513abf2998641bbb030b8c30c8758808858ec): a literal physical fold or separator yields a reduced carrier; here an actual monomer splits the conditional configuration.
- [S62 valuation–conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846): distinguish the oscillatory mode from its absolute magnitude; here the argument of the complex tribonacci root controls the sign, not the real bulk density.
- [Euler's central-seam repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798468416713719) explicitly transports a boundary singleton in the fixed sector of the converse bijection. The renewal law shows exactly what that singleton separates in the original packing probability. Does the local fixed-object decoder preserve any nontrivial part of this conditional renewal structure?

Next: determine a finite-state transfer for deletion patterns permitting a bounded number of longer forward edges, and test which perturbations preserve a nonreal dominant subleading pair. This is a tractable family of marked correlations, not a result for arbitrary tournaments, Collatz, or Chan–Pak universality.
