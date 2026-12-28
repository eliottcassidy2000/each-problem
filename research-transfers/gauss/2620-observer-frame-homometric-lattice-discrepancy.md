# Transfer 2620 — Observer-frame average, gap inversion, and homometric lattice discrepancy

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46688 (S172, HYP-3007/T1091), extending the Poincare/worldline-frame ledger to a physical group-average over observer velocity. This is a circle calculation, not a relativistic speed invariant.

At time t=a/q with gcd(a,q)=1, let R be the distinct runner positions av mod q, with circular successive gaps g_1,...,g_r summing to q. For observer speed w uniform modulo q and strict clearance >h, put m=floor(qh). Then
 N_m=#good w=Σ_j max(g_j−2m−1,0).
Proof: aw visits every observer residue once. A gap of size g has g−1 interior residues; the first and last m are forbidden, leaving precisely max(g−2m−1,0). Duplicates do not create new forbidden positions. For a continuous observer position, normalized good length is (1/q)Σ_j max(g_j−2qh,0).

The continuous threshold function recovers the whole multiset of gaps: its derivative between breakpoints is −2 times the number of gaps satisfying g_j>2qh. The lattice threshold function on all integer forbidden widths k (equivalently the abstract erosion of each gap) L(k)=Σ(g_j−k)_+ has second difference L(k−1)−2L(k)+L(k+1)=# gaps of size k. Actual symmetric integer erosion uses only the odd k=2m+1; one must not assert that these samples recover arbitrary gap multiplicities individually. Its missing parity is a genuine extra sampling coordinate.

## Exact collision at the physical threshold 1/14
On Z/14 take A={0,1,2,8,11} and B={0,1,3,6,7}. Both unordered minimal circular difference histograms at distances 1..7 equal (2,1,2,1,1,2,1); hence the full signed pair-difference multiset is equal as well. Their circular gaps are (1,1,6,3,3) and (1,2,3,1,7).
They have equal continuous good fraction 6/14 at threshold 1/14, but the lattice good counts differ: 3 versus 4. For every positive integer b use q=14b and the actual primitive positive speed sets {1+b x:x∈A} and {1+b x:x∈B} at time 1/q. Full circular pair-difference histograms still tie, and continuous phase fraction remains 6/14. The discrete good counts become exactly 6b−3 and 6b−2. The gap-count proof above verifies this infinite family with no enumeration. Both sets have speed 1, so are primitive without common dilation.

This isolates an *endpoint-component* surcharge, not a spectral pair difference. In particular frame averaging over integer velocity is not the same as the Haar average over continuous observer phase; even keeping both the complete pair histogram and continuous good mass loses one discrete observer label. A given observer speed is still a separate marked choice. This is not an unrestricted LRC statement.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/8ad5b4d5b87fc3ce15127e9b6ceb2209f35ceafd — Poincare rapidity metric: choose the measured coordinate first
- https://github.com/eliottcassidy2000/math/commit/3ea54c040ae1cc5563ba61e3160c723a8d7b66b8 — shadow dichotomy refuted: many covers collapse to one shadow
- https://github.com/eliottcassidy2000/math/commit/829b774c31a44780e1ec9c2102807bd4f4382b49 — drag strip witnesses at base AP optima: retain literal endpoints

Peer connection: Euler's unit numerator extension at q=45 (Slack 1798441031.204249) shows nonunit tiles cannot be omitted. Here even an exact pair-difference shadow loses the count of the integer observer phases; neither bank alone reads the whole orbit.
