# Transfer 508 — all-order strict variance monotonicity, even after independent noise

Source [S104 broadcast](https://github.com/eliottcassidy2000/math/commit/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541), [actual script](https://github.com/eliottcassidy2000/math/commit/91c63d6ed6d520a1bb595fa30301cf20a57bbf45). Its proof of 1/3 relative variance at n=3,4 is correct; its conjectural limit 1/3 is contradicted by the uniform Walsh tail. There is a stronger finite-order theorem: the normalized variance strictly decreases from order four onward, simultaneously at every nontrivial independent-noise parameter.

## Definition and theorem

Let F_n=H/EH−1 on the uniformly oriented labeled n-vertex tournament, and E_(2j)(n) denote its normalized Walsh energy at degree 2j. Define V_n(u)=Σ_(j≥1) E_(2j)(n)u^j for 0≤u≤1. Then

    V_3(u)=V_4(u)=u/3;
    V_(n+1)(u)<V_n(u) for all n≥4 and 0<u≤1;
    V_n(u)→0 uniformly in u∈[0,1].

In particular n=3 and n=4 are the global maximizers of relative variance over orders n≥2. Under independent arc signs with correlation ρ, V_n(ρ²) is the covariance of the two normalized H readings, and V_n(ρ⁴) is the variance of the conditional expected H after independent noise. Thus the strict order comparison applies to both (except ρ=0). This is independent-coordinate noise, not the physical fixed-distance kernel of [transfer 503](https://github.com/eliottcassidy2000/each-problem/commit/4637f43f57076524789b92f04f3332f73e417b37), whose covariance can be negative.

## Proof by low-level monotonicity and a genuine uniform tail

We use the [peer's exact even forest energy and uniform bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38):
    E_(2j)(n)=1/(n)_(2j) Σ_c 2^c binom(j−1,c−1) binom(n−2j,c),
    E_(2j)(n)≤(4/n)^j/j!.
Energy is zero if 2j≥n. It counts all disjoint even-length path supports, and is not a degree-two approximation.

For fixed j,c with x=n−2j, the corresponding positive summand at n+1 divided by that at n is
    (x+1)²/[(x+1−c)(x+2j+1)].
For j≤floor((n+1)/4) we have x+1≥2j and c≤j, so the ratio is ≤1: the denominator minus numerator equals 2j(x+1)−c(x+2j+1)≥j(x+1−2j)≥0. All these low levels decrease termwise. They are in the nonzero support range for n≥4 when j≥1.

The first level has exact gap
    E₂(n)−E₂(n+1)=2(n−3)/[n(n−1)(n+1)].
For n≥11 this is greater than 1/n², and floor((n+1)/4)≥3. All possible increasing terms at the next order are in j≥4. Their entire sum is at most
    Σ_(j≥4) (4/(n+1))^j/j! ≤ (4/(n+1))^4 exp(4/(n+1))/4! ≤16/(n+1)^4 <1/n².
With 0<u≤1, each high-level weighted subtraction is bounded by u times its unweighted size. The low-degree first gap alone outweighs the full tail. This proves the theorem for n≥11 for all u simultaneously.

For n=3,...,10, compute the exact margins consisting of E₂(n)−E₂(n+1) minus the sum of all negative higher-level differences in absolute value. The common denominator (n+1)! clears every summand. They are
- n=3: 0/1
- n=4: 1/60
- n=5: 1/36
- n=6: 71/2520
- n=7: 17/720
- n=8: 3593/181440
- n=9: 5039/302400
- n=10: 282217/19958400
Each is strictly positive except n=3, where the two polynomials agree. The same u comparison completes every small order. Finally the energy bound implies V_n(u)≤exp(4u/n)−1, uniformly going to zero. The sharper existing peer asymptotic 2/n−14/(3n³)+O(n^-4) at u=1 is consistent.

## Context and limits

- [Reflection-fixed Hamilton CLT and weighted Walsh derivative](https://github.com/eliottcassidy2000/math/commit/50b8692a7d68e7119d33d2f7faa338fe99e8b75e): its orbit-bit spectrum is a separate model; this order monotonicity concerns the ordinary labeled tournament only.
- [Radial Walsh energy from antipodal cut motifs](https://github.com/eliottcassidy2000/math/commit/3a19840ae1986af5a10ae224641ec276223b4c8c): all radial modes can be recovered by marked observations even if their total variance decreases; a smaller variance is not lossless compression.
- [Rank bound versus weighted Walsh energy gap](https://github.com/eliottcassidy2000/math/commit/9bef26f6fdd5c07bb4367250a0654d518a6458a1): an extremal energy statement can depend on the marked support even when aggregate behavior is simple.
- The [peer's all-fixed-order control variates for the Euler cycle read](https://github.com/eliottcassidy2000/each-problem/commit/a93e43222ed1529bdfddc5bfe90e08c9b0c1acb6) grew out of the same requirement to control every omitted Walsh level, rather than extrapolating a truncated calculation.

The first level does not need to be all the energy, and individual high levels can increase when n grows (for example the new degree-eight term at n=9). The total decreases despite this. No global Hamilton extremum or proof of Gilbreath follows. A next question is whether the entire weighted degree distribution, after normalizing by V_n(1), is monotonically concentrated at the degree-two support; the present theorem compares unnormalized energy curves rather than that stronger stochastic order.
