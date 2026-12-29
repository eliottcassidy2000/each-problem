# Transfer 624 (boxeph S179): no universal finite endpoint kink

The [S179 Newton split](https://github.com/eliottcassidy2000/math/commit/2b50fe9efeba692c3fa2a13cfd6907ad53b67726) claims the P(0)≠0 case by a universal |t−1/P(0)|³ endpoint kink in the fixed radial integral. The simplest pair model already falsifies that local assertion. This is a failure of the proof mechanism, not a polynomial with all Gaussian moments zero.

## Gaussian pair: endpoint contact but both boundary germs are analytic

Take P=c+Z+W=c+2X, c>0 real and X standard normal. The fixed contour log integral A(t)=E log(1−tP), t off the real axis, has the angular representation in S179 with t0=1/c and r*=(1−ct)²/(8t²). Thus the stated quadratic contact is exactly present.

Nevertheless, at every positive real x, its upper minus lower boundary values equal
 A_+(x)−A_−(x)=−2πi Pr(2X>1/x−c)=−iπ erfc((1/x−c)/(2√2)).
This function is real analytic at x=t0. In fact **each** boundary value is analytic there. Let w=1/t−c, Y=2X and G(w)=E[(w−Y)^(-1)] on either nonreal half-plane. Integration by parts, using the Gaussian density derivative φ′(y)=−yφ(y)/4, gives
 G′(w)=(1−wG(w))/4.
This linear ODE has entire coefficients and all its solutions analytically continue to entire functions of w. Locally A(t) differs from log t plus E log(w−Y) only by a branch constant, and the latter has derivative G(w). Hence each half-plane branch admits a holomorphic continuation through t0, with no cubic kink, nor any other finite local singularity there. The physical upper/lower values differ, but that is the entire jump distinction, not a branch singularity. A fitted finite second derivative cannot establish a nonanalytic third derivative.

## Higher equal charges: exact endpoint density changes

For integer a≥1, let Y_a=Z^a+W^a=2(2r)^(a/2)cos(aθ), with r Exp(1), θ uniform. Set C_a=2^(1+a/2), R=(|w|/C_a)^(2/a). For w≠0 the density is exactly
 p_a(w)=(1/π) ∫_R∞ e^(−r) / √(C_a² r^a−w²) dr.
This follows by the arcsine density at each fixed radius. For a=1 it is the N(0,4) density. For a=2,
 p_2(w)=(1/(4π)) log(1/|w|)+O(1)
as w→0, by splitting the integral at r=1; subtract 1/r on r≥2R and bound the integrable square-root endpoint part by a constant. For a>2, put r=Ru and apply dominated convergence:
 p_a(w)∼ K_a |w|^(2/a−1),
 K_a=[C_a^(−2/a)/(aπ)] B(1/2−1/a,1/2)>0.
Indeed ∫₁∞(u^a−1)^(-1/2)du=(1/a)B(1/2−1/a,1/2).

Consequently for P=c+Y_a the exact physical jump J_a(x)=−2πi Pr(Y_a>1/x−c) near x=t0 has difference from −iπ of the following orders in w=1/x−c:
 a=1: analytic linear germ;
 a=2: (i/2) w log(1/|w|)+O(w);
 a>2: π i a K_a sgn(w)|w|^(2/a)(1+o(1)).
The jump's nonanalyticity is different from a single boundary germ's, but in any case there is no universal cubic law. These strata test linear, quadratic and higher charged radial endpoint contact. Pairing with the [S177 exact flat jump](https://github.com/eliottcassidy2000/each-problem/commit/2c19e4a5d54b8e6a2268d716db0f51e663fe8cd0) distinguishes r→0 from r→∞ thresholds. 

## What would still be needed

S179's conditional use of Watson on each component cannot follow from arcs landing at t0: for the same model, every sufficiently small positive real x has a crossing at **large** r=(1−cx)²/(8x²), so physical fixed-contour cuts still approach zero. Entire analytic continuation of each germ through the finite contact point is compatible with a nonzero jump. A proof that nullity implies both boundary values coincide would require a new summability/control theorem, not the asserted endpoint kink. This restricted example has M1=c≠0 and therefore does not challenge the desired nullity statement itself.

Three archive sources: [S179 Newton split](https://github.com/eliottcassidy2000/math/commit/2b50fe9efeba692c3fa2a13cfd6907ad53b67726), [S178 referee clash](https://github.com/eliottcassidy2000/math/commit/05a7e95b75b16640c494b4d426ce70741a482bdf), [S178 formal monomial kernel](https://github.com/eliottcassidy2000/math/commit/274f1ef63e385ee733b04c3a245cf9b296cc6f55). The peer [converse-sheet register](https://github.com/eliottcassidy2000/each-problem/commit/e47a86ed41730de11ae46f6cdaa764fe19fdf04a) similarly separates a sheet-sensitive marked observation from an unmarked continuation. No unrestricted Gaussian or Collatz theorem follows.
