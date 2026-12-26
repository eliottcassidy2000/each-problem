# Collatz: a phase budget for many unrelated carrier scales

For the positive-integer shortcut map let n_t be a hypothetical divergent ordinary orbit. Let g_1(t),...,g_r(t) be **any finite list** of positive scales; their mutual ratios need not have limits. Suppose each has sublinear logarithmic total variation:
```
sum_(t<T) |log g_i(t+1)-log g_i(t)| = o(T).
```
If J is a set of checkpoints of lower density d>0, and the choice of carrier i(t)∈{1,...,r} is made adaptively, then
```
limsup_(t∈J) || log_3(n_t/g_(i(t))(t)) ||_(R/Z) >= d/(2r).
```
In particular bounded-length native macros (maximum L, hence d>=1/L) need error at least 1/(2rL) infinitely often on the phase circle. A finite collection of monotone subexponential positive scales is excluded, even if no two such scales have a common normalization. This is not a convergence proof nor a construction in the allowed complement.

## One Fourier inequality

Set θ=log_3 2, φ_(i,t)=log_3(n_t/g_i(t)) mod 1. Stepwise,
`φ_(i,t+1)−φ_(i,t) ≡ −θ+η_(i,t)`, where
```
η_(i,t) = 1[n_t odd]·log_3(1+1/(3n_t))
          − log_3(g_i(t+1)/g_i(t)).
```
Since n_t→∞, the first summand tends to zero; no mantissa convergence or entropy theorem is required. For a nonzero integer h and ω=exp(−2πihθ), write z_t=exp(2πihφ_(i,t)). The recurrence gives |z_(t+1)−ω z_t|≤2π|h||η_(i,t)|. Summing and separating the endpoints yields, for every finite consecutive interval I of native times,
```
|sum_(t∈I) z_t| ≤ [2 + 2π|h| sum_(t∈I)|η_(i,t)|] / |1−ω|.
```
The denominator is nonzero by unique factorization. Therefore each carrier's phase is equidistributed at native times. The same proof works along any sequence of expanding intervals on which the mean variation tends to zero and whose left endpoints tend to infinity. It also shows that allowing rare abrupt resets is harmless if their cumulative variation is still sublinear.

The upper density of times at which ANY carrier has circle error ≤ε is at most 2rε for ε<1/2 by a union bound, even when the selection tracks the orbit. For ε<d/(2r) this cannot cover all but finitely many checkpoints, proving the stated bound. More generally, if allowed phases for carrier i are in a closed set K_i, then the upper density of checkpoints coded with asymptotically vanishing errors is at most sum_i Haar(K_i). In particular every finite list of closed null phase sets is impossible at positive-density checkpoints.

## Local variation tariff without recurrent states

Fix r,L and ε<1/(2rL). A putative coding accurate within ε at every sufficiently late checkpoint, with gaps <=L, forces
```
sum_i sum_(t∈I)|log g_i(t+1)−log g_i(t)| >= c_(r,L,ε) |I|
```
on every sufficiently late and sufficiently long interval I. Proof: choose a fixed trigonometric polynomial majorizing the ε-arc indicator with integral strictly below 1/(rL), using a continuous slightly wider majorizer and uniform trigonometric approximation. Sum it over all i and use the Fourier inequality at its finitely many nonzero frequencies. Boundary errors are O(1); the odd-step error contribution is o(|I|) uniformly for late intervals. But the checkpoint count is at least |I|/L−O(1), forcing the claimed variation. This generalizes the finite recurrent-cycle tariff by removing a common scale and a finite control graph. A viable proposal would need superlinear chart complexity, a positive-width phase register, a genuinely variable carrier with linear logarithmic variation, or checkpoint gaps with density zero (depending on which assumptions the design chooses to retain).

### Archive connections
- [Rapidity and failed drift coordinates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8080-L8088): a new coordinate need not linearize drift. Here the sum of absolute increments makes that fit test explicit for multiple coordinates.
- [Near/far moment split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23120-L23132): controlling accumulated error rather than every individual step preserves the equidistribution conclusion despite rare large jumps.
- [Sum/product/fraction face cycle](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55900-L55908): multiplicative chart changes become additive displacement, while the quotient-circle coordinate identifies which scalar encodings discard essential phase.
