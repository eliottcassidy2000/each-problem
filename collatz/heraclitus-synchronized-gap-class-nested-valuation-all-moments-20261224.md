# Supplied synchronized-pairs paper §§21.4–22.1: nested-valuation gap-class tariff and all moments

2026-12-24. Read pages 69–73 of Le, Nguyen, Nguyen, Duong, *Synchronized pairs in the Collatz map* (23 December 2026), including the exact two-height inequality (21.11), failed-run categories and restoring members, integer quadratic coefficient checks, maximizing-cutoff norms (21.16), singleton loss, continuous support criterion and Proposition 21.9. Re-read §19.1 for the gap-class parameter. The paper's PDF is not reproduced here. The new statement strengthens its tail bound under precisely the hypotheses of Theorem 21.1 and is not a global survival proof.

## 1. Price the least members once

Take the paper's marked lists D_lambda(Y), counts u_lambda (sum u_lambda²=C), H_j counting members divisible by 2^j, and v=(3/2+2^-21)^(3/2). Its maximizing-cutoff survival bound is ||H_j||/sqrt C <= v 2^(-3j/2). A full gap class has nonnegative budget A, number of members through Y at most h(A), and least member divisible by 2^(2A), where
```
h(0)=1, h(A)-h(A-1)=h(floor(A/3)).
```
The least member is in the list when the class is nonempty through Y. Crucially the least members for the different classes are *distinct*, including for different budgets A. A crude separate charge h(A)H_(2A) loses this disjointness. Let B_lambda be the number of members in classes with at least K members through Y, and let a=min{A:h(A)>=K}. Charge a base x its value h(floor(v2(x)/2)) if its valuation is >=2a, and zero otherwise. Monotonicity makes this a valid upper bill for each qualifying class, and no base is reused. Abel summation gives the componentwise estimate
```
B <= h(a) H_(2a) + sum_(A>a) (h(A)-h(A-1)) H_(2A).
```
The terms are eventually zero for the finite list; for j above the maximal parity length retain the original literal divisibility counts if needed, or truncate the bill at floor(n/2), since no class budget exceeds that value. The latter version uses only the source's available j<=n bounds. Triangle inequality then Cauchy–Schwarz give the weighted exact tariff
```
sum_lambda u_lambda B_lambda/C
 <= v [h(a) 8^-a + sum_(A>a) (h(A)-h(A-1)) 8^-A].
```
Here the word 'exact' describes the coefficient tariff and the validity of the upper bound, not attainment by physical trajectories.

For K=52, a=14. Keep the terms A=15,...,18 exactly, then use h(A)<=2^(A-18)h(18), giving the remaining tail <=h(18)/(3*8^18). This yields
```
weighted fraction <= v * 226483/18014398509481984 < 2.31e-11
```
instead of the paper's 3.01e-11. This is a nested cumulative payment, not a different cutoff or a new arithmetic survival hypothesis. All members remain charged, including unfavorable ones, by their same original label weight.

## 2. Every fixed gap-class moment is uniformly bounded

Denote by N(x) the cardinality through Y of the gap class containing x. For fixed real s>=0 the additional weighted moment bill in each class of parameter A and cardinality N is N^(s+1)<=h(A)^(s+1). Apply the same distinct-base and Abel argument with F(A)=h(A)^(s+1). It gives
```
sum_lambda [u_lambda/C] sum_(x in D_lambda(Y), N(x)>=K) N(x)^s
 <= v [F(a)8^-a + sum_(A>a)(F(A)-F(A-1))8^-A].
```
Each series converges for every fixed s: the weights are 1,1,3,9,..., so counting each coefficient separately gives
```
h(A) <= (1+A) product_(0<=i<=floor(log_3 A)) (1+A/3^i),
ln h(A) <= (ln A)^2/(2 ln 3) + O(ln A + 1).
```
For A>=1 use 1+A/3^i<=2A/3^i; sum the logs of the geometric sequence. The a determined by K therefore grows at least exp(sqrt(2 ln3 ln K)-O(1)); since F(A)=exp(o(A)), the tail is O_s(exp(-c_s exp(sqrt(2 ln3 ln K)))) for a fixed positive c_s. In particular all these polynomial moments have uniform upper bounds in the deadline and marked maximizing cutoff. This is a much stronger general-tail statement than the single threshold 52. It does not bound the contribution of *small* classes with an unfavourable bias, or transfer the paper's initial-segment residue estimate to arbitrary subsets.

## 3. Exact rational check for the improved threshold

```python
from fractions import Fraction as F
h=[1]
for A in range(1,19):
    h.append(h[-1]+h[A//3])
assert h[13]==47 and h[14]==54
b=F(h[14],8**14)+sum(F(h[A]-h[A-1],8**A) for A in range(15,19))+F(h[18],3*8**18)
assert b==F(226483,18014398509481984)
assert b*b*(F(3,2)+F(1,2**21))**3 < F(231,10**13)**2
```
Replayed exactly. The numerical gain is small in absolute total weight because the original tail was already tiny; the all-moment theorem gives a rigorous reason one may focus on the small classes in weighted optimizations without passing to an unproved distribution of the entire class population.

Three archive lenses: [nonuniform nested valuation combs](https://github.com/eliottcassidy2000/math/commit/67af3fe1bd13f2d6b8cf779468cf6350d6c7d1ed) retain cumulative depths, [odd partition carrier growth](https://github.com/eliottcassidy2000/math/commit/b01752ac95b37df9c4b049f47dc1e160ef852e0c) keeps the partition-valued complexity separate from a numerical count, and [completion-rung multiplicity tail](https://github.com/eliottcassidy2000/math/commit/4d2f37e258b470b2ed7b79007543199b635ff882) prices a tail by its distinct first carriers. Compare the prior [Farey support envelope](https://github.com/eliottcassidy2000/each-problem/commit/ab0890482fff616e5ec06d3b9b557081f57053c1): class-size control is not label-size control, so the bound does not supply its maximum label U. Need an arithmetic constraint joining the many small gap classes in one actual label.
