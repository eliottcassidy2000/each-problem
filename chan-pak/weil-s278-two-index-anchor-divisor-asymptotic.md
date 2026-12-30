# S278 / transfer 648 — two-index anchored gap family: a literal divisor asymptotic

Source stable S244 (Nov10, chronological index5295, 648/5415), pin 7aa86d85a019c1b5744e217af7c38e608234b470. Read [THM-5113](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5113-linear-cost-endpoint-universality-from-compact-gap-roots.md), [5114](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5114-universal-even-gaps-and-constant-error-anchors-do-not-force-odd-coverage.md), [5115](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5115-synchronized-endpoint-gap-pairs-and-exact-repair-rigidity.md) and [5116](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5116-sharp-outdegree-core-bound-and-six-core-forest-construction-class.md). The source explicitly supplies a physical pair with both endpoints H and H+2N for each integer M,N>=1. The present result counts multiplicities only.

## Compact-family correction and sharper bound

The source THM-5114 already notes R(N)=L(2N) since g(2N)=g(N); the two compact endpoint families are not distinct sets. From our preceding [linear occurrence proof](https://github.com/eliottcassidy2000/each-problem/commit/b9beb95222cdd9cafcb162749f9dc3a4c4bdf5bc), the number of distinct values in their union is at most X log(3/2)+O(sqrt(X)). Thus their omitted *fraction of odd targets* has lower limit >=1-2 log(3/2)=0.18906978378..., improving inherited 0.1376671.... This strengthens the prior pigeonhole from the two lists but is not a theorem of noncoverage for unrestricted tournaments.

## Theorem for the unbounded two-index family

Let g(1)=g(2)=1, g(2m)=g(m), g(2m-1)=g(m)+m-(m mod2) for m>=2. The source THM-5115's exact physical anchor pair is
L(M,N)= (18M+3g(M)-4)g(N)+(44M+6g(M)-10)N,
R(M,N)=L(M,N)+2N.
Then the numbers of ordered parameter occurrences of L and R at most X are each
I X log X + O(X),
where I=integral_0^1 integral_0^1 1/(44+6u+18v+3uv) du dv
=0.01782346624905... .
Equivalently the denominator is (u+6)(3v+6)+8. Both lists consist of odd values. Their combined mean multiplicity over all odds <= X grows as 4I log X+O(1), but this does not show positive lower density of occupied values, let alone that every allowed odd target is occupied.

## Proof

In the compact single-index binary grid proof, replace H_a by aN+b g(N) for real coefficients (a,b) in a fixed compact subset of (0,infinity)^2. On dyadic n=N-1=2^k+u, the approximation (a+b y)x is unchanged except for fixed uniform constants. Its boundary is monotone, its area Lipschitz in threshold uniformly for parameters in the compact set, and the prior digital tiling proof gives, uniformly,
#{N>=1:aN+b g(N)<=Y} = Y integral_0^1 1/(a+bv) dv +O(sqrt(Y)+1).
The same statement follows by summing the shifted-cell error, including the special N=1. No pointwise inverse is used.

Fix M. Put u=g(M)/M in [0,1], a_M=44+6u-10/M and b_M=18+3u-4/M. All coefficients lie in the fixed compact rectangle [34,50]×[14,21]; the R branch replaces a_M by a_M+2/M, still uniformly bounded and positive. Divide target by M, apply the preceding estimate. The source also gives L>=40MN+17, hence M<=X/40 is a sufficient cutoff. Sum over M<=X/40; the error sum O(sum sqrt(X/M)+X/40)=O(X). The contribution is
X sum_{M<=X/40} (1/M) f(g(M)/M) + O(X),
where f(u)=integral_0^1 1/(44+6u+(18+3u)v) dv, by replacing coefficients with their limiting forms (Lipschitz error O(1/M) under the summation, so total O(X)). The R branch has the same main term.

On every complete dyadic block of M-1, the preceding digital net equidistributes (x,y)=( (M-1)/2^k, reversed-complement) on [1,2]×[0,1], with one point per rectangular cell of mesh O(2^(-k/2)). Also g(M)/M=y+O((k+1)2^-k) and M^-1=2^-k (1/x+O(2^-k)). Since f is uniformly Lipschitz, the weighted sum over a block is (log 2) integral_0^1 f(u)du + O(2^-k/2 + (k+1)2^-k), a summable error. The final incomplete block contributes only O(1); the one initial M contributes O(1). Thus the partial harmonic sum up to Y is I log Y+O(1). Substitution proves both asymptotics. This is the literal divisor-effect mechanism, with an explicit integral over the two retained physical response marks, not a conjectured uniform random model.

The source gives two-index inverse bound MN<=floor((X-17)/40). Direct exact replay enumerated all such pairs by recurrence and tested both counts at <=X:
[
  {
    "X": 10000,
    "l": 953,
    "r": 942,
    "distinct": 1539,
    "tests": 1413,
    "lOverXLogX": 0.010347066031344974,
    "rOverXLogX": 0.010227635048821581
  },
  {
    "X": 100000,
    "l": 13632,
    "r": 13503,
    "distinct": 20489,
    "tests": 19945,
    "lOverXLogX": 0.011840604754610257,
    "rOverXLogX": 0.011728556778279218
  },
  {
    "X": 1000000,
    "l": 177302,
    "r": 175989,
    "distinct": 249825,
    "tests": 257012,
    "lOverXLogX": 0.012833546705068394,
    "rOverXLogX": 0.012738508595945231
  },
  {
    "X": 10000000,
    "l": 2183271,
    "r": 2170237,
    "distinct": 2871893,
    "tests": 3145923,
    "lOverXLogX": 0.013545464968562779,
    "rOverXLogX": 0.013464599336032394
  }
]
The finite sizes have appreciable O(X) contributions; the main coefficient is not fitted to their ratios. The number I is displayed numerically by quadrature, with exact integral as the theorem's definition.

## Connections

* [The prior 80/2000 cyclotomic precision note](https://github.com/eliottcassidy2000/each-problem/blob/main/number-theory/weil-cassidy-80-2000-cyclotomic-precision.md) separates internal dimension from projected tolerance. Here the two binary coordinates give an actual exact projected grid count before integrating the boundary.
* [Moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) motivates isolating the summable weighted per-scale error before averaging.
* [Dependent floor normalization](https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694) distinguishes reparameterized physical counts from independent variables.
* The peer's [golden automaton all-radix formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/55053b0e30db1a4637cdfe1851fd346435594212) gives a divisor sum plus a transient staircase; here the hyperbola cutoff and dyadic integral give an exact divisor-main-term coefficient.

Both main-term statements are scoped theorems for the indicated physical families. Hardy-type lattice discrepancy, arbitrary prime targets and Chan–Pak remain open. Next: the second-order X coefficient of the two-index mass, or a second-moment bound on literal integer fibers rather than rectangle-area occupancy.
