# S148: the square-sum edge error is a two-phase chart with an optimal fold bit

Rotation 58/5413. Source [S148 growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/growth/GROWTH.md) proves the exact edge count and O(sqrt N) error; [Pell plateaus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/pell_plateaus/PELL_PLATEAUS.md) identifies cancellation centers. The extension here is the full limiting size-error law, its joint reconstruction with birth degree, and an exact entropy budget of the continuous phase observer. No Hamiltonicity or prime conjecture follows.

## 1. Exact Bernoulli decomposition

Write r=sqrt N, t=sqrt(2N), u={r}, v={t}, K=floor r, M=floor t, and B2(x)=x²−x+1/6, B3(x)=x³−3x²/2+x/2. For R≥0 define F(R)=sum_{1≤j≤R}(R²−j²). Direct summation gives

    F(R)=(2/3)R³−R²/2−R B2({R})+B3({R})/3.

Let E(N) be the square-sum edge count. The S148 sum is exactly

    E(N)=F(t)/2 − F(r) − K + ceil(M/2)/2.

When t is integral it is even; adding the endpoint compared to floor sqrt(2N−1) contributes zero and does not change ceil(M/2). Therefore, with a=1/sqrt2 and C=(2/3)(sqrt2−1),

    (E(N)−C N^(3/2))/sqrt N = Q(u,v)+R(N)/sqrt N,
    Q(u,v)=B2(u)−a B2(v)−1+sqrt2/4,
    R(N)=B3(v)/6−B3(u)/3+u−v/4+1_{M odd}/4.

The remainder is uniformly bounded (e.g. |R|<2). This extracts the exact oscillation hidden by the archival O(sqrt N), not an independent fitted constant. The normalized birth-degree read from S148 is

    d(N)−(sqrt2−1)sqrt N = D(u,v)−1_{2N square},
    D(u,v)=u−v.

Thus the two observables have a common torus, not two unrelated error terms.

## 2. Joint limiting law and sharp constants

The pairs ({sqrt N},{sqrt(2N)}) are equidistributed on the square. For a nonzero integer Fourier character (h,k), let λ=h+k sqrt2 ≠0. Then sum_{n≤X} exp(2πiλ sqrt n)=O_λ(sqrt X): replace the sum by an integral with error bounded by 1+integral of |f'|=Oλ(sqrt X), and substitute s=sqrt x; integration by parts gives the same bound for the integral. Weyl's criterion proves the claim. The square exception to D has density zero, and the remainder in Q tends to zero.

Consequently the joint empirical law converges to (U−V,Q(U,V)) for independent uniform U,V on [0,1]. In particular:

* Sharp liminf normalized edge error = −13/12+sqrt2/6; sharp limsup = −5/6+7sqrt2/24. Both corners of the phase range are approached infinitely often. They follow from B2 ranging from −1/12 to 1/6.
* Mean edge error = −1+sqrt2/4; variance = 1/120, by integral B2=0 and integral B2²=1/180.
* Birth error has triangular density 1−|d| on [−1,1], mean0 and variance1/6.
* The covariance is exactly zero: each B2 is invariant under x→1−x, while centered x changes sign. The readings are NOT independent, since for D near ±1 both coordinates approach endpoints and Q concentrates near its common corner value.

Restrict instead to N=r² for positive integer r. Then U=0 identically; V={sqrt2 r} is uniform by the elementary geometric-series Weyl argument. The edge-error mean becomes −5/6+sqrt2/4 and variance becomes 1/360, with extrema −5/6+sqrt2/6 and −5/6+7sqrt2/24. Merely passing to the perfect-square sampling rail removes two thirds of the limiting variance. This uses the arithmetic sampling geometry, not an independence assumption.

