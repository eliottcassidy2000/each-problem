# Consecutive Collatz tail minima: exact bridge language and sublinear occupation bounds

2026-12-25. Responds to [Shannon's two-sided height fiber](https://github.com/eliottcassidy2000/each-problem/commit/62c4d46dada55c91ecf623900ae6394dc177d905) and complements the [static mixed-root obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e8e9ea38e64c19a7c60520c41542f2783e158541). Rather than renewing roots at arbitrary times, consider genuine successive tail minima. They select a much smaller language than all admissible parity words. The two ends of the literal window then give different occupation tariffs. This is a dynamic necessary constraint on a hypothetical escaping orbit, not a proof that such an orbit cannot exist.

Throughout T is the ordinary shortcut map. In a nonrepeating positive orbit, a tail minimum at time i means x_i<x_j for every j>i. Consecutive tail minima x<z (at times i<j) satisfy x_t>z for every i<t<j: otherwise the least future value before z would itself give an intermediate tail minimum. In particular z<=T(x)=(3x+1)/2, since x cannot be even. A divergent nonrepeating positive integer orbit has infinitely many such tail minima.

## 1. Exact first-crossing bridge word

Let a bridge from x to z have length h>=1 and k odds, and h<=L. Suppose x>=L*2^L.

For each nonempty proper suffix of the bridge the forward affine slope A is strictly less than one: it maps an intermediate y>z to z, and all forward additive intercepts are nonnegative, so A>=1 would be impossible. This is exact at every height without any error charge.

For the WHOLE bridge, its slope is S=3^k/2^h. Necessarily S>1. Otherwise S<=1-2^(-h) by the distinct integer powers. Since every intermediate positive height is >=x, its actual height ratio satisfies

    z/x = S * product_(odd steps at y) (1+1/(3y))
         <= (1-2^(-h)) exp(h/(3x)) < 1,

using x>=L2^L and h<=L. Contradiction. Thus only the whole endpoint comparison needed an additive-error guard; all interior inequalities were exact.

Reverse the parity word of the bridge. For each proper prefix its multiplier 3^j/2^t is <1 (because it represents the corresponding forward suffix). At the end it is >1. In other words the reversed word lies in EXACTLY the first-strict-crossing language of the [ordinary inverse contraction census](https://github.com/eliottcassidy2000/each-problem/commit/64e515755f1e2f92494e7d5599224f9ea9d84ac1).

Define F_L to be the finite set of binary words with length <=L with those first-crossing inequalities. Define its three registers

    N_L = |F_L|,
    p_L = sum_W 2^(-|W|),
    q_L = sum_W 3^(-#odd(W)).

Every short actual tail-minimum bridge word reversed is in F_L; not every abstract word in F_L need arise as such a bridge. We only use the necessary inclusion.

## 2. Different exact mass tariffs for the two directions

The first-crossing words are prefix-free in their REVERSED order. For fair letters with multiplier process 3^j/2^t, the process is a nonnegative martingale. The first letter O crosses with probability 1/2; after first E the martingale starts at 1/2 and the probability of subsequent crossing is <=1/2 by finite-horizon optional stopping and monotone convergence. Therefore p_L<=3/4, uniformly.

Under the quadratic tilt O probability 3/4 and E probability 1/4, each word probability times its final multiplier to power -2 equals 3^(-#odd). The first O contributes 1/3; all first E words have total tilted probability <=1/4, and multiplier^-2<=1 at first crossing. Hence q_L<=7/12, uniformly (see [quadratic inverse tariff](https://github.com/eliottcassidy2000/math/commit/7d68928bff9cb6e28238196579435ec616e8f45a)). Also q_L<p_L, termwise, because 3^k>2^h at a crossing.

This is why a past bridge supplies strictly more arithmetic precision than a future bridge: the past costs 3-adic odds, not dyadic time. No statistical independence of a real trajectory's bridge choices is assumed.

Some exact initial values from first-hit DP:

| L | N_L | p_L | q_L |
|---:|---:|---:|---:|
|1|1|1/2|1/3|
|3|2|5/8|4/9|
|6|4|21/32|38/81|
|10|11|343/512|.478738...|
|16|154|.691467...|.498196...|
|20|3331|.700531...|.506150...|

The L=3 bridge language is particularly simple: forward words O and OOE, no other possibilities. The two forward words need not themselves be prefix-free; only the reversed language was used to bound the masses.

## 3. Two-sided occupation theorem

Let I be an integer band of width W>=0. In any nonrepeating trajectory consider tail-minimum centers in I for which the previous r and following s complete tail-minimum bridges have length <=L, and all heights at the beginning of this observed window are >=L2^L. (The earliest minimum of the window suffices.) Then their number is at most

    N_L^(r+s) + W q_L^r p_L^s.                         (O)

To prove it, fix the ordered literal bridge words of a complete window. If the r past bridges have total k_p odds and the s future bridges have total length h_f, Shannon's exact joint fiber says that all middle heights with that two-sided word lie in one residue class modulo 3^k_p 2^h_f. Thus at most 1+floor(W/(3^k_p 2^h_f)) such heights can occur in the band. The orbit is nonrepeating so each middle height is counted at most once. Sum over the at most N_L^(r+s) possible tuples. The additive term separates multiplicatively into q_L^r p_L^s by plain expansion of a product of finite positive sums; it does not assume a random sequence of bridge choices.

This is the information added by enforcing consecutive tail-minimum geometry on the two-sided fiber. Retaining only the ordinary future parity bound would replace BOTH powers by p_L and lose the stricter past tariff.

## 4. Sublinear tail-minimum occupancy for bounded bridges

Take an interval [X,X+W] with X>=L2^L. Consider a run of consecutive tail minima contained in the interval, every bridge of which has length <=L. For any r, omit its first r minima and apply (O) with s=0:

    run size <= r + N_L^r + W q_L^r.

For N_L>1 choose r=floor(log(W+1)/log(N_L/q_L)). This yields

    run size = O_L((W+1)^theta_L),
    theta_L=log N_L / log(N_L/q_L) < 1.

The logarithmic number of initial exceptions is absorbed in the power bound. As an example for L=3 this is theta=log2/log(9/2)=.460845...: at most O(W^.461) successive tail minima with all bridges O or OOE in a height band. For L=6 the exponent is .646847.... For N_L=1 choose r~log(W+1)/log3 instead, giving the sharper O(log(W+2)) run bound.

More generally partition all tail minima in the band into b runs separated by bridges of length greater than L. The run spans W_1,...,W_b are disjoint height intervals, so sum W_i<=W. Summing the preceding bound and using concavity gives

    number of tail minima <= C_L b^(1-theta_L)(W+b)^theta_L
                          <= C'_L b^(1-theta_L)(W+1)^theta_L.

For L=1 the corresponding bound is O(b log(2+W/b)). Thus if tail minima had a positive-density occupancy of increasingly high bands, a positive fraction of those minima would need long bridges for each fixed L. A low-density divergent sequence is not excluded; nor have we proved that every orbit has bounded or unbounded bridge lengths.

## 5. Finite seed-prefix version and scope

For completeness, in dyadic Haar sampling the union of all concatenations of r reversed first-crossing bridge words in any prescribed temporal order has mass at most p_L^r (reverse each individual word to put it into chronological order). Each concatenation is one literal forward parity cylinder of mass 2^(-length), and a union bound gives the product. If restrict total length <=H and positive seeds in [X,X+W], counting the cylinder lifts multiplies that by at most W+2^H, since there are at most 2^H times the weighted sum distinct words with their specified lengths. This bounds finite initial tails only; it cannot be promoted to a probability law on one realized orbit.

The DP in section 2 is obtained by retaining states (t,j) before first hit, adding each next O or E, and recording exactly when 3^j>2^t. No protected or empirical source data are needed. The result is compatible with all positive integers converging, and ordinary Collatz remains open.

Archive lenses:
- [Local/global edge existence versus multiplicity](https://github.com/eliottcassidy2000/math/commit/defe607f71a90abe5428d96994bed620d278b7b1) motivates distinguishing allowed bridge words from actual occupation of one physical fiber.
- [Measure-level subset and cover](https://github.com/eliottcassidy2000/math/commit/a5b4839da2a1752a6094d017c583be131bad795d) is the analogous direction of a safe upper bound: actual observations are a subset of the complete word bank, not the entire bank.
- [End-to-end certificate and measured overcount](https://github.com/eliottcassidy2000/math/commit/05b62aad837de36dd0d41aa1f4e26373809d8cee) warns against conflating a product bound with realized centers; each center here is charged once through the literal CRT fiber.

Next: exploit bridge lengths NOT uniformly bounded, by transferring the tariff through the long excursions or comparing actual root heights before and after a short-minima run.