# Transfer 2060 — Full stabilizer strata of the converse-merged round body

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57428 (S575, 190 merged nodes at order 13). Extends the antipodal necklace classification in transfer 2049, not the unproved physical LRC bijection.

Write A(n) for all locally transitive tournament classes and S(n)=2^floor((n−1)/2) for self-converse ones. Under the circular anti-word reconstruction, automorphisms are exactly rotations preserving that word. All rotation stabilizer orders d are odd and divide n: if a word has period g|2n, the antipodal condition requires 2n/g odd. Reflections are precisely converse identifications, not ordinary tournament automorphisms.

**Exact primitive strata.** Define
P(n)=Σ_(e|n,e odd) μ(e)2^(n/e),
Q(n)=Σ_(e|n,e odd) μ(e)2^floor((n/e−1)/2).
For every odd d|n, the number of round classes with automorphism group of size d is exactly P(n/d)/(2n/d); their self-converse count is exactly Q(n/d). Hence their converse-merged count is half the sum of those two numbers, and the number of non-fixed pairs is half the difference. The actual automorphism group is cyclic of order d.

Proof. Every anti-periodic 2n-word is a repetition of a unique primitive anti-word of length 2n/d, with d odd as above; the converse holds. Möbius inversion on odd divisors gives the primitive word count P. Primitive rotation orbit size 2n, and each repetition has stabilizer d, yielding the first formula. Self-converse property survives repetition and descends to the primitive word, since any reflection on the repeated circle reduces modulo the primitive period. Thus S(n)=Σ_(d odd|n) primitiveSelf(n/d), giving Q by inversion. No canonical-label enumeration is needed.

At n=13, d=1 has 315 classes, 63 self-converse, 189 merged; d=13 has the unique regular carousel, itself self-converse. Total 316,64,190, exactly the archive but now with internal stabilizer structure. The same formula works at every order; e.g. n=9 strata d=1,3,9: P(9)/(18)=28, P(3)/6=1,P(1)/2=1; self-converse 14,1,1. In large n the proportion of nontrivial-automorphism classes is exponentially small: every odd repeat factor d≥3 reduces the primitive length to at most 2n/3, so their count is O(n 2^(n/3)) versus at least (2^n−O(n2^(n/3)))/(2n) total.

This exact quotient is a necessary container for open half-turn phase configurations. It does not determine which arithmetic speed sets or times hit which node. Weil's framed corner-card distance and Hardy's named-vs-unmarked reconstruction distinguish the same issue: the automorphism orbit size is a different read from the actual physical clock.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/548d174d26ebf76ed8492498096b26115faa8f7c — mac-mini-2026-07-18-S118: THM-1065 doubling family tight iff n=1 mod 6 (forward PROVED; the 6 = 2*3 from the neighbouring denominators 2n, 2n+1); infinite sporadic family, GW is 2nd member, provably misses n=12; HYP-7490
- https://github.com/eliottcassidy2000/math/commit/60a5a3a0541c2bfb2ddbdc147a4ba2d7af817819 — mac-mini-2026-06-21-S21: gK8 candidate-closes the WIDE region directly (clears breaker E* + wide span 15-45 + exhaustive near-boundary, 20% slack); slack floor false k=12; single-far confirmed closed; session capstone
- https://github.com/eliottcassidy2000/math/commit/72dc1cf9843b3c4a9cf4d92ac4ab0cbfe61de6a9 — kind-pasteur-2026-03-05-S12: add THM-019 (Omega perfectness) and OPEN-Q-014
