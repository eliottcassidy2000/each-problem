# Why the heptagon's 42 triangulations divide by seven

Source: [S116j2](https://github.com/eliottcassidy2000/math/commit/470875b38f2e062f6637823cde5831ed358dbbd4).

The identity 42=C_5 acquires a group-theoretic refinement: the rotations of a labeled regular heptagon act freely on its triangulations. A nonidentity rotation generates C_7; its action on all diagonals is free, so any invariant set of diagonals would have size divisible by seven. A triangulation has just four diagonals. Thus the triangulations are six free orbits, proving 42=7·6 by a literal geometric symmetry. Equivalently a fixed nonidentity rotation cannot preserve both the embedded polygon and a named full triangulation.

The factor of six in binom(10,5)/6=42 is a different read. Use eleven-slot words with five steps +1 and six steps −1. Their total is −1, so there is exactly one cyclic starting point at which every proper initial sum is nonnegative (start immediately after the first minimum of the partial sums indexed from zero through ten). These good words are preorder increment words of full plane binary trees with five internal vertices. The action of C_11 is free because a word is nonconstant and eleven is prime. Hence 42=binom(11,5)/11, algebraically equal to binom(10,5)/6. No action of order six on the ten positions is used. These are two different finite quotient constructions producing the same tree/triangulation set after choosing a root side.

The prime-neighbor expansion Q(41/43)=42 holds by arithmetic, and the doubled Hamilton gap 2·21 is even as Rédei requires for an excluded value. Neither implies the orbit statement or transfers the two odd exclusions to other Catalan values.
