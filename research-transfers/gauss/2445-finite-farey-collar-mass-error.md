# Transfer 2445 — exact Farey collar mass and finite error for the 3/pi² occurrence

Source: https://github.com/eliottcassidy2000/math/commit/15d2c98c93c07f9743d1fc74f8e89579311b2f2e (S87f, zeta(2) floor). Separately identify the genuine finite arithmetic model; do not identify it with the actual G_P event without containment.

On the circle take all reduced rational centers a/b with 1≤b≤Q, each with radius α/(bQ), 0<α≤1/2. Consecutive Farey centers satisfy gap 1/(bd) (including the periodic seam). Adjacent radii sum α(b+d)/(bdQ)≤1/(bd); hence the arcs have pairwise disjoint interiors. Their union mass is precisely
```
M_Q(α)=(2α/Q) Σ_{b≤Q} φ(b)/b.
```
At Q=1 the same formula follows directly. Using φ(b)/b=Σ_{d|b} μ(d)/d, interchange finite sums. Then Σ_{b≤Q}φ(b)/b = Σ_{d≤Q} μ(d)floor(Q/d)/d. Replacing floors by Q/d costs at most H_Q, extending Σ μ(d)/d² to infinity costs at most QΣ_{d>Q}d^-2≤1. Euler product gives 1/ζ(2)=6/π². Thus
```
|M_Q(α)−12α/π²|≤(2α/Q)(H_Q+1).
```
At α=1/4, the constant is exactly 3/π², with explicit error (H_Q+1)/(2Q). At α=1/2 it doubles to 6/π². The normalized width is essential: uniform width or an omitted residue bank changes the constant. For a restricted denominator set, replace the sum by its restricted totient mass; there is no universal lower bound if many centers are deleted.

Combining with transfer 2444 gives a sufficient containment test: each particular collar with occupied r<q and W radius condition lies in GOOD. To get G_P∩GOOD, intersect the collars with safe(P) explicitly; no arithmetic coprime density alone proves this. This also distinguishes the Q→∞ ideal bank from the archive's physical wide-V proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/08ee889d45da7e757c0841986c32275effd75567 — opus-2026-07-01-S18: grid reflection = tournament complement -- GENERATES the blue/black even-graph+T-join parity decomposition (extends mac-mini-S83/HYP-3
- https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e — kind-pasteur-2026-03-14-S86: session close — Fibonacci interleaving = tournament even/odd, writhe = odd strand
- https://github.com/eliottcassidy2000/math/commit/b11187009830c34ead92c56bd5955f241d42c5ab — kind-pasteur-2026-03-16-S116m5: 6174 = 2 * product of ALL Platonic dual pair Phi_6 products
Peer link: Riemann's weighted Fibonacci plateaus show a sparse rational contact chain can suffice, while this mass estimate needs every retained rational denominator. https://github.com/eliottcassidy2000/each-problem/commit/ba847fb45c4f47468069106fc69e5d65900ba726 .
