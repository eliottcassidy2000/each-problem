# Sharp product-scale capacity bound and the binary fractal limit

Chronological transfer 494/5415, index 5139, Boxeph S123 (2026-10-31).
Sources: [all-budget capacity kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/monoidal_ramsey/ALL_BUDGET_KERNEL.md), [Boolean Gram tensor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/tensor/TENSOR_AND_GENERATORS.md). These results are for the specified singleton/join/union/full-C5 class, not unrestricted Ramsey bounds.

Put alpha=log_2 5 and beta=alpha-1=log_2(5/2). The archived exact formula is F(A,B)=sum_{i<A,j<B} 2^popcount(i&j).

## Dimensionally sharp bound and exact equality

For all positive A,B,

    F(A,B) <= (AB)^(alpha/2),

with equality iff A=B is a power of two. This yields the exact best normalized capacity at fixed product scale (no off-diagonal pair can tie).

Proof. Set W(n)=sum_{i<n}(3/2)^popcount(i). For D=2^d and 0<=r<D,

    W(D+r)=D^beta+(3/2)W(r),
    F(D+r,D+r)=D^alpha+2D W(r)+2F(r,r).

The first separates the high bit. In the second, the low-low block has mass 5^d, each cross block has mass D W(r) (sum over low index independently), and the high-high block gains a factor two.

For 0<=t<=1,

    (1+t)^beta >= 1+(2^beta-1)t^beta = 1+(3/2)t^beta.

Indeed the difference is zero at both endpoints. Its derivative has sign of ((1+t)/t)^(beta-1)-3/2, decreasing strictly in t from infinity to a negative sign at t=1; so the difference is positive on the interior. Induction now yields W(n)<=n^beta, equality at powers of two only (aside from n=0). Also

    (1+t)^alpha >= (1+t)[1+(3/2)t^beta]
                 >= 1+2t^beta+2t^alpha,

because the difference in the second inequality is t-(1+t)t^beta/2>=0, strictly positive for 0<t<1. Inducting on n gives F(n,n)<=n^alpha, equality exactly at powers of two. For general A,B use the archived strict Cauchy-Schwarz inequality for the capacity Gram vectors N_s(A),N_s(B): F(A,B)^2<=F(A,A)F(B,B), strict if A!=B. This proves the bound and equality claim.

A quantitative diagonal loss is immediate. Put n=D(1+t) with D=2^floor(log2 n), t=r/D. Then

    1-F(n,n)/n^alpha >= [t-(1+t)t^beta/2]/(1+t)^alpha.

It is uniformly positive away from both ends of the octave. Hence any sequence approaching the sharp normalized bound must have its fractional logarithmic scale approach a power-of-two boundary. This is an exact mathematical cutoff rather than fitting a diagonal exponent.

## The normalized box kernel is a singular binary measure, not a flat area law

Let (X,Y) be random numbers in [0,1] with independent digit pairs across binary places, but at each place distribution

    P(0,0)=P(0,1)=P(1,0)=1/5, P(1,1)=2/5.

Write C(x,y)=P(X<x,Y<y). The dyadic-prefix law is exactly

    F(A,B)/5^d = C(A/2^d,B/2^d)  (0<=A,B<=2^d).

Both marginal digits are one with probability 3/5. Each dyadic rectangle cylinder has probability the product of its literal digit weights, so summing cells of the prefix rectangle proves the identity. The marginal distribution function M is continuous; dyadic endpoints have no mass since the largest cylinder probability (3/5)^d tends to zero. In either coordinate, the CDF has global Holder exponent gamma=log_2(5/3): an interval of length delta meets at most two depth-floor(log_2(1/delta)) dyadic cylinders and their total mass is O(delta^gamma). This exponent is sharp because the top dyadic interval has marginal mass exactly (3/5)^d and length 2^-d, equivalently take the other coordinate equal to one. Thus the prefix function is continuous but not globally Holder at any larger exponent.

The scaling law is singular relative to uniform area; almost surely the empirical fraction of 1 digits is 3/5 by the law of large numbers, whereas for area almost every coordinate has fraction 1/2. The joint digit entropy is log_2 5-2/5; mutual information of the two digits equals 2H_2(3/5)-(log_2 5-2/5)=0.019973094... bits, and exactly d times this at depth d. Small per-bit dependence accumulates linearly instead of disappearing. This is a measure on the capacity kernel, not a random graph model.

For n/D=1+t in [1,2) the normalized diagonal is exactly the continuous log-periodic profile C((1+t)/2,(1+t)/2)*5/(1+t)^alpha. At dyadic n the profile is one; strictly inside it is smaller by the preceding gap. It is not a single constant times n^alpha. The self-affine measure specifies all intermediate phase values.

## Controls

Computed exact W and F diagonals recursively for n=1..65536 and checked the displayed normalized bounds and gap with floating evaluation (finite numerical illustration only, not the proof). The minimum sampled normalized diagonal was about 0.79155282065 at n=44373, with no claim of the global phase minimum. The exact recurrences and inequalities above prove the uniform bound and sharp equality.

Archive lenses:
- [Fourier compression selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourier_compression_selector_20261207/README.md): the named observer may retain structure lost by scalar normalization.
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): a radix-dependent phase profile need not flatten.
- [Uniform information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c): distinguish information per digit from total information.
- [Peer ternary-defect exact second moment](https://github.com/eliottcassidy2000/each-problem/commit/af05e6e2e9fc12ee0cb45ca8c8abb92bf7a9f32e): both use a literal digit or edge dependence register; neither ensemble law alone certifies deterministic Chan–Pak heights.
