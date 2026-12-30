# Transfer 1759 (Opus S518): corrected composite unit-wall aperture count and exact first-pass test

The pinned manifest's S518 commit contains the [literal S518 reflection](https://github.com/eliottcassidy2000/math/blob/238d0d2a24678d0d85eb0f5962d0e43e29916587/07-reflections/lrc-n145-whacky-reframes-s518.md), along with later S519 changes. The reflection proposes unit walls a/145, an antipodal aperture, and passage of the zero-residue embryo. Its counting inference needs a composite-modulus correction: a missing nonzero residue need not be a unit.

## Exact aperture census at arbitrary odd modulus n
Let n−1 distinct positive speeds, threshold 1/n, B speeds divisible by n, and U the number of DISTINCT unit residues of the speeds modulo n. For each a∈(Z/n)*, at t=a/n all nonzero residues are safe and the B zero residues are the blockers. Among nonzero runners the positive-direction boundary is pinned exactly when the residue −a⁻¹ occurs; the negative-direction boundary is pinned exactly when a⁻¹ occurs. Here pinning is a literal equality at fractional part (n−1)/n or 1/n; a small step in the indicated direction makes that runner unsafe.

Hence there are precisely φ(n)−U positive apertures and φ(n)−U negative apertures. Both occur at a wall iff neither ±a⁻¹ appears. If A is the number of antipodal unit pairs with both residues absent and D the number with exactly one absent, then there are 2A walls with both directions open, 2D walls with exactly one, and φ(n)−2(A+D) with none. Counting moving runners gives U≤min(φ(n),n−1−B), so at least one aperture is forced exactly at the budget B≥n−φ(n). The bound is sharp: for B≤n−1−φ(n), explicitly occupy every unit residue using one representative, choose B distinct positive multiples of n, then fill remaining slots with distinct nonzero nonunit speed representatives or additional distinct lifts of unit residues.

At n=145=5·29, φ(n)=112, so the universal aperture threshold is B=33, **not B=1**. A single missing nonzero residue may be nonunit. Every budget B=1,…,32 admits actual distinct positive speed sets with all 112 unit residues loaded, hence no unit-wall aperture at all. This corrects the counting step, not the Lonely Runner conjecture. For prime n the original argument remains exact since every nonzero residue is a unit.

## Literal embryo race at a chosen wall
Assume B>0. Write r_v=(av mod n) in {0,…,n−1}, positive integer v. For direction + define
    T_ext= min_(r_v≠0) (n−1−r_v)/(n v),
and define its reflected negative counterpart with r_v−1 instead. Empty min is +infinity. Among the zero-residue speeds write z_min, z_max for the smallest and largest actual speeds. On their first post-wall turn, ALL are safe at distance δ exactly when
    1/(n z_min) ≤ δ ≤ (n−1)/(n z_max).
For the nonzero residue speeds, on their current lift all remain safe exactly for 0≤δ≤T_ext in the chosen direction. These intervals follow from straight-line fractional coordinates before any wrap; their upper ends lie strictly before the relevant wraps. The initial-aperture passage, keeping nonzeros safe throughout and not allowing any zero runner to complete a wrap, therefore exists iff
    z_max≤(n−1) z_min
and
    v ≤ m_v z_min for every nonzero residue runner,
where m_v=n−1−r_v in direction + and m_v=r_v−1 in direction −.
In that case δ=1/(n z_min) is an explicit witness, including equality. For strict positive mass require strict inequality in each upper-bound comparison. These are necessary and sufficient for this precise first-pass route, not for all later reentries.

If all nonzero speeds are ≤z_min, any open direction automatically meets the nonzero comparison (m_v≥1). Thus a sufficient theorem is: B≥n−φ(n), zero-speed ratio ≤n−1, and all nonzero speeds ≤z_min imply an explicit witness. In the large ratio or fully unit-loaded cases this route alone is insufficient. CRT and later-wrap paths remain open.

Three archived lenses: [S518 composite wall](https://github.com/eliottcassidy2000/math/blob/238d0d2a24678d0d85eb0f5962d0e43e29916587/07-reflections/lrc-n145-whacky-reframes-s518.md), [forced odd residues](https://github.com/eliottcassidy2000/math/blob/2f711fc193f96613801500444d56a62334d45535/05-knowledge/results/lrc14_forced_odd_residues_t17_derivation_opus_S73.out), and [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The actual obstruction is a unit-residue coverage bank and a speed-scale comparison, not merely a count of all missing residues. This is complementary to the [directed endpoint-cycle criterion](https://github.com/eliottcassidy2000/each-problem/commit/9c3ebebb0e5d7c9f20271ec3da74454ba6ab4912).
