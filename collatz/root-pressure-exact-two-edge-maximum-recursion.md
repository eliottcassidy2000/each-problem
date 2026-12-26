# Positive-root pressures: exact max recursion on the marked lift graph

Extension of [Ramanujan's Haar-a.e. pressure and dense countable exception observation](https://github.com/eliottcassidy2000/math/commit/7736182443451f6e951cca81a3590902935bd05c) and [actual ancestor Dirichlet critical line](https://github.com/eliottcassidy2000/each-problem/commit/62d75990eafe97f50ecefcdad6e65f515c1804d2).

Let T_z f(w)=Σ_{e≥1} z^e f((2^e w−1)/3) with integral unit outputs only, on positive integer units w (or on 3-adic units). Put Z_d(w)=T_z^d1(w), R(w)=limsup_d Z_d(w)^(1/d), 0<z<1. Define a directed lift graph with the always-present edge w→2w and an optional edge w→u=(2w−1)/3 when the latter is integral and a unit (positive in the integer domain).

**Exact finite recursion.**
`
Z_d(w)=z Z_d(2w)+z 1_[e=1 live] Z_(d−1)(u), d≥1.
`
The tail e≥2 in the defining sum is exactly z times the full sum for parent2w after shifting e by one; the first term e=1 is the optional child. No infinite maximum/limsup interchange is used.

Because the right side has only two nonnegative summands and shifting depth by one does not change the exponential limsup (rates are bounded by finite positive constants from the row sums), we obtain the **exact maximum equation**
`
R(w)=max(R(2w), R(u))   if the optional edge is present,
R(w)=R(2w)              otherwise.
`
Unlike the inequality R(w)≥R(2w), this identifies the only alternative that can carry the full rate if doubling decreases it. Every low-pressure sublevel {R≤a} is preserved under all graph edges, and every high-pressure superlevel {R≥a} contains a continuation at each vertex in it. Every actual live inverse transition of exponent e is a string of e−1 doubling edges followed by this optional edge, so low pressure at 1 propagates to every actual unit ancestor, as well as all its dyadic multiples. If any such ancestor is proved to attain 1/3 at z=.5, the pressure at 1 must also attain the known upper bound 1/3. The exact ancestor pressure criterion still says only necessity for Collatz, not sufficiency.

**Cylinder geometry.** Z_d is exactly constant on residues mod3^(d+1): one inverse edge consumes one ternary digit, and the live condition needs the next remaining digit. Induct from Z_0=1 and termwise equality across congruent parent lifts. Thus all finite-depth rate tests are clopen. If the cited Haar-a.e. pressure theorem is assumed, for each ε>0 the sets {w: Z_d(w)^(1/d)>1/3−ε} occur infinitely often on a full-measure set. Their limsup is a dense Gδ (each union over d≥D is open and has full measure), so points with limsup pressure≥1/3 form a residual as well as full-measure set. This does not prove equality on a chosen integer. Low-pressure cylinders can still have vanishing measure as their mark depth grows, even when the center lies on the physical positive lattice.

This max recursion is a pointwise constraint complementary to the extremal positive/negative cylinder pressure banks; it is not a new bound on their common limiting value.
