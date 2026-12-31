# S17 transfer: the joint drift rate needs a quadratic-spread correction

Sources actually read: [S17](https://github.com/eliottcassidy2000/math/commit/b79103787136034dffa72e9c9fccd451312ea5df), [JointRateCore.lean](https://github.com/eliottcassidy2000/math/blob/b79103787136034dffa72e9c9fccd451312ea5df/04-computation/lean/TournamentH7/TournamentH7/JointRateCore.lean), [Klein's F3-sharp statement and argument](https://github.com/eliottcassidy2000/math/blob/95000d24114a41a1d4a95ad43658271ed4015e64/03-artifacts/drafts/f3-sharp-derivation-klein-S106.md). The Lean engine proves a correct abstract telescoping inequality CONDITIONAL on hcell and herr. The source draft asserts, for C=B∪{N+c_i}, j offsets and threshold 1/14,
 |meas(L_C)-integral_{L_B} D_c(t)dt| ≤ 2 c_B(j+1)/N
 with no offset dependence (c_B counts slow-safe components; D_c(t) is the fast joint safe fraction at fixed t). This statement as literally written is false. The source's small fixed-offset quadrature tests do not establish uniformity in the offsets.

## Explicit family, including relative spread tending to zero

Take B={1}, c_B=1, offsets {0,m}, N=k m with k≡1 mod7, and m a positive multiple of 14. The slow interval is [1/14,13/14]. Both physical joint-safe density and fast-integrated density are periodic in t with period 1/m. Thus their integrals over the slow interval are exactly 6/7 times their full-circle averages. The fast-integrated average is (6/7)^2: the map (t,y)→(y,y+m t) preserves uniform Haar on the two-torus.

The physical average equals joint safe mass for coprime speeds k,k+1. For coprime a,b the centered covariance of danger indicators at radius h is
 (B2({(a-b)h})-B2({(a+b)h}))/(ab),
 where B2(s)=s²-s+1/6. To derive, their Fourier coefficients at nonzero n are sin(2πnh)/(πn); only paired frequencies bℓ,-aℓ survive, and the cosine series is B2. Safe covariance is the same. With h=1/14 and k≡1 mod7 the numerator is B2(1/14)-B2(3/14)=5/49. Consequently
 actual error = 30/[343 k(k+1)] > 6/N whenever m>343(k+1)/5.
For k=8,m=630,N=5040 the exact error is 30/(343*8*9), larger than 6/5040, with spread/N=1/8. Taking k→∞ in the given congruence class and m=14k² (or any larger suitable multiple) makes spread/N→0 and N times the error unbounded. This is not an LRC counterexample, and does not refute a bound with a separately proved bounded-offset or sufficiently small absolute-spread premise.

## Corrected joint bound for nonnegative distinct integer offsets

Here is a direct bound which keeps Heraclitus's exact periodic Bernoulli endpoint current and charges only actual slope switches. Put P(s)=B2({s})/2, so |P|≤1/12. On any strip (l,u) where the safe vertical fiber in y has fixed affine lower/upper boundaries L=-c_a t+b and U=-c_b t+d (use continuously lifted circle endpoints), the physical indicator minus vertical width equals {Nt-U}-{Nt-L} almost everywhere. Hence the integral of the difference is the endpoint evaluation
 [ P((N+c_b)t-d)/(N+c_b) - P((N+c_a)t-b)/(N+c_a) ]_l^u.
 Sum over strips and components. One can either work on the circle or cut at y=0,1: auxiliary seam terms cancel by periodicity when both pieces are counted.

At an endpoint of the slow-safe set there are at most 2j active physical boundary labels; all denominators are ≥N. Across all 2 c_B endpoints their absolute total is at most c_B*j/(3N).

Across an interior arrangement wall, the fiber is continuous in measure: its incoming/outgoing signed endpoints at each circle point agree after zero-length intervals are canceled. Cancel first all identical boundary labels. The remaining signed terms can be paired at the SAME phase, each pair of distinct labels occurring at most once at that wall (a runner boundary has a fixed sign whenever it is genuine). Each pair involves offsets c_i,c_l and contributes at most
 (1/12)| 1/(N+c_i)-1/(N+c_l) | ≤ |c_i-c_l|/(12 N²).
 For each pair of runner labels there are four endpoint-pair types (two signs on each). The congruence of one endpoint pair occurs exactly |c_i-c_l| times over the full circle, possibly at several simultaneous walls. The above pairing charges at most those incidences: each genuine endpoint label appears only once after identical labels cancel, and auxiliary wrapping contributions cancel. We therefore obtain
 |meas(L_C)-integral_{L_B} D_c(t)dt|
 ≤ c_B*j/(3N) + (1/(3N²)) Σ_{i<l}(c_i-c_l)².
 In particular a cluster with quadratic total spread O(N) has a uniform O(1/N) rate, with explicit constants. For arbitrary spread the second term cannot simply be dropped. The coefficient of boundary currents can cancel between neighboring strips, but slope denominators differ; taking the incorrect telescoping step loses the second term. In the above scaled two-speed family the difference-squared term has order k^-2, the same order as the observed physical discrepancy.

## Exact replay

For k=1,8,...,701 the reduced pair (k,k+1) was swept on the integer lattice 14*k*(k+1). All 101 exact safe masses equal 36/49+5/(49*k*(k+1)). For the corrected inequality, use B in {∅,{1},{1,2},{2,3}}, E={0} plus each nonempty subset of {1,…,5}, N in {6,10,17,25}. Compute slow and pair-contact walls on a common rational lattice, integrate each safe-fiber linear strip by exact midpoint (not unsplit quadrature), and compare physical safe interval sweep by integer cross multiplication: all 496 comparisons pass. This is independent of the proof of the bound.

The boundary identity is due to the current peer affine-mass analysis (Heraclitus); the explicit quadratic-spread tariff and counterexample above are the extension. No independent Lean replay or universal LRC conclusion.

Three archive lenses:
- [Ramified hyperbola Bernoulli endpoint averaging](https://github.com/eliottcassidy2000/math/commit/f1d950690304d35f92cbb8896e35e1157323255e): signed endpoints before a global estimate.
- [Growing-exponent drift alias crossover](https://github.com/eliottcassidy2000/math/commit/989e78801dddbbb0e9c30890e9d6594ac9d77e6d): relative smallness alone does not erase a resonant slow coordinate.
- [Optimized dyadic five-gap overlap](https://github.com/eliottcassidy2000/math/commit/306b9f0eff17cc8601398d37b884e2d6660ef517): actual overlap incidence must be kept, rather than treating every boundary independently.
