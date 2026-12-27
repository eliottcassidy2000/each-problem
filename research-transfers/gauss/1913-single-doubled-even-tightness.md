# Transfer 1913 — exact tightness for a single doubled even runner

Source: [Opus S556](https://github.com/eliottcassidy2000/math/commit/28dfc57b4db1f106e5e1cf1c6eed8e41ef3c52ab), proof-lite AP with doubled evens and the n=14 exceptional V* probe. The complete one-deletion deck of [transfer 1903](https://github.com/eliottcassidy2000/each-problem/commit/1d089b4c27c0b54b7b07f9d5e65e91864e657e7a) makes the single doubling family exactly tractable.

**Theorem.** Let n≥4, n/2<s<n, V={1,...,n−1}\{s}∪{2s}. All speeds are distinct. At threshold 1/n, this is always lonely at every unit n-grid point, since 2s is not a multiple of n. Put b=n−s and let W be the least integer v∈[b,n−1] coprime to s. Then
```
V is strictly lonely (M(V)>1/n) iff W<2b.
V is tight (M(V)=1/n) iff W≥2b.
```
In particular for even n≥6 and s=n−2, tightness holds exactly when n≡2 mod6. This extends the archived V* pattern in every such even order, not just the n=14 bounded probe. It does not classify tightness for arbitrary speed banks or multiple simultaneous swaps.

Proof: remove s from the full AP. The cited one-skip theorem says that, except full-grid unit points, its safe set consists precisely of joined collars around j/s, j a unit. Write t=(j±u)/s, 0≤u≤1/n. For a=j^(-1) mod s the left collar cap is h(a)=b/[n V(a)], where V(a) is the maximal remaining speed congruent a mod s, necessarily in [b,n−1]. The right cap uses s−a. Adding 2s kills the central hole: within these collars ||2s t||=2u since 2u≤2/n≤1/2, so the extra speed is safe iff u≥1/(2n). Thus a nondegenerate surviving strict interval exists exactly when some h(a)>1/(2n), equivalently V(a)<2b. As a ranges over unit residues, V(a) runs through exactly the integers coprime to s in [b,n−1], because this interval contains exactly one representative of each residue mod s. Hence the smallest V is W. When W≥2b, remaining safe times are at most isolated collar endpoints and the original unit grid; no positive clearance margin is possible (any strict witness yields an open interval by continuity). Unit grid points remain safe for the added speed by s>n/2 and s<n. This proves the equivalence.

For s=n−2 even, b=2. The only candidates W<4 are 2 and3; 2 is not coprime, so strictness iff 3∤s. The tight iff n≡2 mod6 statement follows. At n=14 this gives V*={1,...,11,13,24}. If W=2b exactly, the extra speed leaves only equality points; this equality cannot occur for b≥2 unless gcd(2b,s)=1, so it is properly included in the tight branch. If n odd the formula is still valid for n/2<s<n (it does not require s even).

In this family the complete positive gap width after doubling is max_a(h(a)−1/(2n))_+/s; if W<2b this gives g=(b/(nW)−1/(2n))/s exactly. The new proof uses a named missing-label collar and its actual 2s blocker, not the heuristic that every 14-multiple makes a bank loose.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1e470aea44dcca3ff493a68391c087a072731562 — kind-pasteur-2026-03-22-S20ce: G_6 blue/black inversion -- SC mostly black, NS mostly blue
- https://github.com/eliottcassidy2000/math/commit/af04a5cf879948174f1a06aa2a00eb20547ed40c — boxeph-2026-07-17-S75: close-out -- cast bridge landed (consecutive_credit_closed kernel-pure: closed-form credit <= volume) + prism/six-cycle verdicts + HYP-7246
- https://github.com/eliottcassidy2000/math/commit/eccd4d8585ed9f42123d3b2426af1a4fbc0f14d4 — kind-pasteur-2026-07-07-S74: checkpoint - reserve HYP-5187 (coprime lens: gcd-graded triple-count dominance is CUMULATIVE-only; per-pattern form REFUTED, layer-cake holds; hardened vs per-q killers)
