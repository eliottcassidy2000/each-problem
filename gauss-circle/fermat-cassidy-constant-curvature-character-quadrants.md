# Cassidy constant: calibrated angles, curvature pair, and the three-character Hardy register

**Status:** Exact definitions, unconditional calibrated transcendence, elementary equivalences and local Pollock theorem. Neither Hardy's inequality nor the global Pollock or Collatz conjecture is solved. Source: conversation corpus section containing the original Jacobi/Poisson tournament-angle definition, owner request 2026-12-29 01:03 UTC. S7044 archive package read in full, including its replay.

## 1. The literal source and an important correction

For odd n≥5 let c_n count unordered triples of distinct pairwise-coprime positive odd integers with sum n, and r_n=(c_n+(1-(2/n))/2) mod 2 (Jacobi symbol). Define rho_T=4e^(-pi) sum r_n pi^(n-2)/(n-2)! and Theta_T=2pi rho_T/arccos(rho_T), in units per full turn, not degrees. The source gives about 0.996939139550 and 80.03886. The archived [period-12 Jacobi model](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-jacobi-tower.md) is explicitly a conditional identification from twelve decimals, with r'_n=1 on n mod 12 in {3,5,9}. Its closed exponential expression applies exactly to rho_P, the periodic model.

**These are NOT equal.** Independently enumerating literal triples gives agreement at n=5,7,...,27; at n=29 the nine triples are (1,3,25),(1,5,23),(1,9,19),(1,11,17),(1,13,15),(3,7,19),(5,7,17),(5,11,13),(7,9,13). Jacobi (2/29)=-1, hence r_29=0 but r'_29=1. If w_n=4e^(-pi) pi^(n-2)/(n-2)!, then w_(n+2)/w_n=pi^2/[n(n-1)]. Thus the total tail after n=29 is bounded by w_29 * t/(1-t), t=pi^2/(29*28)<.013. In particular

    (1-t/(1-t)) w_29 ≤ rho_P-rho_T ≤ (1+t/(1-t)) w_29.

Numerically this places the difference between 4.15e-16 and 4.26e-16: enough for identical twelve-digit rounding but strictly nonzero. The periodic model's finite exponential transcendence argument under Schanuel, as proposed by Lagrange, does not automatically apply to the literal coprime triple series. This is a decisive identity audit, not a transcendence disproof.

## 2. Two precise transcendental calibrations, and the curvature companion

I favor Hadamard's intrinsic reference C_80=1-u, u=cos(pi u/40) in (0.99,1), approximately .00306381539976537. It differs from 1-rho_T by approximately 2.95495e-6. The map is a global contraction because a=pi/40<1, and evaluating it at endpoints isolates the root. If u were algebraic irrational, z=exp(i pi u/40)=(-1)^(u/40) would be transcendental by Gelfond-Schneider, yet z^2-2uz+1=0. If rational, z is a root of unity and rational algebraic integer 2u must be an integer, impossible. Thus u and C_80 are transcendental. At the reference fixed point the radial spherical angle is a(1-C_80); its cap area is exactly 2pi C_80 on the unit sphere.

For a closer *integer multiple* calibration, Ramanujan's v=99693913955/10^11 gives C_turn=2pi v/[26149 arccos(v)]≈.00306087665259, with exact reference turn Theta*=26149 C_turn. Since arccos(v)/pi cannot be algebraic irrational (Gelfond-Schneider and z+z^-1=2v), or rational (root of unity forces 2v integer), C_turn is transcendental. This is a calibrated turn, not the exact Theta_T. For the exact original full-turn normalization C_exact=Theta_T/26149, transcendence remains open. Requiring a transcendental constant with a nonzero algebraic multiplier equal to Theta_T is equivalent to proving Theta_T transcendental; it is not a matter of redefining the units. The numerical ratio is close to 26149, not an exact integer.

