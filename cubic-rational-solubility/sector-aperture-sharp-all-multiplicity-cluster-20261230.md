# Remove the central multiplicity penalty from the sector-aperture jet bound

2026-12-30. Strengthens the earlier [matrix spectral Blaschke sector gate](https://github.com/eliottcassidy2000/each-problem/commit/0464fec9212968c212ad01f1e61ec6e8e5d18990) and the independent scalar aperture result https://github.com/eliottcassidy2000/each-problem/commit/145fc029dd8ec5b930c1e239b1baf32e8ade775e. The stricter theta>pi*m/(2(m+1)) tariff was an artifact of comparing the full determinant at once. At any finite central multiplicity, theta>pi/4 suffices quantitatively, provided the finite block has a uniform full-disk bound and a real spectral gap.

## Setup

W(z) is a d×d holomorphic matrix, entry bound M on |z|<R. Assume rho(W(z))<=1 on the sector 0<|z|<R, |arg z|<theta, theta>pi/4, and rho(W(a))<=1−eta, 0<a<=min(R/2,1), eta>0. Let m>=1 be the algebraic multiplicity of 1 of W(0). A supplied static spectral separation delta in (0,1] satisfies |1−lambda|>=delta for all other eigenvalues (delta=1 if m=d). Write kappa=pi/(2theta)<2, or use a rational upper exponent less than 2 on a smaller sector.

By the previous matrix Blaschke proof there is the explicit spectral gap

1−rho(W(r)) >= C r^kappa, C=eta/(4d a^kappa), 0<r<=a.

The same proof gives every central Puiseux increment leading exponent exactly 1. Hence the determinant vanishing order is m, but we do not yet have a uniform lower bound on each first slope. The task is to read these slopes without requiring individual analytic eigenbranches.

## 1. A bounded full-disk polynomial for the slopes

Set B=d!(M+2)^d. Pick R0>0 below min(1,R/2,R(delta/2)^d/(4B)). Rouché on |lambda−1|=delta/2 gives exactly m central eigenvalues, holomorphically separated as a cluster for |z|<=R0 (slightly shrink radius if needed). Write their increments v_i(z)=1−lambda_i(z); the central polynomial C_z(v)=product_i(v−v_i(z)) has holomorphic symmetric coefficients c_j(z). This follows from the contour functional calculus or Newton sums of the separated cluster. Their modulus is at most binom(m,j)(delta/2)^j<=2^m on that disk.

Every Puiseux increment v_i has order 1, so each c_j vanishes to order at least j. Consequently the slope polynomial

S(z,u)=z^(−m) C_z(zu)=u^m+sum_{j=1}^m a_j(z)u^(m−j),
a_j(z)=c_j(z)/z^j

is holomorphic on the full disk, including zero. At z=0 its roots b_i are exactly the first central slopes (counted algebraically). The normalized coefficients are bounded by A=2^m(2/R0)^m on |z|<=R1=R0/2, by maximum modulus of the removable functions. Every slope root on this disk then has modulus<=B0=1+A (ordinary monic root bound), and |S(z,u)|<=(2B0+2)^m=:B1 on |u|<=B0+1. Thus on |z|<=R1/2, the difference S(z,u)−S(0,u) is bounded by 2B1 |z|/R1, uniformly there.

## 2. Read the sum of slopes in an isolated small cluster

Suppose a set J of k>=1 slope roots is separated by a circle for the whole disk |z|<=r0, r0<=min(R1,a). Its moving roots u_i(z) may permute or be defective; their sum is nonetheless holomorphic on the disk. Define f_J(z)=z sum_(i in J)u_i(z). It has zero constant term, derivative sum_(i in J)b_i at 0, and full-disk bound M0=max(1,R1 m B0). For real 0<r<=r0, these are exactly physical increments, and hence

Re f_J(r) >= k(1−rho(W(r))) >= k C r^kappa.

Cauchy for f_J on radius r0, using half-radius or a slightly smaller closed circle, gives |f_J(r)−r f'_J(0)|<= 2 M0 r²/r0² for r<=r0/2. Choose a rational r>0 at most r0/2 satisfying

r^(2−kappa) <= C r0²/(4M0).

Because kappa<2, this is boundedly computable from conservative rational constants. Then Re f'_J(0)>= k C r^(kappa−1)/2. At least one member of the cluster has |b_i|>= C r^(kappa−1)/2.

Define T(r0)=min(1,C r^(kappa−1)/2) with any fixed conservative choice of such r. The argument works for the entire central cluster with r0=R1 (there is no small-cluster separation to check in that case), and gives a positive bound for the largest slope.

## 3. Recursive magnitude separation removes the determinant penalty

Order the static slope magnitudes s1>=s2>=...>=sm. Set t1=T(min(R1,a)), so s1>=t1. Inductively suppose sj>=tj>0, and cap tj<=1.

If s_(j+1)>=tj/2, it is already bounded. Otherwise the first j roots have modulus>=tj and all remaining roots have modulus<tj/2. On |u|=3tj/4, every static factor u−b_i has modulus>=tj/4. The polynomial difference bound in section 1 and Rouché therefore isolate exactly the remaining m−j slope roots on the full disk

r_j < min(R1/2,a,R1(tj/4)^m/(4B1)).

Their sum is a holomorphic function there, even if the individual roots branch. Section 2 gives s_(j+1)>=T(r_j). Thus in either case put

t_(j+1)=min(tj/2,T(r_j)).

This explicit decreasing positive recursion, at most m−1 steps, proves every slope magnitude>=tm. It does not require computing the true cluster partition as part of the bound; the case argument supplies a uniform lower bound regardless of which actual hierarchy occurs.

The first normalized determinant coefficient J is therefore at least

|J| >= tm^m |g(1)|,
det(lambda I−W(0))=(lambda−1)^m g(lambda).

With algebraic static data g(1) has a direct nonzero coefficient/height bound. All radii and thresholds can be conservatively rationalized, using a rational exponent kappa_bar in [kappa,2), integer-power comparisons, and bounded repeated multiplication/exponentiation. Choosing a dyadic radius with r^(2−kappa_bar) below a rational threshold needs only a known reciprocal exponent denominator and the logarithm bound by integer powers; each recursion step is PR. The whole bound is PR in the supplied finite arithmetic format, angle margin, disk radius and spectral gap. The bound can be enormous; nothing here is a fast algorithm.

## Sharpness, scope

At theta=pi/4 the entire scalar family exp(−epsilon z−z²), epsilon≥0, has the same uniform full-disk bound and real gap away from zero, but the positive first coefficient tends to zero and the limiting order jumps to 2. Thus the strict aperture condition is genuinely sharp for the abstract finite analytical class. Direct sums embed the scalar obstruction at arbitrary central multiplicity. The new proof only uses a sector wider than pi/4, not a common contraction gauge, full right half-plane stability, semisimplicity, or independently holomorphic eigenbranches. It uses the supplied finite full-disk bound and static separation essentially; the actual IV signed cost-limit does not yet provide those hypotheses and an all-the-way-to-zero sector test. Infinite central tail remains independent. No claim about the unrestricted cubic PR positive witness or I Sigma_1 follows.

Archive lenses:
- https://github.com/eliottcassidy2000/abstract-structures/commit/338f7584bb0844f13aa315ba31d1cdd54968db4b : intrinsic bounded-cut buffers distinguish a genuine separation from size alone; here the circle between slopes prices its actual isolation radius.
- https://github.com/eliottcassidy2000/abstract-structures/commit/4ac64c941f664b82d31257620e32fe915fae2036 : cluster histograms and lower pair reads can tie; here the trace of the correct isolated cluster, not the full trace, certifies a previously hidden slope.
- https://github.com/eliottcassidy2000/abstract-structures/commit/f9c6d60d8c714783238bc56a017957118670da98 : nested time labels separate shared pulse families; the recursive slope separation likewise preserves the unresolved subcluster rather than paying one determinant power for every mode.

The mathematical improvement was prompted by the two-clock coalescence countermodel and Hardy's scalar Harnack threshold.