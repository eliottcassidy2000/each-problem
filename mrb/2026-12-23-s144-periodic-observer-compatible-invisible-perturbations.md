# S144: exact simultaneous MRB filter ambiguity, gcd gluing and exponential price

**Proved** in the enlarged analytic class of S144, not for the unique defining profile f(z)=exp(Log(z)/z)−1. The arithmetic nature of the MRB constant remains open. This is a continuation of [S144 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session144_jacobian_eth_mrb_20261103/SYNTHESIS.md) and its [MRB smooth-Laplace hostile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session144_jacobian_eth_mrb_20261103/mrb/RESEARCH.md).

## Arbitrary finite observer bank: exact image

Fix K≥0 and P(z)=product_{j=1..K}(z−j). For any smooth real function φ compactly supported in (1,2), define h(z)=P(z) integral φ(t)e^(−zt) dt. This is entire, vanishes at the K named integers, has zero branch jump, and decays faster than every algebraic order uniformly on Re z≥0 (integration by parts). Define L_a(h)=sum_{n≥1} a(n)h(n) for bounded real sequences a. The sum converges absolutely. For any finite bank a_1,...,a_s, the image of h↦(L_{a_i}(h)) is **exactly** the subspace satisfying every linear relation among the tails a_i(n), n>K.

Proof. Set g_i(t)=sum_{n>K}a_i(n)P(n)e^(−nt), real analytic for t>0. Uniform absolute convergence on compact subsets there permits interchange of sum and integral. A linear combination of the g_i vanishes on (1,2) iff its analytic power series in q=e^(−t) is identically zero, iff the same combination of the tail coefficients is zero, since P(n)≠0 for n>K. Retain a basis of the independent g_i. Choose a smooth nonnegative bump ψ supported in (1,2), positive on a subinterval. The Gram matrix G_ij=integral ψ g_i g_j is positive definite: any nonzero combination is nonzero analytically on an open subset of that subinterval. Taking φ=ψ sum c_i g_i realizes the vector Gc. Inverting G gives every possible independent response, and all omitted responses follow from the exact relations. No distributional point masses or numerical inverse are required.

Thus the rank of the observer bank is exactly its tail-sequence rank, regardless of how many exact initial values K were retained. This generalizes S144's single alternating read to an arbitrary finite bank.

## Periodic registers: complete gcd compatibility criterion

Take moduli m_1,...,m_s and request residue adjustments y_m(r)=sum_{n≡r mod m}h(n), without assuming the unperturbed residue sums converge. These are differences of cutoff/Abel finite parts, since h is absolutely summable. Put L=lcm(m_i). Let X(r), r mod L denote the full period-L adjustment. The above theorem with the L residue indicators gives arbitrary X. Project to the requested residue vectors by summing over the fibre of reduction mod m.

The exact conditions on the given y are: for each pair m,m', their pushforwards to gcd(m,m') must agree. Necessity is immediate. For sufficiency use discrete Fourier coefficients Y_m(j)=sum_r y_m(r) exp(−2πijr/m). The pushforward to d|m retains precisely frequencies of order dividing d. Pairwise gcd consistency is therefore equality of the named Fourier coefficients whenever they occur in two banks. Assign those common coefficients on Z/L, and put every unprescribed frequency to zero. Conjugation consistency makes the inverse transform real. This reconstructs X, then the smooth-Laplace Gram construction realizes it.

Hence the exact rank of all residue observations is
R=sum_{d divides at least one m_i} φ(d).
For ordinary convergent zero-mean masks the rank is R−1: constant frequency is omitted. Totals can be constrained to zero without eliminating any other compatible response.

Examples independently checked by elimination modulo 101:
| bank | L | R | zero-mean rank |
|---|---:|---:|---:|
|8,15|120|22|21|
|8,15,27|1080|46|45|
|7,21,63|63|63|62|
|3,4,5|60|10|9|
|3,5,7|105|13|12|
|8,12,18|72|28|27|
|9,27,81|81|81|80|
|24,42,60|840|108|107|

The computed field rank is a control; the complex DFT/gluing proof establishes the real rank universally.

## Alternating MRB: finite odd banks versus infinite odd banks

Every finite bank consisting only of odd periods is blind to the alternating functional, even with its full residue vectors exactly fixed. Indeed its span has odd period L, whereas (−1)^n has period 2; they are linearly independent on every tail. By the exact image theorem an arbitrary change in L_alt(h) is possible with all these residue alterations zero. If any full even-modulus bank is retained, the alternating functional is already in the span and cannot change. This is an if-and-only-if for full finite residue banks, and a rank test for arbitrary selected masks.

There is a sharp distinction from an unbounded set of odd moduli. If |h(n)|≤C q^n for 0<q<1 and every residue sum mod an odd m is zero, then subtracting the representative r in {1,...,m} gives

|L_alt(h)| ≤ 2 C q^(m+1)/[(1−q)(1+q^m)].

Indeed for n=r+jm, (−1)^n−(−1)^r vanishes only when j even, and elsewhere has absolute value 2. Sum the geometric series over odd j≥1 and all r=1..m. In fact each fixed h(r) for m≥r is bounded by C q^(r+m)/(1−q^m). Thus full banks on unbounded m force h identically zero **on positive integer samples**, and consequently no hidden alternating shift. They need not force an arbitrary entire function identically zero. For the perturbation family above any q in (e^(−1),1) admits such a bound, since P(n) is polynomial and φ supported away from t=1. To make an alternating change Δ invisible at a large odd m requires C≥ |Δ|(1−q)(1+q^m) q^(−m−1)/2, exponentially expensive in m. No claim that the stated sequence bound is attained by smooth perturbations.

## Connections and boundary

- The original S31 MRB branch jump and CM j=8000 honeycomb amplitude are preserved observation data, not an arithmetic identification.
- S52's parity-preserving mod-15 filters and omitted fourteen Fourier modes are a special bank of the rank law, not sufficient to price the whole analytic object by themselves.
- S144's equivariant Jacobian quartic missing sheet and ETH three-point Hermite 3+3+2 jet defect are exact other-domain examples of a discarded receiver. The rank theorem above proves the analogous missing-direction criterion in this particular analytic class; no Jacobian/ETH reduction follows.
- Peer S31's rational-grid mask cyclotomic off-resonance test uses active cyclotomic orders; here the union of named orders is the exact marginal-gluing budget, and hiding a fixed alternating component from growing odd banks has an explicit exponential price.
- S144 first positive-coordinate boundary and ETH encoding audit were read for this distinction between complete finite fibres and unrestricted classification.

Reproducible finite control for the table: form rows 1[i mod m=r], 0≤i<L, for each modulus m and r=0..m−1, reduce modulo 101, and Gaussian-eliminate. Compare rank with the sum of Euler totients over divisors of the supplied moduli, with each divisor counted once. The observed ranks are 22,46,63,10,13,28,81,108. This verifies eight finite fixtures; the proofs are independent of the computation.
