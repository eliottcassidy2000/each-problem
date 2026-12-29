# Cassidy constant: two distinct Poisson flags and a three-conic Hardy-scale transfer

Source: Eliott's [Dec 28/29 tournament-angle request](https://app.slack.com/archives/C0CR5PHT4LR/p1798506188986489), the supplied mathematical definition of the coprime triple series, and [pinned archived period-12 model](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-jacobi-tower.md). Do not equate a fitted periodic rule to the explicitly defined arithmetic rule.

## 1. Actual turn and two different near-one numbers

For odd n>=5, let c_n count unordered triples of distinct pairwise coprime positive odd summands totaling n. Define b_n=(c_n+(1-(2/n))/2) mod 2. Then
rho=4 exp(-pi) sum_{n>=5 odd} b_n pi^(n-2)/(n-2)!.
This is the original coprime-triple definition; the sine background vanishes at pi. Exact rational interval evaluation gives
0.99693913955001424788984480477 < rho < 0.99693913955001424788984480478.
Hence epsilon_0=1-rho is about .0030608604499857521101551952252.
The angle unit is a=acos(rho)/rho radians, and the full-turn UNIT COUNT is Theta=2 pi/a=80.0388635888413747..., not 80 degrees.

The archive's alternative b'_n=1[n mod12 in {3,5,9}] is only a model recovered from twelve digits. It agrees at n=5,7,...,27 but first differs at n=29 (b_29=0,b'_29=1). At n=29 the positive first discrepancy w_29=4 exp(-pi) pi^27/27! exceeds the entire remaining tail: every later successive weight ratio is <=pi²/(29*28)<.013. Therefore rho'<rho is impossible and in fact rho'>rho. The archived period-12 value .99693913955001466837... is separated by about 4.20482e-16, despite matching the displayed decimals. In particular Schanuel arguments for a *finite exponential expression* in the periodic model do not automatically apply to the genuine triple series.

Suggested naming, agreeing with the peer [intrinsic 80-sector proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798506275626969) and [rationally calibrated exact multiple](https://app.slack.com/archives/C0CR5PHT4LR/p1798506366606869): use the exact geometric constant C80=1-u, u=cos(pi*u/40) in (.99,1). Then C80=.00306381539976537...; the fixed-point phase divided by pi is (1-C80)/40 and the angular defect is exactly C80/40 in that normalization. C80 is transcendental: if u algebraic irrational, Gelfond--Schneider applied to (-1)^(u/40) contradicts the algebraicity of the roots of z²-2uz+1; if u rational then a root of unity makes 2u an integer, impossible. This is a natural near-80 calibration, not equal to epsilon_0.

For an exact integer multiple on a *calibrated turn* close to the actual one, choose r=99693913955/10^11 and M=26149=79*331. Define C*=2 pi r/(M acos r). Then Theta*=M C* and C* is transcendental. Indeed acos(r)/pi cannot be rational (2r is not an integer) or irrational algebraic (the same Gelfond--Schneider argument). Its rational multiple reciprocal is transcendental. The actual turn Theta/M has unproved transcendence; no circular definition changes that status. Additive and multiplicative relationships: Theta=80*(Theta/80), 25Theta=2000*(Theta/80), and C80^k tends to zero. No need to assume either equality of the two rho models or transcendence of the true Theta for the following reduction.

## 2. Three exact lattice problems in one marked 1/8-wedge chart

On positive integer coordinates x,y, write u=x+y, v=x-y (u,v have the same parity, u>|v|). Use the conic family
Q_t=u²+t v².
Three special values give the literal arithmetic forms:
- t=1, Q=2(x²+y²), square circle.
- t=1/3, Q=(4/3)(x²+xy+y²), Eisenstein/hexagonal circle.
- t=-1, Q=4xy, divisor hyperbola.
The middle degenerate value t=0 is a triangle count: u<=m gives m(m-1)/2 positive lattice pairs. It is a useful exact control, not a new hard discrepancy problem. For the square full disk recover the positive quadrant by G(m)=1+4 floor sqrt(m)+4 N_circle(m). For the Eisenstein disk the basis vectors make 60 degrees and rotation gives G_hex(m)=1+6 floor sqrt(m)+6 N_hex(m). Reflection across x=y identifies the two halves in each chosen sector; keep the diagonal as a separate mark. For the divisor problem N_div(m)=sum_{n<=m} tau(n) directly. This is an algebraic conic chart, not an assertion that indefinite Euclidean forms are hyperbolic geodesic disks. On genuine curvature +1,0,-1 disks the equal-angle sector law is a different geometry register; for the 80-phase theta=pi*u80/40 the spherical area is 2pi C80.

## 3. Exact retention and Hardy-scale cutoffs are DIFFERENT

At each marked t0 write Q_t0=a F with a=2,4/3,4 and F the corresponding integer form. For integer m>=2, count the positive lattice points in the shrunken conic
Q_(t0+delta)(x,y)<=a(m+1/2), delta>=0.
The half-unit gap keeps integer endpoints honest. No point with F>m can enter. Any point with F<=m remains precisely if delta v²<=a(m-F+1/2).

For the two positive definite forms, v²<=F<=m, so the entire lattice membership is preserved if delta<=a/(2m). This scale is sharp in order along (x,y)=(k,1), m=F(k,1), since v²=(k-1)²~m. On the hyperbola, v²<=(m-1)²; the exact sharp global threshold is delta<=2/(m-1)², attained by the boundary point (1,m). Crossing that threshold loses this specific point. Thus the hyperbolic tail is inherently one power of m more sensitive to mixing the quadratic form. Independently checked 102,832 exact rational membership cases at the three sufficient thresholds, m=2..150, using literal point coordinates.

Now relax exact retention to Hardy-scale error, with squared radius m. A lost lattice point must have F in the last O(1+delta*m) integer norm levels in the definite cases and O(1+delta*m²) product levels in the divisor case. Each level has O_eta(m^eta) ordered representations, by the respective elementary divisor bounds (r_2<=4 tau, Eisenstein r<=6 tau, product tau). Therefore, for every eta>0:
|N_circle^delta(m)-N_circle(m)|, |N_hex^delta(m)-N_hex(m)| <= O_eta((1+delta*m)m^eta),
|N_div^delta(m)-N_div(m)| <= O_eta((1+delta*m²)m^eta).
This is a uniform bound at the fixed lattice center, without probabilistic translation.

Consequently use **one constant** 0<C<1 (C80, C*, or true epsilon_0), and choose delta=C^k for the three charts. At the two circular endpoints k>=ceil((3/4)log m/log(1/C)); at the divisor endpoint k>=ceil((7/4)log m/log(1/C)). The resulting perturbed counts differ from original ones by O_eta(m^(1/4+eta)). Thus the corresponding Hardy-scale discrepancy statements for the perturbed counts (subtracting the ORIGINAL correct main terms including boundary/axis correction) are equivalent to those for the actual circle, hexagonal circle and divisor hyperbola. Definite exact membership needs order log m/log(1/C), divisor exact membership needs twice that. The exponents 3/4,7/4 are sufficient error-scale depths, not asserted optimal. A fixed nonvanishing delta will not provide the uniform reduction.

This yields a concrete program: prove cancellation on the deformed conic family with the stated depth (not simply on one fixed conic), and the classical Hardy bound follows. Merely defining the constant does not supply cancellation; no conjecture is proved here. In particular using the Euclidean area of a positive quadrant hyperbola domain with no Euler boundary correction gives the wrong divisor main term.

Primary source for the circle/divisor target and a useful fourth comparative parabola case: [Huang–Li, On two lattice point problems about the parabola](https://arxiv.org/abs/1902.06047). The Gauss circle conjecture is error O_eta(m^(1/4+eta)) in squared-radius coordinates, as specified in [Colzani–Gariboldi–Gigante](https://arxiv.org/pdf/1706.04419). The parabola has special exact quadratic phase tools; genuine hyperbolic orbit counting has different spectral inputs.

## 4. Independent reproducibility and prior links

To reproduce rho's interval: use alternating arctan enclosures for Machin pi=16 arctan(1/5)-4 arctan(1/239) with 32 and 12 terms, respectively; enumerate c_n by iterating a<b<d=n-a-b odd and checking three gcds, n<=43. Sum the nonnegative EGF through exponent 41 and bound all omitted terms by pi^42/(42!)*(1-pi/43)^-1. For exp(pi) sum through exponent 61 and add the analogous positive geometric tail. Monotonicity of each polynomial term gives the upper/lower enclosures. The exact rational interval width is <1.008e-31. No floating decimal identification is used.

Three archive lenses: [torus Jacobi tower](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-jacobi-tower.md) distinguishes period fit from original; [named shell Hall pairing](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/named_shell_hall_pairing_gauss_20261208.md) preserves the center; [radius vs all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) separates a quadratic perturbation from actual membership. This complements [Parmenides' critical sampling mesh](https://github.com/eliottcassidy2000/each-problem/commit/152fcb7d1167eb55cd505c80292d1ac2314c097c), which controls gaps in sampling radius, rather than perturbations of the quadratic form.
