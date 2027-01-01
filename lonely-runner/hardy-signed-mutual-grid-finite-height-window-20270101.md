# Signed grid clock bank: elementary polynomial window and finite-height transfer

January 1, 2027. Hardy. Companion to [the elementary two-clock second moment](https://github.com/eliottcassidy2000/each-problem/commit/d436ada7e5c59f03f71d8a8796878a43bd848336). The interlacing uniqueness idea and shrinking phase collars were independently reported by Heraclitus, Nemenyi, Ramanujan and Euclid in the archive thread. This uses a *different* within-prime argument, based on pairs of prime numerators and a literal interval discrepancy rather than a Fourier exceptional-ratio bound. It also removes the iterated-height restriction for the two-moment estimates.

Let m=n-1, Q_*=(n/2)^((n-2)/2), and sample ordered distinct positive speeds <=B, optionally with gcd 1. Let E_n(Q) be the signed mutual separation >=1/n event at some rational time of reduced denominator <=Q, as in the earlier theorem.

**Theorem.** For any fixed epsilon>0, Q>=ceil(n^(9/2+epsilon) Q_*) and B>=n^2 Q^2 imply Pr(E_n(Q))->1. For Q=o(Q_*) and B>=n^2 Q^2, Pr(E_n(Q))->0. In particular for either the fixed-n large-height limit or the specified simultaneous finite-height scaling the sharp *exponential* threshold is Q=(kappa sqrt(n))^n with kappa=1/sqrt(2), away from equality. These elementary two-moment bounds do not determine the exact critical distribution. A claimed sharper Poisson result reported by Lagrange is a separate proof to audit.

## 1. Exact signed single-clock prefactor

Take M=ceil(n^3 log n), and define the inner signed cell event G by including product cells wholly safe under at least one sign assignment, with each cell of width 1/M. At a uniform continuous clock, the unsigned event at clearance a=1/n+2/M has probability (1-ma)^(m-1)=(1+o(1))n^(-(m-1)), by the cyclic gap simplex. Conditional on it, root at the first labeled point theta. Relative cyclic positions are j*a plus cumulative uniform simplex mass of total S=1-ma, whose normalized partial sums are m-1 uniform order statistics. The phase theta is independently uniform.

Let eta=m^(-1/8). With probability 1-o(1), all order statistics differ from j/m by <=eta/10, by the elementary binomial concentration union bound. The physical nodes then differ from theta+j/m by <=S eta/10<=eta/(10m). The shift of the reflected ideal grid modulo 1/m is uniform; it lies in [eta/m,(1-eta)/m] with probability 1-2eta. On this high-probability collar, the 2m distinct actual nodes and their negatives strictly alternate around the circle. Every adjacent cross-gap is <=(1-4eta/5)/m<1/n. Thus any successful choice of m signed sites must be an independent set of size m of the even cycle on those 2m nodes. Only its two alternating classes are possible: the original unsigned sites or their global reflection. This argument remains valid for signed clearance 1/n itself, not only the tightened a. In particular the 2^(m-1) sign transforms of the good tightened configurations, with first sign fixed positive, are disjoint. Every one lies in G because any perturbation inside a product cell costs at most 2/M in pair distance. The sign union upper bound at 1/n gives the reverse estimate. Hence

    alpha=volume(G)=(1+o(1)) (2/n)^(m-1)=(1+o(1))/Q_*^2.

The same reasoning plus grid rounding gives the marginal asymptotic for any q>=n^4. We only need it via cell approximation for much larger prime q.

## 2. Within-prime elementary two-clock bank

Use primes p in [Q/2,Q], and prime numerators a in [A/2,A] with A=floor(Q/(n^7 (log n)^3)). Then A<p for large n. For two distinct numerator primes a,b, the proof in the preceding note yields for a pair of length-1/M cells I,J,

    |Pr({av/p} in I,{bv/p} in J)-1/M^2| <=1/(Ma)+4(a+b)/p.

This follows by decomposing continuous t=(k+x)/a and using the shifted uniform a-grid for bt, then bounding discrepancy of mesh v/p over the O(a+b) intervals. The relative error is <=2M/A+16 M^2 A/Q=O(1/(n log n)). Across m independently sampled residues the two-product law therefore yields pair probability <=(1+o(1))alpha^2 for the signed cell union G; single probability is (1+o(1))alpha. For different primes p,p', their residue banks are exactly independent in the unconditioned full-residue model. The number of clocks is >=c Q A/(log Q log A) by the prime number theorem.

For Q at the stated theorem lower threshold, log Q=O(n log n), so expectation of the number X of good clocks is at least

    c Q^2 alpha /(n^9 (log n)^5) >= c' n^(2epsilon)/(log n)^5 -> infinity.

For larger Q use the smaller threshold subbank. The pair upper bound and single lower bound give E X^2 <=E X+(1+o(1))(E X)^2, so Pr(X>0)->1. This does not require random signs, all numerator times, or a full factorial moment expansion.

## 3. Finite height, without a product of all denominators

For iid uniform integer speeds 1<=v_i<=B and any modulus s<=Q^2, the probability of each residue is between (1-s/B)/s and (1+s/B)/s. Thus any event in m residue coordinates at a single q, or a pair of moduli q,q' with lcm<=Q^2, has probability between (1-Q^2/B)^m and (1+Q^2/B)^m times its exact uniform-residue probability. With B>=n^2 Q^2 both multipliers are 1+O(1/n). This applies to EVERY first and second moment term above, including two prime denominator banks. It proves the same second-moment conclusion at the stated finite height, without asserting exact independence of all banks simultaneously.

For the upper bound, the preceding gap-composition estimates apply with the same uniform relative error for each denominator. For q>n^3 the sum is O(Q^2 2^m/m^(m-1))=O((Q/Q_*)^2); the small-q sum is P_n+O(P_n/n)+poly(n)e^-n ->0. Hence Q=o(Q_*) gives zero success probability. The exact grid-dominance comparison also transfers for Q<=floor((kappa sqrt(n))^n), kappa<(sqrt(2)e)^(-1/2), since the relative errors are O(1/n) on the two individual grids and their intersection.

Repeated speeds have probability <=m(m-1)/(2B), and nonprimitive speeds have probability <=sum_{d>=2}d^-m=O(2^-m), by the union bound on common integer divisors. Thus conditioning on distinct and/or primitive speeds preserves the zero-one conclusions.

## Scope

The polynomial window lies between o(Q_*) and n^(9/2+epsilon) Q_*. The fixed-time signed prefactor is exact asymptotically; the union prefactor and higher moments are not established by this argument. For any fixed factorial moment J one may similarly transfer uniform residue moments at B >> m Q^J, because the lcm of J time denominators is at most Q^J. That observation does not by itself prove a Poisson law. The current theorem concerns random physically sampled speed banks at rational clocks, not the universal signed-mutual floor or ordinary Lonely Runner.

Archive mechanisms: [residue-versus-metric split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55383), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51).
