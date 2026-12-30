# An all-depth affine tariff for inverse first drops

This extends the [pure multiplicative inverse tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798659529013719). Fix a physical floor x≥81 and expansion ratio R≥1. Consider targets y≥Rx with an actual accelerated odd inverse path through 3-units, all intermediate sites at least x until its final first drop to z<x. There is an explicit countable ternary-cylinder cover of all such targets with unit-Haar mass at most
```
(A/2)^s R^(-2+s),  A=3+3/(2x−1),  s=16 log(A/3) <=16/(2x−1).
```
The affine correction costs only O(1/x) in the exponent, without any restriction on the time of the first drop. This is a statement about the cylinder cover of actual target integers, not about the distribution of the infinite union among natural numbers. When the physical search is truncated at odd depth H, on any integer interval of length Y the number of such odd 3-unit targets is at most
```
(Y/3 + 2·3^H) (A/2)^s R^(-2+s).
```

**Real first-drop guard.** Each inverse step p→z_j has ratio z_j/p=2^k/(3+1/z_j). Proper intermediate z_j are at least x. The final one is at least (2x−1)/3, since its input is at least x and k≥1. Therefore each real ratio is at least J=2^k/A. If the actual path drops below x from y≥Rx, the product of the virtual multipliers J falls below 1/R along it. Take the first such virtual prefix. All those competing first-prefix words are prefix-free and define an outer cover, without requiring that the virtual stop itself is physically the first drop.

**Paying accumulation without a depth factor.** Give k≥1 the iid artificial probability 3/4^k. A word ending at time m with total exponent K has probability 3^m/4^K and its legal unit cylinder has Haar mass 3^-m. Thus its mass is the word probability times (2^K/3^m)^2. If tau is first virtual passage below 1/R, writing J_[tau] for the product of virtual factors, the sum of these masses is at most
```
R^-2 E[ exp(d tau); tau<infinity ],   d=2 log(A/3).
```
We have s=8d≤1/10. Direct geometric summation gives E J^t = [3·2^t/(4−2^t)]/A^t. Its log derivative is log(2)/(1−2^t/4)−log A, which is less than −1/8 for 0≤t≤1/10 (for example 2^(1/10)<1.08, log 2<.694, log 3>1.098). Hence E[e^d J^s]≤1. Stop the nonnegative supermartingale exp(dm) J_[m]^s at tau and apply Fatou. The virtual overshoot ensures J_[tau]≥2/(AR). This yields E[exp(d tau); tau<infinity]≤(AR/2)^s, proving the mass bound even at unbounded depth. On the finite depth-H cover each legal word corresponds to two unit residue classes modulo 3^(m+1), with odd parity added. It contributes at most Y·3^-m/3+2 targets. Bound the additive 2 by 2·3^H·3^-m and sum using the same prefix-free inequality. This gives the stated physical short-window bound, useful while 3^H is no larger than Y.

The theorem neither forces a qualifying inverse arm at a physical phase site nor removes the height constraint separating a candidate owner from an actual smaller orbit. Three archive lenses: [literal handoff cylinders](https://github.com/eliottcassidy2000/math/commit/9b8ae3c02308cbbb63856099c1d7bcbafb9ff9a9) keep the real/ternary handoff explicit; [same-address descent budget](https://github.com/eliottcassidy2000/math/commit/a579ec3cc517e62d9434e9a25160ad2f9de0dbdf) keeps the lower physical floor; [mixed-radix height gaps](https://github.com/eliottcassidy2000/math/commit/f9e1eb7196fa46491c50b79ce3539b57d1753c5c) separate a real interval's cap from a cylinder statement.