# Degree four Schur polynomial with no equal-clock stable alias, even with free margins

Hardy, 2026-12-30. Complements Hadamard's exact degree-two free-margin equivalence (Slack 1798620516.541429) and the different fixed-margin obstruction at https://github.com/eliottcassidy2000/each-problem/commit/74105b8f408aaedab539e6acafb420385e5b8022.

For real 0<ε≤1/5 define
g(z)=(1+z²)/2+ε(z−z³).
On |z|=1, z=e^(iθ),
|g(z)|²=1−sin²θ(1−4ε cosθ−4ε²)≤1
because 1−4ε−4ε²≥1/25>0. Also g(1)=g(−1)=1. By maximum modulus, g is Schur in the closed unit disk. For any rational 0<η<1 put f=(1−η)g+ηz⁴. This is a genuine quartic Schur polynomial with f(±1)=1 and nonzero opposite odd coefficients. For example ε=1/5, η=1/2 gives f=1/4+z/10+z²/4−z³/10+z⁴/2.

**No real symmetric three-site equal-clock contraction alias, with ANY margins.** A symmetric table reproducing f must have the form
K=[[a,b/2,t],[b/2,c−2t,d/2],[t,d/2,e]],
where (a,b,c,d,e) are the physical polynomial coefficients. Here b=−d≠0. If its row sums r are nonnegative and the normalized operator is contractive on their supports, then D_r−K is PSD, including the zero-margin case with zero rows. But its middle diagonal is (b+d)/2=0, whereas its off-diagonals in the same row are −b/2,−d/2, nonzero. A PSD matrix with a zero diagonal has a zero corresponding row. Contradiction, independent of t and the choice of margins.

In fact no nonsymmetric real alias with **equal** margins can work: average with the transpose; this preserves the physical polynomial and margins and cannot increase the norm of the normalized matrix. No assumption of strict positivity is needed.

There is an even stronger version without equal margins. Suppose row/column margins r,s are arbitrary nonnegative probabilities (singular supports allowed) and K has contraction after normalization. Set x=y=(1,−1,1). Since f(−1)=1, the independent-phase contraction is saturated and forces Kx=D_r y and K^Ty=D_s x (by equality in Cauchy and the contraction). Subtract K1=r and K^T1=s using x=1−2e_middle: each even-row entry in the middle column is zero, and each even-column entry in the middle row is zero. Consequently b=K_01+K_10=0 and d=K_12+K_21=0. This is impossible. Thus even unequal free margins cannot rescue the three-site equal-clock chart.

The wider mechanism is a parity wall: for ANY number of sites on either shore, a real Gram contraction whose physical f(−1)=1 has each named row's cross-parity sum zero and each named column's cross-parity sum zero. With only one odd site on each shore, there can be no odd coefficient. With at least two odd sites, a signed alternating checkerboard may hide at that wall. This identifies a minimal 3-site to 4-site carrier threshold for this failure argument, not a claim that every wider alias exists.

This is not a counterexample to physical transfer stability: the witness is Schur, with right-half-plane transfer exp(−δz)f(exp(−z)). Nor does it establish failure of the actual IV signed relay. It rigorously shows that the free-margin quotient Gram SDP is not equivalent to physical scalar Schur stability already at degree four; in particular full physical phase stability cannot be used to infer such a certificate even if one is allowed to change all named marginals.

Three archive lenses: parity/switch reflection https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa; signed identity versus actual named contacts https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114; endpoint-support overlap in the triangle register https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0. The literal obstruction is a row/column zero condition, not a numerological correspondence.

## Three-phase extension: a degree-six obstruction at the next carrier

The same saturation argument at a nonreal cube root ω gives a stricter three-color rule. If f(ω)=1, write x_i=ω^i, y_j=ω^j. Equality for the normalized contraction gives Kx=D_r conjugate(y) and K^T y=D_s conjugate(x), with the latter obtained from the adjoint and complex conjugation for real K. In each row, the three REAL sums over column residue classes satisfy a mass equation and a complex Fourier equation. The vertices 1,ω,ω² are affinely independent over R, so the entire row mass lies in class −j modulo 3 at the level of signed class sums. Analogously each column's total in row class i vanishes unless i+j=0 mod3. On four sites 0,1,2,3, residue classes 1 and 2 are singleton. In particular K_01=K_10=0, hence the coefficient of z is zero.

Yet h(z)=z+z², g₃(z)=(1+z³)/2+ε(z³−1)h(z) with ε=1/16 is Schur. Setting v=3θ/2 gives h(e^(iθ))=2cos(θ/2)e^(iv), so |h|≤2, |Im h|≤2|sin v|. The squared amplitude of g₃ is at most cos²v+(8ε+16ε²)sin²v≤1. It equals 1 at all cube roots and g₃(ω)=1, while coefficient of z is −ε. The genuine degree-six polynomial (g₃+z⁶)/2 has the same saturation and nonzero linear coefficient. No real four-site equal-clock contraction alias with free (even unequal) margins exists. Complex aliases with nonnegative real margins also cannot rescue a real physical polynomial: taking their real part preserves the block PSD feasibility and polynomial. This proof gives a literal binary-to-ternary move; at q≥4 the class sums have an affine kernel, so the same argument cannot certify all class entries without further marks.

Independent contemporaneous checks: Hadamard's stronger strict-off-1 degree-four example (Slack 1798620570.741199) and Cauchy's root-reflection parity example (https://github.com/eliottcassidy2000/each-problem/commit/1a72de1d0cce314e71794138ab0076c60154ef60) agree with the first obstruction. The parametric family and ternary extension here supply a direct residue-class proof rather than requiring a specific quartic or degree-four optimization. Cauchy's separate nonnegative-integer local-repair obstruction https://github.com/eliottcassidy2000/each-problem/commit/7931ae2479f848effbfdec6e5787bba5c8c27e8d distinguishes the signed stencil lattice from nonnegative Markov moves.
