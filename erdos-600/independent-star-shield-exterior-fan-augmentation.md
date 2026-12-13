# Erdős #600: a cheap internal shield buys exterior repair ports

**Proved in the independent-star shield model.** The [optimal-order grid shield](https://github.com/eliottcassidy2000/math/commit/ab4ea964ce370540d491b8a46fed01a3b8f5e7c7) can make all potential additions among the old grid vertices expensive. Its support construction, however, itself leaves many inexpensive insertions. This is a marked version of the [three-tip prism repair](prism-conflict-three-tip-augmentation.md): the same exterior vertices that support the blocker provide the legal ports.

In full detail, the starting cap-one graph H has, for independent sets S in H, one new witness v_S adjacent to every x in S. Each such incidence gets its own private degree-two tip t_(S,x) adjacent only to v_S and x. The new witnesses are pairwise nonadjacent and have no other edges. This also covers multiple copies of an independent set. Initial triangles through each witness are exactly v_S-x-t_(S,x), one per x.

For every S with |S|>=3, cyclically order its members and insert x-t_(S,next(x)) for every x in S. For |S|=2 use the two-cycle as well, and for |S|<=1 insert none. The insertions for all S can be carried out together, leaving the entire original shield and grid in place. The gain is
`sum over S, |S|>=2 of |S|`,
the full membership of nontrivial stars.

**Why the triangles are legal.** Within one star, after the move each tip has at most two old-base neighbors, both in the independent set S. Its only neighbor outside H remains its center, so a triangle using a tip necessarily uses its center and one of those old-base neighbors. There are no links between tips, between different witness centers, or between a tip and a different center. Thus each added spoke has exactly one page, old tip edges keep at least their original page, and each old center-to-base edge gets at most one extra page by cyclic bijectivity. No original H edge acquires a triangle through a tip or a center, because any base neighbors of either lie in an independent set.

Any fixed-point-free permutation on each S with |S|>=2 gives the same conclusion; the cyclic order is just one canonical choice.

**Scope.** The shield still blocks internal insertions as advertised. The repair uses the private support tips rather than challenging that lower bound; vertices with unrelated exterior edges need a new legality check. Therefore the independent-star construction itself cannot furnish a bounded-gap cap-one extremizer if its nontrivial membership grows, but the existence of such private supports in true extremizers is not established.
