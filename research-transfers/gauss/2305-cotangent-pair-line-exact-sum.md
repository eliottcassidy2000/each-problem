# Transfer 2305 — Exact signed pair-line cotangent sum with a certified tail

Source https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430 (HYP-2636: core/pair additive-frequency transfer). For fixed positive A,B and integer right side s, define the signed pair-channel entry
[
P_{u,v}(s)=\sum_{Ax+By=-s,\ x≡u,y≡v\ (7)} 1/(xy),\quad u,v∈F_7^*.
]
This is absolutely convergent in the one-dimensional parameter (x and y both grow linearly). Let g=gcd(A,B), a=A/g,b=B/g,c=−s/g. If g∤s, entry zero. If g|s, choose a solution ax_0+by_0=c; all solutions are (x_0+b t,y_0−a t). The residue conditions either reject the whole line or pick a unique t mod7 because at least one of a,b is a unit mod7. After substituting its representative, denote the resulting x,y intercepts by X,Y. All terms are x=X+7b j, y=Y−7a j, j∈Z. Nonzero residue constraints exclude both poles automatically.

For c≠0 use 1/(xy)=(b/x+a/y)/c, and the symmetric principal-value identity Σ_{j∈Z}(z+j)^{-1}=π cot(π z). The absolutely convergent combined sum is therefore
[
P_{u,v}(s)=\frac{π}{7c}\left[\cot\frac{πX}{7b}+\cot\frac{πY}{7a}\right].
]
(The negative increment in the y-coordinate gives the same cotangent sign after j→−j.) This is independent of the chosen intercept in the residue class. If c=0 then x=b t,y=−a t; both residues nonzero force a,b units mod7 and t≡r≠0 mod7. The exact value is −π² csc²(πr/7)/(49ab). For c≠0 an explicit cusp-sensitive bound is
[
|P_{u,v}(s)|≤\frac1{|c|}\left(\frac b{\operatorname{dist}(X,7b\mathbb Z)}+\frac a{\operatorname{dist}(Y,7a\mathbb Z)}\right)
]
using |cot z|≤1/dist(z,πZ). This keeps actual minimal coordinate distances rather than a blind residue weight. For symmetric truncation |j|≤K with K≥1 and max(|X|/(7b),|Y|/(7a))≤K/2, the discarded absolute tail is ≤8/(49abK) by comparison to j^{-2}. For physical box truncation use the intersection of x and y bounds; that is an integer interval in j and its two tails can similarly be bounded separately or obtained by subtracting finite terms from the exact sum.

Illustrative exact zero channel check: A=B=1,s=0,u=1,v=6, P=−π² csc²(π/7)/49, not an averaged positive mass. For nonzero c the *sum of two signed cotangents* must be kept before taking norms. Combining these exact entries with the archived Core_s(u,v) channel gives a certified calculation of the pair-line infinite sum for each s. A bound uniform over unbounded core channel indices, and sufficient cancellation between them to prove the cap, remains open; no LRC14 proof claimed.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fcbff32ff8107621d28e730eb8b00b5ba4529c74 — codex-2026-06-03-S587: add fold-divisibility sieve
- https://github.com/eliottcassidy2000/math/commit/359afa6d014d3fd0f559712c15fb9e972a1f4b81 — opus-2026-07-09-S178: dissociated looseness UNIFORMLY Riesz-certifiable DECOMPOSITION-FREE -- sup_dissociated inf_R int(M*R)/int(R) <= 0.55 < 1 (45 adversarial sets, margin >= 0.45
- https://github.com/eliottcassidy2000/math/commit/f83a4ea25a7a4171bdb760b80309778974e73230 — opus-2026-03-23-S229: perpendicular black + geometric alignment in CLAUDE.md
