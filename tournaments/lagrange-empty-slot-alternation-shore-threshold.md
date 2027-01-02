# Alternating endpoint assignments cost half as many extra sites as marks

For k matching returns let $N_{\rm raw}(k)$ be the smallest common shore order at which the *entire listed feature family* in the [connection-rank formula](https://github.com/eliottcassidy2000/each-problem/blob/bd280d9dd059318949586b638a9c21f6648779e9/tournaments/lagrange-matching-return-connection-rank-and-inertia.md) is independent. Either convention about the middle may be used: the result holds with or without the $f=s+1$ features.

$$k+\lfloor k/2\rfloor\le N_{\rm raw}(k)\le k+\max(3,1+\lceil k/2\rceil).$$

The upper bound is the [singleton parity construction and source padding](https://github.com/eliottcassidy2000/each-problem/blob/724a3f69908ecd65be94e92f792f0ac583c7d33f/tournaments/lagrange-singleton-switch-fixed-shore-bound.md). Here is the lower bound. It is about raw features; on the hook quotient one must separately check whether a relation lives in the image of the pairing.

Put $s=\lfloor k/2\rfloor$. We use a signed family of perfect matchings of two auxiliary lists of length $s+1$. Each matching is assigned its ordinary permutation sign, in fixed orders of the lists.

**Even k.** Put s real marks on each side, plus one dummy on each side. Each matched pair of real marks specifies a path with those two endpoints, summed over its two directions. A left dummy matched to a real mark is the * slot with that prescribed end and a free start. A real mark matched to the right dummy is a slot starting at that mark with free end. The two dummies matched together specify the * slot with both endpoints free, possibly empty. This is exactly a sum of features with s prescribed starts and s prescribed ends, since each real pair supplies one of each.

**Odd k.** Put $s+1$ real marks on the left and s on the right, with one right dummy. Use the same rules, adding one completely free * slot separately. Every assignment here has $s+1$ prescribed starts and s prescribed ends.

In either case the signed linear combination is formally nonzero: a feature recovers all matched pairs, including the dummy contacts, from its prescribed starts, assigned ends and any unassigned slot. The two directions of each real pair specify distinct features. All marks are committed to these conditions and cannot be used anywhere else.

Now take a physical shore with fewer than s unmarked sites. In any counted cover at least two of the $s+1$ matched pairs receive no unmarked site. Take the first two such left indices. Interchange their partners and rebuild just those two paths. With no extra site a real pair has exactly **one** legitimate direction by the tournament axiom, a one-dummy pair is a singleton and a two-dummy pair is empty. This transformation preserves the empty-of-extra-sites indices, covers precisely the same physical vertices, and leaves the separate free slot in the odd case untouched. It is therefore a sign-reversing involution with no fixed point. The evaluation of the nonzero linear combination vanishes on every such shore.

So the asymptotically sharp common size for raw independence is $3k/2+O(1)$. The point is not simply the number of extra vertices: only a path containing an extra vertex can distinguish its assignment from every other zero-extra pairing by directional data.