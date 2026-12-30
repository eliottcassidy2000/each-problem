# All-order 2-adic tournament class law and exact almost-fixed matching cover

Transfer 1821, reconciled index1557, [Oracle S533](https://github.com/eliottcassidy2000/math/commit/ae3630748bd1517c8e8b8f6983697ba583a3c18d). The source proposes divisibility of A000568 by 2^floor(n/2) and treats greedy set covers as minima. Both have exact repairs. Let a(n) be the number of unlabeled tournaments on n vertices.

## 1. All-order valuation theorem

For every n>=3, 2^floor(n/2) divides a(n). More precisely,

- odd n: v2(a(n))=(n-1)/2 exactly;
- even n>=4: v2(a(n))=n/2 exactly iff n=4 or n=2p^e with p=3 mod4 prime and e>=1;
- all other even n>=4 have v2(a(n))>=n/2+1.

This disproves the archived blanket "extra 2 for even n>=8" (e.g. n=14), while proving the stated divisibility. At n=1,2 a(n)=1; n2 is the exception to the proposed divisor.

Proof by Burnside. Only permutations with entirely odd cycle lengths can preserve a tournament: an even cycle contains an opposite pair reversed by a power of the permutation. Conversely all odd cycles have edge orbits with compatible orientations. For odd cycle lengths l_1,...,l_t, the number of choices is 2^E with

    E = sum_i (l_i-1)/2 + sum_{i<j} gcd(l_i,l_j)
      = (n-t)/2 + sum_{i<j} gcd(l_i,l_j).

Internal edges split into (l_i-1)/2 cyclic orbits; between two cycles the pair orbit count is gcd(l_i,l_j), and endpoints cannot be interchanged across cycles. A cycle type with multiplicities m_l contributes 2^E/(prod_l l^{m_l} m_l!) to a(n).

Consider terms as 2-adic rationals (odd denominators are units). For t>=3, E-floor(n/2)>=binom(t,2)-floor(t/2). Also v2(prod m_l!)<=v2(t!). At t=3 the latter is1 and the difference is >=2. At t>=4 use v2(t!)<=t-1; binom(t,2)-floor(t/2)-(t-1)>=1. Thus all t>=3 contributions are divisible by 2^(floor(n/2)+1) in the localized integer ring.

For odd n only t=1 remains at the lowest possible valuation: the single odd n-cycle contributes 2^((n-1)/2)/n. Its normalized residue is odd, so the valuation is exact.

For even n the remaining types have t=2. With lengths l1,l2 odd and unequal, their term normalized by 2^(n/2) is odd iff gcd(l1,l2)=1; if gcd>=3 it is even. Equal lengths l>=3 contribute at least one additional 2-adic power because E-n/2=l-1 and the multiplicity factorial removes one. n>=4 excludes equal lengths1. Thus the parity of the whole normalized sum is the number of unordered coprime odd pairs summing to n, namely phi(n)/2 (no fixed pair for n>2). Its parity is odd exactly when v2(phi(n))=1, which for even n is n=4 or n=2p^e with one odd prime p=3 mod4. This completes the valuation proof. A numerical factor 2^floor(n/2) alone does not supply a free matching-flip factorization of the isomorphism classes.

## 2. Exact minimum frame-cover, not greedy

Fix one maximum matching M and let a frame specify every orientation outside M. Its block is the set of unlabeled classes hit by the 2^|M| completions. Permuting labels maps any maximum matching to this one. The collection of all blocks covers all classes, but a disjoint partition into full-size blocks need not exist.

Enumerate all frames and collapse duplicate blocks. The exact minimum number of frames covering every unlabeled class is:

| n | class count | distinct blocks | block size histogram (distinct sets) | min cover |
|---|---:|---:|---|---:|
| 5 | 12 | 37 | 1:4, 2:11, 3:7, 4:15 | 4 |
| 6 | 56 | 112 | 1:4, 2:10, 3:1, 4:29, 6:1, 7:17, 8:50 | 9 |

Thus n5's greedy cover of five is not minimum; three frames still impossible. At n6 the arithmetic quotient 56/8=7 is not the cover number; eight also fail.

Exact finite algorithm: enumerate all labeled tournament masks, assign orbit class indices by acting on each unassigned mask by every vertex permutation (as in [the universal subcube proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/c45ef7d77d2d5ba3d1ace34f7b99ed58f69380e2)), then for each frame t with t&M=0 take the bitset union of class indices of t|s for s⊆M. For deterministic replay, edges are indexed lexicographically zero-based; M consists of adjacent pairs (0,1),(2,3),... . A set-cover decision on remaining bitset R and budget k is:

- If R=0 return true; if k=0 or popcount(R)>k*bmax return false.
- Pick an uncovered class with the fewest candidate blocks covering it, after filtering candidates C with popcount(R intersect C)<popcount(R)-(k-1)*bmax (such a block cannot finish in budget).
- Branch over those candidates with residual R minus C and budget k-1.
- Memoize a failed residual with its greatest failed budget, never using a smaller-budget failure to prune a larger one.

Every possible cover must contain a block covering the pivot, so this recursion is exhaustive. It needs at most 8 search nodes in n5 and 1,921 total across initial budgets 7,8,9 in n6 using the greedy candidate ordering by uncovered population. Explicit witnesses as frame masks (integer reversal-bit index relative all-forward):
- n5: 282,270,2,10.
- n6: 1180,138,186,1164,1054,1052,1162,1050,1208.
Taking the union of their matching blocks gives the full 12 and 56 orbit indices respectively. All masks leave the matching arcs initially forward; the bits within that matching are independently varied.

## 3. Connections and limits

- [S532 exact score-forest criterion](https://github.com/eliottcassidy2000/proven-conjectures/commit/49fb5487fdbd58dad45fc0e63d4d3d00b47bb25a) gives full injective blocks at every order, not a disjoint tiling of the class set.
- [S532b universal single-frame tariff](https://github.com/eliottcassidy2000/proven-conjectures/commit/c45ef7d77d2d5ba3d1ace34f7b99ed58f69380e2) allows coupled bits rather than multiple matching frames. These are distinct observer budgets.
- [Rim/diagonal odd-even equivariant split](https://github.com/eliottcassidy2000/proven-conjectures/commit/bdcef802d41a7ffebad0e1d6a43993a3f018acf3) has a different parity obstruction; the present exact valuation arises from Burnside's odd-cycle types.
- [S531 modular harmonic support](https://github.com/eliottcassidy2000/proven-conjectures/commit/0ffe39dc4e14f3578244634e8c2cfad4e3b43ca6) corrects the source's equation of the n6 top-support gate with absence of all cubic/higher corrections: the unique unit can peel, but the remaining speeds may retain their own resonances.

The arithmetic valuation theorem is all-order. The exact cover results are finite, not a closed formula for a(n) or general Chan–Pak/LRC proof.

## 4. A sharper even-order mod-4 law (independent audit extension)

For even n>=8, the normalized count a(n)/2^(n/2) is congruent modulo4 to +phi(n)/2 if n=2 mod4 and -phi(n)/2 if n=0 mod4. The t>=6 types have at least two extra 2-adic powers by the earlier bound. At t=4 the exponent gap is >=4 and the repeated-length factorial valuation is <=2 unless all four odd lengths coincide; in that last case n>=8 forces common length>=3 and the gap is much larger. At t=2 equal lengths are odd>=5 and contribute at least three extra powers; unequal noncoprime lengths contribute at least two. Each remaining coprime pair contributes 1/(l1*l2) mod4, which is +1 when their sum is 2 mod4 and -1 when it is 0 mod4. Thus v2(a(n))=n/2+1 exactly when v2(phi(n))=2 for even n>=8; v2(a(n))>=n/2+2 iff v2(phi(n))>=3. The exceptional n6 equal-length type contributes at the next bit, so the restriction is essential.

Independent arithmetic_bridges replay checked both the complete n5/n6 minimum covers and the Burnside valuation proof, and supplied the mod4 sharpening.
