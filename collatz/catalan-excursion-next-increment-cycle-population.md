# A next-increment Catalan refinement of the cycle-population obstruction

Every genuine positive Collatz cycle with sufficiently large odd minimum W has **more than 6.12% of its odd sites at least 2W**. This strengthens the [5.9% Catalan start-fugacity estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798284662619699). It does not bound the heights of excursions and is not a general Collatz convergence proof.

Let α=log₂3, β=α−1 and h=floor(log₃(W/(10 log W))). Consider actual accelerated odd prefixes of h steps, starting in [W,2W), never dropping below W, and having at most εh highs (odd values ≥2W). As in the [physical wall count](https://github.com/eliottcassidy2000/each-problem/commit/7e1cec9823c8c974a873d5561c3fa9cc79703e60), the fractional phase and nonnegative log correction yield O(h) possible mechanical floor words B and the physical sheet relation ℓ_j≤ℓ_(j−1)+d_j−1, where d_j=B_j−B_(j−1)∈{1,2}. Ones are isolated since two increments of α give more than 3. There are βh+O(1) twos, (1−β)h+O(1) occurrences of 2 followed by 1, and (2β−1)h+O(1) occurrences of 2 followed by 2.

A positive excursion can start only on a 2, and starts at height one. Weight each high site by z, 0<z<1/4. For an ordinary allowed start, forgetting later instructions bounds the excursion series (including no excursion) by C(z)=∑ Cat_j z^j. If the start is a **2 followed immediately by 1**, every excursion of length at least two must have its first two heights both exactly one. Delete one of those equal entries and forget all subsequent instructions; there are at most Cat_(j−1) such length-j histories, including the length-one case. Thus the improved factor is **1+z C(z)**. Independently choose no run or its full history at each admissible start, ignoring possible overlaps. This is an overcount of feasible sheet words, with rate
```
B(z) = (1−β) ln(1+z C(z)) +(2β−1) ln C(z).
```
The conclusion does not require an assumption on how far the height rises within a run.

A terminal positive run can be handled without a low endpoint. Let j=h−s be the last low site, so the final run uses s of the high-site budget. Count only the prefix of j steps; it begins and ends low and has at most εh−s highs. Every valuation word fixes one residue modulo at least 3^j, hence at most 1+W/3^j possible initial odd values. The ordinary Catalan bound (before dividing by z to the high-site count) for a prefix of j steps is exp(j B(z)+O(1)). Summing over s, the bound is
```
O(polylog W) exp(h[B(z)−ε ln z]) ∑_{s≥0}(3z exp(−B(z)))^s.
```
The geometric sum is finite for the choice below. This alternative last-low truncation also explains why no ending-low condition is needed without charging the entire last excursion's height.

Take rational z=23/250=.092 and ε=163/2500=.0652. Then [B(z)−ε ln z]/ln3 < .19520 < 1/5.117. The numerical inequality can be checked in enclosing intervals by sqrt bounds and the convergent series ln u=2∑_(j≥0)((u−1)/(u+1))^(2j+1)/(2j+1). For a cycle with high-site fraction δ, averaging its h-step windows gives at least 1−δ−δ/ε starting low and with at most εh highs. This fraction is positive at δ=.0612 (equivalently δ<ε/(1+ε)).

For the logarithmic lower bound on actual cycle length use [Bondareva–Luchin–Salikhov, Theorem 1](https://doi.org/10.22405/2226-8383-2018-19-1-15-25), with safe exponent 4.117. A cycle of r odd sites and total halving count E satisfies 0<E ln2−r ln3≤r/(3W), with E=O(r); the theorem gives r≳W^(1/5.117). Bounded r is already excluded for W large by the finitely many nonzero logarithmic forms. A positive fraction of this many distinct starts cannot fit in the strict-smaller-exponent physical prefix bank. This proves the claim.
