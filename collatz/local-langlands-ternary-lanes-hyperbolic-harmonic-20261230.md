# Ternary inverse lanes, hyperbolic height, and a harmonic Collatz stratum with k=1 density at most 1/28

2026-12-30. A rigorous bridge from the user's heptagonal/hyperbolic and degree-two versus degree-three Moore/tree themes to the actual [Collatz suffix-record basin](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08). The geometric analogy is deliberately scoped: the affine maps below preserve one ideal boundary point and do not generate the regular heptagon rotation group. The new arithmetic conclusion is genuinely harmonic (exponent one), for an unbounded-depth stratum. It does not prove general Collatz, all-birth summability, or a Moore graph existence theorem.

Use the accelerated odd map T(u)=(3u+1)/2^k on positive odd u, with k=v₂(3u+1)≥1. A legal reverse exponent from positive odd v is an integer k≥1 with 2^k v≡1 mod3, producing odd predecessor u=(2^k v−1)/3. A nonunit target (3|v) has no legal inverse. Write D_j=7j−4K_j, K_j=sum of the first j exponents. A record word satisfies D_d≤D_j for all j≤d, or equivalently every suffix of length l has K_suffix≥7l/4.

## 1. The literal ternary tree and the hyperbolic geometry are different views of the same affine map

Over Q₃, set A_k(x)=(3x+1)/2^k. Because 2^k is a 3-adic unit,

    A_k(a+3^l Z₃) = A_k(a)+3^(l+1) Z₃.

Thus each A_k carries a ball bijectively onto one immediate smaller ball and scales distances by 1/3. The tree of 3-adic balls has three immediate subballs and one containing parent (degree four in the unrooted Bruhat–Tits tree; not a trivalent tree by itself). Iterating gives the named terminal residue of a parity word, retaining all its exponents. Distinct exponents can project to the same single-digit ball, so the residue tree alone does not remember actual integer paths.

The arithmetic reason three lanes appear is exact. For a unit target v, put k₀=2 if v≡1 mod3 and k₀=3 if v≡2 mod3. All legal k≥2 decompose uniquely as

    k=k₀+2a+6t,  a∈{0,1,2}, t≥0.

Since 4 has order 3 modulo9, 2^(k₀+2a)v modulo9 runs through 1,4,7. Hence the three inverse lanes have predecessor residues modulo3 equal to 0,1,2 in some order, independently of t. The zero lane is terminal in the inverse graph; the two unit lanes continue. Retain t as the physical exponent mark rather than identify these distinct children. If one selects just t=0 in each lane and only k≥2, every step strictly increases the actual positive integer v≥3, because 2^k v−1>3v. Distinct reverse words from such a root cannot collide: the forward itinerary is unique, and a repeated source at different depths would revisit the root despite strict reverse height increase.

This realizes a literal rooted decorated ternary tree: three children at each live unit vertex, exactly two live and one dead; live counts 2^l at level l, all vertices at positive level l number 3·2^(l−1). Removing dead leaves gives a binary branching skeleton with one parent and two children at every nonroot live vertex, hence local undirected degree three. At any vertex sufficiently far from the root, a radius-r ball has 1+3(2^r−1) vertices, exactly the tree count behind the degree-three Moore bound; the degree-two local tree instead has 1+2r vertices. This is not a construction of a finite Moore graph.

On the complex upper half-plane the identical formula A_k(z)=(3z+1)/2^k is an orientation-preserving hyperbolic isometry (the real Möbius matrix [[3,1],[0,2^k]] has positive determinant). It changes the horocyclic Busemann coordinate log₂ Im z by log₂3−k. For d steps,

    log₂(Im z_final / Im z_start)
      = d log₂3−K
      = D_d/4 + d(log₂3−7/4).

The record-wall inequality D_d≤0 gives the contraction factor λ^d for vertical heights, where λ=3/2^(7/4)<1. This is the exact hyperbolic/arithmetic bridge; it explains why controlling actual debt, rather than its residue modulo seven, matters for the reciprocal price.

