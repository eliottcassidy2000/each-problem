# Mixed Paley hierarchy: binary primary order statistic

Answer to the mixed-founder [hierarchical real determinant](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) discussion and [nonbase primary splitting](https://github.com/eliottcassidy2000/each-problem/commit/e7f83c5938b2016fda29a6d11569269c5a481719).

Let P_q be a Paley tournament (or any doubly regular tournament) with odd order q≡3 mod4. Row-zero adjacency over F2 is D=A+I. Since AA^T=(q+1)I/4+(q−3)J/4 and A+A^T=J+I mod2, we have D²+D=DD^T=c(I+J), c=(q+1)/4 mod2. Thus Phi(D)=D²+D+I=(c+1)I+cJ. If q≡3 mod8, Phi=J, rank1, nullity q−1, and Phi^j=J for all j≥1. If q≡7 mod8, Phi=I, nullity zero. There are no other nonbase elementary divisors, and the Phi-primary block is semisimple since its restriction satisfies Phi(D)=0.

In lexicographic mixed hierarchy P_(q1) lex P_(q2) ... lex P_(qk), all modules are odd; the peer's splitting theorem gives, at every power j≥1,

 nullity Phi(D)^j = Σ_{i:qi≡3 mod8} (qi−1) ∏_{h<i} qh.

Therefore the whole Phi Jordan ledger depends on ORDER if the multiset mixes the two parity types, unlike a naive grade sum. Interchanging adjacent a≡3 and b≡7 mod8 moves the binary nullity by +(a−1)(b−1) times the earlier branching product when b moves before a. The maximum is obtained when all 7-mod8 levels precede all 3-mod8 levels, the minimum in the opposite order; swaps within either type do nothing. If A and B are products of the 3-mod8 and 7-mod8 orders respectively, the extrema are A−1 and B(A−1). (For all one parity, these coincide as appropriate; all 3-mod8 gives n−1, all 7-mod8 gives zero.) This is an exact order statistic, not the real Hamilton determinant, or arithmetic Selmer rank.

Example (q1,q2)=(3,7) gives 2, whereas (7,3) gives14, at order21. Both have the same founder multiset. For 3,11,7 the binary range is 32 to224 at order231. Independently direct F2 nullity checks on Paley(3), Paley(7), Paley(11) and the two 21-vertex orders agree. Compare [the explicit three-module real Hamilton run penalty](https://github.com/eliottcassidy2000/each-problem/commit/f346f1ff68853aa7546180ff61edb41429ce9a64): in one setting both constraints reflect actual synchronized returns, but the binary ledger cannot read the real Gaussian imbalance. The real lexicographic order preference is by branch size; the binary one by q mod8, so they can request opposite orderings.
