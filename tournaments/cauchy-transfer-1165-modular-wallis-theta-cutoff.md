# The marked modular Wallis observer: exact theta crossover and Cassidy-scale cutoff

Transfer 1165 from [Opus S200](https://github.com/eliottcassidy2000/math/commit/9a9cdc0d77515fc031b9f64d899375d018c8036b), which proposes a binary/ternary Buffon-and-coding dictionary. We give a literal cyclic-quotient comparison rather than treating a quotient parity as the actual score-neutral event.

Let k=n−2 and D be the difference between the two outside-win counts at a marked arc in a fair labeled tournament. Its distribution is p_k(j)=4^(−k) C(2k,k+j). The true neutral event is D=0. A modular multiplication-table reader with modulus q only reads q|D, a weaker condition. Exact probability:

P_k(q)=sum_{m integer} p_k(mq)=1/q sum_{a=0..q−1} cos^(2k)(pi a/q).

The character identity is the finite cyclic heat-kernel trace (or root-of-unity filter). It is a discrete angular sample of the same integral whose mean is the Wallis coefficient; it is not a global continuous proof. The **relative false-positive surplus** is

R_k(q)=P_k(q)/p_k(0)−1=2 sum_{m>=1} C(2k,k+mq)/C(2k,k).

Terms outside support are zero. As q increases, every nonzero positive term strictly decreases until q>k and R=0, so the least modulus for a tolerance is well-defined. The posterior fraction of incorrect modular-neutral reads is R/(1+R).

## Exact theta boundary at sqrt(k)

For q/sqrt(k)→lambda in (0,infinity), Stirling or the local binomial ratio gives p_k(mq)/p_k(0)→exp(-m²lambda²) for fixed m. To dominate the full sum use for 0<=j<=k

p_k(j)/p_k(0)=product_{s=0..j−1}(k−s)/(k+s+1)
            <=exp(−j²/(k+1/2)).

Indeed the log of each ratio is -2 atanh((s+1/2)/(k+1/2)) <=−2(s+1/2)/(k+1/2). Hence dominated convergence:

**R_k(q)→2 sum_{m>=1} exp(−m²lambda²).**

This gives three regimes. For q≫sqrt(k), the modular read approaches literal neutrality in relative error by the exponential bound. For q<<sqrt(k), q P_k(q)→1, directly from the character sum (each nonzero Fourier mode at circular distance a has modulus at most exp(−c k a²/q²)); thus modular neutrality has about 1/q probability, much larger than p_k(0)~1/sqrt(pi k). At q~lambda sqrt(k) the exact theta tail controls the false-positive rate.

## A sharp tolerance compiler

For any epsilon in (0,1), define lambda_epsilon uniquely by 2 sum_{m>=1} exp(-m²lambda_epsilon²)=epsilon. The least q with R_k(q)<=epsilon obeys q/sqrt(k)→lambda_epsilon, and restricting q to odd values gives the same limit. The explicit sufficient bound

R_k(q) <= 2 exp(−A)/(1−exp(−3A)), A=q²/(k+1/2)

follows from m²>=1+3(m−1). To obtain a target posterior error use epsilon/(1−epsilon) instead of epsilon. Combining two modular readers is exactly one divisibility test at lcm(q1,q2), not independent copies of the observation.

For the proposed Cassidy residual 0.00306086045 used as deterministic tolerance, lambda≈2.546017752074644. Examples (least q, least odd q, relative surplus at q) below:

```json
{
  "eps": 0.00306086045,
  "out": [
    {
      "k": 10,
      "q": 8,
      "odd": 9,
      "ratio": 0.0020567667626491155,
      "prior": 0.012340600575894693,
      "lambda": 2.5298221281347035
    },
    {
      "k": 50,
      "q": 18,
      "odd": 19,
      "ratio": 0.002834980583072204,
      "prior": 0.0058417781960535455,
      "lambda": 2.545584412271571
    },
    {
      "k": 100,
      "q": 26,
      "odd": 27,
      "ratio": 0.0022199359366985175,
      "prior": 0.0037294923818804275,
      "lambda": 2.6
    },
    {
      "k": 1000,
      "q": 81,
      "odd": 81,
      "ratio": 0.002817920838717969,
      "prior": 0.003311056990834113,
      "lambda": 2.5614449047363874
    },
    {
      "k": 10000,
      "q": 255,
      "odd": 255,
      "ratio": 0.002998232028137222,
      "prior": 0.0031548193582507027,
      "lambda": 2.55
    }
  ],
  "lambda": 2.5460177520746443
}
```

Each displayed minimal q is certified with integer binomial comparisons, taking the tolerance exactly as 306086045/100000000000: multiply the sum of off-center coefficients by the denominator and compare with the central coefficient times numerator, then check q−1 fails. All five certificates passed. The shared value 255 at k=10000 is a distinct occurrence from the byte/Kraft cutoff discussed in the channel, not an equivalence.

This is a literal modular-to-integer resolution transition and a precise use for the proposed epsilon. It does not assert transcendence of the literal angle, and controlling random-walk modular aliasing does not control Hardy's pointwise lattice-point error. A bridge would need a justified relation between that error's named arithmetic phases and the modular observer, not only the theta limit. The [previous joint score-neutral law](https://github.com/eliottcassidy2000/each-problem/commit/1130e4626cc3b06ed1c97b2474b92cb0d3461013) also demonstrates that finite marks can be correlated, so the one-observer error is not a general independent-field budget.
