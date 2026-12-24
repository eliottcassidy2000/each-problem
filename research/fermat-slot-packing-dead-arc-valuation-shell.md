# S6090 — stronger dead-arc parity from the slot-packing identity

**Proved, all orders.** For tournament T on n vertices let Z_T(q)=Σ over all ordered q-way partitions of its vertices of ∏ H(T[S_i]), allowing empty slots. Let P run over all packings of vertex-disjoint directed odd cycles, with k(P) cycles and v(P) covered vertices. Then
Z_T(q)=Σ_P (2q)^k(P) q^(n−v(P)).
In particular for q=2 and n odd ≥3, Z_T(2)/4 mod2 equals the parity of directed spanning cycles; for n even ≥4, Z_T(2)/8 mod2 equals the parity of directed (n−1)-cycles. Hence the archived separator theorem for a dead arc supplies a stronger exact divisibility lower bound, depending on the sizes of its middle components, not just their number.

Sources: [November 22 support rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_support_birth_grammar_20261122/SUPPORT-RIGIDITY.md) and [THM-4940 odd-cycle packing formula](https://github.com/eliottcassidy2000/math/blob/f96096669647a342deeeb0322d06fe82c61c519b/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md).

## Proof and valuation shell

Use the archived Grinberg–Stanley odd-cycle packing identity H(T[S])=Σ_(packings on S)2^k. In a product over disjoint slots, the resulting packing is a global vertex-disjoint odd-cycle family. Each cycle can choose any of q slots independently, with weight 2 per cycle, and each of the n−v uncovered vertices can choose any slot. This is exactly the claimed sum: no choices of cycle orientation are doubled beyond the weight already in the path identity.

At q=2 a packing contributes 2^(n−v+2k). If n odd ≥3, its smallest possible exponent is two, attained precisely by k=1 and v=n; k=0 contributes 2^n and k≥2 gives exponent≥4. If n even ≥4, a single odd cycle has v≤n−1 so the smallest exponent is three, attained precisely by one cycle of length n−1; k≥2 still gives exponent≥4 and k=0 exponent≥4. The parity shell follows. Singleton and 2-vertex values are exactly 2 and 4.

More generally if q even with s=v2(q)≥1, the valuation of each term is s(n−v+k)+k. For odd n≥3 the minimum is s+1, attained only by spanning odd cycles; for even n≥4 the minimum is 2s+1, attained only by cycles of length n−1, since k≥2 costs ≥2s+2. Thus after dividing by 2^(s+1) or 2^(2s+1), the residue mod2 is the same cycle parity, at every even slot count. If this parity vanishes, the next shell carries at least one additional factor of two.

## Dead arc consequence

In the archived strong-tournament dead-arc separator, all reverse-order Hamilton paths contain each middle component as two ordered slots, and their count is divisible by the product of Z_C(2) across middle components. Therefore it is divisible by 2^b, where
b = (# singleton middle components) + 2·(# odd nontrivial middle components) + 3·(# even nontrivial middle components).
Add one to this exponent for each odd middle component with even spanning-cycle count or even middle component with even (n−1)-cycle count. This applies to the exact reverse-order count, not merely adjacency. The original mod4 bound follows because there are at least two middle components; many separators force a much higher precision for reconstructing an orientation from stripped support. No claim that all separators have some prescribed component profile is made.

## Replay

All 33,867 labelled tournaments at n=1..6 checked by independent Hamilton subset DP and global cycle packing recursion. For the latter each least remaining vertex is either uncovered (factor 2) or in a named odd directed cycle containing it (factor 4); recurse on complement. Q=Z(2) agrees in every case, and both parity shells agree independently. Minimum observed v2(Q) by n=1..6 is 1,2,2,3,2,3.

Three roots: the H=9 birth collision with one stripped arc, the base-free moving spectrum hole, and the ordered SCC denominator (1−z)^2 for primitive marked seams. [Heraclitus's moment blindness](https://github.com/eliottcassidy2000/each-problem/commit/0a026dcff16a9c249b10d6d905f5d60cc6208be5) is a complementary support-sensitive parity theorem; our shell reads high odd-cycle lengths rather than cut moments. The slot packing identity does not establish a general prime-adjacency law, an absolute shtuka, or Chan–Pak occupancy.
