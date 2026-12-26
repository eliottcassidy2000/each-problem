# Moore-57: radius-one equitable partitions with one double or triple head cell

Conditional on a diameter-two Moore graph of degree 57. Extends the [all singleton heads rigidity](https://github.com/eliottcassidy2000/each-problem/commit/c3771511ae134a1e18454626c14319c0ee57a517). Fix a root, partition it as a singleton, and partition its heads as singletons except exactly one cell H of size h=2 or3. Classify equitable refinements of the leaf layer. This is a structural constraint conditional on existence, not a disproof.

Let r=57−h singleton head branches. Equitability distinguishes the leaf unions by the head cell; an equitable leaf cell over H has size h*l since each head in H has the same number l of neighbors in it. Other leaf cells lie in individual singleton branches. For two singleton branches their unique perfect matching transports whole cells bijectively. The induced leaf graph on the r singleton branches is connected: its r−1 regular component indicators have the same vertex counts on each branch, because every matching restricts bijectively within a component. If disconnected a nonzero component-constant vector orthogonal to all branch indicators would have Rayleigh quotient r−1>7, impossible since the full leaf graph restricted to zero-branch-sum vectors inherits eigenvalues 7 and −8. Extend that vector by zero on the other branches; its full Rayleigh quotient is the same. Thus all singleton-branch leaf cells have one size s dividing56.

Every leaf cell X over H sends exactly one neighbor per vertex to each singleton branch, hence all these neighbors lie in a single cell Y of size s in that branch. Reverse equitability gives |X|=s d for some positive integer d and Y→X quotient entry d. Pairwise common-neighbor uniqueness bounds:
```
r s binom(d,2) <= binom(sd,2), hence (r−s)d <= r−1.
```
Count pairs of X vertices sharing a neighbor in each singleton branch; these are disjoint pair sets. In particular for r=54 or55, s<=14 implies d=1, and s=28 implies d<=2.

### h=3
If s<=14, no divisor s of56 is divisible by3, contradicting |X|=s d and 3|X|. If s=28 then d<=2, again impossible. Thus s=56 and d<=3 since total over H is168. Divisibility implies d=3: the whole H leaf union is one cell. All singleton branches are unsplit. This is the unique partition with a single three-head cell.

### h=2
Within the double-head leaf union, the edges are a perfect matching. Equitability therefore sends each cell X bijectively to a cell X' of the same size, possibly itself. Let Q be the equitable quotient matrix and z the vector of cell sizes. The Moore identity Q²+Q=1 z^T+56I gives its X diagonal as 56+|X|. Independently Q²_XX=55d+|X|/2+1: r=55 singleton branches each contribute d, the head cell contributes |X|/2, and its internal perfect matching contributes1. Thus
```
Q_XX = 55(1−d)+sd/2.
```
Since 0<=Q_XX<=1, if d=1 this forces s=2. If d=2 it forces 55<=s<=56, so s=56. If s=56, d<=2; if s=28, d<=2 already; and smaller s gives d=1. Therefore only two possibilities:
- s=56,d=2: branch union partition, with whole double-head leaf union one cell (112 vertices).
- s=2,d=1: all leaf cells size2 and all double-shore leaf cells internally matched. Every cell of the entire partition has size one or two. Simultaneously transposing the two vertices in every size-two cell is an automorphism of order2: between equal pairs, the bipartite graph is regular and hence empty, matching, or complete; adjacency to singleton cells is uniform. This possibility is eliminated if one invokes Ishida's [No involutions in the missing Moore graph](https://arxiv.org/abs/2606.29183). We do not claim a new independent proof of that external theorem.

Therefore under the published no-involution result both h=2 and h=3 have only the coarse branch union quotient. The h=3 statement is independent of that external theorem.

The crucial information is named singleton-branch pair collisions and the diagonal of the literal equitable quotient, not orbit counts or an assumption of transitivity.