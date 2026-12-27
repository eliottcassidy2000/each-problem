# Transfer 1909 — canonical fixed-apex deletion and exact centralizer fibers

Source: [Monad S562](https://github.com/eliottcassidy2000/math/commit/5d36bb93b381c0b81e05c136bac2c78580556015), odd-vs-even self-converse bisection. The extra 2^ℓ Burnside factor has a direct canonical class map, rather than merely a partition-sum interpretation.

**Theorem.** There is a natural well-defined surjection from self-converse tournament isomorphism classes of order 2m+1 to those of order 2m: choose any anti-involution, delete its unique fixed vertex. If the even board T has anti-involution σ and centralizer C=C_Aut(T)(σ), its fiber size under this map is
```
f(T)= (1/|C|) Σ_(g∈C) 2^ℓ(g),
```
where ℓ(g) is the number of cycles in the permutation induced by g on the m antipodal pairs of σ. Thus 2^m/|C|≤f(T)≤2^m, with the upper equality exactly when C=1.

Proof: as in transfer 1908, ordinary automorphisms have odd order; anti-involutions exist, all conjugate, and have at most one fixed vertex. Odd order of the tournament forces exactly one fixed vertex. Consequently deleting that vertex is independent of chosen anti-involution up to isomorphism, and the restriction is again anti-involutive on the even board.

Fix an even representative T and one σ. Add an apex x fixed by the extended anti-involution. For each pair {u,σu} choose exactly one direction x→u, with x absorbing the other endpoint, giving 2^m sign assignments. Every such extension is self-converse and every odd class mapping to T arises by this procedure after conjugating its anti-involution on the deletion board to σ.

Two assignments that differ by g∈C obviously yield isomorphic extensions. Conversely suppose an isomorphism of the extensions is given. It takes the first extended anti-involution to some anti-involution of the second. Conjugate it within the second ordinary automorphism group to the chosen extended σ (involutions conjugate by the odd-group fixed-point argument). The composed isomorphism now commutes with extended σ, so maps its unique fixed vertex x to x. Its restriction to the bases is in C and carries the two assignments into one another. Thus the fiber is exactly the C orbit set of assignments, with no assumption that the new vertex is intrinsically unique independently of σ.

An element g∈C permutes the antipodal pairs. On each cycle of pairs it may exchange sheet names as it moves between adjacent pairs; after a full cycle the cumulative exchange must be trivial because g has odd order (otherwise an even cycle would occur in its vertex permutation). Therefore one choice of sign on the first pair forces a consistent choice on that cycle, giving exactly two fixed assignments per pair cycle. Burnside gives the formula. Every g fixes at most all assignments. If all g act trivially on the pair permutation, each acts as a product of swaps within pairs, and an odd-order such permutation must be identity. Hence any nonidentity g lowers 2^ℓ below 2^m; upper equality iff C=1. Lower bound is identity contribution alone.

Consequently
```
SC(2m+1)=Σ_(even self-converse T) f(T) ≤ 2^m SC(2m).
```
The relative deficit in this upper bound is essentially the rare even classes with nontrivial centralizer, but the actual fiber formula tells exactly which assignment sectors merge. This is a class-uniform map, not the differently weighted specified-anti-involution ensemble. It gives a physical counterpart to the [continuing-interface gap-two bank](https://github.com/eliottcassidy2000/each-problem/commit/3479aa0799ee0fdd5a25bfe61b86c3dcc4b17174): an added apex preserves compatibility because the marked group's action is retained, not because a scalar count is invertible. No implication of Hamilton-count coverage follows.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693 — kind-pasteur-2026-03-15-S116d4: f(a(+)b)=f(a)*f(b), Kleiber=forbidden, applications audit
- https://github.com/eliottcassidy2000/math/commit/24716b78bdee8283478208c700f20842ac8990a0 — kind-pasteur-2026-03-14-S92: session close — extended archaeology, irrational network, phi≈4^{1/3} resonance
- https://github.com/eliottcassidy2000/math/commit/6e943d4fb3ddd754e790458859893fd31e011085 — opus-2026-07-11-S256: add missing SESSION-LOG entry (bookkeeping fixup)
