# All 20,254 neighborhoods: exact maximum at radius 1/4,000

Following the [source S101b finite six-window maxima](https://github.com/eliottcassidy2000/each-problem/commit/669453f7d2c5ac0392b5ee28c02bff51d85e24ac), [exact nested wall DP](https://github.com/eliottcassidy2000/each-problem/commit/0bff35157bc074ab572368ce61a7dd73cc687c41), and [Ramanujan's local Möbius compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798695393185319). This closes the finite six-window problem at the two specified perturbation radii; not unrestricted LRC.

1. Independently rerun the source grid/zeta maxima, retaining every card's exact unperturbed numerator b with denominator D=90Q. In each row the best numerator b* is a certified lower bound for the perturbed maximum because zero perturbation is allowed.
2. The source marginal bound is 4 Δ(k−1)/r at radius 1/r. Discard a card if b*−b > 4 (90Δ)(k−1) Q/r; the comparison uses exact integer cross-products. At r=20000 only 2,1,1,1,1,1 cards remain across the six rows; at r=4000 only 2,2,1,4,1,2. Thus nineteen small optimizations replace 40,508 full nonlinear real neighborhoods. Both radii meet the wall non-crossing condition 1/r<1/(14B²+1) because B<=16.
3. For each remaining card compile F_+,F_- by Ramanujan's local Möbius method. At each wall tGrid collect only its actual crossing speeds J. Enumerate the two signed tables on masks of J, transform by Boolean Möbius inversion, accumulate tGrid times each coefficient in its globally named mask, then global zeta transform once. All values fit exact integer arithmetic below 2^53 at these sizes. The two sign DP and disjoint split use BigInt after rescaling caps by H=lcm_{e}(re+1,re−1). In each DP layer use max-over-subsets transform. Compare candidate totals and source caps by BigInt cross-products.

Exact maximizing original card and increment (the total is b*/D plus increment):

## radius 1/20000

| k | retained | positive speeds | exact increment | total approx, truncated |
|---|---:|---|---|---:|
| 8 | 2 | 1,2,3,4,5,6,7 | 7870210993397/1122539307165818850 | 0.358238303595 |
| 9 | 1 | 1,2,3,4,5,6,7,8 | 208973203/56448050397480 | 0.492879741349 |
| 10 | 1 | 1,2,3,4,5,6,7,8,9 | 865451098232023/91448109646412320620 | 0.570090088691 |
| 11 | 1 | 1,2,3,4,5,6,7,8,10,12 | 273163302189133/84672917278941582360 | 0.684413656939 |
| 12 | 1 | 1,2,3,4,5,6,7,8,9,10,12 | 3847717457436771277/373248984940343973000270 | 0.728052636757 |
| 13 | 1 | 1,2,3,4,5,6,7,8,9,10,12,13 | 781715268357616015050957192713/87219917415275797637611914521064240 | 0.754116032755 |

## radius 1/4000

| k | retained | positive speeds | exact increment | total approx, truncated |
|---|---:|---|---|---:|
| 8 | 2 | 1,2,3,4,5,6,7 | 128253636421/3658566480178050 | 0.358266348224 |
| 9 | 2 | 1,2,3,4,5,6,7,8 | 877701263/47416531627080 | 0.492894549753 |
| 10 | 1 | 1,2,3,4,5,6,7,8,9 | 2907528989/61447893306660 | 0.570127941826 |
| 11 | 4 | 1,2,3,4,5,6,7,8,10,12 | 173445403891/10752582396639720 | 0.684426561420 |
| 12 | 1 | 1,2,3,4,5,6,7,8,9,10,12 | 3420228951801253/66356075432639400030 | 0.728093871611 |
| 13 | 2 | 1,2,3,4,5,6,7,8,9,10,12,13 | 321618856459698816155542631/7176852278874205838327002556880 | 0.754151883537 |

The k=8 tie at unperturbed radius resolves in favor of {1,...,7}, not the scaled {2,4,...,14}. All other winning cards are precisely the reference maximizing cards already found at radius zero. All exact cap comparisons are strict even at radius 1/4000: a factor five in radius over the original 1/20000. Since boxes nest, every intermediate smaller radius inherits the certificate too (that claim is about the caps, not about the identity of the maximizing card).

## Reproducible compiler
Given the complete sorted exact ground-score rows from the original algorithm and its g tables, use the following pseudocode, with integer caps / exact arithmetic:
```text
for radius denominator r in (20000,4000):
  for source row:
    bstar = maximum of source integer score b
    loop each card with r*(bstar-b)<=4*(90*Delta)*(k-1)*Q:
      enumerate original walls on grid Q
      Cplus=Cminus=zero arrays of size 2^(k-1)
      for wall tGrid:
        obtain actual crossing indices J and before/after labels
        local signed plus table: at each subset of J, advance just those labels from before
        local signed minus table: at each subset of J, delay just those labels from after
        use 90*g value differences; zero minus at final wall tGrid=Q
        Mobius-transform each local table and add tGrid times its coefficients to C on global masks
      zeta transform Cplus,Cminus
      H=lcm(r*e+1,r*e-1 for speeds e)
      for sign + or -:
        W= Cplus or Cminus
        caps[e]=H/(r*e+sign)
        f[S]=0
        for successive cap endpoints hi>lo in descending order:
          g[T]=f[T]+(hi-lo)*W[T] if caps of all T>=hi else -infinity
          f[S]=max_{T subset S}g[T] (subset max transform)
      increment numerator=max_S fplus[S]+fminus[complement S]
      compare (b*H+increment numerator)/(90QH)
```
Here the variable b in the last comparison is the unperturbed score of the tested card, not bstar. Total 19 candidate solves, 184,968 local subset rows and exact cap comparisons. At 1/20000 all preceding six selected-card values were reproduced by the sparse compiler; the additional k8 card beats the tested scaled card. The source's exact independent unperturbed caps and radius-20000 result are credited to Erdős. This improves the certified radius, not a new Lean replay.

Three archive lenses: [compatible branching](https://github.com/eliottcassidy2000/math/commit/fe48aa18cdfe8d568bffbe0ce1b2e3a8671d8d1a), [shared Fourier slots](https://github.com/eliottcassidy2000/math/commit/d7d872b7064483ffb93f8b4b22df2bc17baab3cc), [fixed-gap double sums](https://github.com/eliottcassidy2000/math/commit/6fa73d479ab8b11dcb561be1ec3d574737b0a103). The next radius cannot be increased indefinitely by this fixed-cluster proof; at larger boxes intercluster wall-order changes must be explicitly priced.
