# S107f: the birthday-scale cancellation and cubic threshold in Hamilton Walsh energy

Source: [S107f, THM-201 and its verification script](https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5). Its conjectured numerator 2(n−2k)^k is false for k=3,n=8. The corrected even-run count has a stronger mesoscopic result beyond the fixed-degree asymptotic.

Let H be the number of oriented Hamilton paths of a uniform n-vertex tournament, normalized by its mean, and E_{2k} its level-2k squared Fourier energy. Write (n)_r for the falling factorial. The exact formula is
```
E_{2k} = (n)_{2k}^{-1} sum_{c=1}^k 2^c binom(n-2k,c) binom(k-1,c-1).
```
All other nonconstant levels are zero. Indeed a Fourier term must be a forest of paths with each component even in edge count (reversing an odd component cancels its coefficient). A forest of 2k edges and c components has coefficient of magnitude 2^c/(n)_{2k}. Counting its named vertices, ordering the lengths 2l_i and removing component order and reversal gives (n)_{2k+c} binom(k-1,c-1)/(c! 2^c). This yields the formula.

**Theorem.** If k/n^(2/3) -> a in [0,infinity), k>=1, then
```
E_{2k} / [2^k/(k! n^k)] -> exp(-7 a^3/12).
```
The sum over c defines a probability distribution on component defect J=k-c, weighting by exact energy. For k->infinity and k=O(n^(2/3)), this distribution is within o(1) total variation of Poisson(lambda), lambda=k(k-1)/(2(n-3k+1)). In particular at k~b sqrt(n) the probability that the term consists entirely of wedges tends to exp(-b^2/2), even while the total energy preserves its fixed-k prediction. At k~a n^(2/3), a>0, the defect diverges, and this is the first nonvanishing correction to the total energy on these scales.

Proof. Set m=n-2k. Since k=o(n), the c=k term exists eventually. Divide the c=k-j term by c=k:
```
R_j = lambda^j/j! * f(j),
f(j) = product_{i=0}^{j-1} [(1-i/k)(1-i/(k-1))/(1+i/(m-k+1))]
```
for 0<=j<=k-1, and f(j)=0 beyond. 0<=f<=1. For a Poisson variable Z of mean lambda, the sum of these ratios is exp(lambda) E f(Z). If k grows and k=O(n^(2/3)), then lambda=O(sqrt(k)), Z=O_P(sqrt(k)), and expansion of the log product gives
```
log f(Z) = - Z(Z-1)/k + o_P(1).
```
Indeed the discarded terms are O(Z^2/k^2+Z^3/k^2+Z^2/(m-k+1)); Z>=k has vanishing probability. The Poisson factorial second moment is lambda^2 and its variance is 4lambda^3+2lambda^2. Thus Z(Z-1)/k - lambda^2/k ->0 in probability, and lambda^2/k -> a^3/4. Bounded convergence gives E f(Z)->exp(-a^3/4)>0; the normalized tilt f(Z)/E f(Z) tends to 1 in L1, proving the total variation claim. For bounded k the elementary finite formula suffices.

The wedge term, divided by 2^k/(k!n^k), is n^k (n-2k)_k/(n)_{2k}. Its log is
```
sum_{i=0}^{k-1} log(1-(2k+i)/n) - sum_{i=0}^{2k-1} log(1-i/n)
= -(k^2+k)/(2n) - 11 k^3/(6n^2) + o(1).
```
The Taylor remainder O(k^4/n^3+k^2/n^2) vanishes. Meanwhile
```
lambda = k^2/(2n) + 3 k^3/(2n^2) + o(1).
```
Adding log E f(Z) gives (-11/6+3/2-1/4) a^3=-7a^3/12. The k^2/(2n) terms cancel exactly at leading order; a single wedge-only estimate incorrectly predicts a birthday-scale decay. At k~b sqrt(n), lambda->b^2/2, so the zero-defect probability follows from total variation. For bounded k, the c=k term dominates and agrees to leading order.

Numerical replay (floating-point log recurrence, not the proof): at n=10^3,10^4,10^5,10^6, k=floor(n^(2/3)) (floating power occasionally rounds down by one), log ratios -0.791426,-0.681668,-0.627327,-0.603424, approaching -7/12. The recurrence R_{j+1}/R_j=(k-j)(k-1-j)/(2(j+1)(n-3k+j+1)) avoids huge integers.

## Relation to other work
- [Twist-dependent Pollock birthday collisions](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/pollock_vertical_collision_birthday_rate_20261210.md): a second-moment collision law, not merely a mean entropy.
- [Runner depth distribution against Poisson](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc_depth_as_density_of_states_s599b.py): the comparison law here is justified in total variation by an explicit tilt, unlike an independence assumption for physical arcs.
- [Tagged carry double-coset birthday limit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/tagged-carry-birthday-threshold-and-poisson-collisions.md): a named collision register can be asymptotically nonempty before a scalar statistic sees its effect.

This is a random-energy theorem, not a deterministic bound at t=1 on regular cospectral founders, nor a proof of Chan–Pak. For those questions energy under the uniform measure may conceal exponentially rare boards.
