# Pure covering designs: all near-disjoint phases via Shannon's multigraph theorem

25 Dec 2026. Extends the [third exact threshold](https://github.com/eliottcassidy2000/each-problem/commit/8d2ee7e3e910f3638d1d280ba8b7d636a8023ae0) to arbitrarily many overlap phases in one theorem. This is solely extremal finite set geometry, not a protocol or security interpretation.

Let C(n,k,f) cover all f-subsets by k-subsets of [n], n≥k≥f≥1, r=n−k≥2. Complement blocks are r-sets with hitting number τ≥f+1. Suppose there are e=f+1+h complement blocks, with integral overlap budget h≥0. Then necessarily
    n ≥ e r−h floor(3r/2) = (f+1)r−h floor(r/2).
For every 0≤h≤floor((f+1)/2), this threshold is attainable. Thus for all such h, C(n,k,f)=f+1+h precisely in the corresponding nonempty near-disjoint interval
    N_h≤n<N_(h−1),  N_h=(f+1)r−h floor(r/2),
with the h=0 interval simply n≥N_0. The inequality remains a necessary lower bound for larger h; attainability is not asserted there.

## General weighted-overlap lemma
For any family of e r-sets with transversal τ≥e−h, write W=Σ_(points x)(degree(x)−1)_+, the total overlap saving relative to e·r physical incidences. We prove
    W ≤ h floor(3r/2)
by induction on h. A point of membership d cannot have d>h+1, since selecting that point and one for every uncovered block gives a transversal of size at most e−d+1<e−h.

If all points have degree at most two, make the literal loopless overlap multigraph on block labels, one edge for every point of degree two, preserving parallel copies. Its maximum degree is ≤r. Any matching of h+1 edges would give h+1 distinct points each hitting two blocks and then one point for each remaining block, contradicting the hitting threshold. Thus matching number≤h. Apply [Claude Shannon, A Theorem on Coloring the Lines of a Network (1949)](https://doi.org/10.1002/sapm1949281148), the classical multigraph edge-coloring bound floor(3r/2). Every color class is a matching of size ≤h, and the number of physical overlap edges equals W. This proves the inequality in this case (and handles h=0).

Otherwise pick a point belonging to a set S of d≥3 block names. Remove those d blocks, leaving each remaining block still of size r. Any transversal of the remaining family, augmented by the chosen point, hits the original. Thus its hitting number is at least e−h−1, and since the number of remaining blocks is e−d its savings budget is at most h−(d−1). This is strictly smaller than h, and nonnegative by the point-degree condition.

Let W' be overlap saving of the remaining family. For each physical point with original membership M, the difference in savings after deletion is at most |M∩S|, with a discount of one if M is nonempty and contained entirely in S. The chosen point guarantees such a discount. Summed over all points,
    W−W'≤dr−1.
For every d≥3 and r≥2,
    dr−1≤(d−1)floor(3r/2).
For even r, compare dr against (d−1)·3r/2; for odd r=2q+1 the difference between the right side and dr−1 is (d−3)q≥0. By induction,
    W≤(h−d+1)floor(3r/2)+(d−1)floor(3r/2)=h floor(3r/2).
This proves the general lemma with literal integer overlap charges. Empty residual families cause no issue (their W'=0). Since the union size equals er−W, the necessary universe bound follows.

## Exact construction in every stated phase
Use h disjoint groups of three complement blocks. Each group consists of three r-sets on disjoint pair-exclusive regions of sizes floor(r/2),floor(r/2),ceil(r/2), adding private sites to size r. Such a group has total overlap floor(3r/2) and hitting number2. There is no triple intersection and each pair intersects because r≥2. Add e−3h=f+1−2h disjoint blocks, also disjoint from every group. This number is nonnegative exactly when h≤floor((f+1)/2). The total hitting number is 2h+(e−3h)=f+1 and union size is N_h. Unused universe sites can be included freely. The necessary bound for all smaller e excludes them whenever n<N_(h−1), yielding the exact stated covering number.

There is a useful arithmetic tie here: the same triangle coefficient floor(3r/2) controls the edge-coloring theorem and the exact overlap saving. A point of degree d≥3 cannot beat the coefficient per unit of the hitting-number savings; the induction shows why higher-arity overlaps do not improve the optimum in these ranges.

Archive connections: [triangle/edge support weighting](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [literal co-occurrence gradient](https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783), and [independent versus shared count](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4). The open next design regime is h>floor((f+1)/2), where disjoint triangle clusters no longer fit on the e block labels. No conjecture or protocol conclusion is asserted.
