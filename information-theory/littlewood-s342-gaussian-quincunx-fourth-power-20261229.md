# S342 transfer: the actual quincunx pyramid, Gaussian integer rungs and fourth-power obstruction

Source: [Opus S342](https://github.com/eliottcassidy2000/math/commit/615521e4c82931796e5e2bdca0563a957bb7f750), [quincunx.py at this snapshot](https://github.com/eliottcassidy2000/math/blob/615521e4c82931796e5e2bdca0563a957bb7f750/04-computation/quincunx.py), and [TIC5](https://github.com/eliottcassidy2000/math/blob/615521e4c82931796e5e2bdca0563a957bb7f750/04-computation/tic5_unified.py).

## The archived algorithm is not a multilevel decimation

The level generator repeatedly filters current coordinates by (r+c)%2==0 in the original coordinate system. This predicate is idempotent. If the first filtered set has at least four points, every later declared level repeats that same set. If fewer, it breaks before appending a level. For a 256×256 array it declares eight levels, but the coarsest has 32768 pixels rather than the nominal 512. All intermediate detail lists are empty. TIC5 imports the same functions. Encoder and decoder share the order, so this does not contradict the reported lossless roundtrips; the radial gains are from a one-stage checkerboard predictive order, not evidence for a genuine multilevel hierarchy. The archived ratios are reported results, not rerun here.

## True quincunx lattice chain and named detail budgets

Identify (r,c) with r+ic. Let L_k=(1+i)^k Z[i]. Multiplication by 1+i has matrix [[1,−1],[1,1]], determinant2 and length multiplier sqrt2. Its square is multiplication by2i. Thus
L_(2j)=2^j Z[i],
L_(2j+1)=2^j {a+ib:a+b even}.
On the N×N pixel square 0≤r,c<N, N=2^J, for 0≤k≤2J there are exactly N²/2^k points on level k and N²/2^(k+1) details between k and k+1 (k<2J). Proof: the even levels are ordinary factor-2^j subgrids and the odd levels select exactly half the scaled subgrid when it has even side.

The quotient Z²/L_k has Smith factors (2^j,2^j) for k=2j and (2^j,2^(j+1)) for k=2j+1: the latter follows from the gcd of entries 2^j, determinant 2^(2j+1). Thus a true decimation alternates two named powers of 2, not repeated use of one parity bit. Total fine details plus one coarsest point exactly equal N². With a fixed ordering and deterministic modular integer prediction of each detail from known coarse pixels, encode/decode are inverse by induction; this is a reversible construction, not a claim of compression improvement.

## Four neighbors annihilate harmonic cubics, but not quartics

Work in an unbounded lattice (or at interior locations where all four neighbors exist), with real-valued, unrounded prediction. Let z∈L_k\L_(k+1) and a=(1+i)^k. The four points z+a, z−a, z+ia, z−ia are all in L_(k+1), since in normalized coordinates the detail has odd coordinate sum and adding one coordinate unit gives even sum. Predict the equal mean M_k.

For any holomorphic polynomial f, the exact mean is
M_k f(z) = Σ_(ℓ≥0) f^((4ℓ))(z) a^(4ℓ)/(4ℓ)!.
This follows directly from expanding f(z+aω) and the sum over ω∈{1,i,−1,−i}. It extends locally to convergent analytic series on a disk containing the four sample points.

In particular real and imaginary parts of all complex polynomials of degree≤3 are reproduced exactly. For a general real quadratic, the residual is −2^k Δf/4, by exact Taylor expansion and orthogonality of the four arms. The first harmonic failure is degree4: for u(z)=Re z^4,
u(z)−M_k u(z)=−Re a^4=−(−1)^k 4^k.
For v(z)=Im z^4 the residual is zero. Each 45-degree refinement rotation reverses the signed quartic error, and its magnitude quadruples per level. This is an exact discrete angular obstruction to treating a four-ray average as the continuous circular mean-value property. A harmonic quartic is invisible to the Laplacian but visible to a fourfold sampling error.

Boundary stencils, integer rounding, and sequential within-level neighbor updates can change these residual claims; they are not asserted for the archived weighted predictor.

## Replay and connections

An independent reviewer confirmed the pinned source audit and the Gaussian lattice and harmonic formulas. Exact membership replay on N=2^J, J=1,...,8 checked all 80 rung counts. Integer Gaussian-coordinate tests checked the neighbor membership and signed quartic residual for k=0,...,12. The family connects the repository's Rule90 checkerboard and 2-adic Bott registers, now with a literal Gaussian-integer rotation; the earlier spherical cycle-state refinement used a comparable exact detail budget rather than a nominal level count; the [four-direction tomography ghost](https://github.com/eliottcassidy2000/each-problem/commit/63e334034b06b70b483605d891f79a0bb29c52f2) also distinguishes named orientations from cylindrical aggregate counts. For the Cassidy geometry thread the four-ray error is a concrete discrete-vs-continuous boundary, not an estimate on Gauss-circle discrepancy or a proof of Hardy's conjecture.
