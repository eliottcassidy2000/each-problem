# Erdős #142: sharp normalization and a population bound for the critical ranked-span deficit

The [bounded additive-square-free construction](https://github.com/eliottcassidy2000/each-problem/blob/079f9e02172ff865cba0707ed0917236f22be9ec/erdos-142/bounded-ranked-gap-slope-mixed-radix-additive-square-free.md) makes the limiting ranked-span speed finite. This note strengthens the computable lower bound by a dilation identity, constructs a stationary optimizer at the actual critical mean, and measures how far finite ranks lag behind that mean. These are results about the ranked-gap mechanism, **not** the [signed power-error limits](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), nor the soft-gluing estimate in [issue 16](https://github.com/0thernes/erdos-142-frontier-dossier/issues/16).

Write L_n for the minimum span of a nondecreasing integer list with n gaps and with no exact progression at three equally spaced indices; set L_0=0. Equivalently the nonnegative integer gap sequence has no two adjacent equal-length blocks with the same sum. Put sigma=sup L_n/n=lim L_n/n and B_n=sigma n−L_n. The earlier [affine-strip theorem](https://github.com/eliottcassidy2000/each-problem/commit/e29eec35b54ec7ab742fdea7b1e64b0236717b46) bounds horizontal occupancy after subtracting an affine function. Here it is applied to an optimum stationary process, not to an arbitrarily chosen rational slope.

## 1. Divisible-rank improvement

For m,n>=1,
    
    L_(mn) ≥ m L_n + L_m.

Take the subsequence at ranks 0,n,2n,...,mn of a literal optimum for L_(mn). Its m successive differences are at least L_n. Subtract j L_n at position j of that subsequence. The list is still nondecreasing and an equally spaced midpoint equality is unaffected by the affine subtraction, so the leftover span is at least L_m. This uses the nonnegative convention: subtracting L_n, not L_n−1, is permitted. Divide by m and let m→∞ to get B_n≥sigma for every n. Consequently

    sigma = sup_(n≥2) L_n/(n−1) ≥ 73/61,

using the [exact rank-62 certificate](https://github.com/eliottcassidy2000/each-problem/commit/931b7f5991f759e71c8c6a92b297e45e895e25d0). The equality of suprema follows because the quotient tends to sigma, and the inequalities just proved give the upper bound. Previously reading L_62/62 alone gave 73/62.

## 2. A stationary optimum at exactly sigma

For each N choose an optimal word of N gaps, pad it with zeros outside the chosen interval, and translate by a uniformly chosen index inside the word. At each fixed coordinate the expected gap is at most L_N/N≤sigma, and the probability of seeing a padded boundary in a fixed window tends to zero. Along some subsequence the finite-dimensional cylinder laws converge to a probability law on nonnegative integer gap sequences: coordinate tails are uniformly bounded by Markov, so each fixed finite window is tight, and a diagonal extraction gives mutually consistent marginals. One-step translation changes the root average by at most 2/N on bounded cylinder tests, hence the limit is stationary. A forbidden additive square is a finite cylinder event after truncating all coordinates in its window; every such event has limit zero. There are countably many forbidden positions, widths and finite truncations, so almost every limit word is valid at all scales.

Bounded truncation of a coordinate gives E gap≤sigma, while stationarity and the lower bound L_n for any n-window give E gap≥L_n/n for every n. Thus this process has the critical mean exactly. In fact an ergodic optimizer exists: each ergodic component is supported on the same invariant valid set, has mean at least sigma by the same inequality, and the component means average to sigma.

## 3. Scarcity of ranks with small critical deficit

Let X_j be partial sums from a fixed origin under the stationary optimizer, and D_j=X_j−sigma j. Then E D_j=0 and D_j≥−B_j. For any b≥0 and any u>1, if B_j≤b then

    Pr(−b≤D_j≤u b) ≥ 1−1/u.

For b>0, E(D_j)_+ = E(−D_j)_+≤b and Markov applies. For b=0, D_j is identically zero at any such rank. On each valid realization, any half-open interval of width 1/2 in the residual coordinate can contain at most r_3(N) of the first N indices: three equally spaced indices in that band would give an integer second difference strictly between −1 and 1 and hence zero. A closed interval of width W is covered by at most floor(2W)+1 such half-open bands. Therefore

    #{1≤j≤N : B_j≤b}
       ≤ [u/(u−1)] · [ floor(2(1+u)b)+1 ] · r_3(N).

With u=1+sqrt(2), the right side is at most [(6+4sqrt(2))b+1+1/sqrt(2)]r_3(N). In particular B_j escapes every fixed bound in natural density, and B_j is at least a constant times N/r_3(N) at any specified positive lower quantile, with the constant proportional to that quantile up to an additive O(1). This uses r_3(N)/N→0, not a guess at its asymptotic. More directly, the random residual of a uniformly sampled rank j≤N has no atom-band with more than r_3(N)/N mass per half-unit, regardless of the stationary optimizer chosen. This rules out a tight centered displacement even after averaging over ranks, although it supplies neither a pointwise divergence theorem for B_j nor a signed square/cube mean for the actual interval maximum.

Archive mechanisms kept distinct: [S329's activation versus regeneration](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session329_activation_and_regeneration_20261114/README.md), [S330's hidden composition detection depth](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session330_hidden_composition_20261114/README.md), and [S331's first-interior-port correction](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/README.md). Here existence of bounded-speed words, stationarity at the actual critical speed, and population control of finite-rank residuals are three separate assertions. No inference about Gibbs crossing cost or a leading constant for r_3 is made.
