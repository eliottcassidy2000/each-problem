# S183 audit: a vanishing leading fold total can hide a nonremovable angular branch

Sources: [S183 handoff](https://github.com/eliottcassidy2000/math/commit/7a7982db7233b6fbae8a9dbc80f88a2fd4c82b74) and [THM-1680 full checkpoint](https://github.com/eliottcassidy2000/math/commit/19c4ed92595b0854c85bd91c1c22dcdced5e303c). The source's §1 identifies the leading inverse-square-root coefficient B with the entire monodromy defect, and §4 proposes uniform O(t^-1/2) ray decay. Neither assertion is valid unqualified. Here are exact examples and one repaired estimate. This is not a nullcone counterexample.

## 1. Same critical-value germ, vanished leading residue, surviving higher branch

Use x=u² and
P(x)=(x²−1)(x²−3x/2−1)=x⁴−3x³/2−2x²+3x/2+1,
h(x)=P(x)/x.
Consider the angular Laurent symbol L(x)=h(x)²+1. Its continued angular resolvent is the sum of residues selected from the roots near 0 as t→0, as in source §1. Put w²=1/t−1. The roots separate into h(x)=w and h(x)=−w. Each has initially one root near 0. We show one allowed continuation selects the inverse branches X_+(w) tending to +1 and X_−(−w) tending to −1.

**Exact continuation certificate.** The finite critical values of the degree-four rational map h are the roots of the resultant D(v)=Res_x(2P(x)−2vx,2P'(x)−2v). The first polynomial is quartic with leading coefficient 2 and constant coefficient 2, so all finite inverse roots remain finite nonzero. Modulo 7 the Sylvester determinant equals 2+6v+5v²+2v⁴. This degree-four polynomial is relatively prime to its derivative and to D(−v) modulo 7 (Euclidean algorithm), hence the same holds over C for the original degree-four resultant. The critical values are simple and disjoint from their negatives. The degree-four cover has transitive monodromy (connected sphere minus finitely many points). Loops about the finite critical values generate since the infinity loop is their inverse product. On the w-plane a loop around a critical value for h(w) affects only its inverse-cover sheet and acts trivially for h(−w); conversely at the opposite values. Removing the finitely many additional poles/branch points of t=1/(1+w²) does not prevent taking these loops. Thus the two selected inverse roots can be independently moved to the desired roots over a small punctured disk about w=0. This is an actual analytic continuation of the angular resolvent germ, not an arbitrary pair of functions. It does not assert that every prescribed physical global radial contour selects this branch.

Define A_r(v)=1/(P'(X_r(v))−v), X_r(0)=r=±1. Because h(X)=v, d log X/dv=A_r(v). The selected residue sum, up to the common analytic nonzero factor −1/t, is
F(w)=[A_+(w)−A_−(−w)]/(2w).
At x=±1, P'(x)=−3, so both A(0)=−1/3. Hence the inverse-square-root coefficient vanishes exactly. But compute derivatives:
X'=X/(P'(X)−v), B'=P''(X)X'−1, B''=P'''(X)(X')²+P''(X)X'', A''=2(B')²/B³−B''/B².
At +1, B'=−2/3, X''=5/27, B''=40/27 and A_+''(0)=−16/81.
At −1, B'=14/3, X''=11/27, B''=88/27 and A_-''(0)=−160/81.
Therefore the coefficient of w² in A_+(w)−A_−(−w) is 8/9, and F(w)=analytic-in-w² term + (4/9)w+O(w²). The two-fold leading inverse-square-root pole cancels, but a nonzero square-root term remains. Looping around t=1 changes its sign. Thus B=0 does not imply monodromy triviality, even for actual angular resolvents under admissible continuation.

**Make the cancellation identically radial, not an isolated radius.** Let Wrad=sqrt(2s); in original Gaussian coordinates set
H(Z,W)=Z⁶−(3/2)Z⁴(ZW)−2Z²(ZW)²+(3/2)(ZW)³+W²(ZW)².
All terms have degree six. In polar variables Z=Wrad u, W=Wrad/u this equals Wrad⁶ h(u²). Let Q=H²+(ZW)^6. Then its symbol is Wrad¹² L(u²). Constant term in u equals constant term in x. The entire local inverse-root construction scales t by Wrad¹², so B(s)=0 identically on the chosen continuation germ, but the higher branch survives identically for s>0. This refutes the source's deletion criterion for algebraic angular continuation in that generality. The physical radial jump of this particular polynomial is not asserted to have this branch, and Q is not asserted to be a Gaussian nullcone member.

## 2. The ray exponent depends on degree, not just a double zero
In the source normalization E ZW=2, X=Z+W is real centered Gaussian of variance 4. Take the genuinely two-charge homogeneous polynomial Q=X^d with even integer d>=4. The exact fixed integral on the negative real ray is
A(−T)=E[1/(1+T X^d)].
Substitute y=T^(1/d)X. Dominated convergence with Gaussian density bounded by f(0) gives
T^(1/d) A(−T) -> f(0) integral_R dy/(1+y^d) = sqrt(pi/2)/d csc(pi/d),
strictly positive. At d=4 the coefficient is sqrt(pi)/4 and decay exactly T^-1/4 rather than O(T^-1/2). Higher fixed degrees can be arbitrarily slower. The source's L2 needs a degree-dependent bound or a separate nonzero jump premise. This is not a nullcone example (even moments nonzero).

**Restricted repaired L2:** For a nonconstant real polynomial Q of degree d on independent real Gaussian coordinates, rotate coordinates so leading pure x^d coefficient a is nonzero. Condition on all other coordinates; the polynomial in x has fixed leading coefficient a. Factoring over C shows the set |Q|<=epsilon lies in a union of d intervals of length <=2(epsilon/|a|)^(1/d): at least one complex-root distance must be that small. Bounded Gaussian density gives a uniform O_Q(epsilon^(1/d)) small-ball bound. On rays t=T exp(i theta) a fixed positive angle from both real directions, |1−tQ|^(-1)<=C_theta min(1,(T|Q|)^(-1)). Dyadic shell summation yields O_Q,theta(T^-1/d) for d>1, O_Q,theta(T^-1 log T) for d=1 (and constants directly). Thus real-valued Q has a rigorous ray-decay bound, sharp for even pure powers; general nonreal Q and global boundedness of continued A remain separate. A bounded-on-one-ray entire function need not be bounded globally (e.g. exp(−t²)). 

## Scope and archive cross-links
The correct observable is the full odd Puiseux series / monodromy defect, not its first coefficient B. The [foundations atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-foundations.md) emphasizes actual descent rather than scalar agreement. Three pinned lenses: [finite sign-bit survival](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638), [exact joint fiber split](https://github.com/eliottcassidy2000/math/commit/c3c3e24400959c5ed9a18a9bffe35ddf7679fb5d), [integral Kummer overlap](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/absolute_kummer_overlap_integral_clocks_20261209.md). As in [the graft bank](https://github.com/eliottcassidy2000/each-problem/commit/4e961292402a58ddd9296033e2c83e6b00ce763d), the leading projection can erase higher marks. A physical contour-selection proof, full jump algebraicity and analyticity/uniform estimates are still needed for the general Gaussian argument.