A regular hyperbolic {7,3} tiling has three faces meeting per vertex and heptagonal interior angle 2π/3; Gauss–Bonnet gives cell area (7−2)π−7·(2π/3)=π/3 at curvature −1. Its full symmetry group includes rotation of order seven about the center of a cell. All A_k and their inverses instead fix the same ideal boundary point ∞, so they cannot realize that nontrivial elliptic rotation. The live tree has the degree-three local Moore count, but the heptagonal graph closes cycles whereas this tree does not. These distinctions prevent replacing the arithmetic problem by a free heptagon symmetry.

## 2. Exact discounted harmonic row budget

The physical reciprocal ratio for a legal edge v→u is

    v/u = 3v/(2^k v−1) = G_k/(1−1/(2^k v)),   G_k=3/2^k.

Discount each occurrence of k=1 by z=7/20, leaving all other edges at price one. For any target v≥3 odd, define the full row to be the sum of discounted v/u over its legal predecessors u≥3 and the live row to restrict additionally to 3∤u. The following uniform rational bounds hold:

    full row ≤ B=10/9,
    live row ≤ q=2528/2625 <1.

Here is the six-unit-residue proof, retaining the actual arithmetic branching. The minimum odd v≥3 in each residue class modulo9 is given below. For v≡1 mod3 the legal exponents are even k≥2, so the full G_k sum is 1. The three lane sums for k≡2,4,0 mod6 are 16/21,4/21,1/21. Exactly one lane lands at a multiple of3 (the dead lane); which one is determined by v modulo9. For v≡2 mod3 legal k are odd. Among k≥3 the three lane sums for k≡3,5,1 mod6 are 8/21,2/21,1/42, totaling 1/2. The separate k=1 lane contribution occurs once (it is dead at v≡5 mod9).

The fractional inflation 1/(1−1/(2^k v)) is decreasing in v and k. Thus the smallest possible v per residue class supplies a rigorous upper estimate for all those targets. The table lists an upper bound on the live row, by deleting the indicated dead lane before charging:

| v mod9 (minimum v) | dead lane | live slope from k≥2 | upper live physical row including discounted k=1 |
|---|---|---:|---:|
| 7 (7) | k≡2 | 5/21 | (28/27)(5/21) |
| 4 (13) | k≡4 | 17/21 | (52/51)(17/21) |
| 1 (19) | k≡0 | 20/21 | 20/21 + 4/375 = 2528/2625 |
| 5 (5) | k≡1 | 10/21 | (40/39)(10/21) |
| 2 (11) | k≡5 | 17/42 | (88/87)(17/42)+(11/7)z |
| 8 (17) | k≡3 | 5/42 | (136/135)(5/42)+(17/11)z |

The special bound at v≥19 in the third row follows from

    G_k/(1−1/(2^k v))
      = G_k + (G_k/(2^k v))/(1−1/(2^k v))
      ≤ G_k + (76/75)G_k/(19·2^k).

Summing the correction over all even k≥2 (enlarging the live sum) uses sum G_k/2^k=3 sum_even k≥2 4^(-k)=1/5, giving 4/375. All other table entries are strictly below q, as verified by clearing the displayed positive integer denominators with z=7/20. The closest other row is v≡2 mod9, approximately .95941434, whereas q≈.96304762.

The full even row is ≤28/27 since v≥7. The full odd row is ≤(40/39)(1/2)+(5/3)z=20/39+7/12=57/52<10/9, since v≥5 and the k=1 ratio is at most5/3. Nonunit targets have empty rows, so the same bounds apply trivially. Terminal leaves are never dropped from the final row.

## 3. All-generation bound for a low density of k=1

For any odd root v≥3, consider all legal reverse paths of d≥1 steps whose states remain odd and ≥3. Give each path the product of its discounted edge ratios, which telescopes exactly to

    z^e · v/u,

where e is the number of k=1 steps and u is its final physical source. The first d−1 ancestors must be units, otherwise no further inverse step is possible. Hence successive live-row estimates followed by one full row give

    sum_paths z^e v/u ≤ B q^(d−1).

