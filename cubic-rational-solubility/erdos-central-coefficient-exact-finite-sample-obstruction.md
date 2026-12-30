# A finite-sample obstruction to extracting a primitive-recursive central L bound from qualitative synthetic growth

The [actual synthetic L-function source](https://github.com/openai/math/blob/main/preprints/Synthetic-arithmetic-cohomology-IV-L-functions-of-abelian-varieties-December-25-2026/build/main.tex) (TeX blob e5ba830c4f0ee7cac46b789e0b441135cdc68199) has fixed-system absolute local L^1 summability, polynomial area growth, right-moving-disk decay, finite exceptional set in its chart, and an exact curvature formula. [Gauss's disk budget](https://github.com/eliottcassidy2000/each-problem/commit/328d8023c1315cff8a133f6955a4b66798bf7164) identifies the negative near-central curvature as a remaining quantitative issue. Here is a stronger analytic countermodel which preserves **every prescribed finite positive-real sample exactly, even with uniform polynomial area and exponential right-decay bounds**, while the central leading coefficient diverges. It is not an arithmetic L-function or a counterexample to the source's exact Euler identity. It proves the necessity of an additional quantitative arithmetic read; an unweighted exceptional-set count and an arbitrarily large finite sample bank are insufficient.

## Construction

Fix r>=0 and a finite bank real numbers z_1,...,z_k>0, in the coordinate z=s-1. Put w=2^(-z), w_i=2^(-z_i), and

    P(w)=w product_{i=1}^k (w-w_i),   P(1)>0.
    P(w)=P(1)+(w-1)Q(w).

Choose a fixed epsilon>0 with 2epsilon sup_{|w|<=1}|Q(w)|<1/2 (the sum of absolute coefficients bounds the sup). For 1/2<b<1 define

    F_b(w)=1+epsilon P(w)/(1-bw),
    L_b(1+z)=(1-2^(-z))^r F_b(2^(-z)).

These are meromorphic exponential polynomials / rational functions on the plane. On |w|<=1,

    |(1-w)/(1-bw)| <= (|1-bw|+(1-b)|w|)/|1-bw| <= 2,

and Re(1/(1-bw))>0. Hence Re F_b(w)>1/2. In particular numerator and denominator have no zeros on the closed unit disk, F_b is holomorphic and nowhere zero in Re z>=0, and is positive at positive real z. The possible zeros of the factor (1-2^(-z)) in the closed right half-plane lie on the imaginary axis, never in its interior. Every member has order exactly r at z=0, and L_b(s)->1 on the positive ray as s->infinity. On any prescribed finite bank,

    L_b(1+z_i)=(1-w_i)^r,

independent of b; this is exact equality, not a small perturbation. In contrast its leading coefficient at s=1 is

    (log 2)^r [1+epsilon P(1)/(1-b)] -> +infinity.

The single moving denominator zero in w gives a pole at z=log_2 b<0, converging to zero, with no cancellation once b is close enough to one: the numerator there is epsilon P(1/b)>0. All parameters can be taken algebraic in w; the b-rung can be rational. The obstruction is the missing complexity bound on how close the negative atom can get to the boundary, not a numerical loss in calculating its residue.

## Uniform analytic controls

Write N_b(w)=1-bw+epsilon P(w). Its degree is fixed, constant term 1, and all roots are outside |w|<=1, so it factors as product (1-lambda_j(b) w), with |lambda_j|<1. Constant factors may be padded by lambda_j=0. The restored log-potential is

    U_b(z)=r log|1-2^(-z)|
          +sum_j log|1-lambda_j(b)2^(-z)|
          -log|1-b 2^(-z)|.

It is harmonic off the actual signed zero/pole support, and has the proper integer curvature atoms, counted with multiplicity. For each summand log|1-c 2^(-z)|, |c|<=1, the positive part on |Re z|<=R is at most log(1+2^R). The vertical period is 2pi/log 2. On each full period its mean is log max(1, |c|2^(-Re z)) >=0 by Jensen's exact circle average (including the integrable singular case). Therefore its negative-part integral on a whole period is at most its positive-part integral. Covering [-R,R] on the imaginary axis by O(1+R) full periods and integrating the real coordinate gives

    integral_{|z|<=R} |U_b(z)| d²z <= C(r,k)(1+R)^3

uniformly in b and even uniformly in the numerator root locations. In fact this also bounds the sum of absolute values of the displayed individual log factors, a stronger analogue of the source's area norm.

On a right-moving disk |z-T|<=beta T with beta<1, each |c 2^(-z)|<=2^(-(1-beta)T). Once this is <=1/2 each log factor has absolute value <=2·2^(-(1-beta)T). Thus the disk area means decay exponentially uniformly in b; in particular they satisfy any of the weaker stretched exponential estimates in the fixed-system proposition. The potential is real on the real line away from singularities and conjugation-invariant. Every zero/pole string is a vertical arithmetic progression of fixed spacing 2pi/log 2; the number inside |z|<=R is O((r+k+2)(1+R)), uniformly in b. The source chart O=phi(Re t>1/2) has bounded intersection with each bounded-right-real-part half-plane. Since all these strings have Re z<=0, only finitely many of their atoms are in O, with a uniform total-count cap. This matches the qualitative finite exceptional-set condition. The signed curvature has an atom r at 0, and off the center the moving pole remains at distance -log_2 b, so the dyadic negative occupancy diverges as b approaches one.

The construction is deliberately **not** an Euler product with arithmetic Frobenius/weight factors. It cannot satisfy the source's exact all-prime Euler comparison with a fixed abelian variety (that identity determines the potential on an open region). It also does not replicate the changing-puncture superexponential Euler comparison. It only shows that no inference using the finite bank, right-half-plane nonvanishing, central rank, uniform area-growth and right-decay bounds, and an unweighted finite number/mass of exceptional atoms can replace the additional quantitative input that the proof requires. The qualitative facts alone would admit all members of this family with arbitrary divergence of the central coefficient. For example choosing b=1-2^(-M) makes log L_b^*(1) grow linearly in M, while every sample and all listed bounds remain unchanged.

## Implication for the cubic seed route

The actual [synthetic-comparison curvature theorem](https://github.com/openai/math/blob/main/preprints/Synthetic-arithmetic-cohomology-II-Comparison-to-Galois-cohomology-December-25-2026/build/main.tex) invokes bounds of the form sum_{j,k}(k+1)ell(e^t(k+1)^2 a_jk)<=C(1+t)^m, with C,m allowed to depend on the disk. In the source the actual fixed-depth precision coefficients and comparisons are the place to extract effectiveness. A useful sufficient new input would be a PR lower bound for the nonzero separation of negative curvature atoms from the center, together with PR area and negative-mass caps (or a direct bound on their logarithmic distance as Gauss proposes). A finite bank of additional trace values, even genuine exact samples, cannot be assumed to give the separation merely through complex-analytic interpolation without exploiting the arithmetic structure. This is complementary to [Euler's full-FE route](https://github.com/eliottcassidy2000/each-problem/commit/b6bf5ff4cc8f0b3298ef96798ab8870839e72866) and [Shannon's conditional first-vector theorem](https://github.com/eliottcassidy2000/each-problem/commit/87b60e4aa5f599e6df9d1c0478032b5ec714c82c). No PR central coefficient bound has been proved here.

Three archival lenses: [named determinant coefficient cutoff](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguishes finite value reads from tail control; [fixed and varying moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) explains why a fixed sample set cannot see the moving atom; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates a finite register from a uniform tail estimate.
