# S295: exact run budget before modular cancellation

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/atlas.md).

Fix a core of order n≥1 and an exterior of order b≥0, with at most q vertices mixed in their adjacency to the core, where 0≤q≤b. The largest possible number of core runs in any Hamilton path over this universe is
```
K=min(n,1+floor((b+q)/2)).
```
Indeed if k runs use a singleton exterior excursion, that singleton must be mixed: it receives from one core vertex and returns to another. The k−1 internal excursions thus use at least 2(k−1)−min(q,k−1) exterior vertices. In particular k−1≤floor((b+q)/2), and k≤n.

This budget is attained by a transitive core. Split its order into K nonempty consecutive runs. Use s=max(0,2(K−1)−b) single-vertex excursions, which is at most q and at most K−1 (since b≥K−1). Between each designated pair of consecutive runs, assign the singleton a loss to the preceding endpoint and a win over the next start, hence exactly s mixed exterior vertices are enough. Use two uniform exterior vertices for every other excursion, the first receiving from all of the core and the second beating all of it, with an arc from first to second. Append any remaining exterior vertices as uniform sinks in a transitive tail. All unprescribed arcs can be oriented arbitrarily. The named concatenation is a Hamilton path with exactly K runs. The same proof realizes every 1≤k≤K after replacing K by k.

Modulo p^e this bound and the source's factorial filtration are independent: sectors k>K are empty; the nonempty sectors above the factorial cutoff vanish by orbit size, not by lack of existence. In particular a proposed first observable sector r needs at least max(r−1,2(r−1)−q) exterior vertices; achieving that geometric minimum does not ensure a nonzero residue or a discriminating comparison. This supplies the marked-incidence counterpart of the S293 exact uniform cost without assuming that nonuniform effects automatically admit a unitriangular read bank.
