# Two nested cuts price reversals of prescribed tournament arcs

Let an odd board have N=2m+1 sites and a partial orientation. A final completion must be regular; an initially prescribed arc may be reversed at cost one, and unfixed arcs cost zero. Put

    Δ(S)=# prescribed arcs from S to its complement − |S|(N−|S|)/2.
    p(U,S^c)=# prescribed arcs from U to S^c.

The exact minimum number of prescribed arcs reversed is

    max_(U⊆S) [Δ(S)+Δ(U)−p(U,S^c)].

This differs from the one-cut score-defect minimum when prescribed arcs cannot be changed. For an even board, freely adjoin one apex, evaluate this same formula on the odd board, and delete the apex. The result is the exact repair cost to near-regularity on the original board, because every near-regular board has a unique regularizing apex, and no apex arc was prescribed.

## Proof of the three-level optimal potential

For each unordered pair e and endpoint v let c_e(v) be the reversal cost of choosing v as the tail. For any real potential y, every regular completion has cost at least

    ∑_e min_(v∈e)(c_e(v)+y_v) − m ∑_v y_v.

We show equality for an optimal completion and y taking only values 0,1,2. Orient the arcs as in an optimal regular completion and give u→v weight c_{uv}(v)−c_{uv}(u). There is no negative-weight directed cycle: reversing a directed cycle preserves all scores and would improve the completion. Hence shortest path distances are defined and integer. Every regular tournament has directed diameter at most two: if u has neither an arc nor a two-step path to v, then v beats u and all outneighbors of u, violating equality of scores. The weights are at most one, so distances from a fixed source have range at most two, by appending an at-most-two-edge path between any two vertices. Take y as their negatives, shifted to minimum zero. For every chosen u→v, the shortest path inequality makes c_{uv}(u)+y_u≤c_{uv}(v)+y_v. Thus the bound is attained.

Set S={y≥1}, U={y≥2}. The always present min(y_u,y_v) sums to binom(|S|,2)+binom(|U|,2). A prescribed u→v has an extra 1 exactly when y_u>y_v, meaning it crosses at least one of these layered cuts in the prescribed direction. Prescribed arcs from U to S^c were counted twice and must be subtracted once. The vertex-capacity subtraction splits across the two layers, yielding the formula.

## Sharp separation from degree defect

If D=max_S Δ(S), then D≤repair cost≤2D. Both bounds can be attained. For the upper one at N=5, start with the regular cyclic board with steps 1,2 modulo 5 and reverse 0→1 and 1→2. Declare all its arcs prescribed. The sole excess-score site is 2 and the sole deficit is 0, but their mutual arc is 0→2. The degree defect is one; no single arc reversal can regularize; restoring the two original arcs does. The complete two-layer formula was checked against all 24 labeled regular five-site boards on every one of the 3^10=59,049 partial orientations, allowing prescribed arcs to disagree at cost one.

This is a finite repair price for incompatible prescribed cards, complementing the [P5 support classification](https://github.com/eliottcassidy2000/each-problem/commit/779cd47708bcfdf79c15f9fed68d9522172be78d). It does not assert qualitative probability representation.
