# Centered square–hexagonal short-increment resonance is logarithmically weak

Companion to Hardy's exact weighted shared-clock covariance (https://github.com/eliottcassidy2000/each-problem/commit/84b4ac88803827762a745d4fd72435c37bbf059a) and the radial clock census (https://github.com/eliottcassidy2000/each-problem/commit/47704eebe6352ce7417111f50c391412fe16552d).

**Scope:** first take uniform radius averages of the finite reciprocal phase banks, then let the spectral cutoff tend to infinity, then shrink the increment u. These are well-defined covariance limits because the coefficient squares are summable. This is not an interchange of those limits with an actual growing cutoff at one centered radius.

Normalize the direct square and triangular lattices to shortest edge one, with covolumes V_s,V_h, and put c=2/√3. Let a(n)=Σ_(d|n)χ_−4(d), b(n)=Σ_(d|n)χ_−3(d). The leading normalized cosine-bank coefficients are respectively

    S_n=4 a(n)/(π V_s n^(3/4)),
    H_n=6 b(n)/(π V_h c^(3/2) n^(3/4)),

with frequencies √n and c√n in the 2π convention, common phase −3π/4. For fixed finite banks, radius averaging gives variance half the sum of squared coefficients and cross covariance only at literally equal positive frequencies. The same holds in the cutoff limit, as the coefficient squares are summable.

## Self-weighted and shared means
At split primes the local series of a(n)^2 (or b(n)^2) is (1+t)/(1−t)^3, at inert primes 1/(1−t²), and at the ramified prime 1/(1−t). Therefore

    Σ a(n)^2 n^(-s)=ζ(s)^2 L(s,χ_−4)^2/[ζ(2s)(1+2^(-s))],
    Σ b(n)^2 n^(-s)=ζ(s)^2 L(s,χ_−3)^2/[ζ(2s)(1+3^(-s))].

The ordinary Selberg–Delange asymptotic yields A_j(X)=Σ_(n≤X) a_j(n)^2 ~ C_j X log X, with positive

    C_4=L(1,χ_−4)^2/[ζ(2)(1+1/2)],
    C_3=L(1,χ_−3)^2/[ζ(2)(1+1/3)].

By Hardy's calculation, Σ_(n≤X)a(n)b(n)~C X with C=L(1,χ_−4)L(1,χ_−3)L(1,χ_12)/L(2,χ_12)>0, and the matching physical frequencies are 2√n. The common covariance prefactor is 3/(2π² V_s V_h).

## An Abelian increment lemma

Suppose w_n≥0, W(x)=Σ_(n≤x)w_n ~ B x(log x)^h for h=0 or 1. For fixed ω>0 as v=|u|→0,

    Σ w_n n^(-3/2) (1−cos(ω u√n))
      ~ B πω v (2 log(1/v))^h.

Proof: use a scaled Stieltjes measure on z=v²n, with normalization v²/[B (2 log(1/v))^h]. Its cumulative distribution converges on each compact positive interval to z. The test function z^(-3/2)(1−cos(ω√z)) is integrable at zero and infinity. At zero bound it by (ω²/2)z^(-1/2) and at infinity by 2z^(-3/2); dyadic summation with W(X)≪X(log(2X))^h gives uniform tails O(√δ) near zero and O((1+log A)/√A) beyond A≥1. Thus the integral limit is justified. The integral evaluates via y=√z to 2∫₀∞(1−cos(ωy))/y² dy=πω. This is an averaged positive-coefficient calculation, not a pointwise oscillatory estimate.

## Exact leading centered covariance scales
Write Δ_u Z_s=Z_s(R+u)−Z_s(R), similarly h. The auto increments have variance Σ S_n²(1−cos(2πu√n)) and Σ H_n²(1−cos(2πcu√n)). The mixed increment covariance is twice the difference between the common-mode covariance at lag 0 and lag u. The lemma now gives

    Var(Δ_u Z_s) ~ (64 C_4/V_s²) v log(1/v),
    Var(Δ_u Z_h) ~ (144 C_3 c^(-2)/V_h²) v log(1/v)
                 = (108 C_3/V_h²) v log(1/v),
    Cov(Δ_u Z_s,Δ_u Z_h) ~ (12 C/(V_s V_h)) v.

In particular the leading correlation is

    Corr(Δ_u Z_s,Δ_u Z_h)
     ~ C/[4√3 √(C_4 C_3) log(1/v)].

The two centered short-increment variances have a logarithmic enhancement over their mixed covariance, unlike the additionally translation-averaged increment law. Although weighted multiplicities compensate for common-support sparsity in the mixed Dirichlet sum, the centered self weights are stronger still. The shared contribution is not absent; after normalization to unit increment variance it vanishes at the exact reciprocal-logarithmic rate in this iterated covariance model. This proves neither a joint Gaussian limit nor independence of individual increments, and none of these covariance estimates bounds the exceptional deterministic centered circle error required by Hardy's conjecture.