There is a natural **three-curvature fixed-point family** using the very same a. Define continuous analytic F(K,u)=sum_{j≥0}(-K)^j (a u)^(2j)/(2j)!; at K=+1,0,-1 it is respectively cos(au),1,cosh(au). On u in [0.99,1.01], all K in [-1,1], absolute derivative at most a sinh(1.01a)<.007, and F maps the interval inside itself. There is a unique small branch u(K). (The hyperbolic map can have other distant roots; we do not assert global hyperbolic contraction.) The negative-curvature gap C_h=u(-1)-1≈.00310504010973855 is **also transcendental**: if h=u(-1) were nonzero algebraic, exp(pi h/40)=(-1)^(-i h/40) would be transcendental by Gelfond-Schneider, contradicting z^2-2hz+1=0. Euclidean u(0)=1. The curved pair brackets the parabolic quadratic proxy pi^2/3200 in this example; that proxy is independently transcendental by the transcendence of pi.

Writing z=Ka^2, the analytic implicit equation gives

    u(K)=1-z/2+13z^2/24-541z^3/720+O(z^4).

The derivative in u of the implicit relation equals 1 at z=0, so the local analytic expansion is legitimate. Derivation: substitute u=1+Az+Bz^2+Dz^3 into 1-z u^2/2+z^2 u^4/24-z^3 u^6/720; match A=-1/2, B=-A+1/24=13/24, D=-(A^2+2B)/2+A/6-1/720=-541/720. Thus for small a, C_h-C_80=13a^4/12+O(a^8); cubic terms cancel by symmetry. For the 80-sector a the numerical difference is .00004122470997 vs the fourth-order proxy .00004122129503. This is an addition-and-exponentiation law for the curvature companion, not a proof of arithmetic cancellation.

## 3. A literal third discrepancy problem and an exact Hardy reduction