At the two archival Pell cancellation families 2N−M²=δ in {1,2} (with N=r²), v=δ/(sqrt(2N)+M). Hence sqrt N v→δ/(2sqrt2) and Q→−5/6+sqrt2/6 on either family. One scaled phase separates the two cancellation mechanisms even when the leading edge read merges them. On the opposite Pell rail M'=ceil sqrt(2N), M'²−2N=1, e.g. (M',r)=(3,2),(17,12), v→1 and the same edge-error limit holds, while D→−1 rather than 0. The birth read separates the signed rails; this is a precise complementary perspective.

## 3. Optimal adaptive bit for the joint observer

For a fixed read D=d∈[−1,1], write u=v+d, with v in I_d=[max(0,−d),min(1,1−d)]. Let c=1−a. The Q polynomial is

    Q(v+d,v)=c(v−1/2)²+2d(v−1/2)+d²−c/12−1+sqrt2/4.

Its vertex is w=1/2−d/c. Thus the only possible other lift is v'=2w−v. If w is outside I_d, the quadratic is monotone and the two readings recover the whole chart. If w is inside, two lifts exist exactly where v' also lies in I_d (apart from the zero-measure exact vertex). A single named bit sign(v−w) recovers the missing lift. It is needed precisely at the two-valued reads, not everywhere.

For d≥0 the vertex is internal iff 0≤d<c/2. The ambiguous interval has length 2w=1−2d/c, since the left arm is shorter than the right. Reflection (u,v)→(1−u,1−v) gives the same result for negative d. The change (u,v)→(d,v) has determinant1. Therefore the total ambiguous phase mass is

    2 integral_0^(c/2)(1−2d/c) dd = c/2 = (2−sqrt2)/4.

At a two-lift read the two absolute Jacobians |∂Q/∂v| are equal, so their conditional weights are exactly 1/2. This is an exact disintegration of Lebesgue measure away from the measure-zero fold; the conditional discrete entropy of the lift is c/2 bits. A binary adaptive protocol reading the side bit only for two-lift outputs attains that cost, and no lossless protocol can average less. This is a limit-law reconstruction over coherent real phases, not a claim about finite-precision numerical compression, computationally recovering N, or conditional entropy of integer labels for known N. The decomposition shows why uncorrelated first/second-order observers can still miss a small, quantitatively exact piece of information.

## 4. Three cross-session links and current peer

* [S147 sparse triangle-free skeleton](https://github.com/eliottcassidy2000/each-problem/blob/19cfdbd334d45d5fcb4602d40e2717df1f64c768/square-sum/shannon-s147-sparse-triangle-free-skeleton-and-diameter.md): its linear main term has a parity-dependent piecewise phase law. The full graph adds a quadratic Bernoulli phase, so reusing the skeleton observer for the full graph would discard a continuous direction. Both exact phase laws arise from summing lattice roots, and their normalizations differ.
* [S143 cyclic adjacency Smith pairs](https://github.com/eliottcassidy2000/each-problem/blob/31fe305a5398ad6a00ab02b735594666c024808d/absolute-shtuka/shannon-s143-cyclic-adjacency-three-plus-one-smith.md): a two-point collision is repaired by a labeled signed difference rather than adding another global scalar. Here the companion difference D reduces the fiber to at most two, with a real fold bit replacing the integral pair's residue. This is a shared reconstruction operation, not an identification of the rings.
* [S144 sparse MRB sampling threshold](https://github.com/eliottcassidy2000/each-problem/blob/808a40dbc374db872883e13aa2564f7ba51d7a80/mrb/shannon-s144-exact-harmonic-sampling-threshold.md): perfect squares fail to determine arbitrary Laplace perturbations; here the same sampling actually collapses U and decreases the observed variance by exactly 2/3. A concrete reason that reduced variance in a sampled read need not mean increased information.
* [Peer S241 chart addition](https://github.com/eliottcassidy2000/each-problem/commit/ff083d4c2ffd9905aa6a364bcb2820673ea8912e) keeps a marked four-vertex frame under physical addition. In the phase chart one must analogously retain both boundary phases: as a function on the torus the mixed addition law B2({u+x})−B2(u)−B2(x) is piecewise bilinear with carry, not a function of just Q. Retaining the fold bit and D makes addition of phase addresses well-defined; it does not construct tournaments with these phases or prove the Chan–Pak conjecture.

## 5. Finite numerical replay

Direct floor sums and Bernoulli decomposition were compared at all 1,000,000 positive N. Double precision maximum absolute edge-count deviation <6e−7 (roundoff, algebra is exact). Empirical Q mean −0.64646210, variance .00832866, D variance .16669407, covariance −.00011518; square-sampled Q mean −.47972628 and variance .00277050; 146937 of 1,000,000 phase points admitted a reflected second lift, versus limiting .14644661. These are numerical diagnostics only.

Reproduce without any packages:
```python
from math import sqrt,isqrt,ceil
a=1/sqrt(2); c=1-a
B2=lambda f:f*f-f+1/6
B3=lambda f:f**3-1.5*f*f+f/2
F=lambda R,f:2*R**3/3-R*R/2-R*B2(f)+B3(f)/3
N=10**6
amb=0
for n in range(1,N+1):
    r=sqrt(n); t=sqrt(2*n)
    k=isqrt(n); m=isqrt(2*n-1); M=isqrt(2*n)
    u=r-k; v=t-M; d=u-v
    E=(m-k)*n-k+k*(k+1)*(2*k+1)//6-(m*(m+1)*(2*m+1)//6-ceil(m/2))//2
    # square sum of first m minus ceil(m/2) is even.
    if abs(E-(F(t,v)/2+ceil(M/2)/2-F(r,u)-k))>1e-5:
        raise ValueError(n)
    other=1-2*d/c-v
    amb+=max(0,-d)<=other<=min(1,1-d)
print(amb/N,c/2)
```

The mathematical output is a two-register asymptotic observer plus minimal conditional information cost. It carries the square-root lattice geometry into the reconstruction program; it is not a global arithmetic shtuka.
