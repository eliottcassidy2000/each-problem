# March 6 S25d: skew repair of the false Paley chart

[Historical correction](https://github.com/eliottcassidy2000/math/commit/c41e3a06224915595d73d83133a333a4fffdb088): the square-difference graph at 13 has two arcs on square-separated pairs and none on the others. It is not a tournament. The tournament with differences 1 through 6 instead has 3,711,175 Hamilton paths, independently recovered by subset/end dynamic programming. The unsigned marked split polynomial at 0→7, a missing arc, has coefficient list [42285,28376,27662,31389,30909,29288,29288,30909,31389,27662,28376,42285], totaling 379,818, but its signed evaluation is zero. This distinguishes the domain correction from mere cancellation in a scalar trace.

## Exactly how much multiplier symmetry a repair can keep

For an odd prime power q, write q−1=2^s u with u odd. A translation-invariant tournament on the field is specified by a set S containing exactly one of d and −d for every nonzero d. Its scalar-multiplier stabilizer has odd order: an even subgroup of the cyclic field-unit group contains −1, which cannot stabilize S. Consequently every such stabilizer lies in the unique order-u subgroup U. This obstruction does not depend on the underlying symmetric graph.

Conversely the cosets of U occur in 2^(s−1) opposite pairs. Choosing one coset from each pair gives all charts invariant under U, exactly 2^(2^(s−1)) of them. Every such chart has exactly U as its scalar-multiplier stabilizer. Count labeled connection sets here; after identifying charts by scalar relabeling the answer can be smaller. In particular q=13 gives four maximally scalar-symmetric charts (all scalar-equivalent, since the quotient C4 acts transitively on the four choices). At q≡3 mod 4 the two charts are the quadratic-residue tournament and its converse.

For q≡1 mod 4 the old square-difference matrix is symmetric. Each unordered pair requires exactly one directed-entry edit to turn it into a tournament, independent of the chosen orientation. Thus even a tight edit budget cannot choose the repair. The odd multiplier subgroup and the paired-coset marks specify precisely the extra choice. This is a field analogue of [the marked split reflection](archive-mar06-s25cc-marked-reflection-seam.md), not a claim about preserving all graph automorphisms. In every resulting chart the split coefficients still pair under reflection, even if the repair has trivial multiplier symmetry.

## Reproduction

For all nonempty subsets M, compute D(M,v) by appending v to each path ending at an in-neighbor in M−v, starting with D({v},v)=1. The contribution of a subset M containing 0 but not b to coefficient |M|−1 is D(M,0) D(2b−(V−M),b). The reflection x↦2b−x and reversal transport second-slot starts at b to ends at b. Summing the final all-vertex row gives H.