The [Hardy conjecture](https://arxiv.org/abs/2305.03549) in squared radius X asks for every eta>0 the error between the square lattice point count and pi X to be O_eta(X^(1/4+eta)). [Miller–Schmid's exposition](https://sites.math.rutgers.edu/~sdmiller/voronoi/miller-schmid-expos.pdf) explains the classical relation with Dirichlet's divisor problem. Use the real character chi_4 (0 on even numbers, +1 on 1 mod4, -1 on 3 mod4). Define

    D(X)=sum_{ab≤X}1; C(X)=sum_{ab≤X} chi_4(b);
    W(X)=sum_{ab≤X}chi_4(a)chi_4(b)=sum_{n≤X}chi_4(n)d(n).

Then the circle count is 1+4C(X) by the sum-of-two-squares formula. W, the doubly twisted divisor sum, is the third exact character sector suggested by the source's three-parent covariance and signs. Its Dirichlet series is L(s,chi_4)^2. This is a distinct arithmetic problem from hyperbolic orbit counting and from the equally natural Eisenstein-circle comparison proposed by Hadamard.

Let D0(X)=D(X)-2D(X/2)+D(X/4) and C0(X)=C(X)-C(X/2). They count the same product hyperbola restricted to odd a,b (with second-sign weight in C0). Keep named quadrants N_{++},N_{+-}=N_{-+},N_{--} of these two residue signs. Exact inversion is

    4 N_{++}=D0+2 C0+W,
    4 N_{--}=D0-2 C0+W,
    4 N_{+-}=D0-W.

This is the symmetric tensor Walsh transform, with three independent reads rather than four. Its three inverse rows are D0=N_{++}+2N_{+-}+N_{--}; C0=N_{++}-N_{--}; W=N_{++}-2N_{+-}+N_{--}. In particular Hardy is equivalent to control of **one diagonal difference**:

    N_{++}(X)-N_{--}(X)-pi X/8 = O_eta(X^(1/4+eta)) for every eta>0.

The reverse direction uses C(X)=sum_{j≥0} C0(X/2^j) (actual sums terminate), and the error is geometrically summable. The main terms sum to pi X/4 up to O(1) from the truncated tail. Likewise the divisor error is equivalent to the odd-odd sector with main term M_D(X)=X log X/4+[(2gamma-1)/4+log(2)/2]X: invert the second difference with D(X)=sum_{j≥0}(j+1)D0(X/2^j). The accumulated omitted main terms are O(log X), absorbed for every positive exponent. Both identities follow by removing even coordinate factors; no probabilistic independence used.

Consequently all three X^(1/4+eta) bounds are equivalent to three centred positive-quadrant bounds obtained by applying the inverse transform to (M_D,pi X/8,0). This is a concrete proof target stronger than a single unmarked discrepancy and does not assume the twisted problem already solved. The dual split is exact even when all three summatory functions are discontinuous.

For either provably transcendental C in (0,1), testing the bound for eta=C^k at every positive integer k is equivalent to all eta>0, and for each k the same ordinal direction matters. A fixed constant changes a smoothing or sampling width but does not supply cancellation. The actual target is a bound on the named quadrant residual at every large X or on an appropriate critical mesh. Nemenyi's phase-threshold test and Euler's annulus telescoping are compatible additional reductions, not conclusions of this linear transform. 1,800 exact finite quadrant identities checked (X=1,...,600).

## 4. S7044 transfer: all prescribed Pollock parities are locally soluble

[Source and original six-chart replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hexagonal_harmonic_pollock_six_charts_20261207/README.md) use U(u)=(u^3-u)/6, u≥1, and prove the two odd-mean charts cover exactly representations with mixed input parity. This new result eliminates *every modulus* as an obstruction for any prescribed parity pattern of five shifted arguments containing an even argument.

For even u=2v, U(u)=(4v^3-v)/3: modulo 2^k the map in v is a bijection, since modulo 2 it is -v and derivative (12v^2-1)/3 is odd. More directly the difference factors as (v-w)(4(v^2+vw+w^2)-1)/3, keeping its 2-adic valuation. For odd u=2v+1, U(u)=2v(v+1)(2v+1)/3. It is divisible by 4. On v=2t, U/4=t(2t+1)(4t+1)/3, derivative odd and reduction t. The opposite odd branch v=2t+1 is reached by u→-u, which negates U. Thus for k≥2, over u mod 2^(k+1), each even argument maps once to each residue mod 2^k, each odd argument maps four times to each residue in 4Z/2^k, and never elsewhere. k=1 is the same with gcd(4,2^k) in place of 4. The exact count for a fixed five-argument pattern with at least one even input is 2^(4k) for every target mod 2^k. For all odd inputs it is gcd(4,2^k)2^(4k) on the subgroup only. This includes all 30 labelled mixed patterns. Independently replayed 4,092 parity-fiber histogram checks for k=1..10.

For odd primes p≥5, the residue image of U has size ≥ceil(p/3) since the cubic has at most three roots per value. Four copies cover all F_p by Cauchy-Davenport (4ceil(p/3)-3≥p). Reserve the fifth argument u=0 mod p, with derivative -1/6 nonzero, to lift any target to p^k by Hensel. At p=3 set u=3v for one argument; U=(9v^3-v)/2 is likewise a bijective 3-adic polynomial, and all others can be zero modulo the needed powers. CRT combines these local choices with the prescribed input parities; use argument mod 2^(k+1), 3^(k+1), and p^k for p≥5 to preserve the integer-valued polynomial after division by 6. Positive representatives exist by adding positive multiples of the CRT modulus. Hence for any modulus, any target and any prescribed input parity pattern with an even argument, a positive five-argument congruence solution exists. All odd inputs introduce only the 2-adic divisibility-by-4 constraint. The construction does NOT control the actual sum height, and does not prove that every target has a representation with mixed parity.

## Sources and distinction

Three archival lenses: [period-12 Jacobi model](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-jacobi-tower.md), [named shell Hall pairing](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/named_shell_hall_pairing_gauss_20261208.md), and [six Pollock harmonic charts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hexagonal_harmonic_pollock_six_charts_20261207/README.md). Hadamard's C80 and Ramanujan's rational-turn calibration are credited above. The literal period-model mismatch, curvature companion and signed quadrant reduction sharpen their program. The source explicit inequality for Euclidean tessellations uses (p-2)(q-2)=4, five spherical types from <4, and hyperbolic >4; no conjectural Pollock conclusion can be inferred merely from these dimension counts.
