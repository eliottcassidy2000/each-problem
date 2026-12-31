# Functional planted open-menu limit and exact information lower bounds

Extends the [open-menu exact Hamilton measure](https://github.com/eliottcassidy2000/each-problem/commit/fb3d220bfc8e6b31622166e4063919f668bdef72) and the [peer's finite Gaussian field theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798699116416759). A marked sign vector sigma in {−1,1}^m is sampled under P_m by taking a uniform permutation of the m labels and an independent common sign, and requiring adjacent signs to have product +1 on ascents and −1 on descents. This is the Hamilton-weighted open signature law, since each permutation determines one signature modulo complement. Let Q_m be uniform independent fair signs. Their likelihood ratio is 2^(m−1)H/m!.

## Tightness of the partial-sum process

The supplied fixed-distinct-mark limit is
```
m^r E_{P_m} prod_{j=1}^{2r} sigma_(i_j)
   -> sum_{pairings} prod G(x_a,x_b),
G(x,y) = -2 sinh(1-2|x-y|)/cosh(1).
```
For fixed r the left side is bounded uniformly in m and all distinct marks. Here is the finite bound mechanism, needed for tightness: conditional on mark order and paired separations l_j≥1 in the random permutation, the product is the product of signs of r disjoint marked chains. Internal four-site blocks supply cancellation: when the middle two ranks are consecutive among the four, swapping them changes exactly one adjacent sign in that block, while leaving contacts to the rest unchanged. This occurs for half the relative orders. Conditioning on the allocated unordered labels in disjoint blocks gives independent uniform relative orders, so the absolute conditional average is at most the product of (1/2)^{floor((l_j−1)/4)}. Placements of r ordered paired intervals number binom(m−sum l_j,r), and ordered mark placements have denominator (m)_(2r). Summing over orders and geometric lengths proves the uniform constant-r O(m^-r) bound. For odd marks the common sign makes the expectation zero.

Define a polygonal partial sum process X_m(t)=m^(-1/2) sum_{i<=mt} sigma_i with linear interpolation at mesh points (index conventions at zero change nothing asymptotically). For an interval of q consecutive labels, expansion of the fourth power and reducing repeated labels by sigma_i²=1 gives
```
E [(sum sigma)^4] <= C(q²+q³/m+q⁴/m²) <= C' q²,  q<=m.
```
Indeed the only patterns are all repetitions, pair+two singleton, or four distinct; the odd multiplicity locations use the uniform two- or four-mark bound. At mesh endpoints this yields E|X_m(t)−X_m(s)|⁴<=C|t−s|². For submesh intervals use the deterministic slope magnitude sqrt(m); for longer off-mesh intervals separate endpoints and the intervening mesh increment, applying the bound for the latter and the slope estimate for the two partial segments. The same uniform fourth-moment bound follows, so Kolmogorov tightness holds in C[0,1]. Under Q_m this bound follows directly from independence.

Finite-dimensional convergence of the partial sums follows by the same moment method as the supplied bounded-continuous-test result: indicator functions of intervals have Riemann integrals and the kernel is continuous, and their finite linear combinations are bounded Riemann-integrable. The uniform mark bound controls the error near the finitely many jumps. Thus X_m converges weakly in the uniform topology to a centered continuous Gaussian process X with stationary increments and covariance
```
Cov(X(t),X(s)) = [V(t)+V(s)-V(|t-s|)]/2
V(t)= -t + [sinh(1)-sinh(1-2t)]/cosh(1).
```
Indeed its generalized derivative covariance is I+G from the marked Wick theorem. The increment variance over length t is t+2∫_0^t(t-d)G(d)dd, giving the displayed elementary integral. In particular the global hemisphere imbalance has variance 2 tanh(1)−1≈0.5231883 instead of 1. Under Q_m the limit is ordinary Brownian motion. This upgrades the finite test-function read to an entire continuous *integrated* sign field; it does not identify the full likelihood ratio.

## Exact information floors from finite modes

In the real Fourier basis cos((2j+1)πx), sin((2j+1)πx) for j>=0 (orthonormalized), anti-periodic covariance C=I+G has the eigenvalue
```
c_j = [(2j+1)²π²−4]/[(2j+1)²π²+4]
```
in EACH of the two modes. All c_j are positive and less than one. Under Q_m the finite read covariance tends to identity. For every fixed k, the first k mode pairs therefore converge jointly to centered normals with variances c_0,...,c_(k-1), each doubled, versus unit independent normals.

By data processing and lower semicontinuity under weak convergence of both pushforward laws, full P_m versus Q_m divergences have lower limits at least the divergence of these limiting finite Gaussian projections. For clarity this lower semicontinuity follows directly from the standard variational expressions: KL is the supremum over bounded continuous f of E_P f−log E_Q exp(f), and chi-square plus one is the supremum of 2 E_P f−E_Q f². TV uses bounded continuous tests of sup norm <=1 (with the usual factor 1/2). It is not necessary to assume a convergent density or interchange a growing number of modes with the finite m limit: first fix k, take the lower limit, then let k increase.

For each variance c, the Gaussian chi-square plus one against variance 1 is [c(2−c)]^(-1/2). Thus the two modes together give factor [c(2−c)]^(-1). With a_j=(2j+1)π, c_j(2−c_j)=(a_j²−4)(a_j²+12)/(a_j²+4)^2, and the standard product cosh z=prod_(j>=0)(1+4z²/a_j²) gives the exact limit of the Gaussian finite-projection lower bounds:
```
liminf chi²(P_m||Q_m) >= cosh(1)^2/[cos(1) cosh(sqrt(3))] − 1
                       = 0.5120453679...
```
In particular the normalized Hamilton likelihood has liminf second moment >=1.5120453679, despite its mean being exactly one. This is a lower bound, not a high-degree upper estimate.

Likewise KL for each doubled mode pair is c_j−1−log c_j. Logarithmic differentiation of the same product yields sum_(j>=0) 8/(a_j²+4)=tanh(1), and product c_j=cos(1)/cosh(1). Consequently
```
liminf KL(P_m||Q_m) >= log(cosh(1)/cos(1))−tanh(1) = 0.2878131449... nats,
liminf KL(Q_m||P_m) >= tan(1)+log(cos(1)/cosh(1)) = 0.5080004238... nats.
```
Both sides of the reverse KL statement use the finite variational projection argument; the projective Gaussian variances are all positive. The numbers are exact lower bounds, not assertions of equality.

Even JUST THE FIRST real mode pair gives a total variation lower bound. Its limiting law is N(0,c_0 I_2), compared with N(0,I_2). The densities cross at squared radius/2 = c_0 log(1/c_0)/(1−c_0); the optimal disk test has difference
```
TV >= (1−c_0)c_0^(c_0/(1−c_0)) = 0.3069174606...
```
Since its boundary has zero Gaussian mass, the actual finite disk-event probabilities converge and certify the lower limit directly. This quantitatively separates the planted and uniform laws using just two smooth geometry-sensitive reads.

The functional limit and projection divergence floors provide no upper bound on high Walsh degrees, no upper estimate on the full likelihood ratio, and no proof of convergence to the infinite Gaussian determinant experiment. The liminf bounds remain valid even if unobserved high-frequency information persists.