No independence or counting of separate strings as unique sources is needed to obtain this upper bound; it is a sum over named paths. In the record bank the physical sources are in fact unique across depths. Indeed the prior suffix-record estimate gives for every nonempty suffix its gain G≤λ^l and offset O≤c₀(1−G), where c₀=λ/[3(1−λ)]<3; its inverse suffix state u=(v−O)/G is strictly greater than v. Congruence legality and backward oddness are as in the prior proof. Thus no earlier state in a legal record word equals its terminal v, and determinism excludes any two record words reaching the same v from the same source. In particular record paths from v≥3 are among the guarded paths just counted.

If e≤d/28 then z^(-e)≤z^(-d/28). Let β=q z^(-1/28). The strict comparison is an integer one:

    20·2528^28 < 7·2625^28,

so β<1. Consequently

    sum_{record words depth d, e≤d/28} 1/u
        ≤ B q^(d−1) z^(-d/28) / v
        = (B/q) β^d / v.

Summing all d≥1 yields a universal harmonic basin load bounded by (B/q)β/(1−β) times 1/v. Include the root by adding 1/v. More generally the same holds for every density cap α<−log(q)/log(20/7)≈0.0358655; the integer 1/28≈0.035714 is only a convenient exact certification. A fixed finite number e≤J is also allowed at arbitrary depth: multiply the discounted total by (20/7)^J. These are true exponent-one statements, not power-price estimates.

For an independent arithmetic replay, the six live bounds and β comparison can be certified by exact rational arithmetic alone. The modulo9 lane rule holds because powers of4 modulo9 are 1,4,7, in cyclic order.

## 4. Transfer to summable no-return seeds

Let S be the odd no-return starts with D_j>0 for every j≥1. Such a seed is not 1 and cannot reach1, since the accelerated 1→1 step has k=2 and decreases D by one. For any nonconvergent odd start, completed first returns strictly lower its positive integer value: the exact gain bound λ^d and the factor ≤(1+1/9)^d for each forward affine offset give a strict ratio because (10/3)^4<2^7. Thus repeated completed returns stop at a seed s∈S, its last global minimum. All record words into s give exactly the physical ancestor basin (as proved in the prior suffix-record theorem).

For completeness S itself is harmonically summable using only the positive-drift survival obstruction, not a frequency conjecture for integer orbits. In an odd dyadic Haar cylinder of m accelerated steps the word weight is 2^(-K). The probability D_m>0 is ≤η^m by Markov with z₀=26/25 and η=z₀^7/(2z₀^4−1)<1. Every survivor word has K≤floor((7m−1)/4); hence the number of such cylinders is ≤2^Kmax η^m. In a dyadic integer shell X≤s<2X, each cylinder has ≤X/2^(K+1)+1 members. Taking m=floor((4/7)log₂ X) (for X large) gives count≤(X/2+X)η^m, so the sum of 1/s over the shell decays geometrically in log₂ X. This is the earlier no-return seed bound.

Combining the harmonic seed sum with the uniform load in §3 proves:

    sum_{odd nonconvergent u whose record to seed s has
         k=1 count ≤ depth/28} 1/u <∞.

The same conclusion with any fixed number of k=1 occurrences, and with any smaller density cap than the explicit logarithmic threshold, follows from the same estimates. This covers arbitrarily long record paths, independent of the [previous near-logarithmic depth sieve](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08), which capped depth without a k=1 density guard. By the previously audited prehalving map from bad endpoints of 1+729u or 2+729u to their odd normalizations b, harmonic weight increases by at most1462/b after summing all original prehalvings. Thus either directional boundary-failure stratum with the displayed depth-density guard is harmonically summable as well. No preservation of this guard under arbitrary semantic boundary rails is assumed.

The remaining necessary nonsummable mass, if Collatz fails in the imported Principia equivalence, must avoid both these finite-charge strata: deep record paths with a positive density of k=1 exceeding this threshold. The unrestricted reverse tree allows such paths (the debt wall only constrains the total k-sum); neither heptagonal angular symmetry nor the free ternary quotient eliminates them. This is an explicit narrowed obstruction, not a full proof.
