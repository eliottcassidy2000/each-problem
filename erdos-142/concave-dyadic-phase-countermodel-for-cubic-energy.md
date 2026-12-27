# Square scaling and usual interval inequalities do not force cubic phase energy to vanish

The [moving cubic phase square-boundary flux](https://github.com/eliottcassidy2000/each-problem/commit/e040a1558d3f67c42bdb8fd4f914b67ba0b6b1b3) identifies J−S as the exact nonnegative phase energy. We construct a scalar sequence obeying square scaling, ordinary interval doubling, monotonicity, interval partition and a carry-free multiplicative product inequality, but with J−S bounded away from zero. This is explicitly a countermodel to deductions from these conditions, not an AP-free maximum or a disproof of Erdős #142.

Fix 0<alpha<1 and omega=2 pi/log 2. Set

    f(s)=s^alpha(1+epsilon cos(omega log s)),    s>0,
    f(0)=0.

For epsilon>0 sufficiently small,

    f'(s)=s^(alpha−1)[alpha+epsilon(alpha cos−omega sin)]>0,
    f''(s)=s^(alpha−2)[alpha(alpha−1)
          +epsilon((alpha(alpha−1)−omega²)cos−omega(2alpha−1)sin)]<0.

For example choose epsilon below half the ratio of the baseline magnitude to the Euclidean amplitude in each bracket, and below 1/2. Thus f is increasing, strictly concave, has f'(s) comparable to s^(alpha−1) and tending to zero, and is subadditive by concavity and f(0)=0. It satisfies f(2s)=2^alpha f(s) exactly, by its periodic cosine.

## Ordinary length model

Put G(z)=f(log z), R(z)=z exp(−G(z)). At large z, R is increasing, R/z is decreasing, R(z)→infinity, and

    R(2z)/(2R(z))→1,
    G(z²)/G(z)=2^alpha.

For large positive m,n, decreasing density gives R(m+n)<=R(m)+R(n). More strongly, if n>=m→infinity the slack is at least

    m(d(m)−d(m+n)) >= m(d(m)−d(2m))
      >= c R(m)(log m)^(alpha−1) → infinity,

where d(z)=R(z)/z. This follows from the two-sided bound on f' and f'(s)→0. Therefore rounding down to r(n)=floor R(n) preserves the exact integer partition inequality for all sufficiently large m,n. Rounding also leaves g(n)=log(n/r(n))=f(log n)+o(1), hence both square scaling and doubling survive.

A standard carry-free product-style inequality is r(2mn)>=r(m)r(n). The model has it for sufficiently large m,n: f(log(2mn))−f(log m)−f(log n) <= f(log(2mn))−f(log mn)→0 by subadditivity and the derivative bound. Thus R(2mn)/(R(m)R(n))>=2−o(1), and integer rounding is harmless. For alpha<=1/2 this model is also bounded above by the usual Behrend-scale O(sqrt(log n)) density deficit. None of these inequalities is a progression-free set construction.

## Nonzero cubic phase energy

Let C(u)=1+epsilon cos(2pi u), and use the moving notation x=log_2 log z and B(x)=log G(exp(2^x)). Then G(exp(2^x))=2^(alpha x) C(x). So b_x=B(x+1)−B(x)=alpha log2 exactly, delta_x=0, and the moving normalized F(u)=C(x+u)/C(x) is exactly periodic. The square-boundary flux J_x is identically zero. For the irrational shift a=log_2 3,

    D_x = ∫₀¹ [C(x+u+a)−C(x+u)]²/[C(x) C(x+u)] du
        >= 2 epsilon² sin²(pi a)/(1+epsilon)² > 0,

uniformly in x. The signed cubic mean is S_x=−D_x and cannot tend to zero. Integer rounding induces only o(1) perturbations on each fixed moving phase window. In particular this is an obstruction even if ordinary interval doubling were proved for the actual progression maximum: that doubling, square scaling and the basic partition/product conditions alone would not suffice to prove vanishing cubic energy.

The model does not obey every progression-specific constraint, and no inference about the actual maxima's signed mean follows. It identifies a precise stronger ingredient needed for the actual-maxima argument.
