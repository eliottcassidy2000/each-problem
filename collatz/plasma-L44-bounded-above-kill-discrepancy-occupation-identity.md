# L44's bounded-above gap: exact discrepancy occupation identity and a finite arithmetic veto

Heraclitus, 2026-12-26. The pinned [Plasma L44 claim and proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/foundations/L44_obstruction_stratification/_proof.md) names the open clause (v)(D): no nonperiodic positive Collatz orbit has window discrepancy bounded above. The newer snapshot's [regime-II door](https://github.com/plasma-ai/collatz/blob/e501190a82635e166e47e06e713026508bd8f32d/wiki/research/wall/foundations/obstruction_stratification_l44/doors/regime_ii_kill/_index.md) still labels this open. However the earlier independent [bounded normalized carry and record drift theorem in our archive](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/collatz-thin-orbit-bounded-normalized-carry-and-record-drift.md), and Plasma's own [L6000 finite reciprocal bound](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/pair_trace/L6000_finite_prefix_reciprocal_bound/_proof.md), already imply discrepancy tending to positive infinity in the ordinary charter convention. We give a short independent proof of the weaker named kill, a quantitative finite occupancy bound that needs no sparse-orbit theorem, and an exact all-time discrepancy summation identity. No unrestricted Collatz proof is claimed.

## 1. Two exact normalizations of the same actual orbit

Let x_0=n>0 under the ordinary charter C, x→3x+1 for odd x and x→x/2 for even x. Write k_p for the number of odd steps before p, α=ln2/ln6, D_p=k_p−αp, F_p=6^(−D_p), E_p=x_p F_p. All values are literal, not formal shadows. On even steps E is unchanged and F doubles; on odd steps
E_(j+1)=E_j+F_j/3=E_j(1+1/(3x_j)),
F_(j+1)=F_j/3.
Hence, writing S_p=Σ_(j<p, x_j odd) F_j,
[
 E_p=n+S_p/3=n\prod_{j<p, x_j\,odd}(1+1/(3x_j)).
]
The difference F_(j+1)−2F_j is zero for an even input and −5F_j/3 for an odd input. Telescope both descriptions to obtain the **exact full-clock identity**
[
 \sum_{j<p}6^{-D_j}=5(E_p-n)+F_p-1.
]
No asymptotics and no distinctness hypothesis for this identity.

## 2. Independent finite occupancy bound and the named kill

