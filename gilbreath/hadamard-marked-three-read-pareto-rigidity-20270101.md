# The marked three-read Pascal Pareto frontier and exact extremizers

Sources [Cauchy's two-sided staircase](https://github.com/eliottcassidy2000/each-problem/blob/7610766203ccae64b29510438835855d0c7f684f/gilbreath/cauchy-two-sided-pascal-product-uncertainty-20270101.md), [Lagrange's marked one-sided staircase](https://github.com/eliottcassidy2000/each-problem/blob/9b15ba328ed7d706ffe438390a6f2fa1d04890a1/gilbreath/marked-pascal-uncertainty-staircase.md), both read through end. Binary full endpoint ledger only, not an arbitrary switched physical spike.

Let m=2^k, L=(P_2^T)^⊗k, R=JLJ, u∈F₂^m, and mark u_i=1 with p=popcount(i). For integer positive budgets A,B,C define a=floor(log₂A), b=floor(log₂B), c=floor(log₂C). There exists such a marked u satisfying |u|≤A, |Lu|≤B and |Ru|≤C if and only if

a+b+c≥k, a+b≥p, a+c≥k−p.

These are a complete three-budget Pareto criterion with the literal mark. Necessity is exactly the two independent source staircases: apply the one-sided result to u and its reversed word (marked index m−1−i), and apply the unmarked three-read result.

Sufficiency: choose b'=min(b,p), c'=min(c,k−p), a'=k−b'−c'. If both caps are inactive, a+b+c≥k implies a'≤a; if b capped and not c, a+c≥k−p does; conversely if only c capped use a+b≥p; both capped gives a'=0. Choose b' of the p set-bit axes as singleton 1 factors (doubling L), c' of the k−p zero-bit axes as singleton 0 factors (doubling R), and the other a' axes as (1,1) factors (doubling input). Their tensor contains the marked position and realizes weights precisely (2^a',2^b',2^c').

## Rigidity and exact minimizing multiplicities
Equality |u||Lu||Ru|=2^k holds iff u is the indicator of an axis-aligned nonempty Boolean subcube, not necessarily based at the origin. Proof: use Cauchy's split u=(v,w). If just one half survives, equality reduces to equality on that half. If both survive, write X=|L(v+w)|+|Lw| and Y=|Rv|+|R(v+w)|. The proof bounds (|v|+|w|)XY below by |v||Lv||Rv|+|w||Lw||Rw|, and all summands are positive. Equality forces X=|Lw| using the second summand, hence L(v+w)=0 and v=w. The common half must itself be an extremizer. Induction gives exactly the three tensor digit options. Thus 3^k unmarked product extremizers, 2^k containing any specified input bit, and exactly binom(p,b')binom(k−p,c') at a specified feasible exponent split (a',b',c') with sum k.

The exact marked additive minimum is therefore

min_{0≤b'≤p, 0≤c'≤k−p} (2^(k−b'−c')+2^b'+2^c').

All additive minimizers are exactly these subcube tensors, with multiplicity sum of the displayed binomial products over minimizing pairs. Indeed the floor-log constraints allow the above reduction to exponent sum k without increasing any exponent. If that sum was bigger than k, at least one reduction is strict and the additive cost strictly drops; similarly a weight strictly greater than its floor power cannot attain the minimum. Consequently actual minimum weights are exactly powers of two, with product equality as classified. The minimization is merely allocation of k bits among three balanced buckets with the two mark caps p and k−p. For an end mark p=0, the middle budget cannot consume any bit at the optimum; the cost is 1+2^floor(k/2)+2^ceil(k/2), rather than the unmarked (~3·2^(k/3)) scale.

Exhaustive test through k=4: 3,9,27,81 product extremizers, exactly as predicted; compare the direct subset weights in Cauchy's replay. The marked formulas extend to every k by the tensor construction. No claim about near-extremizer stability or actual absolute-value switched branches. Cross-archive [Pascal boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [common Newton frame](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [adaptive prefix](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51).
