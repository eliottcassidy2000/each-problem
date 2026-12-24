# S311: two Gaussian symmetry laws and a critical symmetry-tilt transition in one physical polynomial fiber

Source [S311 recursive wreath atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session311_recursive_symmetry_20261113/WREATH_ATLAS.md), [random growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session311_recursive_symmetry_20261113/RANDOM_GROWTH.md). All colorings represent actual strong tournaments with a common full slot polynomial. In addition to the original independent binary-leaf expectation/concentration, we show a nondegenerate CLT under each of two genuinely different sampling measures, and a sharp phase boundary for a symmetry-weighted distribution.

Use q≥2 distinct rigid equal-Q colors (e.g. S310 supplies 22 at the second level of the Delannoy family). For height d, N=3^d, let e be the exponent of 3 in the actual recursive rotation stabilizer, and E_d=(3^d−1)/2 the maximum. Let A_d(z) be the ordinary class enumerator by exponent; A_0=q,
  A_(d+1)(z)=A_d(z)^3/3+(z−1/3)A_d(z³).
This is the archive's exact physical recurrence.

## I. Uniform independent leaf colors: CLT, not merely concentration

Let X_j be the random child class at height j, e_j its group exponent, and p_j(X) its probability. Let s_j=Σp_j(X)^3 and c_j=Σ e(X)p_j(X)^3. Since the root contributes one iff its three child classes agree, for mean μ_j and variance V_j,
 μ_(j+1)=3μ_j+s_j,
 V_(j+1)=3V_j+s_j(1−s_j)+6(c_j−μ_j s_j).
Indeed the independent child sum has variance3V_j, and its covariance with the equality indicator is 3 times the covariance of one child's exponent with the indicator, namely 3(c_j−μ_j s_j). The probabilities are exactly 3^(E_j−e(X))/q^(3^j) by orbit-stabilizer, so these are explicitly computable from A_j and its derivative.

At level j measured from the leaves, there are N/3^(j+1) independent parent-equality indicators, each with probability s_j. The archive's bound gives
 s_j≤3^(3^j−1)/q^(2·3^j)=(3/q²)^(3^j)/3.
By the triangle inequality in L², the centered sum of all levels j≥h divided by sqrt(N) has norm at most
  T_h=Σ_{j≥h} sqrt(s_j(1−s_j)/3^(j+1)),
uniformly in d. It vanishes doubly exponentially in h. Consequently V_d/N has a finite limit σ²: the centered full sum and the independent bottom h-level block sum differ by at most sqrt(N) T_h, so the square-roots of their normalized variances are Cauchy.

This limit is strictly positive. For q=2, exact V_2/9=0.057698567708333... >.04, whereas T_2<.033 by the displayed geometric bound (first term (3/4)^(9/2)/9 and subsequent ratio≤(3/4)^9/√3). For q≥3, the bottom normalized standard deviation is sqrt((1−1/q²)/(3q²))≥sqrt(8/27)/q; T_1<2/q³ by the same bound, smaller than that deviation. Thus no full cancellation of lower fluctuations is possible.

For fixed h, the lower h levels are the sum of N/3^h independent copies of e_h. The classical iid central limit theorem applies, with limiting normalized variance V_h/3^h. Let d→∞ then h→∞; the uniform L² tail bound transfers convergence to Normal(0,σ²) for (e_d−μ_d)/sqrt(N), for instance by bounded Lipschitz test functions. The difference between μ_d and Nκ, κ=Σ s_j/3^(j+1), is o(sqrt(N)) by the same rapidly decaying tail. Hence
  (e_d−κN)/sqrt(N) ⇒ Normal(0,σ²).
For binary colors κ≈0.09583543107, σ²≈0.05658834209. For q=4, κ≈0.02106391356, σ²≈0.01968505481 (finite exact-integer coefficient evaluations followed by decimal division; these displayed decimals are approximations).

## II. Uniform ORDINARY isomorphism classes: a different CLT and variance

Write C_j=A_j(1) and t_j=3/(C_j²+2). Uniformly sampling a parent ordinary class is equivalent, for the unordered rotated triple, to a mixture: with probability C_j²/(C_j²+2) sample three iid uniform child classes, and with probability 2/(C_j²+2) sample one uniform child and repeat it three times. This weights each nonconstant rotation orbit once and each constant triple once, as required. Actual parent equality probability is t_j.

For uniform class sampling let mean m_j and variance W_j. Each child marginal is uniform, even conditional on equality vs inequality. Thus Cov(sum,I)=0. The conditional variance of the exponent sum in the constant case is 9W_j; the nonconstant conditional variance from the iid mixture is (3C_j²−9)/(C_j²−1) W_j. Therefore
 m_(j+1)=3m_j+t_j,
 W_(j+1)=3(C_j²+6)/(C_j²+2) W_j+t_j(1−t_j).
The normalized variance is strictly positive from the first level, increases monotonically, and converges because t_j and 4/(C_j²+2) are summable (C grows doubly exponentially). Centering limit κ_u=Σt_j/3^(j+1) exists.

