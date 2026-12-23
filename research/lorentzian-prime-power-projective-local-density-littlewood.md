# Exact projective prime-power harmonic law for Lorentzian join residues

[Opus S73](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/single_cycle_floor_crevasses_lorentzian_joins_20261104.md), section 5, observed excess of joins divisible by 3 and attributed it heuristically to the overpopulation of zero rooted triples. Here the exact local answer separates the zero layer from all projective harmonic layers. No claim of independence of residues under a real height cutoff or full spectrum.

Put B_a for the symmetric orthogonality matrix on primitive projective lines over R=Z/p^a, using Q(x,y)=x_1 y_1+x_2 y_2−x_3 y_3 (the archived rooted Lorentzian pairing). A primitive line means a primitive vector modulo multiplication by a unit, so N_a=p^{2(a−1)}(p²+p+1). The form is nondegenerate, also at p=2. Each line has d_a=p^{a−1}(p+1) orthogonal projective lines.

**Exact Gram identity.** For x,y distinct projective lines, let s in {0,...,a−1} be their common reduction depth (0 if distinct modulo p). Then

    (B_a²)_{x,y}=p^s;  (B_a²)_{x,x}=d_a.

Proof: use an invertible change of coordinates on the linear forms Q(x,−),Q(y,−) (possible because the form is invertible). The two orthogonality equations become Z1=0 and p^s Z2=0. At s=0, Z2=0; at s>0, Z2 lies in p^{a−s}R and is a nonunit. Primitivity forces Z3 a unit. Normalize Z3=1: exactly p^s options. If x=y, there is just one equation and the number of projective lines in R² is d_a.

Let E_s be the matrix indicating equal reduction mod p^s, and J all ones. Then

    B_a²=J+sum_{s=1}^{a−1}(p^s−p^{s−1})E_s+p^a I.

This is a hierarchical covariance kernel analogous to a marked Pascal/Rule90 valuation bank, but here it is an exact finite local incidence identity.

Let V_s be the functions constant on reduction fibres to level s, V_0 constants, W_s=V_s orthogonal minus V_(s−1). For s=1,...,a, B_a preserves W_s: on functions from level s the orthogonality count of lifts of each perpendicular projective line is p^{a−s}, and thus preserves V_s; symmetry gives invariance of its orthogonal complements. On W_s, E_t vanishes for t<s and acts by p^{2(a−t)} for t>=s. Consequently

    B_a²|W_s = p^{2a−s} I,
    B_a|W_s has eigenvalues among ±p^{a−s/2}.

On constants B_a acts by d_a. The proof is just the geometric sum: p^a+sum_{t=s}^{a−1}(p^t−p^{t−1})p^{2(a−t)}=p^{2a−s}. Multiplicity of W_s is N_s−N_(s−1) with N_0=1. Thus for arbitrary nonnegative weights f,g of total masses F,G,

    f^T B_a g = d_a F G/N_a + sum_s <f_s,B_a g_s>,
    |error| <= sum_s p^{a−s/2} ||f_s||_2 ||g_s||_2.

This isolates every scale's contribution; a single global discrepancy norm is not required. It applies to any finite bank of rooted triples and any sampling weights.

## Actual arbitrary-residue bank, including nonprimitive triples

For a modulus p^a, split the bank by content c=min(v_p(x_i),a). Let q_c be its mass. A pair of contents c,d with c+d>=a always has Q divisible by p^a. Otherwise divide by p^c and p^d, reduce the two primitive vectors modulo p^b, b=a−c−d, and push their masses to projective lines f_{c,b},f_{d,b}. Its exact contribution is f_{c,b}^T B_b f_{d,b}. Summing gives the full zero-residue mass; the displayed harmonic bound applies separately to every content pair. Thus distinct p-divisible triples are not to be discarded as a single zero class at deeper precisions.

For a=1, zero triple count Z in a bank of M distinct triples gives exact leading prediction

    C0_base=2 Z M−Z²+(M−Z)²(p+1)/(p²+p+1),
    |C0−C0_base|<=sqrt(p) sum_lines (f−mean)².

For uniform affine vectors (independent), this recovers probability 1/p+(1−1/p)/p³ and ratio to mean nonzero probability 1+p/(p³−1) from the archived note. The content and projective-discrepancy terms are the exact correction for arbitrary nonuniformity.

## Verified controls and actual low-order bank

Rebuilt all distinct rooted triples (h,R_a,e_a) through order 6 from labelled subset Hamilton path counts. Cumulative bank sizes 1,2,4,12,42,254 agree with S73. All 64,516 ordered Lorentzian pairs per prime, no real height cutoff:

| p | Z | exact C0 | base | signed projective correction | sqrt(p) bound |
|---|---:|---:|---:|---:|---:|
|3|33|30155|30703|−548|717.07|
|5|7|15346|15315.1935|30.8065|708.76|
|7|0|8793|9054.8772|−261.8772|1582.53|
|11|1|6067|6282.2481|−215.2481|1352.29|
|13|3|6448|6334.7486|113.2514|1307.85|
|19|0|3249|3386.6667|−137.6667|1615.70|

At p3 the zero overweight explains the excess AND the nonzero projective sector has a negative correction, not an additional excess. In a height window the distributions are coupled, so these unconditional counts do not claim the archived height-conditioned ratio of 1.37. Separate projective point enumerations checked B² intersection counts at p=2 through a4, p=3 through a3, p=5 through a2 and p=7 at a1 (137,478 pair controls). All agreed.

S154 local clock, S152 Johnson-slice harmonics, S190 prime-height planar rank, KPS S11 determinant conductors and peer Hadamard's valuation-sensitive residue clock point toward the same separation: common p-adic content first, then marked local angular discrepancy. This exact bilinear local tool is available for subsequent analytic local-global work; no prime-lane existence theorem follows.
