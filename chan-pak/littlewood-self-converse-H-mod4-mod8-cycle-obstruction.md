# Self-converse Hamilton congruence: exact mod4 obstruction and named mod8 refinement

This resolves the remaining parity branch in [the fixed-height sevenfold SC ladder](https://github.com/eliottcassidy2000/proven-conjectures/commit/97038346c3ad18043fbd00eddcf759416f3bbe19). The reversing involution supplies a direct global congruence, so searching bigger even orders for H567 is unnecessary.

A tournament's automorphism group has odd order: an involution would swap two vertices and therefore could not preserve their unique directed arc; Cauchy's theorem excludes any even group order. For a self-converse tournament with at least two vertices, the preserving and reversing symmetries form a group with twice that odd order. It contains a reversing involution ρ. It can fix at most one vertex, since two fixed vertices would force their arc to reverse itself. Consequently ρ is fixed-point-free at even order and fixes exactly one at odd order.

Use the [Grinberg–Stanley Rédei–Berge odd-cycle packing expansion](https://arxiv.org/abs/2307.05569):
H(T)=sum_{P} 2^|P|,
where P ranges over all vertex-disjoint packings of nontrivial directed simple odd cycles (including the empty packing). Applying ρ to a directed cycle and then reversing its cyclic order gives an involution on directed odd cycles preserving disjointness. At even order there are no fixed odd cycles: an invariant vertex set for a fixed-point-free involution consists of pairs, so has even size. Thus the number of directed odd cycles is even, and reducing the packing formula mod4 yields

**Every even-order self-converse tournament has H≡1 mod4.**

This is a global obstruction to all h≡3 mod4 on even orders, with no strong-connectivity assumption. In particular no even-sized SC tournament can have H567, no matter how large.

## Exact marked mod8 refinement

Let F count odd cycles fixed by the induced cycle involution, and R count *unordered pairs of distinct involution-partner odd cycles whose vertex sets overlap*. Every fixed odd cycle contains the unique fixed vertex (if any) of ρ, so no two fixed odd cycles are vertex-disjoint. Let D count disjoint partner pairs. The single-cycle contribution to H mod8 is 2F+4(R+D). Every nonfixed two-cycle packing pairs with another such packing, contributing 8 and vanishing mod8. The fixed two-cycle packings consist exactly of disjoint partner pairs, because two individually fixed cycles cannot be disjoint. They contribute 4D. Larger packs contribute multiples of8. Therefore

**H ≡ 1+2F+4R (mod8).**

At even order F=0, and the residue is 1 or5 depending only on parity of the overlapping partner pairs. At odd order the fixed-cycle term records actual cycles through the fixed vertex. This formula uses physical marked intersections, not merely the number of abstract odd cycles.

## Complete parity behavior of the sevenfold ladder

Earlier exact census and Busch cutoff give no SC H at 7,21,63; strong SC H189 exists at both orders7 and8, and H567 exists at odd order9. Symmetric ordinal addition of a directed triangle on either side multiplies H by9, adds six vertices, and preserves self-converseness. Symmetric insertion of a singleton at either end adds two vertices without changing H.

Thus H=7·3^k is attained SC iff k≥3. For odd k≥3, h≡1 mod4: both order parities occur and the eventual quasipolynomial degree on each parity is a=(k−3)/2, leading coefficient 2/(2^a a!) from the exact H189-center census. For even k≥4, h≡3 mod4: **every even order is forbidden**, every sufficiently large odd order occurs, and its eventual quasipolynomial has degree (k−4)/2. Proof of maximal degree: in the palindrome SCC factorization, the central strong height must carry the single factor7, and the mirrored left-half height is 3^a. For even k the central exponent of3 is even and at least4 because H7/21/63 are excluded. The H567 seed attains the maximal a=(k−4)/2; its odd size enforces odd parity. This is an exact infinite-family parity theorem, not a conjecture about the full SC spectrum.

Archive links: [7/21/63 square-sum and Chan–Pak ladder](https://github.com/eliottcassidy2000/math/blob/main/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md), [principal SC path marks](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [complement-support overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The involution pairing is a cycle-level analogue of the signed orbit transform: the parity obstruction depends on the fixed-site structure, not equality of aggregate counts. Independent derivations verified the congruence and refinement. No unrestricted Chan–Pak proof.
