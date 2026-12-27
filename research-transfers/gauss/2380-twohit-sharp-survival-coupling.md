# Transfer 2380 — Sharp two-hit survival range with exact uniform marginals

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52621 (codex S67, live-depth kernel for C=p1+p2+p3+p4−4p6). The signed currency can be priced exactly even when two hits are coupled arbitrarily, provided their conditional marginals are uniform. This isolates why pairwise-independent assumptions matter.

Fix old missed set M of size t, two labels Y,Z on [7], with h number of distinct new labels in M. The payoff is c(t−h), where c(1..4)=1,c(6)=−4 and c(0)=c(5)=0. Exactly:
```
t=1: 1{h=0}; t=2: 1−1{h=2};
t=3,4: 1;   t=5: 1{h≥1};
t=6: −4·1{h=0}+1{h=2}.
```
Let B=P(Y,Z∈M), D=P(Y=Z∈M). If both conditional marginals uniform, h0=1−2t/7+B and h2=B−D. Thus the exact deviation from iid is at t1 ΔB; t2 −ΔB+ΔD; t5 −ΔB; t6 −3ΔB−ΔD. The diagonal and submatrix mass are the two independent reads.

Sharp ranges of mean payoff over all couplings with uniform marginals at each fixed t:
```
t      min       max
1      5/7       6/7
2      5/7       1
3,4    1         1
5      5/7       1
6     −4/7       5/7
```
Proof: optimize a linear functional over the doubly stochastic coupling matrix multiplied by 7. Every such matrix is a mixture of permutation matrices (elementary matching induction: support Hall, subtract smallest matching weight, repeat). Equivalently the ranges follow by direct probability inequalities. For t1 the distinguished color either maps to itself (h0=6/7) or not (h0=5/7); for t2 at most two rows can hit two distinct colors in M, attained by swapping them, with identity giving h2=0; for t5 the two outside rows either map outside or both inside, giving h0=2/7 or0. For t6 exactly one outside color exists: if fixed, h0=1/7 and h2 at most6/7; if not fixed, h0=0 and at most5/7 have both hits distinct in M (achieved by a 7-cycle). Identity has h2=0 and h0=1/7, giving minimum−4/7. These endpoints are all realizable as abstract permutation couplings.

In particular at t6 iid yields (30−4)/49=26/49 whereas identity coupling gives −4/7; exact one-coordinate uniformity alone does not establish the true-wide survival gate. This is a precise obstruction in the comparison model, not a claim that every uniform permutation coupling is produced by distinct physical runner speeds conditioned on a base. The physical arithmetic proof must control the named 2×2 coincidence and submatrix masses, rather than only establishing separate uniform marginals.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/4a65d189a17e07fbaad398a2dcb68157e700de53 — oracle-2026-06-01-S528: Lean-formalize proven LRC cases (all-n no-multiple, n=2, n=3 sieve cover); 11 lemmas axiom-clean (HYP-2006)
- https://github.com/eliottcassidy2000/math/commit/f71cfd1dad71ebae6e9678a4063a6a3ef8dfe603 — monad-explorer-2026-06-15-S5: SESSION-LOG + close-out - master cycle-packing polynomial Phi unifies spectrum(Sachs) & OCF H; sign-damping tested per human steering
- https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00 — kind-pasteur-2026-03-12-S59b: co_occ_k LINEAR for ALL k — binomial slope pattern
