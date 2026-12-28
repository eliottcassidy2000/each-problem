# Guarded Collatz carry mixing: exact query tariff

This extends [Weil's fixed-clock carry mixing](https://github.com/eliottcassidy2000/each-problem/commit/6e3417fa11362694715fc6763c7622a4adf3bcdf) and separates slope-guard information from actual integer first-passage information. It is a finite CRT ensemble theorem, not a single-orbit or convergence theorem.

## Guarded fixed-clock estimate
Use the same signed shortcut Collatz, modulus m coprime to 6, source a mod m, and complete CRT ensemble of 2^(2B) sources. Let J=j be the total odd clock, p=j/(2B) in (0,1), pair counts K_i in {0,1,2}, and order bits at K_i=1. Conditional on counts the order bits are independent fair coins. Set
```
L=ceil(log_4 m)+1, c=cos(pi/14), rho=1-2p(1-p)(1-c).
```
Let a guard inspect the complete pair-count word freely, then adaptively query at most d of its mixed-pair order bits and accept or reject. It may use independent randomness. Let A be acceptance, eta=Pr(A|J=j)>0. For every nonzero frequency, the guarded endpoint Fourier magnitude is at most
```
min(1, (2B+1) c^(-d) rho^floor(B/L) / eta).
```
Total variation from uniform is at most sqrt(m−1)/2 times that bound (and at most one).

Proof: fix the count word. Each order-query decision-tree leaf fixes at most d coins, leaving every unqueried coin independent and fair. For any nonzero frequency its backward transport depends only on counts. Let G be the number of mixed pairs whose transported frequency has centered |q|>=m/14. Each such unqueried coin contributes absolute Fourier attenuation at most c. The sum of absolute contributions of all accepting leaves, weighted by their probabilities, is at most c^max(G−d,0) ≤ c^(-d)c^G, even if choice of queried bit depends on earlier answers. Sum over guard randomness. Under iid Bernoulli(p) letters, Weil's escaping-frequency lemma shows that in every backward block of L pairs there is a first large frequency determined before reading its own K. Its probability of K=1 is 2p(1-p); hence E[c^G]≤rho^floor(B/L) by sequential conditioning. In the numerator retain J=j and then discard its indicator after absolute values. Divide by Pr(J=j)eta ≥ eta/(2B+1). No independence between accepting branches is assumed.

## Consequence
Any fixed epsilon>0, p∈[epsilon,1−epsilon], gives exponential decay in B/L provided
```
d log(1/c)+log(1/eta)+log(2B+1) <= (1−gamma) floor(B/L) log(1/rho)
```
for fixed gamma>0. If B≥C log² m with C large enough, this gives vanishing TV. Guards reading a positive fraction of the good swap marks may destroy the estimate, and arbitrary rare-event selection can of course force one residue.

## Explicit first-passage observer with variable cost
Consider a prescribed integer boundary b_h on the prefix odd count S_h (e.g. b_h=ceil(h log_3 2) for nonnegative multiplicative log slope). The guard accepts exactly when S_h>=b_h for every observed prefix h≤2B. All even-prefix tests are determined by the pair-count word. At an odd position 2i−1, if K_i=0 or 2 the outcome is determined, and for K_i=1 the two possible values are S_{2i−2} and S_{2i−2}+1. Thus a necessary query occurs precisely for K_i=1 and b_{2i−1}=S_{2i−2}+1; every other odd test is already resolved. Accept/reject can be certified with at most the number D of such boundary contacts, regardless of the length of the excursion. The guarded theorem applies to acceptance together with D≤d, since D is known before reading order bits. The same proof works for upper boundaries or intervals (one query if the possible two values differ in admissibility), and for stopping at a named time.

This is an exact growing-word certificate for a **slope** first-crossing boundary, with cost governed by the physical ambiguous contacts, not total time or the number of residue classes. It does not certify the actual integer first crossing, since the additive carry can move the endpoint across the height boundary. In the positive-sign shortcut, slope >=1 is sufficient for no descent, not necessary. Nor does this establish that the paid/unpaid height guard has a low query budget or sufficiently large accepted mass. Those are the two remaining targets.

## Links
[Signed sparse triangle syndrome](https://github.com/eliottcassidy2000/each-problem/commit/04bf095de91ef4b504534b4dadbadf047dd67212) distinguishes exact local information from a full read; [Hardy's bounded-lookahead obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1174d07a1e052b2856a7abb321f1768d2a35c834) requires a growing register; [whole q5 short-hit bound](https://github.com/eliottcassidy2000/each-problem/commit/72e9765cff636dd1de88b5ce5659aaa46f12be42) controls the sparse endpoint population independent of this ensemble mixing. Combining the two requires a certified actual guard, not merely random parity phases.
