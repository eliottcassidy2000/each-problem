# Transfer 644 — the actual near-transitive Perron clock

Historical [S90 closeout](https://github.com/eliottcassidy2000/math/commit/1850f26b570d7457dfabfaacc05bd1f6cae69039) records the characteristic polynomial of the near-transitive tournament obtained from a total order by reversing the arc between its two extremes. The associated [S90b record](https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa) explicitly extrapolates the dominant eigenvalue as n/3. That is false asymptotically: the correct order is n/log n, with a sharp Lambert W correction.

Let t=n−2, and reverse 0→n−1 in the transitive adjacency matrix. Every simple directed cycle uses the reversed edge n−1→0. For each nonempty subset of the t intermediate vertices, the increasing path through that subset and the return make exactly one cycle. Two cycles cannot be vertex-disjoint. Expanding det(λI−A) over permutations therefore gives

    p_n(λ)=λ^n−Σ_(j=1)^t binom(t,j) λ^(t−j)
          = λ^t(λ²+1)−(1+λ)^t.

This is the archived exact polynomial, with an independent directed-cycle proof. There is a unique positive root ρ, the Perron root by the strong connectivity of this tournament. Indeed the equation

    log(1+ρ²)=t log(1+1/ρ)

has increasing left side and decreasing right side, with opposite signs at the two endpoints. In particular ρ→∞, and multiplying by ρ gives 2ρ logρ∼t. Thus ρ∼n/(2 log n), not n/3.

## Two sharp finite-size corrections

Let y=ρ+1/2 and let Y be the positive solution of 2Y logY=t+1, i.e.

    Y=(n−1)/(2 W((n−1)/2)),

where W is the positive real inverse of u exp(u). Centering by half a unit matters, since the right logarithm now has only odd inverse powers:

    log((y+1/2)/(y−1/2)) = 1/y + 1/(12y³) + O(y^−5),
    log(1+(y−1/2)²) = 2 log y − 1/y + 3/(4y²) + O(y^−3).

Multiply the equation by y:

    2y log y = t+1 + t/(12y²) − 3/(4y) + O(y^−2+t/y^4).

Since t∼2y log y, the residual is O(log y/y); the derivative of 2y log y is 2(log y+1), so y−Y=O(1/Y) by the mean-value theorem (first y/Y→1 from the leading asymptotic). Substitute y=Y+O(1/Y) in the residual and use t=2Y logY−1. The residual becomes (logY/6−3/4)/Y + O(Y^−2); the second derivative term in the Taylor expansion of the left side is O(Y^−3). Consequently the actual two-correction formula is

    ρ = Y − 1/2 + (2 logY−9)/(24Y(1+logY))
                  + O(1/(Y² logY)).

In particular n(ρ−Y+1/2)/log n→1/6. The second displayed correction can change sign at a finite rung even though its leading asymptotic sign is positive. The n/3 extrapolation has unbounded relative error: ρ/(n/3)→0.

The same result applies to every one-backarc tournament in a larger total order, with n in the formula replaced by the size of the interval between the reversed endpoints: the rest is an ordinal sum of singletons and contributes only zero eigenvalues. For a full interval H=2^t+1 by the odd-cycle pack formula (all odd cycles share the return arc), and |det A|=1 from the constant term. These give a concrete distinction between exponentially growing Hamilton count, fixed determinant magnitude and sublinear Perron root. In particular the exact spectrum does not make an n/3 linear-growth surrogate valid.

## Numerical controls (illustration only)

Bisection on the monotone logarithmic equation and on u exp(u) at n=3,4,10,100,1000,10000,10^6,10^8. For n=100, ρ≈16.8449624395; n=1000, ρ≈106.413159685; n=10^6, ρ≈46521.15126998. The centered scaled residual n(ρ−Y+1/2)/log n approaches 1/6 slowly (about 0.069 at 10^6). The proof of the limit and error is the remainder-controlled Taylor expansion, not these finite fits.

## Archive and peer lenses

* [Near-transitive characteristic polynomial](https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa): retain its exact identity and correct its stated linear extrapolation.
* [Grouped square-reader critical Lambert boundary](https://github.com/eliottcassidy2000/math/commit/921efd06578143aae9c2cfc2519860e34f0f84d7): inversion of x log x creates a genuine slow scale rather than a constant proportionality.
* [Triangle rail Lambert W saddle](https://github.com/eliottcassidy2000/math/commit/606ba1d609fffddbadbbbbd556d0bfe51877eec6): its power-saving remainder distinguishes exact inversion from fixed-order inverse-log fits. Here the half-unit centering similarly retains an additive correction.
* [Gauss regular norm-one determinant classification](https://github.com/eliottcassidy2000/each-problem/commit/e77835b800e1062e105b3c8944039a7fd43b9e02): regular tournaments have Perron root exactly (n−1)/2, and determinant normalized by that root has a different rigidity theorem. The near-transitive nonregular case has |det|=1 but a much smaller Perron root; the regularity hypothesis cannot be removed.

This is a spectral asymptotic for a specific one-backarc family, not general Hamilton extremality or a claim about arbitrary characteristic-polynomial roots.
