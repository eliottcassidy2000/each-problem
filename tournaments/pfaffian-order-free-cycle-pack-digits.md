# Order-free cubic Pfaffian certificate by disjoint cycle packs

The historical theorem [det(I+2A)=Pf(S)^2 at even order](https://github.com/eliottcassidy2000/math/commit/92901c5f2c595fb3a4ee179df9895bb6a3ad3a7d) immediately supplies an invariant answer to the next-digit question, unlike the three separate order-dependent backward matching registers in [the previous certificate](https://github.com/eliottcassidy2000/each-problem/commit/0ba67210f7f5b6b33e2234600e7b7d10964ca23a).

For even n, write A for 0/1 adjacency and S=A−Aᵀ. Then B=I+2A=J+S. Since B and Bᵀ=2J−B have the same determinant and B is invertible over Q (it is I mod2), the rank-one determinant lemma gives
    det B=det(−B+2J)=det B(1−2·1ᵀB⁻¹1).
Here n is even. Consequently 1ᵀB⁻¹1=0, and det S=det(B−J)=det B. The identity itself is archived; the following is its explicit bit-level interpretation.

The determinant expansion of det(I+2A) sums over disjoint directed simple-cycle packs F (including the empty pack). A pack covering r vertices with k cycles has weight (-1)^(r−k)2^r. No loops or 2-cycles exist in a tournament. In particular, with c_j the number of simple directed j-cycles counted up to rotation, and d_{3,3} unordered disjoint directed-triangle pairs,

    det S ≡ 1+8c₃−16c₄ (mod 32)
    det S ≡ 1+8c₃−16c₄+32c₅ (mod 64)
    det S ≡ 1+8c₃−16c₄+32c₅+64(d_{3,3}−c₆) (mod 128).

For any q the mod 2^q determinant is an exact order-free sum over named cycle packs covering <q sites. The cubic backward-matching term is not itself invariant, but the summed bit is. Further, a four-site support has a directed four-cycle iff it has exactly two directed triangles, and then has precisely one of each pair. Thus c₄ is exactly the number of unordered directed-triangle pairs sharing two vertices. This follows directly from the four tournament types. Given the score vector, c₃=binom(n,3)−Σ binom(d⁺,2). **A single additional bit, parity of c₄, determines det mod32**, without reconstructing the board or its reference order.

The earlier matched-score and matched-(L,Q) nearly regular witnesses require different c₄ parity, so no score-only rule suffices. The [peer hidden-triple lower bound](https://github.com/eliottcassidy2000/each-problem/commit/f6bb6cc0eaf7c1f928d6669275bab70548bea1a2) concerns the pure cyclicity-query model; it does not contradict this one-scalar augmenting observer, which aggregates all triangle pairs.

The mod32 formula was independently replayed against recursive exact Pfaffians on 32,834 labeled boards of orders 2,4,6 and 2,000 sampled boards at orders 8,10 (34,834). The general cycle-packing identity proves every omitted order. No finite Hamilton extremizer or efficient cyclicity-query lower bound with extra scores is claimed.

Archive connections: [original overlap chirality/square determinant](https://github.com/eliottcassidy2000/math/commit/e8dd935ddbefa81a18370a50444389f5292aacae), [mod-eight Hamilton constraint](https://github.com/eliottcassidy2000/math/commit/51a16610f974a65dc4c02baa13ce1bce139792b2), [higher cycle-cover correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117). The [named directed-triangle deck](https://github.com/eliottcassidy2000/each-problem/commit/70966f3b5a88a3de61cceb8351e0ecd2a5c063) provides a complementary invariant proof; here the required low-support scalar registers are explicit.
