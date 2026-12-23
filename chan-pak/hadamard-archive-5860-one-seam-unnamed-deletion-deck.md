# Archive pass 3 (5860): sharp unnamed deletion-deck distance of the one-seam tournament

**Status:** exact finite and all-order marked-path reconstruction theorem; not a theorem about all tournament isomorphism classes or Fermat/Pollock conjectures. Source [four-vertex 3→5 graded tetrahedron](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/four_vertex_3_to_5_graded_tetrahedron_20261208/README.md). Neighbor [four-card positive run obstruction](hadamard-archive-5859-four-card-positive-run-obstruction.md). Here the one-seam tournament has a reference path * and 2^r seam paths encoded by a binary word of length r. Deleting one of r internal vertices removes precisely that coordinate in a seam word; the reference path remains reference, for r≥2.

## Exact result

The unordered MULTISET of all r one-coordinate-deletion words reconstructs an arbitrary seam path for r≥3. Its worst multiset overlap between two distinct seam words is exactly floor(r/2)+1, for every r≥2.

Consequently the minimum replacement distance between the multiset decks is r−floor(r/2)−1=ceil(r/2)−1. Erasing e unnamed deck records and corrupting f other records can be corrected for every path iff 2f+e<ceil(r/2)−1 (assuming the fixed r-card bank; the corruption may change a card to any word). In particular one can lose ceil(r/2)−2 unnamed records without ambiguity. It differs from the named deletion bank, where ANY two distinct deletion coordinates determine the full seam word. The exceptional r=2 ambiguity is exactly the two square records 01 and 10 of the original 3→5 refinement.

## Proof of worst overlap

For a length-r binary word x, its one-deletion outcome z has multiplicity equal to the length of the run from which a symbol was removed (all positions in that maximal equal-symbol run give the same z; different runs do not).

Let distinct x,y have first differing position i and last j. If a common deletion output comes from positions p in x and q in y with p<q, then p≤i and q≥j; between p and i the equality x_(k+1)=y_k=x_k forces a constant run. Thus deleting p is equivalent to deleting i from x. Symmetrically p>q yields deletion of j from x. If p=q, the only differing position is p. Hence there are at most two distinct common deletion outcomes.

If there is only one common word z, both original words are obtained by inserting a single symbol into z. Their corresponding insertion runs in z are disjoint or one empty, because inserting the same symbol in the same run would give identical x,y. The sum of their run lengths in z is ≤r−1, so the smaller of the two deletion multiplicities is ≤floor((r+1)/2).

If there are two common words, necessarily i<j and both alignment orientations occur. On i≤k<j, x_(k+1)=y_k and y_(k+1)=x_k. Since x_i≠y_i, the two differing substrings are opposite alternating strings. The common outcomes arise by deleting x_i and y_j, or x_j and y_i. At the left end at most one of the x_i,y_i run lengths exceeds one: they have opposite symbols, the shared prefix can extend only one, and the next symbols differ from the first by alternation. Analogous reasoning holds on the right. Thus at least one of the two overlap multiplicities is one. The larger can be at most floor(r/2), since its two supporting runs lie in a prefix ending at i and suffix starting at j and their lengths sum to ≤r. Total overlap ≤floor(r/2)+1.

Sharpness: x=0^a 1 0^(r−a−1), y=0^(a−1) 1 0^(r−a), a=floor(r/2). Deleting the 1 gives the common all-zero outcome once. Deleting a leading zero in x or trailing zero in y gives the second common outcome with multiplicity min(a,r−a)=floor(r/2). This also exhibits where the erasure margin disappears.

The deck-distance conclusion follows by counting common multiset records: two decks with distance d can be made equal by deleting up to e of their differing records and splitting the remaining differing replacements between two corruptions of at most f iff d≤2f+e. Otherwise impossible. Reference path decks consist entirely of the reference marker rather than seam words and do not worsen the minimum distance exactly in the stated range.

## Independent replay and new route

Direct enumeration of all binary words lengths 2 through 11, with outcome multiplicities and pairwise overlap computed by inverted-deck lists, gave the sequence 2,2,3,3,4,4,5,5,6,6. The proof above covers all r, not only that range.

Source dictionary: [64-tiling marked gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/64-tiling-sudoku-shadow-weighted-gluing.md) preserves label coordinates before compression; the new deck theorem asks exactly how much survives when those labels are removed. The earlier [anonymous score seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/anonymous-score-seam-and-equality-contraction-budget.md) similarly detects one missing named mark. The [translation index](https://github.com/eliottcassidy2000/translations) separates a reversible representation from one-sided loss; the present reconstruction is reversible at r≥3, with a sharp adversarial error threshold. [Numerology 5](https://github.com/eliottcassidy2000/numerology/tree/main/5) is a prompt to compare the first nontrivial lift, not evidence of a universal five-prime theorem.

Next: replace the single backward seam by two independent run blocks, then ask whether mixed-run coefficients preserve this deletion-deck distance or introduce new collisions at the same mark budget.
