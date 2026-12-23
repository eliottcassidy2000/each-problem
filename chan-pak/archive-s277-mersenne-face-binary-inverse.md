# S277: the two-chain cyclic face has a factoring-free exact inverse

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session277_absolute_recovery_20261112/SYNTHESIS.md).

Set H=2+(2^a−1)(2^b−1) for the actual tournament C3[TT_a,TT_b,1], where 1≤a≤b. Every H identifies its unordered pair of chain lengths exactly. A decision and construction algorithm reads only the target's bit length, residue mod 4, and a sum of two powers.

1. Handle H=3 by a=b=1 and reject H<3 or even H. Put M=H−2. If M is 3 mod 4, any witness must have a=1, and exists exactly when M+1 is a power of two; its exponent is b.
2. Otherwise a,b≥2 for any remaining witness, and
```
2^(a+b−1) < (2^a−1)(2^b−1) < 2^(a+b)
```
since (1−2^(−a))(1−2^(−b))≥9/16. Thus the bit length L of M equals a+b. Compute D=2^L+1−M. A genuine D has exactly two one-bits (their positions are a,b), or exactly one one-bit at j because a=b=j−1. Reject zero, negative, or larger bit populations. Finally require a≥2 and a+b=L. Direct substitution proves sufficiency.

This avoids enumerating divisors of the target. The bit scan and integer addition take O(log H) bit operations before adjacency output. The original tournament skeleton remains explicit, not merely an integer factorization.

**Exact counting scale.** For X→∞ the family contains (log₂ X)^2/4+O(log X) distinct values up to X: the bounds above bracket pairs by total length at most log₂ X+O(1), and the unordered lattice triangle has L²/4+O(L) pairs. The a=1 rail adds only O(log X). This sharpens the archived polylogarithmic sparsity bound for the specified face, not for arbitrary C3 inflations or Chan–Pak coverage. The recovered chain sum is the marked sidecar that removes the arithmetic alias, analogous in purpose to S275's named two-fan differences and S276's independent core/reservoir budgets.
