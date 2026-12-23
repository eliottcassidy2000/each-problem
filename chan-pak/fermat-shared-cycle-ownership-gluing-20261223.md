# Corrected additive gluing: shared-cycle ownership and exact positive excess

Source [forcing_digits_analogy_additive_20261116 / ADDITIVE.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/forcing_digits_analogy_additive_20261116/ADDITIVE.md), THM-5261(A), rotation base1243/expanded5945.

The source convolution Σ_(X∩Y=∅) H_A(X)H_B(Y), under absence of mixed odd cycles, is correct for the shared-arc application but **not for arbitrary overlap W**. Cycles wholly in W have two possible owners and are overcounted. Example: let W be a directed triangle, add an ordinal source a and an ordinal sink b, take A=W+a and B=W+b. Both pieces are proper, U has H=3 and no mixed odd cycles. The old formula predicts 5.

Corrected theorem. Assign each odd cycle wholly in W weight 1 in each piece instead of 2; let G_A(X),G_B(Y) be the corresponding modified pack weights (usual weights 2 for all other cycles). If there is no mixed odd cycle, then
    H(U)=Σ_(X,Y⊆W, X∩Y=∅) G_A(X)G_B(Y).
Proof: every global pack assigns each exclusive cycle to its unique side and each W-cycle independently to either. A pack of j cycles, c of them wholly in W, has 2^c assignments of weight 2^(j−c) each. The sum is its true weight 2^j. Under the old convention the same pack instead contributes 2^(j+c). Thus the old formula holds iff W contains no directed odd cycle (equivalently is transitive), assuming no mixed cycle. The shared-arc case remains correct.

More generally one can assign a deterministic unique owner to every shared cycle and retain integral weight 2 at its owner (zero elsewhere). For any finite family of patches whose union contains every odd cycle in at least one patch, the same rule makes the disjoint-support convolution exact: assign the j-cycle pack its unique owners and enforce shared vertices at most once. Alternatively weight each cycle by 2 divided by the number of containing patches; summing assignments restores weight 2. A missing cycle cannot be replaced by either convention.

A second, entirely positive identity holds with *arbitrary* mixed cycles:
    H(U)−H(A)−H(B)+H(W)
    = Σ weights of packs containing a cycle meeting both exclusive sides,
      plus Σ weights of packs with no such cycle but with one exclusive cycle from A and one from B.
Reason: packs entirely contained in A or B form two sets whose intersection is precisely the packs in W. Their weighted union is H(A)+H(B)−H(W). The complement has exactly the two disjoint descriptions above. In particular equality in H(U)≥H(A)+H(B)−H(W) iff there is no mixed odd cycle and there is no vertex-disjoint pair of A-exclusive and B-exclusive odd cycles. Strict gap is at least 2 in the mixed case, at least 4 for a disjoint pair and no mixed odd cycles. This classification does not require a common vertex shared by all odd cycles; it applies to arbitrary W, including W containing cycles.

For three or more patches, unique-owner correction is still exact under full cycle coverage, but pairwise compatibility must enforce each vertex at most once across the full family. The ordinary two-patch additive formula is not an associativity law for unmarked counts.

Historical bridges: pair-of-pants contraction and the light dual network in Erdős #151; the archive's history-blind substitution, rooted charge bank and 13/41 vs 7/21 split; Euclid's just-proved complement-line Cech nerve obstruction and Kaczynski's shared-circuit support ownership. All show why marking actual incidence and multiplicity is essential. This is a correction to THM-5261's arbitrary-overlap scope and a necessary-and-sufficient additive-gluing criterion, not an unrestricted prime construction.
