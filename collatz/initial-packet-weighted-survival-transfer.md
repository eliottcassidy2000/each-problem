# Uniform ratio transfer and supercritical gain CLT on actual Collatz packets

This strengthens the [weighted order-of-magnitude transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798226855932429) and the [initial-interval first-deficit comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1798226836155909). The result is for consecutive packets of starts, not for selected survivor sets.

Let T be the shortcut Collatz map and I=[X,X+2^t−1] for integer X≥2. Write A for integer seeds surviving without strict descent to depth t. Use the natural parity word at each x, s_j its first j odd count, M_j=3^(s_j)/2^j, G=T^t(x)/x, and let B be the symbolic event that all M_j>1 for 1≤j≤t. Every parity word occurs exactly once in I (the next parity splits each residue cylinder into its two lifts, because the affine numerator's odd multiplier is invertible modulo 2).

For each fixed q≥0, **uniformly in X**,
```
Σ_(x in A) G(x)^q = (1+O_q(exp(−c_q t))) Σ_(x in B) M_t(x)^q
```
for some c_q>0. It follows also for the normalized conditional moments. The q-weighted laws of log G on A and log M_t on B have exponentially small bounded-Lipschitz distance; this is a law comparison on real coordinates, not a claim of small total variation between unequal atomic values.

## Proof of the uniform transfer

The affine formula at every prefix is
```
T^j(x)=M_j [x+∑_(1≤i≤j, bit_i=1) 1/(3M_(i−1))],    M_0=1.
```
So B implies A and on B the bracket's extra term is at most t/3. At the first negative multiplier j, the same bound applies because the previous multipliers are ≥1. The [fixed two-log lower bound of Matveev](https://www.mathnet.ru/eng/im314) gives j log 2−s_j log 3≥c(t+1)^(-C); a zero is impossible at j>0. Thus integer survival and symbolic survival agree for every seed larger than O((t+1)^(C+1)). No assertion is needed for the exceptional smaller seeds.

At every positive integer, T(x)+1≤(3/2)(x+1). For a fixed ε>0 split the entire packet at x=e^(εt). Above the split, event equality holds for large t and G/M_t differs from 1 by at most (t/3)e^(−εt); below it the total of either weighted sum is O_q(e^(εt)(3/2)^(qt)). The same splitting compares any bounded 1-Lipschitz test of the log gains: on large seeds use |log(G/M_t)|≤(t/3)e^(−εt), on small seeds use boundedness.

For clarity the needed exponential separation can be proved without a sharper ballot prefactor. Let α=log 2/log 3, θ=log(α/(1−α))/log 3, and p_q=3^q/(1+3^q). At any odd count s>αt, at least binom(t,s)/t words are symbolic survivors: rotating each word after a minimum of its centered walk produces a survivor. If q≤θ choose s=ceil(αt). Stirling then bounds the symbolic weighted sum below by a polynomial factor times exp(t h(α)), with h binary entropy in natural units. Since 1/2<α<2/3, θ<1 and exp h(α)≥3/2^(2/3)>3/2, this base strictly exceeds (3/2)^q. If q>θ, choose s nearest p_q t, which is >αt for large t. The same argument gives a polynomial factor times [(1+3^q)/2^q]^t, with base strictly exceeding (3/2)^q. Choose ε smaller than this log-base gap, and absorb polynomial losses into an exponential. q=0 gives the count transfer and normalization. The bounded-Lipschitz argument above also compares the q-weighted laws.

## Exact leading supercritical coefficient and tilted CLT

For q>θ put r(q)=(1+3^q)/2^(q+1). Exponential tilting of the exact word sum gives
```
2^(-t) ∑_(x in A) G(x)^q ~ r(q)^t · P_(p_q)(B_∞),
```
where B_∞ is strict positive-prefix survival for the centered-at-α count walk on independent Bernoulli(p_q) bits. Its probability is strictly positive: the drift is positive, so a sufficiently high start makes a future crossing probability less than one by an exponential supermartingale, and a finite initial all-odd run gives that start with positive probability.

Under the q-weighted actual survivor law, log G centered by t(p_q log 3−log 2) and divided by (log 3)√(t p_q(1−p_q)) tends in distribution to N(0,1), uniformly in X. Under the symbolic tilt, first condition on the prefix event B_h at fixed h, apply the ordinary independent Bernoulli CLT to the remaining t−h bits, then send h to infinity. Indeed P(B_h∖B_t)≤P(B_h∖B_∞)→0 and P(B_∞)>0. The bounded-Lipschitz transfer then gives the actual law even after this affine scaling. This confidence statement is about the tilted endpoint of finite packets, not about independent continuation along a selected Collatz orbit.

Archive lenses: [literal Pascal leaf sections](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivate comparing words on the same integer cylinder; [chain-coarsened counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) distinguish the initial sampling carrier from any later regrouping; [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) motivates pricing the rare small-seed errors even after high-moment weighting.
