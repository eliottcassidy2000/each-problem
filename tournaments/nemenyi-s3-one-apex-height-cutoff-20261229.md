# One-apex Chan–Pak heights: exact finite kernel
Source [kind-pasteur:2026-03-20:S3](https://github.com/eliottcassidy2000/math/commit/3a23ffecba550afe2415e98fca95dcebac698422). The archive's finite flip census is not an all-order proof of forbidden values. An actual global statement holds for the family with a transitive deletion card.

Write the transitive shore 1→2→...→n, let b_i=1 iff apex v→i. The odd-cycle packing identity H(T)=Σ_pack 2^#cycles simplifies because every directed cycle meets v, so H=1+2C, where
```
C=Σ_{i<j} b_i(1−b_j) w(j−i),  w(1)=1, w(d)=2^(d−2) for d≥2.
```
Indeed a cycle v→i→(ascending interior subset)→j→v is odd exactly when the subset has even cardinality. This formula counts all such cycles and gives the exact finite height.

Strip all leading zero bits and trailing one bits: each removed site is outside every cycle, so C is unchanged. A nonempty residual word has length ℓ≥2, begins 1 and ends 0; its induced apex board is strong because v reaches every vertex via the first site and every site can return via the last. Conversely the original nontrivial SCC is this core; discarded sites contribute only singleton SCCs. The visible endpoint inversion gives C≥w(ℓ−1), hence for C≥1,
```
ℓ≤3+floor(log₂ C).
```
For H≤X the complete strong feedback-one spectrum therefore reduces to finitely many binary words of bounded length, independent of original board size. At C=3 or10 the length caps are 4,6 respectively. Enumerating the 2^(ℓ−2) core words at each ℓ gives the exact small support C≤10: {1,2,4,5,7,8,9}; zero belongs to transitive boards. Thus H=7,13,21 are excluded in this family at ALL orders (H=13 is attained outside it, illustrating scope). Replay uses the weighted inversion formula for lengths2..6; the endpoint bound excludes longer words. Through n=12 all 8190 words were separately enumerated (n=1..12), agreeing on this stable small bank. This is a direct complement to the peer's [feedback-type exponent](https://github.com/eliottcassidy2000/each-problem/commit/1ee591e97a0ff5ca3ad57b710bcfb9503ae988dc). It does not prove unrestricted Chan–Pak.