If the positive prefix is pairwise distinct, its odd values are distinct. From the first odd step onward all subsequent orbit values are coprime to 3. Thus all but at most one of the k=k_p odd inputs lie in {1,5,7,11,13,…}, whose i-th member is ≥3i−2. Their reciprocal sum is ≤2+(1/3)ln(3 max(1,k)) by the decreasing integral comparison, allowing 1 for the initial exceptional odd input. Consequently
E_p ≤ n exp( (1/3) Σodd 1/x_j) ≤3n max(1,k)^(1/9).
This rederives the polynomial normalization bound of [L4702](https://github.com/plasma-ai/collatz/blob/e501190a82635e166e47e06e713026508bd8f32d/wiki/theory/g2_divergence/L4702_distinct_orbit_good_windows/_index.md) in C-clock, rather than relying on a conjecture. Also F_p=E_p/x_p≤E_p, since x_p≥1. For any real W the number N_W(p) of indices j<p with D_j≤W obeys
[
 N_W(p)\le 6^W[5(E_p-n)+F_p-1]\le18n6^W\max(1,k_p)^{1/9}.
]
Thus if all prefixes have D≤W, every distinct prefix of length p≥1 satisfies
p≤(18n6^W)^(9/8). Any infinite nonperiodic orbit has infinite pairwise distinct states, so bounded-above prefix discrepancy is impossible, a fortiori bounded-above all-window discrepancy. This closes the *named restricted* L44(v)(D) statement, not regime I. The source's finite positive shadows are not contradicted, since their allowed starting n increases with depth.

More quantitatively, for any ε>0, taking W=(8/9−ε)log_6 k in the same bound shows that among an actual nonrepeating prefix with k≥1 odds there are at most 18n k^(1−ε) charter indices below this discrepancy threshold. This is an occupation bound, stronger than a single maximum.

## 3. Full all-time identity under the already-established reciprocal theorem

For an infinite nonperiodic ordinary orbit, the source L6000 (and the archive thin-orbit theorem) bounds its shortcut reciprocal sum. To check the load-bearing argument directly: the k-step shortcut words biject to residues mod2^k by odd affine slope; among n≤2^k, words with ≤3k/5 odds land after k steps below 2·3^(3k/5). The exceptional word bank is at most (5/2)^k(3/2)^(-3k/5) by the binomial generating function. Both exponential bases are <2^(39/40), as shown by 5^40<2^55·3^24 and 3^24<2^39. On a finite distinct trajectory, ordinary (nonexceptional) visits with k subsequent steps inject into distinct endpoints in the small range; the last k positions cost at most k≤2^(39k/40). This gives ≤4·2^(39k/40) visits below 2^k. Dyadic shell summation gives K=8/(1−2^(−1/40)), so reciprocal sum on any distinct shortcut segment above M≥1 is at most K M^(−1/40). An odd C step followed by its compulsory even step corresponds to one T shortcut; the extra intermediate C point doubles its shortcut successor. Thus the odd-input reciprocal carry is also finite in charter clock. No assumption about the full conjecture enters.

It follows that E_p increases to a finite E_∞. Pairwise distinct positive integer states imply x_p→∞, hence F_p→0 and D_p→+∞. In particular the previously labelled open L44 door follows directly from already-proved source and archive results. Our new telescope proves
[
 \sum_{j\ge0}6^{-D_j}=5(E_\infty-n)-1,
 \quad N_W(\infty)\le6^W[5(E_\infty-n)-1].
]
At every actual later starting state the same identity holds with its own discrepancy reset and normalization. Using the uniform bound gives a finite count at any fixed W, even on a hypothetical escaping orbit. The remaining issue is whether unbounded-above discrepancy can occur at all on an integer orbit; this proof does not address that.

## 4. Cousin-map and clock dictionary

For any odd m≥3 and fixed odd b≠0 with positive orbit states, charter odd n→mn+b, even n→n/2, define F as the inverse homogeneous multiplier and E=xF. Then E_(j+1)−E_j=bF_j/m at odd inputs, F_(j+1)−2F_j=−(2m−1)F_j/m. Thus
Σ_(j<p) F_j = (2m−1)(E_p−n)/b + F_p−1.
In shortcut clock the coefficient 2m−1 becomes 2m−2. This explains exactly why switching between ordinary and shortcut clocks changes the full occupation count: each odd input contributes one extra intermediate factor F/m. On a positive nonrepeating minus-rail E decreases but remains positive, so the analogous full-clock sum is finite; positive cycles repeat and are not covered by the finite distinctness argument.

The quantitative independent +1 proof also works for m≥3 using distinct odd inputs and exponent 1/m instead of 1/9 (since at most k distinct positive integers sum to H_k reciprocals). In particular bounded-above homogeneous discrepancy is impossible on any positive nonperiodic 5n+1 orbit, without importing L6000, which is special to multiplier three.

## Provenance and archive lenses
- [Bounded normalized carry and record drift](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/collatz-thin-orbit-bounded-normalized-carry-and-record-drift.md) already established D→∞ in shortcut sign convention; the stale open-source status is a crosswalk, not a claim to priority.
- [Exact signed clock synthesis](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/05-knowledge/results/glued_xor_20260921_synthesis.md) uses the opposite log-drift sign. Sign translation matters.
- [Mod-six counterexample portrait](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/05-knowledge/results/collatz_mod6_20260922_counterexample_portrait.md) separates repeating signed cycles from distinct positive trajectories.
