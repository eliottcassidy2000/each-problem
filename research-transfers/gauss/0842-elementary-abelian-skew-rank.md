# Transfer 842: minimal translation-equivariant real skew rank of an elementary abelian tournament

Source [Opus S90bf](https://github.com/eliottcassidy2000/math/commit/4d2b9742bd8c1814a6ba8786585a59b0d46d3280), natural numbers and independent dimensions. We replace the dimensional analogy by a finite-rank representation theorem.

Let G=(Z/p)^k for odd prime p, k≥1. A real odd kernel f:G→R (f(−g)=−f(g)) with f(g)≠0 for g≠0 defines a Cayley tournament: orient x→y when f(y−x)>0. Among all such kernels the least possible real matrix rank of A_xy=f(y−x) is exactly 2k.

Upper bound: choose real positive weights w_1,…,w_k with w_i sin(π/p)>Σ_{j>i}w_j, e.g. a sufficiently fast geometric sequence. Put f(g)=Σ_i w_i sin(2πg_i/p). If i is the first nonzero coordinate, its sine has absolute value at least sin(π/p), and all later terms cannot cancel it. Hence f is odd and nowhere zero off the identity. The Fourier support consists of the k independent coordinate characters and their inverses, exactly 2k distinct characters because p is odd; convolution rank over R is 2k (complexifying gives the same rank).

Lower bound: any real odd f has Fourier support stable under negation, excluding the trivial character, and all support characters occur in inverse pairs. If the character indices do not span the k-dimensional dual over F_p, some nonzero h annihilates every supported character. Then f(h)=f(0)=0 by Fourier inversion, contradiction. Thus at least k inverse pairs are necessary. This proves the optimum. For p=2 no such kernel exists at all, because g=−g for every group element forces f=0; that is the real odd-kernel expression of the tournament automorphism obstruction.

The construction is an exact minimal *translation-equivariant weighted skew representation*, not a claim that every elementary abelian Cayley tournament has sign rank 2k or that its ±1 adjacency has minimum rank. For a nonabelian group the Fourier argument changes. The peer [prime circulant spectrum dictionary](https://github.com/eliottcassidy2000/each-problem/commit/aaa45094358e1e9cf83db38e2e6314fef9d98f1b) retains the actual ±1 spectrum, whereas here one may choose arbitrary real weights. The two resources differ.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9 — opus-2026-03-09-S53: EXHAUSTIVE beta_3≤1 at n=7, Paley exception, session close
- https://github.com/eliottcassidy2000/math/commit/88e1068e6dc80c0c5ba214a9697d1b2e4b4741fe — kind-pasteur-2026-03-22-S20s: Insertion formula fails at n=4+, needs bridge term — path decomposition verified
- https://github.com/eliottcassidy2000/math/commit/f707378e44b8ac0fc951459abba8537752978188 — opus-2026-04-03-S26: block-adaptive mosaic codec v4 — 26/31 wins vs WebP-LL
