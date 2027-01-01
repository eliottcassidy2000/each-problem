# Fixed missing-moment deficit: Gaussian L1 limit of the discrete extrapolation tax
2027-01-01. Extends [Littlewood's exact Chebyshev tax](https://github.com/eliottcassidy2000/each-problem/commit/dd25c7495f3d1f227106fa2f1f91dee1609a4dc3). This is an abstract probability-law bound, not a physical Lonely Runner theorem.

Let tau(M,r) be the minimum of sum_{t=1}^M |q_t| with q_0=1 and all binomial moments through r zero. Fix integer d>=0. For M>d put r=M-1-d. Then

    tau(M,M-1-d)+1 ~ 2^M M^(-d/2) C_d,

where C_d = min E|P(Z)| over monic real polynomials of degree d and Z standard normal. In particular
* C_0=1;
* C_1=sqrt(2/pi);
* C_2=4 a phi(a), a=Phi^(-1)(3/4);
* C_3=2 log(2) sqrt(2/pi).

Thus the exact origin-probability gap 2/(1+tau) is asymptotic to 2 M^(d/2)/(2^M C_d). The d=1 formula recovers the central-binomial rung, while d>=2 supplies a new fixed-deficit hierarchy.

## Exact finite bridge
Every admissible signed vector has the unique form
    q_t=(-1)^t binom(M,t) f(t),  deg f<=d, f(0)=1.
Indeed the Mth finite difference annihilates polynomials of degree <M, including f(t) times every moment polynomial through r. Conversely the moment matrix is Vandermonde-equivalent, hence has rank r+1 and nullity d+1. The representation is injective on the space of degree <=d, which has that same dimension. The q_0 condition fixes f(0).

For B~Bin(M,1/2), put Z_M=(2B-M)/sqrt(M). Including t=0 adds exactly one:
    (tau+1)/2^M = min E|f(B)|.
Define P(z)=(-1)^d M^(d/2) f((M+sqrt(M)z)/2). Then P(-sqrt(M))=(-sqrt(M))^d. Consequently
    M^(d/2)(tau+1)/2^M =
       min { E|P(Z_M)| : deg P<=d, P(-sqrt(M))=(-sqrt(M))^d }.

## Convergence of the minima
Z_M converges in law to Z and has uniform subgaussian moments (E exp(u Z_M)=cosh(u/sqrt(M))^M<=exp(u^2/2)); so E|P(Z_M)|→E|P(Z)| for every fixed polynomial. The convergence is uniform on compact coefficient sets, using the triangle inequality and the bounded moments to give a uniform Lipschitz constant.

The Gaussian L1 functional is a norm on the finite-dimensional coefficient space, with a strictly positive minimum on its Euclidean unit sphere (a nonzero polynomial cannot vanish under the continuous Gaussian law). By the same uniform convergence on that sphere, the discrete L1 norms have a uniform positive lower coercivity bound for large M. The admissible P=z^d gives a uniformly bounded trial value. Hence minimizing P_M have uniformly bounded coefficients. Along any convergent subsequence the constraint at -sqrt(M), divided by (-sqrt(M))^d, forces the limiting leading coefficient to be 1. Uniform compact convergence gives liminf at least C_d. Conversely take a Gaussian minimizing monic polynomial Q (existence by coercivity), and scale it by (-sqrt(M))^d/Q(-sqrt(M)); the multiplier tends to one. This gives the limsup <=C_d.

## First constants
Symmetrization P(z)→(P(z)+(-1)^d P(-z))/2 never increases L1 and retains the leading coefficient.
For d=1 it leaves z.
For d=2 the minimizer is z²-a² where a² is the median of Z². Integration by parts gives E[Z² 1_{|Z|<=a}]=1/2-2a phi(a); the median split cancels the constant term in E|Z²-a²|, yielding 4a phi(a).
For d=3 symmetry leaves z(z²-c). Under the probability law weighted by |Z|/E|Z|, the variable Z² has exponential distribution with rate 1/2 (change variable y=z² in the Gaussian density). Its median is c=2 log2 and its expected absolute deviation from that median equals c, by direct integration. Multiplying by E|Z| yields C_3.

The power M^(-d/2) comes from the d-dimensional missing high-moment register and the central binomial fluctuation scale, not from treating the physical masks independently.

Archive connections: [Vitali atom cone](https://github.com/eliottcassidy2000/math/commit/2ffabee7b7193cd6b7e1bf1648714f9dfb81488d), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a).
