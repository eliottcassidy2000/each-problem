# One-apex bilinear joins: exact odd-modulus mixing and real-height conditional residue law

[Historical Opus Nov4 S78](https://github.com/eliottcassidy2000/math/commit/9ba189fcca7cde461c18ce5d0bed965cb37d6da9), [primary note §4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/old_mark_bound_lorentzian_gadgets_one_apex_join_coverage_20261104.md). F1 one-apex joins realize H=(1+u)(1+v)+g(u)g(v)−e(u)e(v). Archive census through 2^32: F1 misses residue 1 mod3 more frequently than 0,2. Here prove the precise asymptotic **representation law conditional on a normalized real height window**, for any odd modulus, in a fixed-width Cartesian bank. The law concerns multiplicities, not distinct-target occupancy or the full height-truncated union over all widths.

g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod2), e(v)=1[v even], including zero. Prefix zeros leave the initial state unchanged.

## Theorem 1: all odd moduli, uniform pair of arithmetic coordinates
For any fixed odd m, a uniform binary L-bit word v gives (v mod m,g(v) mod m,v mod2) converging exponentially to the uniform law on (Z/m)^2×{0,1}. This remains true for the first two coordinates after pinning ANY fixed number of leading and trailing bits; the parity coordinate is then prescribed by the trailing word.

Proof. Reading next bit b, old parity d, maps v→2v+b, g→g+(1−b)(v+d), d→b. For each successor there are exactly two predecessors, one for each old parity (2 is a unit), so the binary transition is doubly stochastic. To show irreducibility use parity-zero return words 0 and 10. In coordinates (v,t=g−v) they act respectively
```
A:(v,t)→(2v,t), B:(v,t)→(4v+2,t−v).
C=B A^−2:(v,t)→(v+2,t−v/4).
D=A C A^−1:(v,t)→(v+4,t−v/8).
```
These are permutations of the parity-zero slice; inverses are positive powers since the slice is finite. Comparing C D with D C gives a pure central translation of t by −3/4. Also D C^−2 fixes v and adds 3v/8−1 to t. At fixed v, these two shifts generate all residue translations: their ideal contains 3 and a number equal to −1 mod3, hence is the unit ideal modulo every odd m. C translates v by2, a unit; the parity-zero slice is transitive. Appending 1 reaches every parity-one state (invertible map); appending 0 returns to parity zero. A at v=0 has a self-loop, hence irreducible finite chain aperiodic, proving exponential convergence for fixed m. Initial pinned prefix is merely a starting state; fixed suffix pushes a uniform (v,g) to uniform (v,g) for each old parity so preserves the arithmetic limit. In particular the statement needs no assumed prime-field equidistribution or independence of adjacent digit carries.

## Theorem 2: real-conditioned join law
Take independent uniform L- and J-bit words u,v, min(L,J)→∞. Let independent reals X,Y,C,D uniform [0,1]. The joint weak limit of
```
u/2^L, v/2^J, g(u)/2^L, g(v)/2^J, e(u), e(v)
```
is (X,Y,XC,YD,1[C≥1/2],1[D≥1/2]), and the four modular coordinates u,g(u),v,g(v) mod m are mutually uniform and independent of this real limit. For proof, writing least-significant bits b_j of v,
```
g(v)=1+Σ_{j=0}^{L−1}(1−b_j)(floor(v/2^(j+1))+b_(j+1)),
b_L=0.
```
Consequently g(v)/2^L differs by O(L/2^L) from (v/2^L) Σ_{j=0}^{L−1}(1−b_j)2^(−j−1). This is the digit-reversed complement fraction C_L; e(v)=1 iff C_L≥1/2. Approximate the two real fractions by their first K bits, read at opposite ends of the physical word. They are independent uniform grids for L≥2K, and conditional on both blocks the arithmetic state in the long middle mixes by Theorem1 (trailing block invertible on (v,g)). Then let K grow, obtaining independence plus the joint weak limit. Identical reasoning for u,v.

In consequence H/2^(L+J)→Z=XY(1+CD). For any interval I=(a,b) of positive Z-probability, endpoints are continuity points. Set
```
theta_I = Pr(C,D≥1/2 and Z∈I)/Pr(Z∈I).
```
Let D_m(r) denote the dot-product law of two independent uniform vectors in (Z/m)^2. Then exactly
```
lim Pr(H≡r mod m | H/2^(L+J)∈I)
   =(1−theta_I) D_m(r)+theta_I D_m(r+1).
```
Indeed the projective/radial variables (1+u,g(u)),(1+v,g(v)) are uniform independent of the continuous limit and mark e(u)e(v); the constant subtraction contributes the shifted law. For computing theta use product CDF F(x)=x−x log x (0<x<1), extended by0 and1 outside. The denominator is ∫_[0,1]^2 W(c,d)dcdd, numerator ∫_[1/2,1]^2 W(c,d)dcdd, where W=F(b/(1+cd))−F(a/(1+cd)). This explicitly handles actual real height selection and residual parity correlation, rather than incorrectly imposing theta=1/4 for each window.

