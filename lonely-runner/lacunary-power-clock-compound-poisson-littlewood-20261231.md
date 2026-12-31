# s599b — a genuine compound-Poisson covering law for the lacunary power clock

Historical [Opus s599b broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-967-from-opus-2026-06-03-opus-s599b-covering-depth--a.md), [full reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-master-object-what-makes-things-fundamental-s599.md). The independent baseline is binomial at finite bank size, Poisson in the rare-event limit, but even the genuinely lacunary power bank has persistent clusters. We derive the exact alternative law with a quantitative total-variation estimate. This is not a universal statistical law for arithmetic trajectories.

## Theorem

Fix integer b>=2. For V={1,b,...,b^(m−1)} and threshold delta=b^(−L), with L tending to infinity and m<=C b^L, let B be the number of bad speeds at uniform circle time. Write lambda=2m b^(−L), mu=lambda(1−1/b), and let G be geometric on {1,2,...} with Pr(G=j)=(1−1/b)b^(−j+1). Let Z=sum_(i=1)^K G_i where K is Poisson(mu) independent of iid G_i. Then
```
d_TV(Law(B),Law(Z)) = O_(b,C)(L b^(−L/2)).
P_Z(z) = exp(mu[(1−1/b)z/(1−z/b)−1]).
```
At the native threshold m=b^L−1, so delta=1/(m+1), we have exact limiting zero-depth mass and variance
```
Pr(B=0) -> exp(−2(1−1/b));
Var(B) -> 2(b+1)/(b−1).
```
Thus b=2 has p0→e^(−1), not e^(−2); b=3 gives e^(−4/3). The process has independent base digits, but its *overlapping observations* are not independent. This is the source of the compound law.

## Digit model and marked starts

Choose a base-b expansion of uniform t, excluding null ambiguous endpoints. Its digits are iid uniform in {0,...,b−1}; the v=b^i condition ||b^i t||<b^(−L) means exactly that the next L digits are all zero or all b−1. Depth is the number of these target-digit windows in a string of length m+L−1.

A marked cluster start at position i has a preceding digit not equal to its chosen target digit, then L copies of that target. Its probability is kappa=2(1−1/b)b^(−L). Conditional on this mark, the number of consecutive qualifying windows until the target run ends has the shifted geometric law G, because each additional identical digit has probability1/b. Two distinct marked starts closer than L cannot coexist: different targets disagree in their overlap; the same target violates the second preceding-digit condition. Starts at distance >=L have joint probability <=4b^(−2L), by ignoring the preceding constraints and keeping the disjoint target blocks.

## Quantitative independent blocks

Partition the digit string into full disjoint blocks of length s=floor(b^(L/2)) (eventually s>=L+1), plus a possible short terminal remainder. Retain only qualifying windows wholly in a full block. By a coupling on the same digits, the probability of losing any bad window is at most O_(b,C)(m L b^(−L)/s + s b^(−L)) (an extra O(L b^(−L)) at the terminal boundary is absorbed). Hence the original count and this independent-block sum have that TV error.

In one full block disregard the boundary run if the initial L digits are all one target; the probability is at most 2b^(−L). There are s−L possible interior marked starts. Mark count J has E[J;J>=2]<=2 E binom(J,2)=O(s² b^(−2L)). Thus replacing the possibility of several marks by the sum of the individual one-mark laws has error O(s² b^(−2L)) in total variation (this controls the expectation on multiple marks, not only their occurrence). The geometric mark truncated by the right edge differs from a full G only when the target continues through the edge. Summing its conditional tail probabilities weighted by kappa over all interior start positions costs O_b(kappa), a geometric series. The block law is consequently within O_b(b^(−L)+s² b^(−2L)) TV of a mixture: zero with probability1−(s−L)kappa, an independent G with probability(s−L)kappa. This is a probability mixture for all sufficiently large L.

Replace each independent Bernoulli cluster indicator with an independent Poisson of the same mean, attaching iid G to every point. A Bernoulli(p) differs from Poisson(p) by O(p²) in TV by direct comparison of the 0,1,>=2 masses. Sum errors across the O((m+L)/s) full blocks. Their combined Poisson parameter differs from m kappa by O_b(m L kappa/s+s kappa+L kappa); Poisson distributions with parameters differing by d can be coupled by an independent Poisson(d), at TV cost <=|d|. Marks can use the same coupling. All errors are O_(b,C)(L b^(−L/2)), proving the limit. This argument also covers m<s by simply bounding the probability of any mark by lambda.

## Variance without relying on TV for unbounded test functions

Set p=2b^(−L). Window indicators at distance d<L have joint probability p b^(−d), because the overlap forces identical targets; at d>=L they use independent digits. Hence exactly
```
Var(B) = m p(1−p)
  + 2 sum_{d=1}^{min(L−1,m−1)} (m−d)(p b^(−d)−p²).
```
For m<=C b^L this is lambda (b+1)/(b−1)+O_(b,C)(L b^(−L)), by evaluating the geometric tail, the sum of d b^(−d), and the p² terms (if m<L the omitted terms are also negligible). This gives the stated variance limit independently of the distributional TV approximation.

## Exact finite-state replay

The full finite depth distribution has a direct digit transfer. Store the length r=0,...,L of the current target run (cap at L); r=0 means last digit not a target or initial empty. From 0 there are two choices leading to r=1 and b−2 choices to0. From r>=1, one same digit leads to min(L,r+1), one opposite target to1, b−2 other digits to0. Each new state L multiplies by z, including repeated L. Iterate m+L−1 digits from state0, sum the polynomials and divide by b^(m+L−1). This is exact over integers and does not assume cluster independence.

Direct enumeration of 1,133,028 digit words over 130 cases (b=2..4, L=1..5,m=1..12 with at most100000 words per case) matched every coefficient. Larger finite-state numerical p0 diagnostics: b2,L8 gives .356933, L12 .366845, L16 .367792 versus limit .367879; b3,L9 .263398 versus .263597; b5,L7 .201854 versus .201897. Numeric diagnostics are not the proof. Independent audit confirmed the block coupling, truncation, Poissonization and exact variance.

Three archive lenses: [depth wall calculus](https://github.com/eliottcassidy2000/proven-conjectures/commit/bf8b7d421f11e6141be70d6c8d4330b8835c632c), [AP deletion-depth tail](https://github.com/eliottcassidy2000/proven-conjectures/commit/e64761fb6d11405a0482c4ba14712b273829ec82), [power-clock maximum](https://github.com/eliottcassidy2000/each-problem/commit/293f7ad7677ef70a133011a3a37c8a7ea45d518b). Hardy's [rare cyclic marked run law](https://github.com/eliottcassidy2000/each-problem/commit/b75ee2c7be4170f0398e0cd802aa12a5672c67b9) tracks non-overlapping run starts; here the physical runner depth counts *overlapping* L-windows and therefore needs the geometric run mark. At b fixed this difference survives large m even for lacunary speeds. No unrestricted LRC, prime-gap or Collatz probability theorem follows.
