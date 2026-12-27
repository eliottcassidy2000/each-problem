# The physical first-descent probe bank has a nonconstant irrational-phase coefficient

This refines the [sharp size and exact physical ballot gate](https://github.com/eliottcassidy2000/each-problem/commit/54e63e411e26a9b27252ae1fc787db41400432c2). Let N_n be the number of seeds in [2^n,2^(n+1)) that do not drop below their own starting value in the first n shortcut Collatz steps. Write θ=log₃2, γ=H₂(θ), r=2^(1−γ), and λ=ln(θ/(1−θ)). Then

    N_n = 2^(γn) n^(−3/2) [ Ψ({θn}) + o(1) ],

where Ψ is an explicit positive bounded function of period one. It has a downward jump at phase zero of size (2πθ(1−θ))^(−1/2), so the normalized physical count has no constant limit.

## The phase and coefficient calculation

For a fair Bernoulli tape write S_n=H_n−θn and q_n=Pr(S_1>0,...,S_n>0), q₀=1. For all sufficiently large shells, the exact physical sign gate identifies N_n with 2^n q_n. The parity-prefix law is invoked only through n. The [Sparre Andersen factorization](https://journals.msp.org/mscand/article/view/2916) gives

    B(z)=Σ_(n≥0) b_n z^n= exp(A(z)),
    b_n=r^n q_n,
    A(z)=Σ_(n≥1) a_n z^n,
    a_n=r^n Pr(S_n>0)/n.

There are no ties at zero because θ is irrational. Define on 0≤x<1

    Φ(x) = exp(−λ(1−x)) /
           ((1−exp(−λ)) sqrt(2πθ(1−θ))).

For h=ceil θn, Stirling at h/n=θ+O(1/n) gives the first term of the binomial tail. The successive tail-term ratios near its start tend uniformly to exp(−λ)<1, and are bounded by a fixed number <1 for all later terms. Hence by summing the ratio products,

    n^(3/2) a_n = Φ({θn}) + o(1).

In particular A(1) is finite. Put

    Ψ(x) = Σ_(k≥0) b_k Φ({x−kθ}).

The series is uniformly convergent: b_k≥0 and their sum is exp(A(1)).

## Convolution at the actual moving phase

For each fixed m≥1, among compositions contributing to [z^n]A(z)^m, first take those with one index n−k and k≤M, for a fixed M. For n>2M this index is unique and the contribution is m Σ_(k≤M) (a^{* (m−1)})_k a_(n−k). The omitted configurations have an index at least n/m and sum of the other indices >M. Their contribution multiplied by n^(3/2) is at most C m^(5/2) Σ_(k>M)(a^{*(m−1)})_k, using a_j≤C(j+1)^(−3/2). This tends to zero as M→∞ for fixed m. The same estimate without cutoff is bounded by C m^(5/2)A(1)^(m−1), summable against 1/m!. Thus one can sum the convolution expansion of exp(A) and pass first through the fixed cutoffs. On every fixed k,

    n^(3/2) a_(n−k) = Φ({θ(n−k)}) + o(1).

This is evaluated at the moving phase itself, not replaced by a limit value at a possible jump. Summing m and k gives n^(3/2)b_n=Ψ({θn})+o(1). The factor m/m! is exactly what replaces the remaining convolution bank by b_k.

## The oscillation is genuine

The only discontinuity of the k-th summand is at {kθ}. These phases are distinct. Uniform convergence of the tail lets one take both one-sided limits at each fixed phase. Since b₀=1, Ψ(0−)−Ψ(0+)=Φ(1−)−Φ(0)=1/sqrt(2πθ(1−θ))>0. Irrational rotation supplies infinite subsequences approaching zero from each side. Therefore the normalized physical retained-node counts have distinct subsequential limits. In particular this gives the sharp order without a single leading constant, and the proof distinguishes an irrational rotation phase from a statistically random digit. The phase law is specific to this first-descent bank, not the optimal number of all possible Collatz queries.

An optional equivalent Fourier read is

    Ψ̂(ℓ) = exp(A(exp(−2πiℓθ))) /
            (sqrt(2πθ(1−θ)) (λ−2πiℓ)),

by absolute summability of the shifted series. Thus every Fourier mode is nonzero. No mean-field approximation is used.

## Archive parallels

- [The tent second-difference and root-wired clock](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6935-L6941): a simple Fourier symbol can preserve a discrete phase law after normalization.
- [Dominant/compressed height routing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29511-L29517): a large-domain estimate and its finite exceptional routing are separate. The convolution proof separates the one large index from all other placements before summation.
- [Observer-coupled rooted perspective gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57006-L57013): a quotient count can miss a named incident register. Here the entropy exponent and logarithmic power miss the irrational endpoint phase.
