# Exact reversible dilation dimension for every order-three rank triple

Extends [Euler's (d,0,r) formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798518305387969) and the [five-bit rank cycle](https://github.com/eliottcassidy2000/each-problem/commit/fcb288ed0b19d8b8faae38ef01b1d4b6c17e7c01). Over F2 let V=U direct sum K, dim U=d>=1, projection P along K, and W^3=I. Prescribe compressed ranks (d,r,s) for P|U, PW|U, PW²|U. For all 0<=r,s<=d the exact minimal ambient dimension is
```
Dmin = 3d-r-s-min(r,s,d-r,d-s).
```
If exact order three (rather than W³=I) is required, the only exception is d=r=s=1, where dimension three is necessary and sufficient. For r=s=d>=2 use one irreducible rotation plane inside U and fix the other coordinates.

Proof of the lower bound: set A=WU,B=W²U. The three pairwise intersection dimensions dim(U intersect A), dim(A intersect B), dim(B intersect U) are equal, say t, because W rotates the subspaces. In particular t<=min(r,s) as P is injective on U. The spaces A intersect K and B intersect K have dimensions d-r and d-s; their intersection has dimension <=t. Thus
```
dim K >= max(d-r,d-s,2d-r-s-min(r,s)).
```
Adding d and rearranging gives the claimed expression.

Construction: elementary direct-sum blocks with compressed triples (1,1,1),(1,0,1),(1,1,0),(1,0,0) use ambient dimensions 1,2,2,3 respectively (identity; irreducible order-three rotation over F2 or its inverse; and a cyclic coordinate permutation in dimension three). There is also a shared-environment block (2,1,1) in dimension three: cyclically permute e1,e2,e3, take U=span(e1,e2), K=span(e3). Both nontrivial compressed maps have rank one.

Take x=min(r,s,d-r,d-s) copies of this shared block. The remaining d-2x input coordinates require ranks r-x,s-x, each between 0 and d-2x. Assign the scalar blocks with the desired number of ones in each of the two positions (any feasible overlap is allowed). Their total ambient cost is 3(d-2x)-(r-x)-(s-x). Adding 3x gives exactly 3d-r-s-x. This attains the lower bound. For d=r=s=1, no order-three operator exists in dimension one; in dimension two the unique nontrivial order-three action cycles all three nonzero vectors, and one of the two images of U must be K, giving a compressed zero rank. A fixed input line plus disjoint rotation plane in dimension three attains exact order three. All other choices with a rank drop have at least one order-three block in the construction.

This is a complete finite reversible compression theorem for prescribed ranks, not a graph curvature or Collatz proof. The shared (2,1,1) block identifies exactly the saving beyond independent one-bit carriers.
