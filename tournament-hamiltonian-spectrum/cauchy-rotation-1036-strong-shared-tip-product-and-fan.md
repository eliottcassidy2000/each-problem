# Transfer 1036: shared-tip chain product and arbitrary common-head feedback fan

Source [KPS S20al](https://github.com/eliottcassidy2000/math/commit/6e2cc456f8ed8910f2433012ce6bdf376dcd0b42) gives the single reversed-arc formula and asks about overlapping interactions. There are two useful exactly solvable shared-endpoint families; one has a new strong multiplicative construction. This complements the [signed two-block compiler for disjoint endpoints](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/littlewood-outer-chord-two-collatz-marks-sharp-dyadic-floor.md).

## 1. Arbitrary common-head fan

Start with the ordered transitive board, reverse only arcs (a,b_i), a+2≤b_1<...<b_k. Put d_i=b_i−a−1. Then exactly
H = 1 + Σ_i 2^{d_i} − Σ_{j<i} 2^{b_i−b_j−1} − Σ_{i<k} 1[b_{i+1}=b_i+1].
Converse gives the corresponding common-tail formula. In particular, with two tails b<c,
H=1+2^{b−a−1}+2^{c−a−1}−2^{c−b−1}−1[c=b+1].
Thus overlapping shared-head chords always have a negative interaction, not an arbitrary power of two.

Proof: The unmodified increasing word survives because every reversed chord has nonadjacent endpoints. Any other Hamilton word uses exactly one reversed arc (all have the same head a, which cannot be visited twice). For a chosen b_i→a, the 2^{d_i} possible words first visit everything below a, any selected subset of interior vertices, b_i, a, then all remaining vertices in increasing order. To satisfy the other reversals, the first vertex after a cannot be any other b_j. For b_j<b_i this excludes exactly the choices that put all sites between a and b_j before b_i, b_j after a, and choose the rest arbitrarily, counting 2^{b_i−b_j−1}. Exclusions are disjoint, because the first suffix vertex is unique. For b_j>b_i the only possibility is b_j=b_i+1, and the unique word having all the middle sites before b_i. All forward arc constraints apart from those a→b_j hold. Summing proves the formula.

## 2. A strong chain with product of independent factors

Choose tips 0=b_0<b_1<...<b_k=n−1, consecutive gaps b_i−b_{i−1}≥2, and reverse just the arcs b_i→b_{i−1}. Put d_i=b_i−b_{i−1}−1≥1. The resulting tournament is strongly connected: every interval between tips has a directed cyclic tour and successive intervals share one vertex, joining all into one strong component. Exactly
H = ∏_{i=1}^k (1+2^{d_i}),
n = 1+Σ_i(d_i+1).
Compared to putting k independent one-backarc blocks in an ordinal sum, the strong chain saves k−1 vertices and retains the exact product. Its distance to the transitive class is exactly k: each interval has a triangle using its reversed chord and one internal vertex, and those chosen triangles have disjoint edge sets (consecutive intervals intersect only at a tip). Hence at least one arc per triangle must be reversed, and the original k flips attain it.

Proof of the product: prescribe S⊆[k], the set of backward arcs used by a Hamilton word. Runs of consecutive indexes in S force the associated backwards tip sequence to be one consecutive descending block (the common vertices cannot be repeated). In the transitive board with only those S-arcs reversed, its SCCs are exactly those run intervals and the remaining singletons, ordered by label. Within a run interval every word using all selected backward arcs has that descending tip block, with the interior nontip vertices split freely before and after it in increasing order. This yields 2^{Σ_{i∈S}d_i} words; different run intervals multiply. For each i not in S its original forward arc between its tips cannot be used, because the d_i≥1 internal singleton vertices in that intervening gap must be traversed in order between the endpoint components. Thus all these words are legal in the full chain, and every actual word belongs to exactly one S. Sum and factor.

## 3. Exact self-converse strong chain count

For n≥4 a full-span chain has the transitive score list with only two end scores modified: the least tip loses one, greatest gains one, internal tips cancel. Thus its only tied score pairs are the two lowest labels and the two highest labels; every other label is individually pinned by its score. Any isomorphism of two chains must fix all labels or swap within one or both end pairs. Since the two adjacent arcs within these pairs remain forward in both chains, no swap is possible. Hence the vector (d_1,...,d_k) is recovered by the isomorphism class, automorphism group trivial, and reversing the label order on the converse shows that a chain is self-converse iff its vector is palindromic. The separate n=3 exception is C3, automorphism group C3. (For n=4 the two end pairs are disjoint, so the same proof applies.)

Consequently the exact number of distinct constructed strong chain classes at radius k≥1 is binom(n−k−2,k−1), provided n−1≥2k. This counts compositions of n−1 into k parts ≥2. Self-converse count:
- k=2r: zero if n is even; otherwise binom((n−1)/2−r−1,r−1) when feasible.
- k=2r+1: binom(floor((n−3)/2)−r,r) when feasible.
For k=1 the latter equals one. Proof: the half-word of a palindrome is a composition of exactly half the total in the even case, or has sum at most floor((n−3)/2) in the odd case (one freely determined central part ≥2). Ordinary stars and bars yields the binomials. Since the chain is strong and its chart count is H/|Aut|, all products of the one-backarc factors are attained strongly with the stated economical order (except the n3 tiling quotient by 3). This is a true strong-family product, not an ordinal sum.

## Exact controls

Independent labeled Hamilton subset DP verified all 1,013 common-head fans on n=3…11 with head 0 and nonconsecutive outgoing-reversed tails. All 88 full-span chains with every gap ≥2 on those orders likewise agree. Removing a prefix/suffix outside the fan changes no H, so head=0 covers the internal formula. The chain proof is all-order and not extrapolated from these controls.

## Archive connections

- [Two-block signed compiler](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/littlewood-outer-chord-two-collatz-marks-sharp-dyadic-floor.md): disjoint endpoint overlaps require a genuine interaction; shared tips instead force a descending block.
- [Two-hub constructor ordered path covers](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/chanpak_two_hub_constructor_20261209.md): path covering is the right context operation where arbitrary clone multiplicity changes the count.
- [Unused-return essential order](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/chanpak_unused_return_activation_20261209/SIZE-AND-OVERLAP.md): the strong realization budget matters independently of the product itself.

Our [blue SCC composition result](https://github.com/eliottcassidy2000/each-problem/commit/e64ed83828e267a1f0417b71e7c484feadb20c57) counted disjoint modules; here the same palindromic structure occurs in a genuinely strong merged chain. The [change of size atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/rooted-size-change) retains the actual saved sites. Further work: realize sums of strong-chain products through a new tip that overlaps rather than simply appending, and determine if other products admit cheaper strong orders. This gives no unrestricted exact-height or prime-sequence proof.
