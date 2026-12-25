# Catalan–partition cutoff: exponential comparison window and uniform rounding

The [moving cutoff](https://github.com/eliottcassidy2000/each-problem/commit/6c468cbaccdb5f7cb6a6409c72cb06ec1ec395ad) for N(k)=max{n:p(kn)≥C_n} was refined to a [shrinking rounding window](https://app.slack.com/archives/C0CR5PHT4LR/p1798201795164129). There is a natural continuous root with an exponentially narrow comparison window, whether or not further Taylor terms are taken. The integer rounding remainder also has a uniform distribution.

Put A=π sqrt(2/3), B=log 4, c=(A/B)^2, u_0=(−log k+log(πc/48))/B. For real s≫1 set
```
P_1(s)= exp(A sqrt(s−1/24)) / (4 sqrt(3)(s−1/24)) · (1−1/(A sqrt(s−1/24))),
C_*(x)= 4^x Gamma(x+1/2)/(sqrt(π) Gamma(x+2)).
```
Let x_k be the unique real solution of P_1(kx)=C_*(x) near ck+u_0. For some η>0 and all sufficiently large k,
```
floor(x_k−e^(−η k)) ≤ N(k) ≤ floor(x_k+e^(−η k)).
```
The local smooth root is defined by the primary Rademacher term, not by interpolating the discrete partition numbers.

Indeed [DeSalvo and Pak, equations (4)–(8)](https://arxiv.org/pdf/1310.7982#page=2), using the first term and Lehmer's remainder, give p(s)=P_1(s)(1+O(e^(−η₀ sqrt(s)))) for integer s. Their explicit second term and remainder are exponentially smaller than the leading term. On n=ck+O(log k) the resulting log error is O(e^(−η₁ k)); this is the only region needed by the established coarse cutoff. The derivative in x of log P_1(kx)−log C_*(x) is −B/2+O(log k/k) in that window (differentiate the explicit first term and use the digamma or differentiated Stirling expansion). The sign comparison gives the two floors with any smaller constant η. This is a sign certificate for integer n away from a named tiny window, not exclusion of all near-integer hits.

For a polynomial-size approximation one can expand the same smooth root one order beyond the previous error. Set D=A/48+1/A. Uniformly for n=ck+u with u=O(log k), the log-ratio is
```
−B(u−u_0)/2 + (−B u²/(8c)+u/(2c)+9/(8c)−D/sqrt(c))/k
    + O((1+|u|³)/k²).
```
The correction D comes from the 1/24 shift and the linear factor of the Rademacher term; the 9/8 comes from the Catalan prefactor. Therefore
```
x_k = ck+u_0 + (−u_0²/(4c)+u_0/(Bc)+9/(4Bc)−2D/(B sqrt(c)))/k
    + O(log³(k)/k²).
```

## Distribution of the rounding error

The constant c is irrational: if π/log 2 were algebraic, iπ/log 2 would be algebraic and not rational, so [Gelfond–Schneider](https://people.maths.ox.ac.uk/pila/Nex.pdf) would make the real-log value 2^(iπ/log 2) transcendental, whereas it equals −1. Algebraicity of c would imply algebraicity of π/log 2. For each nonzero integer m, the partial sums of exp(2π i m c k) are uniformly bounded. Multiplying by exp(2π i m u_0)=constant·k^(−2π i m/B) changes the sum through N by O_m(log N) using summation by parts, since successive weight differences are O_m(1/k). Weyl's criterion and the o(1) remaining correction give equidistribution of the fractional parts of x_k.

Consequently the shrinking-window exceptional set has natural density zero (bound it by every fixed neighborhood of the integers and then let the neighborhood shrink). The same is true for the simpler rule N(k)=floor(ck+u_0): it holds for density one of all dilations. The limiting distribution of x_k−N(k) is uniform on [0,1], and so is the limiting distribution of ck+u_0−N(k). No quantitative rate for visits to an exponentially shrinking target is claimed.

Three archive lenses: [fine pinch near a vanishing margin](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57750-L57758) distinguishes a narrow unresolved region from the bulk; [whole PGF curve versus scalar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42225-L42231) motivates keeping the smooth comparison function; [row floor versus global floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29320-L29327) cautions against treating a density-one rounding law as an all-k assertion. The [height/precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md) likewise separates a small analytic error from exact integer coincidence.
