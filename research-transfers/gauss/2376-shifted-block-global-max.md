# Transfer 2376 — Shifted consecutive block is globally maximized at its first shift in five cardinalities

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52914 (codex S61 coherent block quotient and conservative decorrelation cutoffs). For E={0,M,M+1,...,M+m−1}, integer M≥1 and m=7..11, exact maximal p0 is attained uniquely at M=1. This closes the entire single shifted block chart at these sizes, not just its large-M tail.

Generalize transfer 2368: t=x and u={Mx}; high phase labels floor(7 frac(u+j t)), j=0..m−1; pin sector0. Slice the torus at all t coordinates j/(7h) for 1≤h≤m−1, j=0,...,7h. On each strip high boundaries are affine lines u=k/7−j t; order is fixed. Sum full-cover trapezoid integrals as before to get
p0(M)=[A+Σ_{j=0}^{m−1} C_j(r)/(M+j)]/D,
where L=7 lcm(1,...,m−1), r=M mod L, D=2L²; A is the integer area numerator. All coefficients from B2 endpoint differences are integers on this chart; the area limit A/D reproduces the accepted D_m. Let P=max_r Σ C_j(r)^+, exact over the finite residues. Uniformly p0(M)≤(A+P/M)/D. The following exact table yields the tail cutoff by comparing this bound to the first-shift value and then checking all smaller M with direct rational wall integration.

```
m    L     A         P           first-shift max     tail cutoff
7    420   67920     612300      481/1470           13
8    2940  5283600   46648000    2447/5880          25
9    5880  28507920  174557208   8899/17640         28
10   17640 307954080 1724963112  3419/5880          32
11   17640 358399440 1683513378  121103/194040      57
```
Replay coefficient computation: within each strip, sort lines (j,k), retain full-cover cells, compute integer area (r−l)(height(l)+height(r)) with scaled t,u coordinates L. At every lower boundary subtract, upper boundary add the endpoint difference of B((M+j)t−kL/7), B(v)=(v mod L)^2−L(v mod L). Group identical endpoint terms before evaluating one full residue period. Max P above is thus an exact integer maximum, not a numerical upper extrapolation. For all M below the stated cutoff, form distinct rational walls h/(7e), sort by cross multiplication, exact midpoint mask and rational length sum (150 checks across five rows); cross-multiply with first-shift maximum. Only M=1 attains equality in every row. Every M at or beyond cutoff has strictly smaller upper bound by construction. This shrinks the archive's cutoff hundreds to 13–57 and proves the actual finite branch. It does not show that arbitrary bounded clusters compress to consecutive blocks.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/1c0dceecbd1b0710d040ac36fb305d4db0e5cc96 — klein-2026-07-02-S102b: LRCSevenTranslate.lean K1-arith SORRY-FREE (seven-translate uniqueness via ZMod 7 unit inversion; module 3's QQ-bridge arithmetic core; interval-level K1 + 
- https://github.com/eliottcassidy2000/math/commit/87170f57e51c4b3a6fc06679e34ee096780e74ad — codex-2026-06-01-S525: atlas fixed-n LRC tournament menus
- https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc — kind-pasteur-2026-03-12-S56: satake NDR refuted + cyclic interval maximizer n=13 + eigenspace Betti
