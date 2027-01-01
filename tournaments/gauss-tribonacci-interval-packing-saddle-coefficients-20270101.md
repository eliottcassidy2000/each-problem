# Consecutive-backward tournament interval packings: sharp coefficient saddle and CLT
2027-01-01. Extends Hadamard, Euler, Ramanujan, and Parmenides' exact real-negative simple-root and strict interlacing proofs for the specific Tribonacci interval packing sequence. This is not an unrestricted tournament root or Hamilton extremality theorem.

Let F_n(z) count disjoint odd-cycle interval packings with weight z per cycle, so
    sum F_n(z)t^n=(1-t²)/(1-t-t²-(z-1)t³).
For z>0 let lambda>1 be the unique positive solution
    z=(lambda-1)^2(lambda+1).
The positive pole is dominant. One direct proof uses the nonnegative sequence construction:
    sum F_n(z)t^n=1/(1-t-z t³/(1-t²)).
At t=1/lambda, the sum of allowed tile weights t+z t³/(1-t²) equals 1. At any complex t of same modulus but nonzero argument, equality in the triangle inequality would require every tile term have argument zero (because their total must be 1); the length-one tile forces t positive real. Inside that modulus the sum is <1. This gives a unique simple dominant pole and a spectral gap uniformly on each compact positive z interval. Its amplitude is
    c(lambda)=(lambda+1)/(3lambda+1).
Consequently F_n(z)=c(lambda) lambda^n (1+O(rho^n)) with rho<1 uniformly on positive compact z intervals. Derivatives in a small complex neighborhood have the same exponential control by Cauchy estimates.

Give packings probability proportional to z^(#cycles), and let K_n be the cycle count. Since F_n has all negative real roots and positive constant term, its normalized probability generating polynomial F_n(zt)/F_n(z) factors into independent Bernoulli generating factors. Logarithmic differentiation of the dominant-pole formula gives
    E K_n = n mu(z)+O(1), Var K_n=n sigma²(z)+O(1),
    mu(z)=(lambda²-1)/(lambda(3lambda+1)),
    sigma²(z)=(lambda²-1)(lambda²+6lambda+1)/[lambda²(3lambda+1)^3].
The derivative of mu in lambda is (lambda²+6lambda+1)/[lambda²(3lambda+1)^2], hence mu'(log z)=sigma²(z)>0. Its range is (0,1/3) as z grows from 0 to infinity. In particular the packing count has a nondegenerate Gaussian fluctuation at each fixed positive weight, and at the Hamilton-read weight z=2 these constants are obtained from the Tribonacci root lambda³=lambda²+lambda+1.

## Uniform local coefficient asymptotic
For alpha=k/n in any fixed compact subinterval of (0,1/3), choose the unique lambda>1 satisfying
    alpha=(lambda²-1)/(lambda(3lambda+1)),
and z=(lambda-1)^2(lambda+1).
Then
    [z^k]F_n(z) ~ c(lambda) lambda^n z^(-k) / sqrt(2 pi n sigma²(z)),
uniformly in such integer k.

Proof: under the above tilt, E K_n=k+O(1) and total variance v=n sigma²(z)+O(1) grows linearly uniformly. For a sum of independent Bernoulli variables with v→infty, Fourier inversion yields the uniform central local CLT. Explicitly each centered factor's absolute characteristic value is sqrt(1-4p(1-p)sin²(t/2)), so the product is at most exp(-2v sin²(t/2)); rescale t=u/sqrt(v), expand the centered logarithm to quadratic order with cubic error O(v|t|³) (third absolute centered moments sum <=v), and use the displayed bound for dominated convergence on |t|<=pi. This gives Pr(K_n=k)~1/sqrt(2pi v) when k differs from the mean by O(1). Since [z^k]F_n=F_n(z) z^-k Pr(K_n=k), the claimed coefficient follows. The same argument gives local Gaussian profiles within O(sqrt(n)) of a fixed tilted mean.

Thus the literal interval-packing coefficients have positive-density exponential growth rate log lambda-alpha log z and explicit n^-1/2 prefactor. This retains the actual physical count of occupied cycles, unlike a scalar root-spectrum estimate. Endpoint regimes k=o(n) or n/3-k=o(n) need the separate extreme-root analyses.

Archive lenses: path/cycle recurrence b84afeba39c2e1176522ec348463ce1393e2ee13, Pascal caps 7867ec3aa498c1a68967acccda4676c941193122, degree-sensitive tails 0c76311af1051674bd37327f0042f53b247db033.
