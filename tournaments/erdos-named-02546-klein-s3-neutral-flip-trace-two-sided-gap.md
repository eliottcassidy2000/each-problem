# Klein S3: the other spectral edge and the first two neutral-flip trace scales

[Source Klein S3 / THM-588](https://github.com/eliottcassidy2000/math/commit/71d6bbae1951177f9c9ab9add02e3372f7debfdb) proves the weighted arc-flip quotient gap 4/d (d=binom(n,2)) via level-2 cyclicity, and asks for a neutral-flip trace formula. S1 transfer identified the unique degree-two support (P3) for all n≥3. Here we determine the **lowest adjacency eigenvalue exactly** and evaluate the trace through the first two exponentially different scales.

## 1. Sign twist of the complementary support, exact lower spectral edge
Let m(n,k) denote the signed level multiplicities. The full arc product transforms by sgn(σ), the sign of the vertex permutation (the inversion count across all unordered pairs). Multiplication by this product exchanges levels k and d−k. Consequently m(n,d−k) counts unlabeled k-edge graphs whose every automorphism has edge-reversal sign equal to its *vertex permutation sign*, instead of the trivial sign demanded at the low-degree end.

Such a support cannot have two isolated vertices: swapping them has vertex sign −1 but edge sign +1. Hence k≥ceil((n−1)/2)=floor(n/2). At this first allowed k, take a matching of floor(n/2) edges and at most one isolate. Swapping the endpoints of a matching edge has both signs −1, and permuting whole 2-site components has both signs +1 in corresponding fixed orientation charts. These operations generate its automorphism group.

It is the unique support type at this minimal degree. For odd n, k edges must touch n−1 vertices, so they are disjoint. For even n, either all n vertices are touched (a perfect matching) or n−1 are touched: the latter requires one P3 plus disjoint edges, and the leaf swap in P3 has edge sign +1 (choose edges outward from center) but vertex sign −1, forbidden. Thus the greatest surviving Walsh level is exactly d−floor(n/2), simple. The weighted adjacency has bottom eigenvalue −d+2floor(n/2), with simple multiplicity. Combining with the proven unique P3 low-level mode, the ordinary gap of A/d is 4/d and its **absolute** gap is min(4,2 floor(n/2))/d, i.e. 4/d for n≥4 (at n3 the two-state quotient has absolute gap 2/d). This is about the weighted operator with loops, not the uniform simple metagraph.

## 2. Exact neutral-flip trace
Write τ(n)=tr A. For σ∈S_n let o(σ) be the number of orbits of σ on unordered vertex-pairs. Relabeling acts affinely on tournament orientations. Orbit-by-orbit, solving σx=x⊕e_i for a single-coordinate flip e_i is possible iff there is exactly one signed negative pair orbit and i belongs to it. There are then precisely 2^o(σ) choices of x for each such i; the fiber dimension is one bit per orbit. The pair-orbit signed classification in S1/S2 says there is exactly one negative orbit iff σ has exactly one even *vertex* cycle, of size 2a, and this negative antipodal orbit has length a.

It follows by the normalized group trace that
τ(n)=1/n! Σ_{σ with exactly one even vertex cycle of length 2a} a·2^o(σ).
Indeed trace of the full flip adjacency composed with relabeling counts the named x,i with σx=flip_i(x), and averaging relabelings projects onto invariant class functions. Equivalently τ=dP_n(1)−2P'_n(1); no-even-cycle terms cancel, and two or more negative factors have double zeros at x=1. A single negative factor contributes exactly a·2^o. The formula counts weighted loops independently of the orbit size of the class. It includes every neutral mechanism, not only twins.

## 3. Two leading scales and an explicit remainder
Normalize by the leading unlabeled count 2^d/n!, not by the exact A000568. For n→∞,
τ(n)/(2^d/n!) =
binom(n,2)·2^(−n+2)
+ [12 binom(n,4) + 2 binom(n,2)binom(n−2,3)]·2^(−3n+8)
+ O(n^8 2^(−5n)).

Proof: a lone transposition contributes o=d−(n−2), and exactly one possible flip in its negative orbit. Its fixed-after-flip orientations have twin exterior contacts. The next deficit in vertex cycle count δ=n−#cycles is necessarily odd, since exactly one even vertex cycle is present. At δ=3 there are two types: a 4-cycle, with multiplicity 6 binom(n,4) and a=2, and a transposition plus a disjoint 3-cycle, with multiplicity 2 binom(n,2)binom(n−2,3) and a=1. Their pair-orbit deficits are both 3n−8 (for the 4-cycle: 3(n−4)+4; for 2+3: 3(n−5)+7). This gives the stated second scale.

For completeness, bound all remaining types. At δ=5 there are at most eight moved vertices (one even cycle, all other moved cycles length≥3), so the number of such permutations is O(n^8), a is bounded, and pair-orbit deficit is at least 5(n−8). At δ≥7 and support s≤15 it is at least 7(n−15), with O(n^15) permutations, negligible on the required scale. For s≥16, note δ≥s/2 and at most one pair inside the moved set is fixed (the unique even cycle can be a transposition). Therefore pair-orbit deficit ≥δ(n−s)+(binom(s,2)−1)/2 ≥ sn/2−s²/4−s/4−1/2. For s≤n/2 this is ≥3sn/8−s/4−1/2. Multiplying by ≤n^s choices of permutations and a≤n, the sum from s=16 is exponentially smaller than 2^(−5n), for sufficiently large n. For s>n/2 the deficit is ≥3n²/16−O(n), overwhelming n! permutations. This proves the remainder, including all larger supports.

Exact integer replay over vertex cycle partitions n=3..18: the two displayed leading terms agree with the δ=1,3 blocks in every case. Trace values n=3..12 are
2,6,16,60,328,3160,54928,1722992,97323552,9941203552.
Remaining terms are nonnegative. This is a literal loop census, not an unrestricted metagraph reconstruction statement.

## Connections
- [THM-4531 twisted Mallows–Sloane](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4531-twisted-mallows-sloane-principle-and-no-natural-bijection-for-switching-classes.md): subgroup signs are necessary to distinguish the lower spectral edge.
- [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe): the projection trace must count each class once, not its number of labeled realizations.
- [Zero-loss named contacts](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): exactly one negative pair-orbit character permits a literal neutral arc reversal.
The peer's [rare merged deletion collision](https://github.com/eliottcassidy2000/each-problem/commit/e22a20b433a9f9f960743eb9cef728be8f0911cd) also has a dominant twin mechanism. This trace distinguishes a higher 4-cycle or 2+3 relabeling, whose contribution cannot be inferred from the twin count alone. The archive's LRC transfer remains a proposed analogy: no LRC conclusion follows from the flip spectrum.
