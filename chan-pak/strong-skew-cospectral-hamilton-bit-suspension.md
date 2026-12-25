# Strong skew-cospectral boards disagree on the first unknown Hamilton bit at every order ≥11

This answers the strong-padding question in the [first-bit transfer](https://github.com/eliottcassidy2000/each-problem/commit/54062789aeed7e9c2d16279f5b14d2eefffd7410). The [strongification of defect-histogram collisions](https://github.com/eliottcassidy2000/each-problem/commit/ad452ee9e71fbaff8009acd2f08ba06941d66879) uses the same suspension, but here the founders have different Hamilton counts and we preserve that distinction modulo 4.

## Exact suspension arithmetic

For a tournament A of order n≥2 add two singletons u,v, orient u→A→v→u, and write B for the resulting strong tournament. Let G_A(2) count ordered covers by two directed paths, allowing empty slots. A Hamilton path of B either visits A in one run, yielding 3 H(A) by the three rotations of the quotient path, or visits A in two nonempty runs as A→v→u→A, giving G_A(2)−2H(A). Hence H(B)=H(A)+G_A(2).

The [Rédei–Berge odd pack expansion](https://arxiv.org/abs/2307.05569), applied on both color classes and summed over all two-colorings, gives
    
    G_A(2) = Σ_P 2^(n−s+2k),
     
where P is a pack of k nontrivial directed odd cycles with s occupied vertices. Each contracted cycle has one color choice among two and contributes an extra factor two, and each uncovered vertex independently chooses a color. For n≥2 the exponents are all at least two. In particular **H(B)≡H(A) mod 4**, without any assumption on A's score vector. More finely for n≥3, modulo 8 the correction is zero when n is even and is 4 times the parity of the directed Hamilton cycles of A when n is odd. The only contributing exponent-two pack is the single spanning odd cycle (the n=2 empty pack is excluded by the n≥3 clause).

## Strong cospectral counterfamilies

Take the [regular nine-site pair](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58), with skew spectra identical and Hamilton counts 3281 and 3275, hence unequal modulo 4. As real skew matrices, their restrictions to the orthogonal complement of the constant vector are orthogonally similar, and the conjugation can be chosen to fix the constant vector on the whole space. Appending a common transitive chain by ordinal sum preserves this stronger constant-vector-fixing similarity, since all cross-arcs use the constant vector. The path counts individually stay unchanged. Finally suspend the padded boards. Suspension again uses only the constant vector for coupling and preserves their skew spectra. Their named scores agree throughout (at suspension the interior score stays unchanged, while the two new scores are opposites depending only on size). They are now strong, and their first unknown Hamilton bit still disagrees by the suspension congruence. Varying chain length gives every order ≥11. We do not claim minimal strong order or equality of full skew-path polynomials.

Archive lenses: [a self-dual-middle reflection](https://github.com/eliottcassidy2000/math/commit/0046832d20fa99f4cea2ed1404e661b7aebb5890) keeps the marked middle rather than only a scalar trace; [the two-state double-difference clock](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60) distinguishes single and joint color-state information; [tensor trace and Smith split](https://github.com/eliottcassidy2000/math/commit/c738562f379f6f81ae7cfa94530e7a94378064ef) separates spectral sameness from an arithmetic observer. This is an observer counterexample, not a result about which odd integers are Hamilton counts.
