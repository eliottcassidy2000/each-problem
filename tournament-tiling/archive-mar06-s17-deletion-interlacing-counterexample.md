# March 6 S17: vertex-deletion interlacing fails at the sharp nine-vertex root threshold

[Historical S17 handoff](https://github.com/eliottcassidy2000/math/commit/e56216e83001e34a02461adf54a165acbd7be917) reports zero deletion-interlacing failures in its sample and proposes induction. The [sharp order-nine polynomial counterexample](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-tiling/archive-mar05-s12-sharp-odd-hole.md) rules out that universal induction, with a full exact deletion deck.

For outgoing masks (216,37,161,230,238,129,422,2,191), the full independence polynomial is 1+136x+44x²+4x³, discriminant −4,349,360. The deletion polynomials in vertex order 0,…,8 have (linear,quadratic) coefficients

    (4,4), (28,4), (54,14), (54,14), (54,14),
    (54,14), (28,4), (60,8), (60,8).

In particular deleting vertex zero gives (1+2x)², while deleting vertex one gives two distinct negative roots. Neither can interlace a cubic with two nonreal roots. The literal deck was computed by enumerating directed odd cycles rooted at the minimum of each support, then applying the unused-vertex-or-cycle recurrence on all masks, so each card retains the full odd-cycle set rather than just its triangles.

There is also an exact check on any such deck. In the length-marked packing polynomial of the parent, a monomial ∏ z_ℓ^(b_ℓ) counts packings using exactly Σℓ b_ℓ vertices. If its coefficient is A, the sum of that coefficient over all single-vertex deletions is `(n−Σℓ b_ℓ) A`: a packing survives precisely the deletions of its unused vertices. Thus the deck sum can recover all nonspanning length sectors, but is blind to spanning packs. Here all four triple-triangle packings span, so the cubic term is absent from every card. Summing the quadratic deck entries gives 84 = 3·20+1·24, matching the parent’s 20 triangle–triangle and 24 triangle–pentagon pairs. This is sharper than a numerical interlacing test and clarifies exactly which coefficient data a deletion induction must add. It does not assert that nine is the first possible failure of all weaker real-rooted interlacing statements.
