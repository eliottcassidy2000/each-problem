# Leading discrete-versus-continuous correction in the tournament Gaussian cutoff window

The [nonlazy square-integrable de-Poissonization theorem](https://github.com/eliottcassidy2000/each-problem/commit/1d64c3b3acd635dab45f8d4fe35e745e4dbcb1b1) gives an O(log n/m) likelihood difference, where m=binom(n,2). Combine its Fourier shell bounds with [Nemenyi's precise wedge-Hermite decomposition](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/metagraph_arc_flip_gaussian_mixing_profile_20261210.md). The leading correction exists and is not merely an effective time shift.

Let t=(3/8)m log n+s m be an integer, s in a fixed bounded window, and L_D,L_C the orbit-averaged discrete and continuous likelihoods relative to the uniform-labeled pushforward stationary law. Define gamma=2t/m² and
```
a=A(T)e^(-4s)/sqrt(2),
A(T)=1/3-(4/3)*cyclic-triple-density.
```
Here a can depend on n. Write phi for the standard normal density.

## Results

Along any subsequence on which a converges to a_*, the pair (L_C,(L_D-L_C)/gamma) converges jointly in law under stationarity to
```
L=exp(a_* G-a_*²/2),
D=-4 L [(a_*G-a_*²)²+a_*G-2a_*²],  G~N(0,1).
```
Second moments of the normalized difference converge as well. In particular (all little-o errors uniform over deterministic starts and bounded s):
```
||L_D-L_C||²_2 / gamma²
 =16 exp(a²)(a^8+6a^6+7a^4+a²)+o(1).

[chi²_D-chi²_C]/gamma
 =-8 exp(a²)(a⁴+a²)+o(1).

[TV_D-TV_C]/gamma
 =-4 |a|(1-a²/2) phi(|a|/2)+o(1).
```
These compare two finite-n chains at the same clock time, not either chain to its limiting Gaussian profile to this order. In particular the sign of the TV correction changes at |a|=sqrt(2); the chi-square correction is always nonpositive. At |a|=0 both leading corrections vanish. The sign change is consistent with continuous time being a Poissonized mixture of discrete times, not an ordering at each fixed time.

## Fourier multiplier expansion

On signed Walsh degree d, the likelihood coefficient for continuous time is A_S exp(-2td/m), where A_S is the orbit average of the starting character. For nonlazy integer time it is A_S(1-2d/m)^t. Define the degree operator N on cube functions by multiplying degree d by d. Uniformly in starts and bounded s,
```
||(L_D-L_C)/gamma + N² L_C||_2 = o(1).
```
Indeed for d<=m/4 put x=2d/m<=1/2. Taylor's formula gives -log(1-x)-x=x²/2+O(x³). With gamma=2t/m², the normalized difference of the two multipliers plus d² exp(-2td/m) has absolute value bounded by
```
C exp(-2td/m) [d³/m + (t/m²)d⁴].
```
One uses |exp(-u)-1+u|<=u²/2 for u>=0. The weighted sums of squared A_S times every fixed degree power are uniformly bounded: the published de-Poissonization proof bounds sum_S A_S² (2z)^|S| with z=exp(-4t/m), then use sup_d d^j/2^d<infty. Thus the low-mode error in L² is O(1/m+t/m²)=o(1). For d>m/4 the positive shell and the sign-twisted negative shell are exponentially negligible by the same theorem even after multiplication by 1/gamma or a fixed degree power. The potentially extreme negative eigenvalues cannot give an additional term of order gamma.

## Hermite limit of the correction

Nemenyi's proof identifies the k disjoint-wedge layer as asymptotically a^k H_k(G)/k!, in the degree 2k. Its squared norm tends to a^(2k)/k!. All other supports vanish in L². The same conclusion holds after multiplication by any fixed degree power: apply the bad-component estimate at 2z to absorb that power; for the wedge layers the factorial tail controls all fixed powers of k. Therefore the pair (L_C,-N²L_C) converges jointly, with the required second-order inner products, to
```
(sum_(k>=0) a_*^k H_k(G)/k!,
 -4 sum_(k>=0) k² a_*^k H_k(G)/k!).
```
The first expression is L. The second is -4 (a_* d/da_*)² L by the generating function of probabilists' Hermite polynomials, which gives the stated expression D. The squared norm is 16 sum k^4 a^(2k)/k!, equal to the stated exponential times the fourth Touchard polynomial. The inner product with L is -4 sum k² a^(2k)/k!, so the difference of chi-square distances divided by gamma tends to 2 E[L D]=-8 exp(a²)(a⁴+a²).

## Total-variation derivative without assuming a second-order Gaussian error

Use TV=(1/2)E|L-1|. Let D_n=(L_D-L_C)/gamma. The absolute-value linearization error after division by gamma is bounded by 2|D_n| times the indicator |L_C-1|<=gamma|D_n|. When a_*!=0, the Gaussian likelihood L has no atom at one, and the joint convergence plus bounded second moments makes the expected error tend to zero. When a_*=0, the squared norm formula shows E|D_n|->0 directly. Therefore the scaled TV difference converges to (1/2)E[sign(L-1) D].

For a_*>0, E D=0 by the Hermite expansion, so the last quantity is E[D 1_(G>a_*/2)]. Under the L tilt, Z=G-a_* is standard normal and
```
D/L=-4 [a_*²(Z²-1)+a_* Z].
```
Integrating above -a_*/2, and using integral_c^infty z phi(z) dz=phi(c) and integral_c^infty (z²-1)phi(z) dz=c phi(c), gives -4 a_*(1-a_*²/2) phi(a_*/2). Symmetry gives the absolute-value expression for negative a_*. Compactness of all a and s in bounded windows upgrades these subsequence limits to the asserted uniform little-o formulas.

The same reasoning for the lazy chain Q=(I+P)/2 has continuous counterpart time t/2 and gamma_lazy=t/(2m²); only the Taylor normalization changes, not D or the resulting functions. No claim is made about the native Hamilton-backbone-weighted walk, uniform stationarity on unweighted classes, or a correction to an unrestricted mixing profile.

## Interpretation

The degree operator is a named spectral observer. Its second power captures the first discrete-clock correction, while the Gaussian shift likelihood captures the zeroth-order comparison. A corrected scalar time alone would give the first derivative chaoses k, not k². This supplies a concrete operator-level distinction between clock location and clock curvature.
