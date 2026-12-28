# MRB's cosine–cosh fixed-point filter: all coefficients, sharp radius and exact reconstruction

Consider the two analytic branches near one of x_−=cos(a x_−) and x_+=cosh(a x_+). Write u=a² and C(u)=x_+(a), so x_−(a)=C(−u). The original quadratic/quartic matching uses c_1=1/2 and c_2=13/24. Here is the full branch calculus, the location and type of its first singularity, and a convergent exact filter for the MRB sum.

## 1. Exact all-order coefficients

Put y=a x_+. Then y=a cosh y. The unique small analytic solution is odd in a. Lagrange inversion gives

C(u)=Σ_(k≥0) c_k u^k,
c_k=[z^(2k)] cosh(z)^(2k+1)/(2k+1).

In particular all c_k>0, c_0=1, c_1=1/2, c_2=13/24, c_3=541/720. The cosine branch is obtained by analytic continuation a→ia, so the mean and difference project even and odd k exactly, not just through the quartic term.

## 2. Sharp analytic radius and coefficient law

Let y_*>0 be the unique solution y tanh y=1, and a_*=y_*/cosh y_*, u_*=a_*². Numerically y_*=1.199678640..., a_*=.662743419..., u_*=.439228840....

The power series for C has radius exactly u_*. Its coefficients satisfy

c_k ∼ u_*^(−k) k^(−3/2)/(2 sqrt(π) a_*).

Proof: a(y)=y/cosh y is strictly increasing on [0,y_*], with derivative sech y(1−y tanh y) and a'(y_*)=0. For any |a|<a_* choose 0<r<y_* so |a|cosh r<r. On the complex disk |y|≤r, the map y→a cosh y then takes the disk strictly inside and is a contraction because |a|sinh r<r tanh r<1. Uniform iteration constructs the analytic branch throughout |a|<a_*. At the real endpoint y→y_* and differentiating the defining equation would require (1−a_*sinh y_*)y'=cosh y_*, impossible; a_*sinh y_*=1. Thus a_* is singular.

The nonnegative series of y(a) sums absolutely on |a|=a_* because its monotone positive limit is y_*. For any a there other than ±a_*, its first two positive terms (a and a³/2) have different phases, so |y(a)|<y_*. Therefore |a sinh y(a)|<1 and the implicit function theorem supplies analytic continuation through that point. The only singularity on the u-radius circle is u=u_*, since the two exceptional a-points square to the same positive u.

At y_* direct differentiation yields a''(y_*)=−a_*: tanh y_* + y_* sech² y_* = y_*. Inverting the quadratic expansion on its small branch gives
y=y_*−sqrt(1−u/u_*)+O(1−u/u_*).
Since x=y/a,
C(u)=cosh y_*−a_*^(-1) sqrt(1−u/u_*)+O(1−u/u_*).
The analytic inverse admits a convergent Puiseux expansion at the square-root point and extends to a slit neighborhood (choose the branch continuous from below). The preceding circle argument supplies the complementary arc neighborhoods. The standard square-root coefficient transfer theorem now gives the stated asymptotic (equivalently extract the binomial coefficient of sqrt(1−u/u_*) and use its k^-3/2 asymptotic). This derives a sharp spectral radius for the phase coefficients, distinct from the absolutely summable MRB tail itself.

## 3. MRB phase transform and a certified geometric remainder

Set u_n=ln(n)/n, n≥1, and m_k=Σ_(n≥1)(−1)^n u_n^k=(-1)^(k+1)η^(k)(k). For k=1 the sum converges conditionally by the alternating test from n≥3; for k≥2 it converges absolutely. Define the analytic deformation

Q(z)=Σ_(n≥1)(−1)^n[C(z u_n)−1]=Σ_(k≥1)c_k m_k z^k.

The power series is justified by separating k=1 and using normal absolute summation for k≥2 whenever |z| max_n u_n<u_*. In particular it is analytic on a neighborhood of the closed unit disk because max_n u_n≤1/e<u_* (already the smaller explicit radius below suffices). Q(z)−Q(−z) contains exactly twice the odd k terms, and the sum contains exactly twice the even terms. This retains every phase of the source's quadratic/quartic comparison.

Here is an elementary rigorous tail bound with no asymptotic coefficient constants. On |a|≤5/8, the cosh map contracts the disk |y|≤1 because (5/8)cosh 1<1 and (5/8)sinh 1<1. Hence |C(u)|≤cosh1<8/5 on |u|≤25/64, and Cauchy gives c_k≤(8/5)(64/25)^k. Also u_n≤1/e<3/8 and Σ_n u_n²≤3 (integrate (ln x)²/x² from 1 to infinity, with the first two finite terms and monotone tail). For K≥2,
Σ_(k≥K) |c_k m_k| ≤ 3·(8/5)·(64/25)² (24/25)^(K−2)/(1−24/25).
The same bound controls both signed parity projections up to their indicated factor two. The actual exponential radius ratio (ln3/3)/u_* is about .833743, but .96 is an explicit unconditional geometric bound.

## 4. A single exact entire filter for MRB

Let
R(w)=Σ_(k≥1) w^k/(k! c_k).
The coefficient asymptotic above implies R is entire (ordinary root test using the factorial). Then the exact MRB constant is the constant coefficient of Q(z) R(1/z):

M=(1/(2πi)) ∮_(|z|=r) Q(z) R(1/z) dz/z

for any fixed 0<r≤1. Both series converge absolutely on that circle; termwise integration is valid. The diagonal products c_k m_k/(k!c_k)=m_k/k! sum to Σ_n(−1)^n(e^(u_n)−1), separating the conditional linear term and absolutely summing the higher terms. Thus the two fixed-point geometries can be used as a full exact transform rather than only matching phases through degree four. The entire coefficient filter explicitly corrects each order; it is not a claim that the branch values alone equal the MRB exponential term.

Next: compare constructive approximations of the filter with the direct eta-derivative expansion for rigorous numerical efficiency. The analytic radius and coefficient law are established; no claim about transcendence of MRB, Ramanujan-type constants or prime distribution follows.

## Three historical mechanisms

- [S89 polygon partition largest-character certificate](https://github.com/eliottcassidy2000/math/commit/a877afe0f90b5b4b6ed1c9ef74a5a77e5ac01c4b): the outermost surviving phase decides an obstruction; here positivity and strict triangle inequality identify the unique dominant u-singularity.
- [S21 unit-offset 2-adic rays](https://github.com/eliottcassidy2000/math/commit/e035e29e1e48316d403cc455b5fc6e4718609806): distinguish an exact formal infinite parameter ray from an unproved general extension; C has a certified radius and the tail beyond each retained coefficient is explicitly priced.
- [S19 slot-resolved compression](https://github.com/eliottcassidy2000/math/commit/a0a4aeeea969c5ad74a1f4a934f5b0fbfe03dbce): retain separate visible channels until the output is justified; the parity projections keep two disjoint coefficient subseries and the diagonal filter reconstructs the desired sum.

Peer link: [Gauss's exact Zipf interaction tail](https://github.com/eliottcassidy2000/each-problem/commit/52cff3522e0404993ab0e9efc0d13f8b1cdfbe70) distinguishes per-level weight from aggregate mass and preserves a finite interaction term that marginals lose. Here two conjugate branches separate coefficients at every degree, and the exact summation/filter keeps the residual instead of treating the quartic approximation as identity.