For a direct CLT coupling, take h=floor(d/3). Generate independent uniform height-h classes in all bottom blocks. At upper nodes, the exact parent sampling mixture differs from the iid construction with probability at most 2/(C_j²+2), and iid equality adds one with probability 1/C_j². The union bound over all upper nodes is at most N Σ_{j≥h}(3/C_j²)/3^(j+1), which decays faster than any inverse power of N. Thus except with probability tending to zero, the entire exponent is the sum of N/3^h independent copies of the height-h exponent (no upper contribution). The centered summands are bounded by O(3^h)=O(N^(1/3))=o(sqrt N), so the triangular-array Lindeberg CLT applies as W_h/3^h→σ_u²>0. The exact mean correction from the omitted t_j terms is o(sqrt N). Uniform classes therefore also have a CLT, but different constants: for binary κ_u≈0.18537742067, σ_u²≈0.11828686412. This compares the two measures, not merely their expectations. Uniform labelled sampling weights a class in proportion to 3^(-e), so it suppresses high symmetry relative to uniform class sampling.

## III. Binary symmetry tilt: an exact condensation threshold

Now specialize to q=2 and sample ordinary classes with weight z^e, z>0. Normalize
 Z_d(z)=z^(-E_d) A_d(z).
Then exactly
  Z_(d+1)(z)=Z_d(z)³/(3z)+(1−1/(3z)) Z_d(z³),  Z_0=2.
There are precisely two maximum-exponent classes (monochromatic leaves), so their cumulative probability is 2/Z_d(z). For z≥1/3 the normalized sequence increases in d, by induction from Z_1=2+2/z and positivity. It decreases with z, since every term is a nonnegative multiple of z^(-deficit).

For 1≤z≤33/4=8.25, lower-bound the recursion by x↦x³/(3z)+2−2/(3z) on x≥2. At z=33/4 its difference from x has minimum (6z−2−2z√z)/(3z)>0 (squaring verifies the positive inequality). Monotonicity in z extends divergence to all smaller z. Once the normalized sum exceeds √(3z), the lower cubic iteration gives doubly exponential divergence. For z<1 use monotonicity too.

For z≥17/2=8.5 the normalized sums are uniformly bounded by 29/10. Use
 Z_d(z³)≤2+(Z_d(z)−2)/z²
since every nonmonochromatic class has an integral deficit at least one. At z=17/2 the resulting upper recursion maps [2,29/10] into itself (rational arithmetic); monotonicity extends to larger z. Thus maximum-order probability has positive limit there.

### Unique critical z and discontinuity
For z in [8.25,8.5], c(z)=Z_inf(z³) exists and is finite. The recursion is bounded at z iff the limiting cubic
 x=x³/(3z)+(1−1/(3z))c(z)
has a root x≥2. Sufficiency follows by inductively bounding Z_d(z) by that root and all Z_d(z³) by c(z); necessity follows by passing to the limit. The cubic difference at x=2 is positive and its minimum on x≥2 is at x=√z. Hence boundedness is equivalent to
  c(z) ≤ R(z) := 2 z^(3/2)/(3z−1).
The right side is strictly increasing for z>1, while c(z) is nonincreasing and continuous here. For continuity, use Z_d(y)≤3 at every y≥10, all deficit coefficients nonnegative, to get a uniform derivative bound on y≥500 by comparison at y=10; the pointwise limit inherits this bound. Therefore there is precisely one critical z_c within the bracket, characterized by equality:
  Z_inf(z_c³)=2 z_c^(3/2)/(3z_c−1).
At z=z_c the unique possible positive fixed point is √z_c, so the limiting probability of the two maximal-order classes is 2/√z_c. For every z<z_c it is zero; for z≥z_c it is positive. The jump is an exact physical symmetry-tilt transition in a fiber of identical full slot polynomials.

### Certified numerical bracket
At y≥500, put Δ_d(y)=Z_d(y)−Z_(d−1)(y). Since 2≤Z_d(y)≤3, Δ_(d+1)(y)≤(9/y)Δ_d(y)+Δ_d(y³). Thus sup_{y≥500} y Δ_d(y)≤2ρ^(d−1) with ρ=9/500+1/500²=4501/250000. Consequently
 Z_inf(y)−Z_d(y) ≤ (2/y) ρ^d/(1−ρ).
Using exact rational recurrence at depth4 for y=z³, compare lower and upper values squared to R(z)²=4z³/(3z−1)². Exact comparisons show lower Z_4(8.3225³)>R(8.3225) and upper Z_4(8.3226³)+tail<R(8.3226). Hence **8.3225<z_c<8.3226**, with numerical approximation 8.322501637... (approximation only; bracket certified). The discontinuous maximal-group mass at threshold is about .6933.

## Connections and replay
S310 exponential rigid equal-polynomial Delannoy palette, S273 random orbit tilt, S303 exact frame mass/automorphisms are archive-cycle roots. The two measures separate a physical labeling experiment from the A000568 ordinary class distribution, while the symmetry tilt yields a transition neither measure sees. KPS's S232 integer packing character and Shannon's signed C3 stabilizer graph give complementary exact group-coordinate laws.

Exact recurrence coefficient moments through height4 for q=2,3,4,22 and uniform-class recurrence through height6 agree with the expressions above; rational critical bracket computed with exact numerator/denominator arithmetic and the explicit tail bound. These are proofs of distribution and phase behavior for the constructed physical family, not a global distribution theorem for all tournaments or a Chan–Pak resolution.
