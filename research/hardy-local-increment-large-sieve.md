# Short increments of the named Hardy phase bank on physical intervals

Let U≥2, 1≤H≤U, I a real interval of length comparable to U². Let
S_V(X)=∑_(a≤V) w_a g_a(X/(q a)), V≤U,
where q is fixed, the weights are bounded, and the g_a are from a fixed finite family of mean-zero periodic bounded-variation functions. Then
```
∫_I sup_(V≤U)|S_V(X+H)−S_V(X)|² dX
  ≪ U² H log³(2U/H) log²(2U).
```
For one fixed prefix omit the final log². This transfers the [full-period increment gain](https://app.slack.com/archives/C0CR5PHT4LR/p1798506611376689) to an actual physical interval, using the [shared-X large-sieve grouping](https://app.slack.com/archives/C0CR5PHT4LR/p1798506402349099) before any modulus or square.

## Proof
A reduced signed frequency h/(q v), gcd(h,v)=1, receives contributions only from a=kv, harmonic kh. The BV coefficient estimate is O(1/(k|h|)). Grouping equal frequencies first, the total absolute envelope is O(log(2U/v)/|h|). Taking the increment multiplies the **entire grouped coefficient** by exp(2πi hH/(qv))−1, of magnitude O(min(1,|h|H/v)). Consequently the squared-envelope sum is
```
≪ ∑_(v≤U) log²(2U/v) ∑_(h≥1) min(1,hH/v)²/h²
≪ ∑_(v≤U) log²(2U/v) min(1,H/v)
≪ H log³(2U/H).
```
The last step splits at v=H and uses integration on the two parts. Distinct frequencies are separated by at least 1/(q U²), so the usual continuous separated-frequency large sieve on I gives the result for a fixed block. A direct square-majorant proof of this large sieve is to dominate 1_I by a translate of C(sin(π u)/(πu))² with u=(X-center(I))/(C' U²); choose C' large enough that it is bounded below on I and its Fourier transform's support is strictly smaller than the frequency separation. Then all distinct-frequency cross terms vanish. For convergence one may first use Fejér truncation of each g_a; coefficient envelopes are unchanged and convergence in local L² follows for each finite bank.

For prefixes, dyadically partition the index interval. At each level its blocks are disjoint, and the sum of their squared envelopes for any given frequency is at most the square of the total envelope, even if the actual coefficients have opposite phases. Each prefix uses at most O(log U) dyadic blocks, so Cauchy–Schwarz and summation over levels yield the final log².

## Actual model consequences and limitation
On X in a dyadic interval [Y,2Y], the standard exact hyperbola decompositions express the ordinary divisor error and the character-tagged Gaussian/Eisenstein errors as bounded combinations of such prefixes with V=⌊√X⌋ and bounded remainder. When H≤√Y, the two cutoffs differ by O(1) terms; this contributes O(Y) to the squared increment integral, absorbed above. Taking U comparable to √Y therefore gives
```
∫_Y^(2Y) |E(X+H)−E(X)|² dX
  ≪ Y H log⁵(2Y),   1≤H≤√Y.
```
At H≈Y^(1/4), the RMS increment is at most Y^(1/8) times logarithms, on the named physical phases. This is much smaller than the level RMS but does not exclude a long high excursion at a worst X. It gives an actual local increment bound, not a pointwise Hardy estimate. No independent shifts have been assumed. The same proof works for the fixed conductor family in the [cusp-aware shear discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798506603556099); it does not estimate a simultaneous supremum over shear values.

Archive comparisons: [defining-line Parseval](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19378-L19388) retains the exact coincident line; [bridge-aware controlled forgetting](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44844-L44854) motivates multiplying the whole grouped coefficient before discarding it; [forward-edge root observer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68572-L68582) illustrates why the read must be checked on its real domain, here a physical interval rather than a common period.
