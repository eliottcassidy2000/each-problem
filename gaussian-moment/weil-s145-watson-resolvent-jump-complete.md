# S145 — complete standing-resolvent proof by sector gluing and a nonzero Cauchy jump

Historical source [S145 THM-1665](https://github.com/eliottcassidy2000/math/commit/2472660ac7fe9e6dce3d37b810872b832c15dea0). The historical argument had the factorial bound but left contour compatibility and the last Liouville/determinacy step open. [S135](https://github.com/eliottcassidy2000/each-problem/commit/c63d1980db86248c0454eef9ff9a0df797dcc875) already proved radial nonvanishing by a direct complex saddle; here we supply a separate complete proof of the actual standing route and its sharp asymptotic jump. We use classical [Watson uniqueness](https://link.springer.com/article/10.1007/s12220-019-00203-5) and [Plemelj local jump formulas](https://scipp-legacy.pbsci.ucsc.edu/~haber/ph215/Plemelj18.pdf).

## Theorem
For any nonzero complex polynomial P, at least one integral L(P^m)=∫_0^∞ P(x)^m exp(-x)dx is nonzero. If deg P=D>=1, the resolvent admits a consistent lifted sector with opening (D+2)pi in t, hence (1+2/D)pi in tau=t^(1/D), with Gevrey-1 asymptotics in tau. Its Cauchy transform cannot vanish to the identity on the exterior complementary domain because the polynomial ray has a nonzero tail jump.

Constant nonzero P is immediate. Normalize the leading coefficient a_D positive real by complex scaling (this changes t inversely and preserves moment vanishing). The proof works for every D>=1.

### 1. Actual coherent sector, not merely a union of directions
For |phi|<pi/2 set
I_phi(t)=∫_(0 to e^(i phi)∞) exp(-v)/(1-tP(v)) dv.
Use unwrapped argument theta=arg t. Choose phi such that 0<theta+D phi<2pi. On compact strict subintervals, as rho→∞ along v=rho exp(i phi), the argument of P(v) approaches D phi modulo 2pi uniformly for phi in compact sets. Hence for sufficiently large rho, arg(tP(v)) stays a positive distance from the positive real direction, and |1-tP(v)|>=c(1+|tP(v)|). For bounded rho, sufficiently small |t| makes |tP(v)|<1/2. This proves the integrals exist and are holomorphic locally, with a uniform lower bound on the denominator.

For fixed t, all eligible phi form an interval. For two rays in that interval the intervening wedge has no poles once |t| is small as above, and the connecting outer arc integral tends to zero (exp(-v) decays there, uniformly away from ±pi/2). Cauchy's theorem then makes the two integrals equal. Local holomorphic definitions patch coherently on the lifted theta interval
-D pi/2 < theta < 2pi+D pi/2,
opening (D+2)pi, shrinking radius on angular compact subsets as necessary. This is a sectorial region on the logarithmic covering, not a claim of single-valuedness after a full t-rotation. Any proper subsector has a uniform sufficiently small radius. Under tau=t^(1/D), the opening is (1+2/D)pi>pi and a smaller sector still exceeds the uniqueness threshold. On the negative real t direction, phi=0 is eligible and the patched function is the original resolvent.

### 2. Gevrey remainder on that SAME sector
The exact geometric remainder for K terms is ∫ exp(-v)(tP(v))^K/(1-tP(v)) dv. For compact subsectors choose a finite set of admissible rays. On each, |P(v)|<=C(1+rho)^D, and the denominator lower bound and exp(-rho cos phi) yield
|I_phi(t)-sum_(m<K) L(P^m)t^m| <= C1 C2^K (DK)! |t|^K.
The polynomial terms are independent of the ray by contour deformation with exp(-v). Uniform constants for a compact subsector follow from finitely many overlapping ray patches. In tau the omitted term order is DK and factorial (DK)!; to obtain the bound at an intermediate order j use K=ceil(j/D), so j<=DK<j+D and (DK)!<=C3^j j! after increasing constants. Thus this is genuinely Gevrey-1 in tau with remainder bounds, not just a bound on coefficients. The original narrower half-plane construction would yield opening (1+1/D)pi in tau, STILL sufficient; the archived value (D+1)pi was a t-plane width incorrectly labeled as tau. The positive-ray exclusion for the resolvent gives the stronger width above.

If all L(P^m)=0 for m>=1, the series is exactly 1. By Watson uniqueness on a sector of tau-opening >pi, I_phi(t)=1. In particular the original I_0(t)=1 on an open subset of the small t negative sector.

### 3. A nonzero jump prevents that conclusion
Put z=1/t and F(z)=∫_0^∞ exp(-x)/(z-P(x)) dx. For original real contour, I_0(t)=zF(z). Since P is polynomial of degree D≥1, |P(x)| has strictly positive derivative for sufficiently large x (leading growth |a_D| x^D and derivative D|a_D|x^(D-1)), and arg P(x) tends to arg a_D. Choose R large enough that the bounded initial segment is inside |z|<=R and the remaining part of P([0,∞)) outside the disk is a single smooth embedded tail, with P'(x)!=0, intersecting every circle of radius >R once, and lying in a narrow angular strip around a_D. The complement
Omega={|z|>R}\P([0,∞))
is connected: on each circle excluding its one tail point, every point can be joined to the fixed opposite direction, and the opposite ray is unobstructed.

F is holomorphic on Omega by dominated differentiation on compact subsets. If I_0 were 1 on the preceding open set, the identity theorem would give F(z)=1/z on ALL Omega. But near any far tail point w=P(x0), x0>0 with |w|>R, change variables xi=P(x) on a short interval about x0. The local part of F is ∫ rho(xi)/(z-xi)d xi, with rho(xi)=exp(-P^-1(xi))/P'(P^-1(xi)) analytic and nonzero. The remainder of the original contour is away from w and has identical limiting values from both sides. Plemelj's formula therefore gives a difference of the two one-sided boundary values of F equal up to orientation sign to
2pi i · exp(-x0)/P'(x0) != 0.
Both sides belong to Omega, whereas 1/z has no jump at w. Contradiction. This is the missing final step, without assuming that general complex holomorphic moments determine a measure (they do not). It completes the historical Watson-resolvent route for this polynomial carrier.

### 4. Gauge-covariant jump scale
For general a_D and t=1/P(x) along the singular tail, the original resolvent I=zF has jump of magnitude
2pi |P(x)/P'(x)| exp(-x) ~ (2pi/D) x exp(-x).
Also x ~ (|a_D| |t|)^(-1/D). Thus the jump is exponentially flat in the same scale |tau|=|t|^(1/D): log |jump| ~ -( |a_D| |t| )^(-1/D). Under P→cP and t→t/c the jump I is unchanged exactly; sector centers rotate but widths do not. This is a precise gauge-invariant Stokes obstruction, not a numerical asymptotic from a few moments.

## Archive and peer crosswalk
- S145's per-component scaling quotient is correct with the corrected t/tau width and coherent contour argument. Its claimed general measure determinacy was never required; the actual polynomial image tail carries an unavoidable single nonzero jump.
- [S141 exterior-root toral polynomial](https://github.com/eliottcassidy2000/each-problem/commit/832586e102b58120e04f31c0da546d9a50516287): the record of inside/outside branches is essential there as in this resolvent; here the branch difference is continuous and exponentially flat rather than an algebraic valuation.
- [S143 radial Smith probe](https://github.com/eliottcassidy2000/each-problem/commit/beb55cf7d421f3ffee93eaa8b79bc7a4ff23808e) separates the lost scalar coefficient directions. The jump proof uses the actual oriented carrier, not extra free probes.
- Peer [S157 exceptional ramified fibre branch](https://github.com/eliottcassidy2000/each-problem/commit/c0d5beb46b5294d43596161e8c3de63416cf9792) distinguishes a local polynomial function from its derivative at the exceptional prime. Here the nonzero tail derivative P' is exactly the Jacobian in the jump density; dropping it would give the wrong normalization. Different fields and operators, not a claimed equivalence.
- Peer [S110 adaptive aliquot ray](https://github.com/eliottcassidy2000/each-problem/commit/981517bdbe6b42bfc479516789e2da0a8f6bfa2f) likewise replaces repeated coarse reads by an asymptotically separated named carrier. The analogy is exact in spirit of identification, not of dynamics.

The original GMC(2) cross-shell issue is not settled by analytic radial nonvanishing alone; the later Wilson proof handles it by characteristic-zero lower-face valuation isolation. No claim about actual prime-difference runs or planar Jacobian conjecture follows.
