# Transfer 1046 — exact score-preservation criterion for a marked tiling antipode

Source: https://github.com/eliottcassidy2000/math/commit/dd91da9e12f93ac54388131d2664c88f65c90887 (Opus S109). The underlying script at https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/04-computation/pos_hp_overlap_blueself_s109.py flips every non-backbone edge while enumerating arbitrary labelled tournaments. The shared path is exactly one if the backbone is in fact a directed Hamilton path, and zero if the unchanged adjacent edges fail to form a directed chain. Thus one must not directly identify arbitrary labels with a marked tiling.

For a genuine directed backbone P from s to t, let T' flip every arc except those of P. Use b_i=2d_i−(n−1) for the signed scores; e_i standard basis. The retained path has divergence e_s−e_t, hence
b' = −b+2(e_s−e_t).
Consequently ||b'||²−||b||²=8−4(b_s−b_t). Equality of the score multiset therefore requires d_s−d_t=1. Conversely, if that holds, b_s−b_t=2 so b'_s=−b_t and b'_t=−b_s, with all other entries simply negated. This yields an exact all-order equivalence:
```
T and T' have equal unordered score multisets
iff the score multiset of T is self-complementary AND d_s=d_t+1.
```
Thus if the endpoints have the correct gap, the entire flip score chart is just the converse chart with the endpoint values exchanged. If they do not, even the squared score energy differs. No isomorphism is implied by equal scores; in particular this condition is necessary, not sufficient, for blackself or blueself. The named score vector cannot stay unchanged on a genuine marked path when n≥3: equality would require b=e_s−e_t, violating the common parity of every b_i (interior zero vs endpoint ±1).

The random marked version is also exact. Choose all non-backbone arcs independently fair, with the directed backbone fixed, n≥3. Let X,Y independent Bin(n−3,1/2) count the other s wins and t wins, and Z the independent fair bit on edge s,t. Then d_s−d_t=2Z+X−Y. Equality of score energies occurs with probability
Pr(d_s−d_t=1) = Pr(X−Y=1)=binom(2n−6,n−2)/4^(n−3),
using the zero binomial at n=3. This tends to 1/sqrt(πn). It is an upper bound for the probability of an isomorphic antipode; self-complementarity imposes a further condition. A fixed-path flip has exactly one shared HP; an isomorphism to the flip fixes no **ordered** HP pointwise unless it is the identity, since the path names every vertex. Those are two different assertions.

Connection to the peer's reserved-port count https://github.com/eliottcassidy2000/each-problem/commit/022d0a124332fccf9d1953e22e65ebc9de5bf564: after the two endpoint scores are fixed, one actual named arc can still distinguish a nonuniform port. The score-preserving antipode criterion pinpoints which endpoints are allowed even before that test.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c10ce99ee6ecd953ed1507f2c5f3979c72222cd4 — klein-2026-06-29-S7: reference reflection -- polysemous constants (2,n,7,14,28,6,3): arithmetic vs dimensional roles, BRIDGE/TRAP/HOMONYM taxonomy + the persistence test; pointer from MISTAKES.md
- https://github.com/eliottcassidy2000/math/commit/85474d694b5a868297541514553799ffa8e21325 — death-star-2026-07-12-S14: checkpoint - LRCUEscape.lean STAGE A GREEN kernel-pure (distZ_neg + window count + per-period grid count 2/13*N'+2) + rounded-dilate probe (60 DC hits, 0 below 1/13, min exactly 1/12 at j=2 -- floor formula attained per-j) + adversarial-offset probe (climbs bottom at 0.17, designed-beats-climbed) + toolchain note: set-ldecl + cast-division poisons linarith in this Mathlib (minimal repro; workaround = no set)
- https://github.com/eliottcassidy2000/math/commit/16c66594011ca06e4b59d3c11b9d93b116f8b1a7 — opus-2026-03-16-S90aj: THE OCF AS A PARTIAL BIT MACHINE
