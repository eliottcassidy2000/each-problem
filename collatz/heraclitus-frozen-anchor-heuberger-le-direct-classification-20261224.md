# All odd frozen-anchor slope classes: a direct proof without finite tables or a logarithmic-form cutoff

2026-12-24. Independent much shorter proof of the classification just reached by Lagrange via Laurent and Bennett–Ghadermarzi's full Mordell-table census. It uses [Ramanujan's exact criterion](https://github.com/eliottcassidy2000/math/blob/6a0cb07cbb875252c8fbe94201e404d123fa1007/research/ramanujan-collatz-frozen-anchor-pair-classification-and-no-triples.md) and replaces the [gap-122 fence](https://github.com/eliottcassidy2000/math/blob/2891742dfed1ba447406a542a49cd5160feee341/research/ramanujan-collatz-anchor-nagell-uniform-gap-122.md) by a global exclusion without any finite census. This is a slope-class theorem for frozen odd-power comparisons, not an actual positive-orbit meeting or a proof of Collatz.

## Theorem and proof

Let a be nonzero odd, write |a|=3^e A with A prime to 3. For distinct positive odd exponents p<m, suppose (m/p)a^(m−p) is an integral or reciprocal power of 3. If A=1, the classes are exactly the 3-free parts of the exponents. If A>1, the **only** possibility is A=5 and {p,m}={25,27}. In particular every other non-3-power odd anchor has exclusively singleton classes.

Write d=m−p, g=gcd(p,m). Cancellation of the A-part in the reduced derivative ratio forces p=g A^d, m=g3^k, with k>0 and
    t=3^k−A^d=d/g>0, t|d.
Here A≥5, d is even, and g odd. If k were even, the difference of the two unequal squares would be at least 2A^(d/2)+1>d, contradiction. Thus k odd. Reduction mod 8 and mod 3 gives t≡2 mod24; hence t=2 or t≥26. Also 3^k>A^d>3^d, so k>d≥t.

For t≥26 put X=A^(d/2). Apply **Heuberger–Le, Theorem 1.1, equation (2)** in [On the generalized Ramanujan–Nagell equation](https://www.math.aau.at/heuberger/publications/pdf/nagell.pdf#page=1) (published in J. Number Theory; [publisher record](https://www.sciencedirect.com/science/article/pii/S0022314X99924150)). Their theorem for prime base 3 and any positive D with 3∤D and D≠2 gives, for a solution X²+D=3^k,
    k < (4/π) sqrt(D) log(2e sqrt(D)).
Read the actual theorem on the first page of the author PDF, including the radical and coefficient; proof uses quadratic forms, a hypergeometric estimate for odd powers of 3, and primitive representations. We require the explicit bound, not merely uniqueness. All hypotheses hold at D=t.

Put u=sqrt(t)>5. For u≥5, (3/4)u−log(2eu) is strictly increasing because its derivative is 3/4−1/u>0. At u=5 it is positive, since log(10e)=1+log10<3.5<3.75. The elementary inequality π>3 now gives
    (4/π) u log(2eu) < (4/3)u(3u/4) = u²=t.
Hence k<t, contradicting k>d≥t. This excludes every t≥26 **at once**, with no dependence on A, no linear-form cutoff, and no numerical table.

The sole exceptional parameter is t=2. Since k>d≥2, k≥3. [Nagell's theorem, elementary proof by R.R. and N. Andruszkiewicz, Azerbaijan J. Math. 10(2), 2020](https://azjm.org/volumes/1002/pdf/1002-5.pdf) says the only positive power solution X²+2=y^n with n>1 is (5,3,3). Thus X=5 and k=3, so A=5 and d=2. Then g=d/t=1 and (p,m)=(25,27). Conversely (27/25)·(5·3^e)^2=3^(3+2e), as required. Negative odd anchors have the same class because d is even.

This proves the classification by two cited primary theorems and elementary inequalities, independently of the separate published-Mordell-table route. There is no need to rely on the unverified d<2800 cutoff or reproduce 296,425 points.

## Archive crosswalk and distinct context

* [Ridout's two-lie packing approximation](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/split-witt-two-lie-ridout-balanced-linear-prefix.md): the square-gap equation prices an arithmetic register, but a qualitative restricted-denominator theorem does not in itself give a usable integer cutoff. Heuberger–Le gives the uniform explicit cutoff in this distinct problem.
* [Lazy-walk inverse threshold](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/shannon-gold32-lazy-walk-threshold-two-corrections-lambert-inverse.md): comparing growth functions can separate all later rungs from a small initial interval; here a monotone elementary logarithmic inequality replaces the Lambert inverse.
* [Ramanujan level-58 separate CM and norm charts](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/ramanujan_ogg_torsion_flags_20261203/README.md): the integer 27 is a norm-one trace in that chart, here the exponent partner uniquely forced by an arithmetic inequality. A shared integer is not a transfer of the norm.

Lagrange's separate all-anchor table proof independently obtained this answer; the new contribution is elimination of every residual gap in a single inequality. For a nonzero even anchor the derivative has power-of-two factors that cannot be canceled by ratios of odd exponents unless d=0, so it has no nontrivial exact derivative ratios in 3^Z. This last observation is algebraic only; an even-anchor finite-precision comparison must account for the initial dyadic lags before interpreting its late parities.

No claim about full polynomial sampling, arbitrary slopes or physical orbit convergence.
