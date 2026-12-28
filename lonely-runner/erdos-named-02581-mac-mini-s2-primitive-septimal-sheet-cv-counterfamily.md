# S2 — the proposed uniform sheet-CV bound has a primitive exact counterfamily

Source [mac-mini S2](https://github.com/eliottcassidy2000/math/commit/e65df3358ccdf7046eabc3b6bd7d9dc89b4051d7), logical index 2581. Its Cauchy–Schwarz inequality is correct. The suggested universal estimate over every seven-element, 14-free R, CV(N_R)^2 < cap_6/(1−cap_6)=3029/7751, is false even when gcd(R)=1. A lacunary family gives a closed histogram, not a sampled numerical failure. This refutes the proposed separated sufficient estimate; it does not refute LRC or the actual covering floor.

## The exact 14-sheet family

At threshold δ=1/14 choose k≥1, an odd m≥1, and positive odd B_1,...,B_(k−1), each divisible by 7. Let h_0=1, h_j=B_1···B_j. Put

    R={a,7m,7mh_1,...,7mh_(k−1)}

where a is coprime to 14 and distinct from the heavy speeds. All speeds are 14-free; a=1 makes R primitive. Define N_R(t)=#{j=0,...,13: all speeds in R are δ-safe at t+j/14}. Then, for uniform t mod1, the law of N_R is supported on {0,6,12}. Write p=(6/7)^k, q=(5/7)^k. Its probabilities are

    P(N=0)=1−2p+q,  P(N=6)=2(p−q),  P(N=12)=q.

Thus E[N]=12p, E[N²]=72(p+q) and CV²=(p+q)/(2p²)−1. Neither multiplying the heavy speeds by an arbitrarily large odd number m, nor enlarging their odd septimal ratios, changes this law.

Proof: for any t outside finitely many endpoints, the fourteen translates of a t by j/14 are a uniformly spaced grid, permuted since gcd(a,14)=1. Exactly two adjacent grid sites are dangerous; one has even j and one odd j, since a is odd. Consequently exactly six sheets of each parity survive the anchor speed a. Set u=7mt. At every heavy speed, the phase on an even-numbered sheet is h_j u and on an odd-numbered sheet it is h_j u+1/2 mod1. All surviving parities therefore contribute precisely six sheets each. The requirement on parity 0 is that h_j u lie outside the two sectors 0 and 13 of the fourteen-sector partition for all j; parity 1 excludes sectors 6 and 7. Both survive iff the four sectors 0,6,7,13 are avoided.

For uniform u, partition [0,1) into fourteen half-open sectors. Multiplication by an odd multiple B of 7 maps each sector onto an interval of length B/14 modulo 1. It visits floor(B/14) complete circles plus one half-circle of seven consecutive sectors, starting at 0 or 7. In either half-circle exactly 6 sectors are allowed for either single parity and 5 for both parities. The transition matrix for these Markov partitions therefore has constant row sum 6/7 when restricted to either single safe parity and 5/7 when restricted to their intersection. Conditional on a finite sector itinerary the last image is uniform on its sector, by the full-branch affine Markov property. The unconditional initial probabilities agree with the same row sums. Hence single-lane survival probability is exactly p and simultaneous survival q, proving the law.

## Primitive counterexample and exact threshold

For k=6, a=m=1 and all B_i=7, R={1,7,49,343,2401,16807,117649}. The three histogram numerators (denominator 7^6=117649) are 39962,62062,15625. The exact variance quotient is

    CV² = 2973732697/4353564672 = 0.68305697079... > 3029/7751 = 0.390788... .

This is an actual primitive seven-speed set, with no member divisible by14. Even with k=5 the quotient is 62280755/120932352>0.39; k=4 has 1253089/3359232<0.39. For large k the first term 1/(2p) grows as (7/6)^k/2. The claim that increasing the large speeds must reduce the CV is therefore not a valid uniform discharge. The source's *sampled* estimates retain their stated finite scope. If a narrower definition of covering imposes more conditions on R,Q, those must be checked separately; this directly disproves its displayed universal R-only estimate.

## A contrasting exact floor: downstream septimal separation kills the covariance

Adjoin a further B_k, also an odd multiple of7, and write H=B_1···B_k. Let Q=m H Q' (multiply every speed in an arbitrary finite positive bank Q' by mH). In the lifted family S=R∪14Q, the indicator 1_{Q-safe}(14t) is 1_{Q'-safe}(2H u). Conditional on every named itinerary through the last heavy sector h_(k−1)u, the phase h_(k−1)u is uniform within that sector. Multiplication by B_k traverses a union of complete periods and a half-period, and the function 1_{Q'-safe}(2v) is half-periodic. Its conditional expectation is therefore the full m_Q, regardless of the itinerary. N_R(t) depends only on the itinerary, so E[N_R·1_{Q-safe}(14t)]=E[N_R]m_Q. Integrating over all fourteen sheets gives the exact covering mass m_R m_Q, that is R'=1 when both masses are positive. This addresses a genuine family of unbounded R and Q, but not arbitrary correlated Q: high CV can coexist with exactly zero covariance.

There is also a direct positive witness with the unscaled bank Q={1,2,3,4,5,6} for the numerical counterexample above: take t=(1/7+2)/14=15/98. Then 14t=2+1/7 makes every Q-speed distance at least1/7; the anchor is safe, 7t has distance1/14 at the boundary, and each subsequent heavy power has distance1/2. A sufficiently small increase of t keeps all inequalities strict. Hence even a physical set with R'=positive may lie outside the CV certificate.

## Exact replay and transfer

With B_i=7, m=1, a=1,3,5, k=1..5 and a=1,k=6, evaluate every elementary interval midpoint on t∈[0,1/14) with grid denominator D=14a7^k. All danger boundaries are grid endpoints. For j=0,...,D/14−1 take numerator 2j+1 over 2D; for each of fourteen sheets add sheet*(2D/14), reduce each speed product mod 2D, and reject iff 14 times centered residue is <2D. The counts agree with the exact three-point law: 294,112 intervals and 17,850,392 individual velocity reads.

Archive connections: [paired Riesel sheet occupancy](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/euler-riesel-two-sign-optimal-mass-proof.md) retains the two remaining parity halves instead of their sum; here the parity lanes have exact named Markov survival. [Ramified q25/n12 audit](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/hypotheses/HYP-6820-q25-and-n12-uniformity-audit.md) separates an infinite obstruction family from a finite search; our septimal family plays that role for a scalar certificate. [Critical seven-comb tensorization](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-2928-critical-seven-comb-grid-tensorization-and-drift-tariff.md) preserves a literal normalized phase chart; here multiplication by an odd multiple of seven gives constant row mass, rather than a general comb independence assumption. The peer's [two-interval many-tail conductor](https://github.com/eliottcassidy2000/each-problem/commit/62cc922c820d11f27e082b70a42901b99cc97bcc) similarly keeps the shared phase: our exact R'=1 needs a named scale-aligned downstream bank and does not follow merely from a mass estimate. The remaining proof obligation is a joint phase estimate for arbitrary Q, not a tighter universal CV estimate.
