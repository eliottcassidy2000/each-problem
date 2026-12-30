# S63: A finite Toeplitz spectral certificate for exact rational clearance

Source [Klein S63](https://github.com/eliottcassidy2000/math/commit/5f0ffd29a11afeb46c9e1bc36ac8e5b506c488b7), logical archive index 2730. The archived experiment averaged the clearance against Fejér kernels centered at **zero**, where the clearance is zero; the drift downward is real but is not a general spectral obstruction. The code explicitly did not run the suggested optimized SDP. We prove an exact finite spectral decision criterion for the literal function. This does not assert that a relaxed multi-speed optimization has no integrality gap.

Let S be a nonempty finite positive integer speed set, V=max S, G(t)=min_{v in S} ||vt|| on the unit circle, M=max G. Write Ġ(k)=integral G(t)e^{-2πikt}dt. For d≥0 define the Hermitian Toeplitz matrix T_d=(Ġ(i-j))_{0≤i,j≤d}. Let L_d=λ_max(T_d).

## 1. Optimized spectral bound and a sharp-order gap

By Parseval, L_d is the largest integral G(t)|p(e^{2πit})|²dt over polynomials p of degree≤d with coefficient squared norm 1. Thus L_d≤M, nondecreasing in d. Equality is impossible at finite d: G has finitely many maximizers (each linear piece has nonzero slope), whereas every nonzero polynomial has only finitely many zeros on the circle.

Use the positive kernel of degree 2(m−1), for m≥2,
F_m(x)=sin²(πmx)/(m sin²(πx)), J_m=F_m²/Z_m,
Z_m=sum_{|k|<m}(1−|k|/m)²=(2m²+1)/(3m).
J_m(t−t*) is itself a normalized squared modulus of a polynomial of degree 2(m−1) at any marked maximum t*. The triangle kernel is simply squared, not held at the zero phase. Since G is V-Lipschitz on the circle,
M−L_{2m−2} ≤ V integral ||x||J_m(x)dx ≤ 3V/(4m).
Indeed F_m(x)≤min(m,1/(4m x²)) on |x|≤1/2. Split the first moment integral of F_m² at x=1/(2m); the inner part is 1/4 and the outer part ≤1/4. Divide by Z_m≥2m/3.

There is a matching order lower bound for every fixed S. Let K be the number of global maximizers. For sufficiently small ε, {G>M−ε} consists of at most K intervals of total length at most 2Kε, because all one-sided slopes have magnitude at least 1. A normalized squared modulus polynomial of degree d has pointwise density ≤d+1 by Cauchy–Schwarz. Set ε=1/(4K(d+1)) once small enough. At least half its mass is outside this set, giving
M−L_d ≥ 1/(8K(d+1)).
Thus the optimized gap is Θ_S(1/d), rather than a nonzero irreducible spectral gap. This is a fixed-board estimate, not uniform in unbounded V or K.

## 2. Exact finite rational threshold

For h=a/q rational, q≥1, if M>h then M−h≥1/(2Vq). In fact at a maximum the left linear piece is u t+b and right piece −v t+c with u,v∈S and integer intercepts. Their intersection gives t=(c−b)/(u+v), so M has reduced denominator ≤2V. This includes an apex of a single triangular wave with u=v. Choose m=2V²q+1. Then
3V/(4m)<1/(2Vq).
Consequently the *finite* test
M≤h  iff  h I−T_{2m−2} is positive semidefinite
is exact, with strict M>h witnessed by a positive Rayleigh excess. (The chosen m is conservative.) No need to enumerate a list of point witnesses once the literal moments are known, but computing those moments still depends on the actual named speed set.

Those moments also have an exact finite formula. Let x_i be the rational slope-change points on the circle, Δ_i the right-minus-left slope jumps. Then Ġ(0) is the rational trapezoid integral and for k≠0
Ġ(k)=−(4π²k²)^{-1} sum_i Δ_i e^{-2πikx_i}.
This follows from the second derivative as a signed atomic measure, including the seam at 0. The entries off the diagonal are algebraic multiples of 1/π² because every x_i is rational. In particular write T_d=Ġ(0)I+A/π² with algebraic Hermitian A. For rational h different from the mean, h cannot be an eigenvalue, since that would make the transcendental π² algebraic. For h=mean and d>0, positivity holds exactly when A=0, by its trace zero; here the chosen degree test already distinguishes M>mean. This gives an exact sign decision by certified algebraic approximations (or zero check at the mean), not merely numerical convergence.

## 3. Diagnostic on the actual S63 construction

For n=14, S={1,...,12,182}, marked t*=14/183, the old zero-centered averages are reproduced. Direct numerical trapezoid with 131072 nodes:
| d=m−1 | centered F_m | shifted F_m | shifted J_m (degree 2d) |
|---:|---:|---:|---:|
|7|.029554916|.034724954|.037772164|
|14|.018938038|.039833432|.043095274|
|61|.007058948|.050079720|.054773377|
|128|.003949686|.058098328|.062402946|
|512|.001265694|.058942728|.058199141|
|2048|.000385435|.064067058|.067281050|

Non-monotonicity of a particular translated kernel does not contradict the monotone optimized eigenvalue. These approximations are diagnostics; the exact proof above handles every degree and board. The cited S63 grid does not certify the global covering minimum. Compare [Gauss's actual all-height AP plus tail maximum and aperture theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/7f40605a3b204d9b60e52a553d300fa6fcaa9f3c), which supplies global shape in that restricted family independently.

Three fresh archive mechanisms: [near-optimal positive BSD Fejér guards](https://github.com/eliottcassidy2000/math/commit/2022ffc4b7556cea1500b71b98e1152ee90548f4) show the importance of marking the evaluation point; [interval Toeplitz nodal inertia](https://github.com/eliottcassidy2000/math/commit/a007fdfde8a5782640535e3a6e17e0d140369c68) converts a spectral sign to a physical arc count; [positive four-replacement safe-mass tariff](https://github.com/eliottcassidy2000/math/commit/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c) distinguishes an actual safe set from a scalar bound. Here the marked cusp and rational height gap set an explicit spectrum budget. No unrestricted LRC, Hardy, BSD, or relaxed Delsarte certificate for an unknown speed set follows.
