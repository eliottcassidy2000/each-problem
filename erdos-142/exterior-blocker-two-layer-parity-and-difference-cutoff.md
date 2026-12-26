# Exterior AP blockers: exact named two-layer forest and girth cutoff

Let T=x+S be a finite 3-AP-free exterior insertion batch with min S=0, max S=D. Write the old set in offsets U=x−A and assume min U=H>D. Under this buffer no progression can use two exterior points and one old point: the potential old offset is at most D. The exact repair cost is the vertex-cover number of the blocker graph, with edges u→w iff u−2w∈S. This follows by sorting the three members of a progression with one exterior point. Assume A itself is 3-AP-free.

Here is a stronger structural test of the [previous two-target analysis](https://github.com/eliottcassidy2000/each-problem/commit/39ee248927c79afbe99d60ad2b66c88fc75508a8), in a different scope: keep just one bipartite layer between a specified upper band (parents u) and a disjoint lower band (children w), with only edges from upper to lower.

**Sharp three-target cutoff:** the parity split 2+1 always gives a forest in a single layer; split 3+0 admits an induced six-cycle, and no four-cycle. More broadly repeated even positive label differences exactly detect whether any literal four-cycle can be built.

## Proof of cutoff

All incident labels at a parent have the parent's parity. If each class has at most two labels and a cycle exists, each parent on it uses both labels of its parity, connecting the two child offsets at difference (b−a)/2 for the corresponding labels a<b. If at most one parity class has two labels and neither has more than two, every parent in a cycle must have that same parity. Contraction produces a subgraph of a single step rail on the integers, with no parallel edges, hence a forest. With two labels in each parity class, that contraction can involve two different steps and does not prove a forest.

If both parity classes have two labels, write their positive half-differences as h,k. A parent of each parity realizes an edge of the corresponding step between any pair of children at that distance. If h=k, two oppositely paritied parents share both children, making a four-cycle. If h≠k, the plain rectangular walk on child offsets 0,h,h+k,k,0 has four distinct vertices and uses two edges of each step; realize them by four distinct upper parents. This eight-cycle witness has no accidental within-band edges. That particular child set can have an AP when h and k are in ratio 2:1, so the eight-cycle construction is asserted only if the literal child and parent sets are themselves AP-free. Thus no universal claim for two double parity classes is needed here.

## Sharp result for three exterior targets

With exactly three targets, if the parity split is 2+1, degree-two parents can only come from the double parity, so all such two-layer graphs are forests. If all three labels s₀,s₁,s₂ have the same parity, they are not an AP. Pick an arbitrarily large even L. Use the three parents L−s_i and the three children (L−s_i−s_j)/2 for i<j. Each child is adjacent to exactly its two named parents: an alternative would equate two distinct unordered two-term sums of the three labels, which for three distinct labels is possible only if they are an AP. The parents are an affine copy of the labels and so are the children, by taking complements among the three indices. The union is AP-free for large L: both bands have bounded width and their separation tends to infinity. Thus the blocker graph is a literal hexagon. A four-cycle with exactly three targets would require two parent pairs of label occurrences giving the same nonzero difference. With one parity supplying the three labels, that would make those labels an AP. Thus six is sharp. The same construction gives a six-cycle from any same-parity triple in a larger AP-free target batch, though extra labels can add chords.

More generally, a four-cycle exists in some two-layer literal board precisely when two distinct label pairs with the same positive gap occur, where *each pair* consists of two labels of equal parity. The two pairs need not have the same parity as one another. Indeed, if the children are w,w+h, the two parents have labels (a,a+2h),(b,b+2h). Conversely use two far-separated children w,w+h and parents 2(w+h)+a,2(w+h)+b; both parent and child bands have only two elements, hence no internal AP.

## Robust matching for any finite batch

Choose theta uniformly modulo one and color u by floor(log₂ u+theta) modulo two. Length in log₂ of an edge u→w with label s is 1+log₂(1+s/(2w)). The probability of equal colors is at most log₂(1+s/(2H)). Dropping monochromatic edges makes the graph bipartite. Covering each dropped edge by one additional endpoint yields
```
ν ≤ τ ≤ ν + Σ_s log₂(1+s/(2H)) |E_s|.
```
This holds for named repair costs of any size, independently of the existence of cycles between several layers. The sharp three-target result is local to one bipartite seam. Neither result supplies a cheap-cover population for actual extremizers or proves either signed mean.
