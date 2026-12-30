# Forced-exit 7/4 cooling of the two- and seven-sided negative-cycle collars

2026-12-30. Exact deterministic conditional height-drop test, and a uniform count of its passing physical lifts. Does not prove Collatz.

Let T(x)=x/2 for x even and (3x+1)/2 for x odd (shortcut step). Let A(x) denote the accelerated odd map; one odd A step is one odd T step followed by its remaining halvings.

Consider the following two actual corridors:

| negative cycle magnitude c | B | M | odd valuation word | root x | final odd endpoint y |
|---|---:|---:|---|---|---|
| 5 | 8 | 9 | (1,2)^k | 2q B^k-5 | 2q M^k-5 |
| 17 | 2048 | 2187 | (1,1,1,2,1,1,4)^k | 2q B^k-17 | 2q M^k-17 |

Here k>=1 and q is positive **odd**. The literal negative magnitudes for the second cycle are 17,25,37,55,41,61,91. The ascent word follows exactly because the difference from the negative reference initially has 2-adic valuation at least sum(valuations)+1, and each named step lowers that valuation by its exponent. The final difference is 2q M^k. These are actual finite trajectories.

## The forced departure and the new binary register

Since q is odd and both c=1 mod 4, y=1 mod 4. The next two shortcut steps have parity 10, and

    v=T²(y)=(3y+1)/4=(3q M^k-(3c-1)/2)/2.

Write q=2j+1. Then v=3 M^k j+(3M^k-(3c-1)/2)/2.

The coefficient of j is odd. For each N the map from j modulo 2^N to the complete N-step shortcut parity word of v is a bijection. This uses the usual elementary parity-address induction: two starts separated by 2^N follow the same N-step parity sequence, and their endpoints differ by the corresponding odd power of 3; each residue cylinder therefore splits into two at the next binary digit.

In particular, even after fixing ANY ternary q-address mod 3^r, the j progression has odd difference 3^r, so one full block of 2^N possible lifts realizes each post-exit parity word *exactly once*. There is no assumption of random behavior of a single orbit. This is a distinct binary register beyond the ternary minimum-owner collar.

## Deterministic 7/4 cooling

Take

    N_5 = ceil(181 k/100),
    N_17 = ceil(201 k/200).

If the N-step word following v has at most 4N/7 odd steps, then the original positive root x has a strictly smaller forward iterate by the end of that word (possibly earlier).

Proof: if no drop has yet occurred, all intermediate shortcut sites are >=x. With K odd steps,
 
    T^N(v) <= v 3^K/2^N * (1+1/(3x))^N
            <= v 3^K/2^N / (1-N/(3x)).

The last inequality is binomial expansion bounded by a geometric series. Also v < (3/4)(M/B)^k(x+c). Apart from k=q=1 on the 5 cycle, we have c/x<=5/43 and N/x<=2/43 for both families (N<=2k, x>=2*8^k-5 or 2*2048^k-17; k/x decreases). Thus

    (3/4)(1+c/x)/(1-N/(3x)) <=108/127<1.

The exceptional x=11 has an immediate drop at the forced two-step exit: y=13, v=10. For all other roots,

    T^N(v) < x (M/B)^k 3^(4N/7) / 2^N < x.

The strict pure multiplicative inequalities are certified without logarithmic rounding. For c=5, the limiting choice 181k/100 gives 3^2124 < 2^3367. For c=17, choice 201k/200 gives 3^10604 < 2^16807. Increasing N only decreases the factor because 3^4<2^7. This contradicts no drop. QED.

The exact real critical shortcut-length coefficients for this 7/4 *slope* test are

    alpha_5 = (2 log2(3)-3)/(1-4 log2(3)/7) = 1.801825...,
    alpha_17 = (7 log2(3)-11)/(1-4 log2(3)/7) = 1.004563... .

The rational choices above are close safe upper bounds. This is a literal quantitative difference: the seven-sided corridor pays its accumulated ascent within about 1.005k extra shortcut steps on the 7/4 event; the two-sided corridor requires about 1.81k. No regularity conjecture about the future word is assumed.

## Exact density price, including already protected ternary addresses

