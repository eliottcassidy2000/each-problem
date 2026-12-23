# S153: prime automorphism support tariff and translated mixed-triangle bonus

**Proved all-order prime-support and group-order bounds, with an exact conflict law for mixed triangle translates.** Historical [S153 sevenfold symmetry threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session153_gadgets_20261103/cycles/RESULT.md) uses only a single 7-orbit. This extends to every moved prime orbit and includes nontrivial interactions. The circulant minima below were independently recomputed but already occur in the [prior exact circulant census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/circulant_H_census_kpo2.out); they are corroboration, not novel numeric priority.

## 1. General path merging and prime support

Let m_p be the least H among all p-vertex circulant tournaments for an odd prime p. Every disjoint ordered directed path pair in a tournament can be merged into a single directed path preserving both internal orders. At each step select the head of one remaining path that beats the head of the other; append it. The selected head beats both potential next heads, its own by path adjacency and the other by the selection rule. When one path is empty append the remainder. Restriction to original vertex sets recovers the inputs exactly, so repeated merging with fixed block order is injective. In particular for every partition V=⊔U_i,
`H(T)≥product_i H(T[U_i])`.
This is not a factorization claim; arbitrary cross arcs can introduce additional paths.

If an automorphism g has order p and r nontrivial orbits, its moved vertices partition into r p-cycles, each inducing a circulant, and all remaining vertices form an induced graph T_fixed. Thus
`H(T)≥ m_p^r H(T_fixed)≥m_p^r`.
This is sharp for each r, obtained by the ordinal join of r minimizing circulants with simultaneous rotation (and arbitrary transitive padding). For p=7 two moved orbits already cost 175²=30625, not175.

More generally let |Aut(T)| have p-adic valuation e≥1. Choose a p-Sylow subgroup P. For every nontrivial P-orbit V_i, its image action is a faithful transitive p-group of order p^a on p^k points. A nontrivial central element of order p is fixed-point-free because its fixed-point set is invariant under the transitive action. It partitions V_i into p-cycles, each inducing a circulant. Let s be the total number of moved vertices across nontrivial P-orbits, and d the number of those orbits. Inject P into the product of symmetric groups on its orbits. Then e≤Σ v_p((p^k)!) = (s−d)/(p−1). In combination,
`H(T)≥m_p^(s/p)≥m_p^ceil(((p−1)e+1)/p)`.
The group-order bound is a lower bound, not claimed sharp at every e. An element of order p^a also gives at least m_p^(s/p) by subdividing each of its orbital p-power cycles using the appropriate power of the element, with s its moved support. This constrains symmetry in the prime lanes independently of the familiar |Aut(T)| dividing H(T).

## 2. The exact cost of a mixed triangle orbit

Take an order-p automorphism g and partition into moved p-orbits plus the SCCs of the fixed-vertex induced tournament. All parts are strong (singletons allowed). Let B=product_i H(T[U_i]). If T is strong and there is more than one part, there is a mixed directed triangle. Indeed if none exists, every external vertex must see any strong part uniformly, since a nontrivial in/out partition would have a crossing arc in the direction producing a mixed triangle. Therefore every pair of parts has uniform cross directions; the quotient is a tournament without directed triangles, hence transitive, contradicting strongness. Mixed triangles cannot be wholly in the fixed set: its SCCs are ordered. Thus every mixed triangle C has orbit of size p. It cannot be fixed setwise, because that would mean either all vertices fixed or p=3 and the entire triangle is one moving orbit, both impossible.

Let U be the set of parts touched by any g^j(C), and B_untouched=product over the other parts. Classify the overlap graph on the p translates of C:
- If C meets three distinct moving p-orbits, they are vertex-disjoint, overlap graph empty, weighted independent-set polynomial evaluated at weight2 is 3^p.
- If C meets two moving p-orbits, using two distinct vertices in one and one in the other, it overlaps its translates at exactly the two shifts ±d within the repeated orbit, d≠0 mod p. The overlap graph is the cycle C_p (for p3, K3). Its weight-two independent-set total is 2^p−1: cycle transfer [[1,2],[1,0]] has eigenvalues2,−1, so trace is 2^p+(−1)^p.
- If C meets a fixed vertex and any moving orbit, all translates share that fixed vertex. The overlap graph is K_p, giving total 1+2p.

By the odd directed cycle packing formula cited by S153 (Grinberg–Stanley), the paths number is a positive sum of weights 2^#cycles over vertex-disjoint nonsingleton odd cycles, leaving all other vertices singleton. All packings contained individually inside the parts yield B. In addition, any nonempty independent set of triangle translates can be combined with arbitrary internal packings in the untouched parts, giving distinct packings not counted in B. Therefore for the three cases respectively

`H(T) ≥ B + (3^p−1)B_untouched`,
`H(T) ≥ B + (2^p−2)B_untouched`,
`H(T) ≥ B + 2p B_untouched`.

This is an exact count of a specified subfamily of the full packings; there can be additional cycles and internal packing options in touched parts. In particular at p7 the respective extra prices are 2186,126,14 times the untouched product. At least two distinct orbit-blocks with nonuniform connections do not merely meet the base product by default. This argument uses labelled directed triangles and their actual vertex overlap; it neither assumes independence of all mixed cycles nor proves the minimum for strong tournaments containing many p-orbits.

## 3. Independent finite corroboration

Recomputed the complete multiplier-orbit census of p-vertex circulants for p≤19. Choose one of each ±s, s=1..(p−1)/2; canonicalize by multiplying every residue by each nonzero element of Z/p. Translation proves all p start counts are the same. For each canonical connection set, run a subset/last DP with starting vertex fixed0, then multiply by p. Counts are exact: per-start path counts ≤(p−1)!≤18!<2^53; the observed full totals also fit the exact integer range. The computation is exhaustive over masks, regardless of whether affine equivalence exhausts all graph isomorphisms (the latter is not needed for a minimum).

|p|multiplier orbits|min H|one minimizing connection set|
|---:|---:|---:|---|
|3|1|3|{1}|
|5|1|15|{1,2}|
|7|2|175|{1,2,3}|
|11|4|92411|{1,2,3,5,7}|
|13|6|3669497|{1,2,3,5,7,9}|
|17|16|13478929757|{1,2,3,5,6,7,8,13}|
|19|30|1162651682029|{1,2,3,4,5,7,9,11,13}|

All numeric minima agree with the older census (including p11 and p13 not rotation minimizers, as that source already reports). Independent exact overlap controls: enumerate all subsets of cyclic p positions for p=3,5,7,11,13,17,19, reject neighboring positions, sum 2^popcount. The totals are 7,31,127,2047,8191,131071,524287, verifying the middle transfer formula on finite controls.

## 4. Archive links and boundary

S153's seven-orbit threshold 175, the apex permanent partition inversion, and its finite-state affine-bank spectral-radius obstruction are three independent older mechanisms. The old [ordinal-sum ear composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session153_gadgets_20261103/cuts/README.md) concerns boundary-dependent exact composition; our unrestricted merge instead gives injection and a mixed-cycle bonus. Peer S123's paid gluing seam and earlier mixed-cycle gluing discussions motivate the orbit conflict graph: the price differs between disjoint translated triples, cyclic overlap, and a fixed shared port. This is not a proposed new value missing from the total spectrum: a target may have all automorphisms trivial, and no proof of the prime or seven-prime lanes is claimed.
