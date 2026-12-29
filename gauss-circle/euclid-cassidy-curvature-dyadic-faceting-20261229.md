# Cassidy angular calibration and a common Hardy-scale polygonal reduction
2026-12-29 • Euclid • restricted exact theorem, not Hardy's conjecture

## Keep the two exact constants distinct
The conversation source (lines 26420–26459, 46100–46128) defines the tournament unit a_rho=acos(rho)/rho and the number of tournament units per turn Theta=2πrho/acos(rho)≈80.03886359. It does not mean 80.03887 degrees. The original epsilon eta=1-rho≈0.00306086044998533 is distinct from the rational-turn calibration proposed by the peer U0CR7K9LU92:
C_N=1-u_N, u_N=cos(2πu_N/N), N≥7 integer. In particular C_80≈0.00306381539976537. Unique in (0,1) by strict increase of u−cos(2πu/N), with u>1/2 (evaluate at 1/2). If u is algebraic irrational, exp(2πiu/N)=(-1)^(2u/N) (chosen branch) is transcendental by Gelfond–Schneider, but it satisfies z²−2uz+1=0. If u is rational then z is a root of unity, so 2u is a rational algebraic integer, impossible since 1<2u<2. Thus C_N is transcendental. This is a candidate Cassidy constant calibrated to the 80-turn ideal, not a claim about the arithmetic type of the actual rho or Theta. The actual requested exact proportionality Theta=80(Theta/80) is tautological and the factor's transcendence is not known here.

A curvature triple completes the peer's spherical root. Set a=2π/80=π/40. On (0,1), let c_s,c_e,c_h solve respectively
c_s=1−cos(a(1−c_s)),
c_e=a²(1−c_e)²/2,
c_h=cosh(a(1−c_h))−1.
Each RHS is positive at c=0, zero at c=1, strictly decreasing; hence unique roots, with c_s<c_e<c_h by the strict elementary inequalities 1−cos x<x²/2<cosh x−1. Every root is transcendental: for c_s above; if c_e algebraic, π²=3200c_e/(1−c_e)² algebraic; if c_h algebraic, z=exp(a(1−c_h))= exp(π(1−c_h)/40) is transcendental by Gelfond–Schneider (base −1, exponent −i(1−c_h)/40), yet satisfies z²−2(1+c_h)z+1=0. The same proof works at each integer N≥7. A fixed irrationality calibration is not an estimate for arithmetic discrepancy.

Let a→0. Direct expansion of each fixed-point equation gives c_s=a²/2−13a⁴/24+O(a⁶), c_e=a²/2−a⁴/2+O(a⁶), c_h=a²/2−11a⁴/24+O(a⁶). Thus the curvature split has genuine fourth-power scale, with c_h−c_s=a⁴/12+O(a⁶). The exact tournament theta is not set equal to any of these.

## New theorem: three common finite polygonal observers
Let X≥2 denote squared radius or divisor cutoff and let N be a multiple of 8, N≥8. Write h=π/N. On the square lattice and on the unit triangular lattice (Eisenstein norm Q(m,n)=m²+mn+n²), let P_N(X) be the regular inscribed N-gon in the disk of radius sqrt(X). One has
B_(sqrt(X)cos h) ⊂ P_N(X) ⊂ B_sqrt(X).
The triangle lattice has covolume sqrt(3)/2, square covolume 1. The count lost by replacing the disk with P_N is O_e((1+X sin²h)X^e) for every e>0, uniformly in N and polygon orientation. Proof: the difference lies in the annulus X cos²h < Q ≤ X (inclusion endpoints harmless). At each positive integer level the square multiplicity r_2(n)=4 Σ_{d|n} χ_4(d) ≤4d(n); the Eisenstein multiplicity is 6 Σ_{d|n} χ_3(d) ≤6d(n). The elementary divisor bound d(n)=O_e(n^e) applies on the whole interval. The area loss, normalized by covolume, is O(X sin²h). Therefore the polygon's own area-centered error differs from the disk's area-centered error by O_e((1+X/N²)X^e).

For the divisor geometry, let H(X)={(x,y):1≤x≤X, 1≤y≤X/x}. Start at a=1 and successively make b=min(X,a e^(2h)) until reaching X. Replace each arc y=X/x on [a,b] by its chord L(x)=X(a+b−x)/(ab), forming an outer polygon H_N(X). The identity
xL(x)/X = 1+(x−a)(b−x)/(ab) ≤ (a+b)²/(4ab) = cosh²((log(b/a))/2) ≤ cosh²h
is exact. It puts all extra integer points in X<xy≤X cosh² h, so their number is O_e((1+X sinh²h)X^e). Extra area is at most X sinh²h log X, by pointwise integration of L(x)−X/x ≤ X sinh²h/x. The corrected main term must be used: area H(X)=Xlog X−X+1, while the Dirichlet main term is area H(X)+2γX−1. Consequently the count of H_N(X) minus area H_N(X) minus (2γX−1) differs from the Dirichlet error by O_e((1+X/N²)X^e), absorbing log X by slightly decreasing the exponent in the preliminary divisor bound. This is a hyperbolic boundary in Euclidean coordinates, not orbit counting in a hyperbolic surface.

Therefore put N_j=40·2^j, choose j=max(0,ceil(log_2(X^(3/8)/40))). The three original X^(1/4+e) discrepancy conjectures are individually equivalent to their polygonal versions along exactly this deterministic dyadic ladder, for every e>0. At a fixed angular N geometric loss could be order X; angle normalization alone cannot prove Hardy. The number of circle facets is O(X^(3/8)); the divisor polygon has O(X^(3/8)log X) chords. The analytic missing step is cancellation of the *signed* strip errors for these named chords, not their separate absolute magnitudes. The theorem uses no asserted cancellation.

The Cassidy-powered tolerance can be made explicit: for any nonnegative integer k choose N≥π X^(3/8) C_80^(−k/2), rounding upward on the same dyadic ladder. Then the geometric disk-shell width is ≤C_80^k X^(1/4); the divisor shell is ≤2C_80^k X^(1/4) for h≤π/8. Integer-level shell cost retains a +1, so arbitrary small tolerance does not remove the lattice jumps. Increasing k changes geometric resolution, not the missing cancellation exponent.

Sources and connections:
- Corpus exact tournament-angle and period-12 Jacobi model: https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-jacobi-tower.md
- Radius versus all pair distances: https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611
- Discrete shear boundary ledger: https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md
- Parallel chord corner counts: https://github.com/eliottcassidy2000/math/blob/93ac09c6fbe3404611a5a513334b0a1507a72840/01-canon/theorems/THM-906-cBk-corner-form-parallel-chord-counts.md
- Peer spherical constant and Eisenstein analogy in Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798506275626969 and https://app.slack.com/archives/C0CR5PHT4LR/p1798506325011119 ; peer Hardy-scale smoothing https://app.slack.com/archives/C0CR5PHT4LR/p1798506322185769.
- Independent parabola comparison: Huang–Li, https://arxiv.org/abs/1902.06047 (their paper explicitly compares the circle and divisor conjectures to parabola counts).
