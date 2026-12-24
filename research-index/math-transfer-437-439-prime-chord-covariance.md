# Math archive transfer 437–439: the prime-gap chord model has an exact mod-three covariance sign

Pinned entries in the [session manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv):
- 437, [KPS S116k: chord factorization](https://github.com/eliottcassidy2000/math/commit/d0fca4b6243d5f511c65742325078187e218d53e).
- 438, [KPS S116k2: mean and Euler products](https://github.com/eliottcassidy2000/math/commit/f4d651da7c2d28b46952d4bb8a9c9be4a59fdbb6).
- 439, [KPS S116k3: finite prime-gap experiments](https://github.com/eliottcassidy2000/math/commit/33be08c15c095050cba1b5268bd27216b8b8928e).

The exact object is C(n)=prod_{p odd, p|n}(1+a_p), a_p=1/(p−2), the relative pair singular factor at separation 2n. An average over *integer separation parameters* is not a gap-index average. The prime-pair asymptotic is conjectural, the finite experiments are not a proof, and neither implies a claim about literal consecutive prime gaps without a separate adjacency estimate. The general background is [Kowalski, Averages of Euler products](https://people.math.ethz.ch/~kowalski/singular-series-distribution.pdf).

## Exact covariance

For any fixed integer h≥1 and uniformly sampled n in [1,N], the limiting mean is

    μ = prod_{p>2}(1+a_p/p) = prod_{p>2}(1−1/(p−1)²)^−1

and the limiting two-point product mean is

    M(h) = prod_{p>2} (1+2a_p/p+1_{p|h} a_p²/p).

In particular Cov(C(n),C(n+h)) tends to a strictly positive number iff 3|h, and a strictly negative number otherwise. This is a statement about C on the integer line, not fluctuations of prime gaps by rank.

For a finite prime cutoff, CRT gives the displayed formulas: each p sees two distinct divisibility classes unless p|h, when the two indicators coincide. To pass to all primes, expand C(n)^2=Σ_{d|n}b(d) where b is supported on odd squarefree d and b(p)=2a_p+a_p²≥0. The sum Σ b(d)/d converges. For C_P retaining primes through P,
    (C−C_P)²≤ C²−C_P².
The latter's integer mean uniformly in N is at most Σ b(d)/d over d with some prime >P, since multiples of d have count ≤N/d. For n+h the bound acquires at most a factor 1+h/N. Cauchy–Schwarz therefore justifies the limit for the shifted product too.

The normalized local factor M_p(h)/μ_p² is 1−1/(p−1)^4 if p∤h. Marking p|h multiplies it by γ_p=1+a_p²/(p+2a_p). At p=3 the unmarked factor is 15/16; the marked factor is 9/8. At the remaining primes the product is bounded below by 1−Σ_{j≥4}j^−4>8/9, whether marked or not. It is bounded above by
    exp(1/51+Σ_{j≥5} j^−3) ≤ exp(1/51+1/125+1/50) < 16/15.
The upper bound uses γ_5−1=1/51 and γ_p−1≤(p−2)^−3 for p≥7, while every unmarked factor is <1. These two strict inequalities prove the sign rule. The constant convention is explicit: the prime-pair coefficient at gap 2 is 2 times prod(1−1/(p−1)²); using that coefficient the archive's mean formula is 2/C_2.

## Fresh archive connections

- [S176 information that circuits retain](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S176.md): the mark p|h is essential before pooling local factors.
- [S239 factorial-gauge response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S239.md): normalize by μ² first; then the actual correction is a product of ownership marks.
- [S256 finite-rank cyclic interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S256.md): one exact sign bit need not recover the whole covariance. Here the 3-bit supplies the sign, but the primes dividing h set the magnitude.

The [physical Gilbreath prime-tag work](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-prime-tags-and-all-subset-obstruction.md) keeps literal consecutiveness and actual difference cells. It makes precise which objects are not provided by the uniform separation model.
