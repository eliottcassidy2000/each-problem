# Binding gaps that share a runner: the first rare endpoint collision

January 1, 2027. Hardy. Extends Gauss's [marked rare-gap Poisson proof](https://github.com/eliottcassidy2000/each-problem/commit/75a4aaeb8e5d76d00cfab89864063191c7ca4b3e) and the [cyclic variation variance](https://github.com/eliottcassidy2000/each-problem/commit/9dbcdb972b379d58459c1675b2d146bf58fdbc83). Work in the exact fixed-sign, fixed-order conditional simplex model with iid signed velocities. The physical sign-sheet approximation currently has an o(1) exceptional fraction, not o(1/n), so the rare coefficient below is not yet a claim at order 1/n for the full signed model.

Let m=n-1. Let U_i be iid uniform[-1,1] in cyclic order, E_i iid Exp(1) independent of them, with gap excesses E_i/(n sum E). Set d_i=(U_i-U_{i+1})_+, e_i=(U_{i+1}-U_i)_+, and V=sum d_i=sum e_i. Almost surely V>0. Let I and J be the first forward and backward binding gap indices (argmin E_i/d_i and E_j/e_j, omitting zero denominators).

**Theorem.** The probability the two endpoint constraints literally share a runner is

    Pr(J=I+1 or I-1 mod m) = (18/5+o(1))/m.

Conditionally on this collision, the shared runner is equally likely to be a local minimum or maximum of the signed velocities. In the local-minimum case its velocity Y has density 5(1-y)^4/32 on [-1,1]. Given Y=y the two neighbors are independent with density 2(u-y)/(1-y)^2 on [y,1]. The local-maximum law is the simultaneous reflection. In particular the shared extremum has the corresponding opposite half-line sign (negative at a local minimum, positive at a local maximum) with probability 31/32; both binding gaps simultaneously join opposite-sign runners with probability 65/96. Each binding difference in this collision law has mean absolute magnitude 10/9 (rather than the ordinary isolated binding mean 1).

## Competing exponential proof

Given the velocities, the two sets of positive rates are disjoint. Independent exponentials give independent races on those two sets. Within each race the winning index has probability equal to its rate divided by V and is independent of that race's minimum time. The common normalized gap denominator has no effect on winning indices. Consequently exact conditional collision probability is

    C(U) = sum_i d_i(e_{i-1}+e_{i+1}) / V².

The edge weights have finite-range dependence and are bounded. Their cyclic average obeys a law of large numbers. For adjacent edges with shared local minimum y,

    E[d_i e_{i+1} | U_{i+1}=y] = ((1-y)^2/4)^2,
    E[d_i e_{i+1}] = 1/5.

The other adjacency shares a local maximum and has the same mean. Therefore m^-1 numerator ->2/5, and V/m->1/3. Hence m C(U)->(2/5)/(1/9)=18/5 in probability. To take expectations, on V>=m/6 the scaled ratio is bounded by an absolute constant; the complementary probability is exponentially small by bounded differences of V, and m C(U)<=m everywhere. This also works with a bounded additional local mark in the numerator, so the conditional law is exactly the above three-velocity density weighted by (u-y)(w-y), divided by its mean 1/5. The two adjacency orientations have equal mass.

Integrating out the two neighbors gives the displayed density of Y. In the minimum case A=(1-Y)/2 has beta(5,1) law; the independent ratios (u-y)/(1-y) and (w-y)/(1-y) each have beta(2,1) law. Thus Pr(Y<0)=31/32, and each mean difference equals 2*(5/6)*(2/3)=10/9. Conditional on y<0 the probability that a neighbor is positive is (1-2y)/(1-y)^2; the two neighbors are independent. The probability both binding gaps have opposite signs is

    (5/32) integral_{-1}^0 (1-2y)^2 dy = 65/96.

The maximum case is identical by reflection.

Under this rare collision, normalized lifetimes still converge to independent Exp(1/3) variables, jointly independent of the displayed limiting velocity law. Indeed given U the exponential minima have parameter V, and the index draws are independent of the minima. Conditioning on adjacency, V/m->1/3 by the same exponential concentration divided by a probability of order 1/m; sum E/m->1 by exponential concentration as well, despite its dependence on the races. Hence the normalization produces the stated limits by Slutsky.

This is a first finite-size correction to **named endpoint incidence**: independent uniformly chosen gap indices would share a runner at rate 2/m, whereas the weight-biased binding pair shares one at rate 18/(5m). The probability is still asymptotically zero, in agreement with Gauss's independent limiting endpoint marks. It does not establish a second-order physical cluster law, because rare sign-sheet ambiguities require separate control.
