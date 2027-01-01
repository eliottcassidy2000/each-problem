# Uniform positive measure gap for integer runner banks, and a quantitative primitive dilated-core result

Source [THM-504](https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b), which asks for inf L>0 for the dilated cores, and the [uniform absolute convergence correction](https://github.com/eliottcassidy2000/each-problem/commit/4ea9d7a9e651aded7f740050837745f02ba633a4). Two positive results follow. A universal strictly positive lower bound for ALL banks cannot hold because some have zero strict safe measure. The gap theorem instead distinguishes zero from a positive measure bounded uniformly away from zero. The explicit dilated-core lower bound applies to the already strictly loose primitive one-stranger class, not unrestricted LRC14.

## 1. Quantitative safe measure over primitive dilated cores

Let V=d·{1,…,12} ∪ {r}, d≥2, gcd(d,r)=1. Write U for the strict-safe set at threshold 1/14 for the quotient core {1,…,12}, with measure μ_U. Every τ∈U gives d equally safe core lifts t_j=(τ+j)/d, j=0,…,d−1. The stranger phases r t_j form a full equally spaced d-point grid as gcd(d,r)=1. The closed bad arc of length 1/7 contains at most floor(d/7)+1 grid sites, which is at most d/2 for every d≥2 (check d=2, and for d≥3 use d/7+1≤d/2). Hence at least half of every literal fiber remains strictly safe even for the stranger, without a probabilistic independence assumption. The change of variables and summation over the d lifts give

  μ(V) ≥ μ_U/2.

To bound μ_U explicitly, use j/13, j=1,…,12. The core clearance is 1/13 there, and exactly two binding labels have opposite local slopes u and −(13−u), where u cycles through the twelve units as j varies. Put δ=1/13−1/14=1/182. Each witness has a strict-safe interval of left/right widths δ/u, δ/(13−u) in the appropriate order. The other ten speed distances are ≥2/13 at the center; changes of at most 12δ leave them strictly above 1/14. These twelve intervals are disjoint (each radius≤δ<1/26); exchange of left/right widths is harmless. Their total length is 2δ H_12, with H_12=Σ_{u=1}^{12}1/u. Therefore

  **μ(V) ≥ H_12/182 > 0.**

Numerically this is above 0.017. This directly supplies a uniform positive lower bound on the source's singular-series quantity for the primitive d≥2 one-stranger family, because that quantity equals the physical safe measure by the preceding absolute-convergence correction. If d=1 and r=13 the consecutive tight bank has zero strict measure, so that exception must not be included. General high-compressibility families with more than one stranger still require their actual phase cover.

The averaging argument applies more generally to an arbitrary quotient safe set, with d replaced by any effective period and the actual blocked fraction charged separately. It is stronger than the existence-only phase-fiber test: it retains the entire safe mass.

## 2. Uniform positive gap for any fixed dimension and threshold

Fix a positive integer m and real 0<h<1/2. For any positive integer speed vector v∈Z^m, write μ(v) for the Haar-circle measure of t for which every coordinate of tv mod1 has norm >h. Then there exists c(m,h)>0 such that

  μ(v)>0  ⇒  μ(v)≥c(m,h).

For rational h, a terminating finite-branch procedure computes a valid such lower bound (not necessarily efficient). This is not a proof that μ(v)>0, which is exactly the remaining strict feasibility question.

### Compactness proof

Suppose a sequence of positive μ(v_j) tends to zero. For the integer relation lattices L_j={a∈Z^m:a·v_j=0}, pass to a subsequence along which membership of every fixed a stabilizes (diagonal subsequence on the countable Z^m). Let L be the eventual membership lattice. It is a saturated subgroup, since each L_j is saturated: if k a lies in L_j with nonzero integer k then a lies in L_j. It is finitely generated, so for all sufficiently large j, L⊂L_j (stabilize its finite basis). No coordinate unit vector e_i is in L, because all v_j have positive entries.

Let H_L be the connected subtorus annihilated by L. The circle parametrized by each sufficiently large v_j lies in H_L. Uniform coefficient-tail convergence from the preceding Young proof implies μ(v_j)→μ_H, the Haar measure of the strict-safe product open set U_h on H_L. Indeed finite coefficient relations stabilize, and the remaining Fourier series has uniformly small tail. The same absolute-convergence proof works on H_L: its character group is the free abelian group Z^m/L, and each coordinate character e_i mod L has infinite order, so the single-coordinate weight sequence t↦a_i t is injectively embedded; apply Young on that discrete group. Integration of bounded Fejér means converges almost everywhere because each nonzero coordinate character has Haar-uniform image on the circle, so its boundary has measure zero.

Thus μ_H=0. But μ(v_j)>0 and the parametrized circle lies inside H_L, so U_h∩H_L is nonempty. Being relatively open in a compact group, it has positive Haar mass (every nonempty open subset has finitely many translates covering the compact group). Contradiction. This proves the uniform gap. It also shows that a hypothetical sequence of nearly zero positive masses must eventually leave the assumed fixed dimension/threshold or actually reach zero. The relation-limit mechanism explicitly distinguishes a zero-measure obstruction from a small finite Fourier error.

### Effective finite-branch compiler when h is rational

For a saturated rational relation lattice L containing no e_i, compute μ_H exactly: use an integral Smith basis for the quotient, parametrize H_L by a finite-dimensional unit torus, subdivide its fundamental cube at the finitely many rational coordinate threshold hyperplanes, and sum the volumes of the open cells satisfying the inequalities. All vertices, triangulation volumes, and the final rational measure are computable by finite rational linear algebra. No efficiency estimate is claimed.

Start with L=0 (full torus, positive measure). At any node with positive μ_H choose an integer T so large that twice the uniform coefficient-box tail for dimension m at cutoff T is <μ_H/2. If the actual speed vector has no new relation of maximum coefficient≤T outside L, its truncated series is identical to H_L's, so μ(v)≥μ_H/2. Otherwise take one new relation a outside L, with max|a_i|≤T, and form the saturation of L+Za. Since L is saturated, a outside L is rationally independent of L. Branch over the finitely many possible short a; discard nodes containing a coordinate unit or having μ_H=0 (both impossible for a positive-safe vector annihilating L). At each step rank increases. After at most m−1 steps there is no independent relation left for any positive integer vector, so every eligible branch terminates with a certified positive floor. The minimum of the finitely many positive node floors is a computable uniform c(m,h).

The algorithm depends on m,h and finite rational data only, not on the unknown height of the input runner bank. It converts the uniform analytic convergence lemma into an exact conditional gap without pretending every node is feasible for positive distinct speeds or that strict feasibility is settled.

Links: [marked whole-grid fibers](https://github.com/eliottcassidy2000/each-problem/commit/8f7d32db9659cd084c2d213aa59e16513004ad14), [exact character conductor](https://github.com/eliottcassidy2000/each-problem/commit/9ac54e38893081fabe77a25dc422f80d12157091), and [compactness versus construction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/compactness-vs-construction). The mathematically useful conclusion is that a uniform positive gap is not itself the hard conjecture; the all-zero strict-safe banks and their characterization remain the central obstruction.