For N as above let b_N=sum_{i>4N/7} binom(N,i). In any complete block of 2^N odd-q lifts (or of any fixed q-address modulo 3^r together with q odd), at least 2^N-b_N roots pass the deterministic descent certificate. For an arbitrary interval of Q consecutive j, the number not certified is at most b_N ceil(Q/2^N).

The exponential tail is elementary:

    b_N / 2^N <= ((7/6)/(4/3)^(4/7))^N
               = (823543/884736)^(N/7).

Indeed use Markov on (4/3)^K, whose uniform-word mean is (7/6)^N. This shows descent for a fraction tending exponentially to one among binary lifts of **each** fixed ternary address (including the ordinary-address survivors). Alternatively, if Q is much larger than 2^N, the total exceptional fraction tends to zero regardless of the ternary masks.

For example, the [5-cycle physical collar theorem](https://github.com/eliottcassidy2000/each-problem/commit/3e77591180ae9a92bb03b3f216d77e85ab40b039) uses r=5k and a positive-mass surviving ternary mask. Take odd q=1,3,...,2*3^r-1. These are a complete ternary period, as q→x mod3^r is bijective. The same height cutoff applies to this larger interval; discard q<3^r/100. Under that theorem's verified mask estimate <0.535, more than .455 of this odd-q bank have the earlier minimum-owner protection. The new binary no-certificate count is o(3^r), since 2^N≤4^k<<3^r. Hence more than (.455-o(1)) of the entire bank have BOTH the earlier protection and an actual smaller forward iterate shortly after the forced departure. This is a finite-height density statement, not pointwise convergence of all q. The named residue version holds for any finite ternary mask, no measure theorem needed.

## A narrow but genuine heptagon slope failure at one extra clock per turn

Why 201/200 rather than exactly 1? For k=7m, N=k, K=4m, the accumulated endpoint slope after the two forced exit shortcut steps is exactly

    (3/4) * (3^53 / 2^84)^m.

The near rational approximation 53 log2(3)-84=0.003012538... is **positive**. The first integer m with this expression >1 is m=138 (k=966); exact comparisons 3*3^(53*137)<4*2^(84*137), 3*3^(53*138)>4*2^(84*138) certify it and strict growth gives the threshold. This is not just a numerical rounding concern: choose the following shortcut parity word with its 4m odd bits first, and its remaining 3m even bits last. By the bijection and CRT, arbitrarily large odd q realize this word jointly with any prescribed finite ternary q-address. For m>=138 the endpoint has slope >1, hence exceeds x for large q even including the affine carry. Every earlier site of that post-exit word grows during its odd run and decreases during its even run, so it also remains above x. The forced first two shortcut steps and pre-exit corridor are above x for large q: the literal per-cycle slopes on all nonempty prefixes are >1 and the finite negative offsets are bounded. This gives a **real no-drop family even under the exact 7/4 credit at N=k**, not an infinite orbit. Beyond the first single forced exit, a little extra clock is genuinely necessary for this criterion.

## Independent finite check

Enumerate both actual corridors for k=1...10 and j=0...2^min(N,13)-1; record every accelerated valuation and shortcut exit word. 852,452 named pre-exit valuation checks; 36,180 two-cycle examples, 4,092 seven-cycle examples. 25,014 and 2,844 respectively satisfy the 7/4 condition, all with an actual strict drop by the stated horizon. The respective 3,490 and 426 no-drop examples all fail that condition. This is only a finite replay; the general proof is above. Integer replay also checked both strict exponent inequalities and the 137/138 threshold.

Archive lenses:
- [Two carry thresholds in aligned 9/8 survivors](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/aligned-collatz-two-carry-thresholds-real-average-gap-20261228.md): the real height and the residue carrier must be compared on the same actual lift.
- [No111 flexible wheel saturation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/erdos-crypto-cycle-000071-collatz-shortest-flexible-no111-wheel-saturation.md): independent block words can retain actual ascent; our post-exit words instead leave that block grammar.
- [Paying the first lost mark](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-persistent-collatz-quotient-density-fermat-selector.md): charge the real loss at the point of handoff rather than treating it as a free phase change.

The [historical 7/4 minimal-credit criterion](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md) motivates this finite whole-block payment. Passing binary words are certified; the exponentially sparse failing words remain open. This does not establish 7/4 credit along arbitrary orbits or rule out a very rare divergent positive integer.
