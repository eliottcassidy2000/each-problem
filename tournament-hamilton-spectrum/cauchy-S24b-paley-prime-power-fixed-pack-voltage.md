# Paley prime-power translation fixed packs and higher p-adic quotient read

Transfer 1472, [Opus S24b](https://github.com/eliottcassidy2000/math/commit/488f69e85c4dd444a12c058b9f98949a059aa1f4). The prime-order orbit parity H/[p(p−1)/2] is immediate from the free action of an odd-order affine automorphism group on ordered Hamilton paths and the oddness of H. The archive's spectral trace is a closed-walk count, not in general a simple-cycle count. The substantive refinement here is an exact quotient formula for **literal odd-cycle packs**, valid over additive prime-power groups and yielding higher p-adic coefficient reads.

Let V=F_p^k, p odd, and let S⊂V\{0} be an antisymmetric connection set defining a translation-invariant tournament (S partitions nonzero elements with −S). Let I(z) count unordered packs of vertex-disjoint directed simple odd cycles, variable z per cycle, including the empty pack. Thus I(2)=H by the [Grinberg–Stanley odd-cycle formula](https://arxiv.org/abs/2307.05569). A translation acts on named packs without forgetting cyclic orders. For H≤V a subspace, let I^H(z) count packs fixed by every translation in H, and h=|H|.

## Exact quotient bank with net-voltage label

Suppose a cycle C belongs to an H-invariant pack. If C intersects its translate by t∈H then they are the same cycle: otherwise they would be distinct intersecting members of the pack. The stabilizer L_C≤H injects into the rotation group of the directed cycle (a nonidentity translation has no fixed site). As H is elementary abelian, L_C is trivial or has order p. Also any two sites of C in the same H-coset differ by a translation stabilizing C, so the intersection of C with any occupied H-coset is exactly one L_C-orbit. Therefore quotienting C by its stabilizer gives an ordered simple cycle on distinct sites of V/H (possibly just one site), of odd length j. The H-orbit of C uses every site in the union of those H-cosets, so different such orbits in the same pack have disjoint quotient supports.

Conversely, take such an oriented quotient cyclic order (choose one canonical starting coset). Select a step s_i∈S lifting each successive quotient difference. All steps together sum to some d∈H.

- If d=0, the lift closes after j steps and is a simple j-cycle with trivial H-stabilizer. This is valid only for odd j≥3. Its H-translates are disjoint and form exactly h named cycles.
- If d≠0, repeat the step word p times. The total displacement is zero, but first return to the initial coset is a distinct point with displacement d of order p. All pj vertices are distinct: quotient sites are distinct inside each word and successive words occupy distinct translates by d. Stabilizer is precisely <d>, and its H-translates form exactly h/p disjoint named pj-cycles. Odd j≥1 is allowed, including the one-site loop.
- Starting at a different vertex in the chosen initial coset changes only the representative of the same H-orbit. The word is recovered uniquely from the orbit by reading one quotient turn. No spurious repeated cyclic orders are counted, because the starting coset is canonical.

Consequently I^H is a finite weighted packing polynomial on the quotient sites. Each directed quotient cyclic order of odd size j≥3 has weight
N_0 z^h + N_* z^(h/p),
where N_0=#step tuples of sum0, N_*=#step tuples of nonzero sum. The one-site loop has weight |S∩H| z^(h/p). For H=0 disregard the nonzero branch and loop. The step tuple sum is a literal voltage; merely knowing which quotient arcs have some lifted arc is insufficient. The quotient packing must use disjoint supports.

At H=V this is one quotient site, giving the exact invariant polynomial
I^V(z)=1+|S|z^(q/p), q=p^k.
The full translation group is a p-group, so modulo p every nonfixed orbit disappears:
I(z)≡1+(q−1)/2 z^(q/p)≡(1−z/2)^(p^(k−1)) mod p.
In particular the Paley q polynomial has a marked root z=2 of multiplicity q/p modulo p, not just a scalar divisibility H≡0. For prime q=p this says coefficients of pack sizes ≥2 are zero mod p, while α₁≡(p−1)/2; full-spanning constant-step cycles are the essential exception to the archive's generic-orbit heuristic.

## Average smaller fixed groups for higher digits

For any finite V-set with an invariant weight, and 0≤d≤k, average the fixed weighted sum over all codimension-d subspaces H. The number of such subspaces [k choose d]_p is a p-adic unit. An orbit with stabilizer L of codimension i has size p^i. It is pointwise fixed by H precisely when H⊂L. If i>d, no such H and the entire orbit weight is divisible by p^(d+1). For i≤d, the fraction of codim-d H contained in L equals
[k−i choose d−i]_p/[k choose d]_p = ∏_{j=0}^{i−1}(p^(d−j)−1)/(p^(k−j)−1).
Each factor is 1 mod p^(d−i+1), hence the average contribution is congruent to the original orbit contribution modulo p^(d+1). Therefore coefficientwise
I(z) ≡ ([k choose d]_p)^−1 ∑_{codim H=d} I^H(z) mod p^(d+1).
This identity uses actual stabilizers, not an approximation to the cycle count.

For Paley q≡3 mod4, k is odd and squares act transitively on additive hyperplanes: a hyperplane is ker Tr(a·x), with a defined modulo F_p^*, and the latter contains a nonsquare in F_q (odd k). Multiplication by a square carries any of these hyperplanes to any other, preserving cycle packs. Thus for **one** hyperplane H,
I(z)≡I^H(z) mod p².
The quotient has only p sites regardless of the Paley field size. Also the square multipliers are transitive on one-dimensional F_p-subspaces by the same argument, hence I≡I^H mod p^k for one line H (codim k−1). For intermediate dimensions use the proven average; do not assume transitivity when it fails.

## Exact q=27 example

Take F_27=F₃[t]/(t³−t−1) and H the plane of elements with t²-coordinate0. Of the 13 nonzero squares, four lie in H, six in coset1 and three in coset2. For the directed quotient triple whose increments are all1, the zero-voltage tuple count is24, nonzero192; for the opposite order it is3 and24. These are direct finite field additions over the lists of lift steps. Thus
I^H(z)=(1+4z³)^3+216z³+27z⁹
=1+228z³+48z⁶+91z⁹.
In particular I(z)≡1+3z³+3z⁶+z⁹ mod9. The calculation does not enumerate all 27-site cycle packs, and does not claim the full independence polynomial is this quotient polynomial. It is a useful 2nd p-adic digit distinction between literal named voltage orbits and averaged spectral traces.

Three archive lenses:
- [Two-block CRT determinant and common-index obstruction](https://github.com/eliottcassidy2000/math/commit/dfe87e7d3847381ffa9ea2f32ec7775f455c32d0): the common voltage of one quotient turn is the essential compatibility register, not independent edge lifts.
- [Per-shape signed spectral split](https://github.com/eliottcassidy2000/math/commit/e617535bb94048af440c21b2b4cb783f5867277e): separate which terms disappear by exact symmetry; the p-adic orbit error has an exact valuation rather than a numerical tail estimate.
- [Bounded angular charge extraction](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983): constant term reads net charge, paralleling zero-voltage tuple detection; nonzero voltage is a separate cycle branch rather than an error to discard.

Atlas: [marked path jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md), [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md). The [S22 dyadic digit cutoff](https://github.com/eliottcassidy2000/each-problem/commit/5ffa22aaca3be6455e3b67464b438989141524ee) is a distinct low-digit mechanism for tournament *isomorphism counts*, not the above odd-cycle pack polynomial.
