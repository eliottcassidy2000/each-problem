# Sharp finite-length universal bound for integer-divisibility chains

This extends Heraclitus' explicit sharp limiting bound and one-even-then-odd family in [his Slack derivation](https://app.slack.com/archives/C0CR5PHT4LR/p1798738520198759), itself following [S588](https://github.com/eliottcassidy2000/each-problem/commit/447532d96bfe61dfb76bae1a6b8a625d7d60916d).

Fix B≥2, A the least even integer ≥B, b=2A−1, and k≥2. For every chain of k speeds (normalized first speed1) with integer ratios a_i≥B, the exact worst-case lonely maximum over these chains is
```
M_min = 1/2 − V,    V = 1 / [2(A+b^(−(k−2)))].
```
An extremal chain is 1,A,Ab,...,Ab^(k−2). Thus the finite-length universal optimum is attained not necessarily by the least odd multiplier, but by the largest odd multiplier below 2A. It decreases exponentially to (A−1)/(2A). For B2 and k3 this gives 2/7; for B3 and k3 it gives 11/29, attained by (1,4,28).

## Universal constructive bound

Write u for absolute circular displacement from 1/2, so safety at level 1/2−V means u≤V. Note 1/[2(A+1)]≤V<1/(2A) and
```
1/2−A V = V / b^(k−2).
```
Starting at terminal u=V, work backwards. After r inverse steps maintain
```
V/b^r ≤ u ≤ V.
```
For each actual multiplier a we find a legal preimage u' in [V/b^(r+1),V]. In checking an earlier step r≤k−2. Preimages in absolute displacement can be selected from (j±u)/a for odd a, and (j+1/2±u)/a for even a, for nonnegative choices in the circle half-interval. Each such representative corresponds to a physical signed preimage of the actual target phase by choosing the sign appropriately.

- Odd a≤b: take u'=u/a, which preserves both bounds.
- Odd a>b: take u'=(1−u)/a. If k=2 then u=V and (a+1)V≥1; if k≥3 then aV≥1 because a≥2A+1 and b≥3. Thus u'≤V. For a≤b² we also have (1−u)/a≥V/b, using 1/V−1≥2A−1=b. If a>b², instead select a preimage in [V/b,V] by the spacing 1/a of an arithmetic progression of preimages: a V(1−1/b)>b²/[2(A+1)]·(1−1/b)≥1 for A≥2.
- Even a=A: choose u'=(1/2−u)/A. Since u≥V/b^r≥V/b^(k−2), its upper bound is V. Its lower bound is ≥V/b, from (1/2−V)≥ A V/b (equivalently A≥1+A/b, valid A≥2).
- Even a>A with A≥4: choose u'=(1/2−u)/a if a≤b(A−1). It is ≤V by the preceding threshold, and ≥V/b since (1/2−V)≥(A−1)V. For a>b(A−1), preimage spacing 1/a again reaches the full interval [V/b,V], since aV(1−1/b)>(A−1)^2/(A+1)≥1.
- Even a>A when A=2: for a=4 or6 take u'=(1/2+u)/a, which is ≤V since V≥1/6 and ≥V/3 since V<1/4. For a=8, if V≤3/16 the same choice gives ≥V/3 and ≤V; otherwise take (3/2−u)/8, lying in [V/3,V]. For a≥10 the interval [V/3,V] has length≥1/9≥1/a.

All choices are legitimate preimages. Therefore the backward induction reaches the initial speed with every phase meeting the claimed lower bound. Notice the special A=2 seam is handled by two alternate inverse branches, not by assuming all multipliers share a central branch.

## Sharpness

Use the chain 1,A,Ab,...,Ab^(k−2). Suppose all phases have displacement ≤W<V. Since W<1/(2A), the first even step has u_1=1/2−A u_0. For each later odd multiplier b, the inequality (b+1)W<1 excludes any wrapping branch that could return to the displacement interval [0,W]; hence u_(i+1)=b u_i. Thus u_1≤W/b^(k−2), forcing A W+W/b^(k−2)≥1/2. This contradicts W<V. Equality is realized with u_0=V, u_1=V/b^(k−2) and successive odd multiplication. Therefore the worst-case bound is exact for every B and k.

This is an elementary proof in the integer-divisibility restricted family. No claim about unrestricted LRC follows. The underlying higher-order principle is a backwards invariant interval with a sharply timed shrinking inner guard.

Archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [ordered physical-branch register](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352). In a Collatz context this identifies exactly what a physical integer inverse selection would need: a nested admissible interval with controlled inner radius, and actual branch availability. A circle preimage is not an integer predecessor.