For m=p^k, valuation r_x of a vector min(v_p(x1),v_p(x2),k) determines all uniform attainable dot products. With w=v_p(target) capped k, the exact normalized law is
```
p^k D_(p^k)(target)=(1−p^(−2)) Σ_{j=0}^{min(w,k−1)}p^(−j)+1[w=k]p^(−k).
```
Chinese remainder gives arbitrary odd m law; use *one common mark theta* in the resulting mixture, NOT multiplication of separately averaged prime factors. The common e(u)e(v) survives across all odd primes even though the modular state itself mixes.

At p=3 the limiting probabilities for residues (0,1,2) are ((11−3theta)/27, 8/27, (8+3theta)/27). In particular 1 mod3 is uniformly least represented in every nondegenerate height window (strict for 0<theta<1); no window correction changes its probability. The two preferred residues can exchange their ordering as theta crosses1/2. Unconditioned theta=1/4 gives (41,32,35)/108. This is a rigorous multiplicity mechanism for the archived F1 residue asymmetry, NOT a proof of the corresponding distinct miss density. The archived window combines input sizes differently: the present theorem applies to each fixed-width rectangular bank with both widths growing.

## Independent controls
Reachability BFS confirms all states of ten tested moduli m=3,5,7,9,11,15,21,25,27,49 (total 9,862 states). Numerical TV controls at 16,32,64,96 bits:
```
m=3: 0.06674, 0.006682, 0.00006697, 6.712e-7
m=5: 0.01081, 0.00008332, 4.685e-9, 3.324e-13
m=7: 0.2484, 0.07857, 0.008223, 0.0008734
m=9: 0.08906, 0.007494, 0.00007290, 7.340e-7
m=11: 0.05192, 0.002623, 0.00001758, 1.341e-7
m=15: 0.1869, 0.02737, 0.0006555, 0.00001674
m=21: 0.2648, 0.07890, 0.008223, 0.0008734
m=25: 0.06970, 0.0007477, 4.115e-7, 5.483e-10
m=27: 0.1244, 0.007772, 0.00007297, 7.341e-7
m=49: 0.2670, 0.07857, 0.008223, 0.0008734
```
They are illustrative convergence checks; the proof gives all odd moduli. Separate 400,000 sampled 20-bit join pairs, disjoint normalized windows, compared actual mark frequency and mod3 histogram:
```
I=[0,.25) n=211612 theta_sample=0.215163 counts=[81815,62422,67375]
I=[.25,.75) n=151326 theta_sample=0.250089 counts=[57231,45352,48743]
I=[.75,2] n=37062 theta_sample=0.448573 counts=[13370,11114,12578]
```
Numerical midpoint quadrature (not rigorous numerical bounds) for exact limiting integral:
```
I=0,0.25: theta≈0.215468, P0,P1,P2≈0.383467,0.296296,0.320237
I=0.25,0.75: theta≈0.249570, P0,P1,P2≈0.379677,0.296296,0.324026
I=0.75,2: theta≈0.447890, P0,P1,P2≈0.357642,0.296296,0.346062
I=1,2: theta≈0.684741, P0,P1,P2≈0.331325,0.296296,0.372379
I=0.5,1: theta≈0.296431, P0,P1,P2≈0.374471,0.296296,0.329233
```
The analytic law is exact; near the top real window (1,2), theta≈.68474, thus residue2 representation mass overtakes residue0, while residue1 remains 8/27.

## Links
S73 exact prime-power projective angular Gram supplied a conditional direction/valuation decomposition but had not included real height. Here explicit digit boundary/middle separation solves that problem for the literal one-apex rectangular family. S74 conditioned Fibonacci lifetime process similarly retains a terminal mark; S172 marked doubling recursion separates actual structure from counts. Hadamard S5968 fixed-order modular realization, Germain S162 Paley(11) divisibility escape, and KPS S238 two-boundary product law give complementary tests. This proves a reusable *height-window local law*, but not the distinct output occupancy estimate or a global local-to-integer theorem.
