# S162: entire limiting MRB marked-path density and sharp double-log tail

Source [S162 MRB-weighted carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/mrb_weighted/RESULT.md) constructs strong wrapped-transitive tournaments with uniform marked-path subset law differing from independent fair bits by at most 1/(2^n+1). It gives the finite mean, variance and marked-count approximation. Here we prove the limiting probability law has an entire density and an exact two-sided double-log tail. This is not an arithmetic evaluation or irrationality proof for MRB.

Put a_j=j^(1/j)-1>0 for j>=2, v_j=(-1)^j a_j, and C=sum v_j in the alternating sense. On the wrapped-transitive tournament with marks 2,...,N, sample a uniform Hamilton path and read X_N=sum v_j 1[vertex j before the marked seam]. The source's subset-law estimate gives total variation distance <=1/(2^(N-1)+1) from independent fair Bernoulli bits. In that independent carrier,

    sum v_j B_j = C_N/2 + Y_N,
    Y_N=sum (a_j/2) eps_j,

in distribution, where eps_j are independent symmetric signs (the alternating signs can be absorbed individually). Since sum a_j²<infty, Y_N converges in L² and almost surely to Y. Thus the actual tournament read converges in distribution to X=C/2+Y. The centered law is symmetric and depends only on magnitudes, not the alternating sign order. Its variance is sum a_j²/4. The mean contains C/2, but no additional value of C is obtained by this observation.

## An entire probability density

The characteristic function of Y is the convergent product

    phi(t)=prod_{j>=2} cos(t a_j/2).

For large |t| choose N=ceil(A |t| log |t|) with a sufficiently large absolute constant A. Since a_j ~ log j/j, every j>=N has |t a_j/2|<=1. For |u|<=1, |cos u|<=exp(-u²/2), obtained by integrating tan u>=u for u>=0. Discarding the earlier factors (modulus<=1),

    |phi(t)| <= exp[-t²/8 * sum_{j>=N} a_j²]
             <= exp[-c |t| log |t|]

for an absolute c>0. The tail bound follows already by restricting j to [N,2N], where a_j>=log N/(2N). Hence phi is integrable and beats exp(-B|t|) for every fixed B. Fourier inversion gives a continuous probability density

    p(z)=(1/2pi) integral_R phi(t) exp(-itz) dt

that extends to an ENTIRE function of complex z (dominated convergence on every compact strip for all derivatives). It is even and real on R. Since phi is not identically zero, the nonnegative real density cannot vanish on a whole open interval: every real interval has positive probability. This does not assert pointwise strict positivity. The translated X density is p(z-C/2).

## Exact large-deviation scale

The sharp tail law is

    lim_(x->infty) log log(1/P(Y>=x))/sqrt(x) = 2.

Symmetry gives the same for the lower tail; the fixed translation C/2 leaves the limit unchanged.

Proof: a_j=log j/j+O((log j)²/j²), by Taylor expansion of exp. Thus A_N=sum_{j=2}^N a_j=(log N)²/2+O(1), by integral comparison (the discrepancy is bounded as log j/j is eventually decreasing). Define the log moment generating function

    K(t)=log E exp(tY)=sum_j log cosh(t a_j/2), t>0.

The series converges because log cosh u<=u²/2. This also gives uniform exponential integrability of partial sums at every fixed t (use 2t), validating the product formula. We claim K(t)~t(log t)²/4 as t->infty. Lower bound: for j<=floor(t), log cosh u>=u-log2. Thus K(t)>=t A_floor(t)/2 - t log2. Upper bound: split at N=ceil(t(log t)²). Use log cosh u<=|u| in the first block and <=u²/2 in the second. The first contributes <=t(log N)²/4+O(t), the second <=O(t²(log N)²/N)=O(t). This proves the leading asymptotic.

Fix epsilon>0, small. For the upper tail use t=exp((2-epsilon)sqrt(x)). Chernoff yields P(Y>=x)<=exp(K(t)-tx)<=exp(-c_epsilon t x) for large x, since K(t)/(tx)->(2-epsilon)²/4<1. Taking two logs gives lower limit >=2-epsilon. For the reverse bound choose N=ceil(exp((2+epsilon)sqrt(x))). When every first N-1 sign is +1, its contribution A_N/2 exceeds x for large x. The independent remainder is nonnegative with probability at least 1/2 by symmetry. Therefore P(Y>=x)>=2^-N, giving upper limit <=2+epsilon. Let epsilon decrease to zero. No randomness assumption about primes or digits is used.

A direct consequence: every fixed real interval receives a positive limiting fraction of physical marked paths, even though every finite tournament read is a finite discrete distribution. The entire density cannot be inferred from the two moments alone. In particular dropping the marked sign order changes the center but not the limiting centered law; this is the precise lost coordinate.

Archive cross-links: S144 smooth Laplace invisible-profile perturbations are an identifiability problem, quite different from this fixed true nth-root input; S152 orthogonal cut variance retains the direction imbalance; S158 dyadic address CLT has bounded finite-height geometry rather than an unbounded square-summable sign series. Peer S144 harmonic sample rigidity gives a complementary uniqueness criterion. Here the analytic smoothing arises from the actual slowly decaying MRB magnitudes and independent subset presentation law, not from arbitrary smooth perturbations or uniform distinct H.
