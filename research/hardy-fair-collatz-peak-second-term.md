# Fair multiplicative peak: exact second term

Continuation of [the peak/mean renewal identity](https://github.com/eliottcassidy2000/each-problem/commit/670587c88c567d12412f3da0b418506f54b766c8) and the [1/t crossover](https://app.slack.com/archives/C0CR5PHT4LR/p1798463366990559). For the independent fair multipliers 1/2 and 3/2, let Z_t=max_{0<=i<=t} product_{j<=i}X_j. We obtain the sharper model statement
E Z_t = A t+B+O(r^t) for some r<1,
A≈.10881436591071, 1.6087552293 < B < 1.6087552295.
It does not assert this additive constant for a physical moving stopping horizon. Transfer to a deterministic early physical window would require checking the multiplicative approximation error is o(1/t), rather than merely o(1); the known polynomially small early-window carry and residue errors for fixed lambda<1 are sufficient if used uniformly.

Let Q be the exponentially tilted law, T its first strict ascending ladder time, D its height, R=1-e^-D. Set m=E_Q T, u=E_Q[T(T-1)], g=E_Q R, h=E_Q(TR). Their values are finite since Q(T>n)<=Q(S_n<=0)<=c^n, c=E_Q X^-1/2=(sqrt(2)+3sqrt(2/3))/4<.967. This is Markov's inequality on exp(-S_n/2). Under Q, strict ladder increments are iid pairs (T,D). As in the previous note, exponential change of measure at each deterministic record epoch gives E Z_t-1 equal to the expected cumulative reward R of the Q ladder process through time t.

Put f(z)=E_Q z^T and g(z)=E_Q R z^T (here the letter g without argument means g(1)). The generating function of E Z_t-1 is g(z)/[(1-z)(1-f(z))], obtained by summing contributions from the first renewal and all later iid renewal intervals. Writing w=1-z, the expansion is
g(z)/[(1-z)(1-f(z))]=A/w²+(g u/(2m²)-h/m)/w+O(1), A=g/m.
Both functions are analytic in a disk of radius>1 because T has an exponential tail. The only zero of 1-f on |z|<=1 is z=1: T>=1 and Q(T=1)>0 force this via triangle equality. The zero is simple since m>0. By compactness there is a slightly larger disk with no other zeros. Subtract the two displayed poles; Cauchy's coefficient bound gives an exponentially small error, proving
B=1+A+g u/(2m²)-h/m.

## Exact interval computation
Use the previous ladder DP weighted by 1 for down and 3 for up until absorption at 3^k>2^t. Absorbed probabilities at step t are integer weights over 4^t; at absorption the reward is exactly 1-2^t/3^k. Sum t, t(t-1), R, and tR. For depth N=1400, round reward down at scale 10^22 and finally the four expectations down at scale 10^18. Their respective integer floors are:
m: 2631227909419100014
u: 34330744483004739926
g: 286315396530001375
h: 552380742897370925.
These are exact truncated lower bounds. Rounding loss is below 10^-18+N*10^-22. From Q(T>n)<.967^n, the omitted second moment is at most (N+1)^2 c^N + sum_{j>=N+1}(2j+1)c^j < 1.3e-14; the other omitted moments are smaller. Thus adding 10^-12 to each listed lower endpoint safely encloses the full expectation. Positive terms of B are monotone in their numerators and inverse denominators, and the negative term -h/m has the opposite signs. Substituting the outward endpoints by exact rational arithmetic gives the interval [1.6087552294411867,1.6087552294451075] up to displayed rounding; in particular the coarser interval in the theorem is certified. This computation uses the actual joint duration/reward h, rather than replacing it by m*g.

Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [two-step renewal boundary exponent](https://github.com/eliottcassidy2000/math/commit/98a9e4b0284735257cf55578ee784cc6e3287e9e), [moment-tail split](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301). The constant B is a first-order boundary effect of the ordered ladder clock, complementary to the peer's critical moment crossover; it is still only the fair-parity model.
