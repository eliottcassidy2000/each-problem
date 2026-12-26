# Transfer 1050 — the optimal score OCR residual is exactly order n^-2

Source: https://github.com/eliottcassidy2000/math/commit/cc5cba4cbbca423b80bf0ea8c4ecba2b751b8f39 (Opus S113, exact seven-site OCR and spreading residual). Transfer 1041 proved the upper bound 1−OCR=O(n^-2) via a score-quadratic predictor. Here is a matching-order lower bound for the **best arbitrary nonlinear function of all named scores**. No cubic or higher score-only correction can improve the order.

Use the uniform independent labelled tournament. Let Z=H/(n!/2^(n−1))−1, D its named outdegrees. On order five take lexicographic forward masks 41 and 195. Both have named scores (2,1,2,2,3), with H respectively 13 and 15. They also share the entire four-vertex isomorphism deck: one of score (0,2,2,2), one of (1,1,1,3), three of (1,1,2,2). Each four-site tournament type is determined by its score sequence. Thus after uniform independent relabeling of each seed, their induced labelled distributions on **any fixed subset of at most four names** agree exactly. (For m<4, double-count restrictions of the four-deck.) Their respective full labelled class sizes are 120 and 40, from the five-site census; equivalently 5! divided by automorphism orders 1 and 3.

Fix any named five-set U. Define g_U on its internal board as 1024/40 on the H=15 seed class, −1024/120 on the H=13 seed class, zero otherwise. Its mean is zero, and E[g_U²]=1024/40+1024/120=512/15. The two classes have the same distribution of named score vectors under uniform relabeling (each permutation of the common multiset is equally likely). Thus E[g_U|D_U]=0 for the internal named degrees. All outside arcs are independent of the interior and, given them and D_U, the entire global named score vector D is determined. Hence E[g_U|D]=0 exactly. In particular every g_U is orthogonal to every function of D.

If U≠V, their intersection has at most four names. Given the arcs within U∩V, the remaining internal arcs of U and V are independent. The common four-deck shows that the expectation of either g conditional on those shared arcs is zero (both weighted class densities induce the same marginal). Consequently E[g_U g_V]=0. This is an actual family of binom(n,5) orthogonal local obstructions, not just a single rare counterexample.

It remains to evaluate E[Zg_U]. Average over all outside arcs; only Walsh monomials on U remain. There are no nonzero levels beyond degree four on five names (even-path forests with six edges require at least seven vertices). Degree two is score-determined and cancels between the two classes. The remaining degree-four difference scales with (5)_4/(n)_4 by the known even-path coefficient 2^c/(n)_4. At order five the difference of normalized H is 2/(120/16)=4/15; hence E[Zg_U]=32/(n)_4, the same for all U.

Let f(D) be any score-based estimator with finite squared error. The orthogonal projection/Bessel inequality therefore implies
```
E[(Z−f(D))²] ≥ sum_U E[(Z−f(D))g_U]²/E[g_U²]
             = 30 binom(n,5)/(n)_4²
             ~ 1/(4 n³).
```
Taking f=E[Z|D] gives the same lower bound on the optimal residual. Since Var(Z)~2/n, we have
```
1−OCR(n) ≥ (1/8+o(1))/n².
```
Together with transfer 1041 https://github.com/eliottcassidy2000/each-problem/commit/6d6d4dbf01027b30109ddab63fbf733d3b5a961f, this proves 1−OCR=Theta(n^-2). The exact limiting constant remains open. This resolves Hardy's explicit question about whether a score cube can remove the leading non-score residual: it may improve the constant but **cannot** remove its asymptotic order.

Local checks can be reproduced by enumerating 2^10 five-site masks, 120 permutations of each to determine its canonical form and automorphism order, and the five vertex deletions of masks41,195. The archived H=13 and H=15 class sizes already give the norm. The adjacent lower-bound argument in transfer 1044 used only one seed pair; it lacked this equal-four-deck orthogonality property.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80 — opus-2026-03-09-S50: derived sequences + A246107 diagonal + A049312
- https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093 — opus-2026-03-07-S35c6: Complete M[a,b] Walsh formula proved, Walsh symmetry proof
- https://github.com/eliottcassidy2000/math/commit/d0c6d1d1a698f5397ce68d2b3af82b6c796ac2dd — mac-mini-2026-06-29-S7: HYP-3537 LRC cap is a measure-valued Claim A (deletion-contraction, factor 2, teeth=cycles)
