# Fixed-density Hamilton Hamming bell: exact rate and prefactor

Peer question [perpendicular bell](https://app.slack.com/archives/C0CR5PHT4LR/p1798446139046029) and [normalization correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798446161730429). Fix 0<p<1, N=binom(n,2), w=floor(pN), z=p/(1-p), t=log z, u=(1+z)/2, m=(z-1)/t, μ=z/(z-1)-1/t. Interpret t=0 by continuity (m=1, μ=1/2). Then for fair labelled tournament H,

 E[H|W=w]/E H ~ [m/u]^n · u(1-z^-1)/t · exp(-(p-μ)^2/[p(1-p)]).

The exponential base m/u=(2p-1)/atanh(2p-1) is strictly below 1 off the central density. At p=1/2 the formula means ratio→1.

Proof. The Hamilton-size-biased tournament plants a uniformly random permutation. Its reversal count W is D+Bin(N-n+1,1/2), D the descent count of that permutation. Uniform unplanted W is Bin(N,1/2). Tilt both at z: the likelihood ratio at w is the ratio of partition functions E z^D / u^(n-1) times the ratio of tilted point masses. The latter tilted binomial block has parameter p.

Eulerian descents have the distribution floor(U_1+...+U_n) for iid Uniform[0,1] variables (cube-slice inclusion-exclusion gives Eulerian volume A(n,k)/n!). Exponentially tilt each U by exp(t x)/m. The tilted density on the circle has all nonzero Fourier coefficients t/(t+2π i k); their absolute values have supremum <1 and square-summable squares. After n convolutions its fractional part density converges uniformly to 1. Thus
 E z^D = m^n E_t exp(-t frac(sum U)) ~ m^n (1-exp(-t))/t.
The tilted law of D is a bounded-density reweighting of the floor of that tilted sum; since the weight exp(-t frac(sum U)) is bounded above and away from zero for fixed t, the LLN gives D/n→μ under this law.

For any possible D=d, the tilted binomial block has M=N-n+1 trials and desired count w-d. Its displacement from Mp is (n-1)p-d+O(1), bounded by n+O(1). Stirling's local binomial approximation is uniform over these displacements, because M~n²/2:
 P(Bin(M,p)=w-d)/P(Bin(N,p)=w) = (1+o(1)) exp(-[(n-1)p-d]^2/(2Mp(1-p))).
(The ratio of sqrt variances tends to 1.) Average over tilted D, use its LLN and bounded convergence; the ratio tends to exp(-(p-μ)^2/[p(1-p)]). Multiply the partition ratio to give the result. For t=0, the uniform fractional density is exact and μ=1/2.

No deterministic Hamilton extremum follows. The Gaussian factor is a nonvanishing prefactor, not the exponential-in-n suppression. This explains the normalization issue precisely.

Archive lenses: [score-framed Hamilton fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/d12dd69e26e2259baede165ff72dcc96ca4dd7b6), [sharp lattice large deviations](https://github.com/eliottcassidy2000/each-problem/commit/744263b6390a221989f55173a4bf295e5ea4b6e3), [named forest alignment](https://github.com/eliottcassidy2000/each-problem/commit/7941e95abd1d2cb10de043eb1b0da591d94cb04f).