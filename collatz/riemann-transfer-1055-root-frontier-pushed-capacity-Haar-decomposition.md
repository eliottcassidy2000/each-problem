# Transfer 1055 / 5047 — S42 ROOT frontier: exact pushed-capacity decomposition

Source: actual [S42 session letter](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [frontier note](https://github.com/eliottcassidy2000/math/blob/95b55e703be284d4a61b3fc91268dd6b68e594e1/05-knowledge/results/root_frontier_penrose_20261017.md), [HYP-9290](https://github.com/eliottcassidy2000/math/blob/95b55e703be284d4a61b3fc91268dd6b68e594e1/05-knowledge/hypotheses/HYP-9290-frontier-energy-cone-of-the-stopped-root-transport.md), and [incremental replay code](https://github.com/eliottcassidy2000/math/blob/95b55e703be284d4a61b3fc91268dd6b68e594e1/04-computation/experiments/root_transport_frontier_energy_20261017.py) read in full. Stable ID opus:2026-10-17:S42. The archive's large finite scan supports but does not prove HYP-9290. This transfer proves a deterministic scale-refinement identity with an independent much smaller physical replay.

## 1. Scope of the first-landing currents

Use the source's seed stripping s≡5 mod8 → (s−1)/4, odd-seed transport P, and its signs. On ROOT-supported seeds f is ±1 and transport along a path from x to u has sign f(x)f(u), so the sign-gauged coefficient r_Y(u)=f(u)c_Y(u) is the sum of initial source charges f(m)k_N(m) that first land at u. ROOT sources hit every height frontier Y≥1. No assumption of universal ROOT membership is needed.

One scope detail: if a frontier were to contain a non-ROOT seed, that seed can already carry an initial current while f=0, and the unconditional identity c_Y(u)=f(u)R_u is not justified there. The rooted projection r_Y handles this without assuming the conjecture; its energy is ≤ the energy of the full hitting vector. On any verified all-ROOT finite frontier, the two energies agree and every source that lands there is ROOT-supported. This includes the frontiers in the replay below.

## 2. The exact Markov/conditional-expectation law across scale

Let U and V be finite nested stopping frontiers reached by every ROOT-supported source, with V⊆U. For height frontiers U=S_Z, V=S_Y, Z≥Y; for each rooted u in U let π(u) be its first entry into V under the same transport, including u itself when u∈V. Paths first cross U before crossing V, so

    r_V(v) = Σ_{π(u)=v} r_U(u).

This applies to the actual marked first-entry map; it does not require forward-closed height frontiers or discard excursions that leave a height. Restrict to rooted frontier vertices throughout. In sign coordinates this is a signed summation, not projection by mere height truncation.

Give fine vertices arbitrary weights w(u)>0, and **push their capacities**, W(v)=Σ_{π(u)=v}w(u)>0. Set
    Q_U=Σ_u r_U(u)^2/w(u),  Q_V=Σ_v r_V(v)^2/W(v).

Then the exact identity is

    Q_U−Q_V
      = Σ_v Σ_{π(u)=v} [r_U(u)−w(u)r_V(v)/W(v)]²/w(u) ≥0.        (1)

Expand within each fibre using its defining sums. Equality iff current per unit capacity r_U(u)/w(u) is constant in each fibre. The comparison and equality condition are sharp over arbitrary fine currents. The coarse energy is exactly the minimum fine energy among all vectors with the prescribed coarse readings, attained by the capacity-proportional lift. Equivalently, in weighted L² the density r/w is projected onto the subspace of fibre-constant densities.

The unweighted merge used in the archive is NOT a contraction. Its exact squared operator norm is max_v |π⁻¹(v)|; Cauchy-Schwarz proves the upper bound, and equal currents on a largest fibre, zero elsewhere, attain it. Therefore an unweighted apparent climb by a factor ≤ this number is not evidence of increasing weighted energy. Nor does monotonicity of the weighted energy by itself prove a bound on the fine energy.

## 3. Multi-frontier Haar decomposition and marked observer

Fix an actual nested bank U_0⊇…⊇U_k, U_k={1}. Start with unit weights at U_0 and push at every step. The weighted densities at each level are conditional expectations of the top density under the corresponding partition of U_0. Orthogonal nested projections give the exact, nonnegative decomposition

    E_(U_0)(N) = R(N)^2/|U_0| + Σ_(i=0)^(k−1) D_i(N),

where D_i is the right side of (1) for the adjacent levels (capacities are inherited, not reset). The detail vectors lift back into mutually orthogonal subspaces of the original fine space. In particular every squared contrast at an adjacent frontier has an exact ledger; cancellation of different levels is impossible in this weighted decomposition.

For general top weights, the residual norm determines the maximum error of predicting any marked fine linear observer a·r_U from the coarse vector. Its predicted value is Σ_v r_V(v) ā_v with ā_v=Σ_{π(u)=v}w(u)a_u/W(v). Subtract and apply weighted Cauchy-Schwarz:

    error² ≤ (Q_U−Q_V) · Σ_u w(u)(a_u−ā_(π(u)))².

This is optimal given the coarse vector and that residual norm: choose the fine residual proportional to w(u)(a_u−ā_(π(u))), which has zero sum in each fibre. In particular the ROOT total, a=1, has no residual error whatsoever; individual arbitrary marked basins need the contrast, not only the integrated total.

For a fixed bank the cone E_(U_0)=O(N) is equivalent to R²=O(N) and **every** detail D_i=O(N), and boundedness of any one scalar total does not bound the other independent contrasts. This supplies a deterministic basis for testing the archive's open two-time Gram of first arrivals. The archived unweighted profile, and S41's ideal random-merge martingale, do not automatically control these actual marked contrast currents.

## 4. Independent exact physical replay

Read the archive's three-source update code: at N it adds w(4N−3), w(4N−1), thr(2N−1), where w(m)=2 if m≡2 mod3, else −1 and thr(m)=−2 if m≡1 mod3, else 1. For each source use physical first entry independently at each frontier and add f(m) times its coefficient. Compute f by first shortcut hit of 1 with a 5,000-step fail-closed cap, for all n≤32768; every run hits. Independently compare each current sum to the ordinary H(4N)−H(N) prefix sum. At every N∈1..8192 compute all seven vectors, verify the signed-gauged push map and equation (1) with one exact integer common denominator. 49,152 adjacent-level checks, 57,344 current-sum checks, no failure. Source labels, not random signs, used.

Heights: [1000,300,100,30,10,3,1]. Number of seeds: [375,113,38,11,4,2,1]. Largest inherited capacity at each level: [1,19,57,159,201,352,375].

Over 4096≤N≤8192, descriptive maxima, divided by N:
| height | raw E_Y/N max | pushed Q_Y/N max |
|---:|---:|---:|
|1000|2.077497|2.077497|
|300|1.999627|0.645261|
|100|2.354861|0.287242|
|30|2.400506|0.088313|
|10|4.189886|0.039372|
|3|9.285714|0.026426|
|1|9.080152|0.024214|

The pushed Q values decrease pointwise as required; the raw maximum climb near ROOT is largely a consequence of changing the capacity convention. The means of D_i/N across the consecutive transitions are
[1.356075,0.320876,0.175545,0.030357,0.014802,0.006601].
The maxima are [1.461625,0.414706,0.216983,0.056115,0.026737,0.017234]. This is a short range only. Most of the measured fine energy sits in the high-frontier contrast, not in the ROOT scalar. No extrapolation to infinite depth is made.

Replay skeleton: for each fine seed u≤1000 compute its first entry into each immediately lower frontier by the actual P loop. Initialize capacity 1, sum capacities along each map. For every source increment, independently compute its landing at all seven heights; update r_Y using the exact shortcut parity. Compare each pair by summation and the integerized expression in (1), multiplying through lcm of the denominators w(u), W(v), w(u)W(v)^2. Compare total to H(4N)−H(N).

## 5. Connections and remaining question

- [Ferrers weighted tariff and medians](https://github.com/eliottcassidy2000/math/commit/deaa365cd09fbfa61497a5ceb949acce4b6f229d): the cost has to use the correct inherited weights, not uniform new ones.
- [S62 deep 2–3 duality and beta basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64): separating coordinates in a basis makes distinct missing relations visible.
- [Prime tournament H3 with high connectivity](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0): global connectivity alone does not read the named internal classes; here scalar ROOT does not read local contrasts.
- Recent [Lagrange all-clock stopped parity sandwich](https://github.com/eliottcassidy2000/each-problem/commit/7ee2a4367bf7d044c0887c2a7a3a69e0ebc25998) retains the physical stopping clock and proves a lower-tail deduction conditional on the cited density theorem. That addresses lifetime and parity-count balance, not the alternating sign of the first-hit charges. The marked Gram of these contrasts is the separate missing register.

Next: can one bound the actual first-arrival contrast increment covariance in each fibre from the 7/4 weighted return/branch budget? This would address the largest detail rather than treating the termination climb as a stochastic independence assumption. HYP-9290 and Collatz remain open; this is an exact finite-frontier identity and an independently replayed physical example, not a uniform energy bound.
