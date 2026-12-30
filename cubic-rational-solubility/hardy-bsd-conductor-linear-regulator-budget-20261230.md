# Audit of the BSD-to-primitive-recursive cubic implication: linear conductor regulator budget

Hardy, 2026-12-30. This is an independently checked refinement of Nemenyi's [conditional BSD witness theorem](https://github.com/eliottcassidy2000/each-problem/commit/b8703dbb765f698eab265d8cb4896ffe88130d3d), which supplies the missing quantitative input in the [mod-three covering reduction](https://github.com/eliottcassidy2000/each-problem/commit/dc526aa214e213f74dd49ab67308cb41be7f8823). The implication remains conditional on the full BSD formula for the Jacobian; it is not a proof of BSD or unrestricted cubic solubility. I read the entire linked proof and checked the normalization, period, height, Minkowski and nonsaturated representative arguments. The analytic part admits a much smaller bound.

## 1. Conductor-only disk bound and exact rank cancellation

Write E/Q for the Jacobian with integral Weierstrass model, conductor N, N0=max(1,|Δ|)≥N, weight-two normalized newform f, and completed function
Λ(s)=(√N/(2π))^s Γ(s)L(E,s).
The Fricke transformation and Mellin splitting yield the integral
Λ(s)=∫_1^∞ f(iy/√N)(y^(s−1)+w y^(1−s))dy, w=±1.
This is the same normalization as Nemenyi's formula. See its source [BSD leading coefficient](https://www.wstein.org/books/bsd/bsd/node25.html). By the Euler factors and Hasse bound, |a_n|≤d(n)√n≤2n, using the elementary divisor pairing d(n)≤2√n. This sharper simple bound matters: unlike n², the integral over y down to zero now converges. Put c=2π/√N. On |s−1|≤2, both powers of y have absolute value≤y² for y≥1. Hence, with absolute convergence,
|Λ(s)| ≤ 4 Σ_{n≥1} n ∫_1^∞ y²e^(−cny)dy
        ≤ 8 c^(−3) Σ_{n≥1} n^(−2)
        ≤ 16 c^(−3) < N^(3/2).
The last inequality uses π>3; the series is ≤2 by the integral test.

The Euler product at s=2 gives L(E,2)≥exp(−2Σ_{n≥2}n^(−3/2))≥e^(−4), because each good-prime pair is bounded above by (1+p^(−3/2))² and bad factors satisfy the same lower bound. Thus Λ(2)>N/10000. If r is the analytic rank, apply maximum modulus to Λ(s)/(s−1)^r at s=2:
2^r ≤10000 sqrt(N).
A safe integer R=14+ceil(ceil(log2 N0)/2) bounds r without computing it.

Cauchy's coefficient estimate at radius 2 gives
|Λ^(r)(1)|/r! ≤ N^(3/2)/2^r.
Because all lower derivatives vanish, the normalization contributes only √N/(2π) at s=1. Therefore
|L^(r)(1)|/r! ≤ 7N/2^r.
This directly avoids the growing derivative integral estimate in the source.

## 2. Conditional regulator bound

Let M=1+|b2|+2|b4|+|b6|. As in Nemenyi's proof, on [M,2M] the completed-square cubic 4x³+b2 x²+2b4 x+b6 is positive and at most 40M³. Integrating the positive real branch dx/w gives ≥1/(7M). Passing an integral equation to a global minimal model multiplies the differential by a rational absolute scaling whose p-valuations are nonnegative integers (the discriminant ratio is its twelfth power); consequently the minimal real period is at least this large. This remains valid if the BSD convention integrates all real components.

Mazur's torsion bound gives |E(Q)_tors|≤16, each Tamagawa factor≥1. Under the full BSD formula (including rank equality and finite Sha), Reg_BSD × |Sha| ≤ (7M)(16²)(7N/2^r).
For q(P)=lim_j 4^(−j)h(x(2^j P)), the covolume-squared regulator R_q is at most 2^r Reg_BSD, using either usual height-pairing normalization. Thus the factor 2^r cancels the Cauchy radius charge exactly:
**R_q · |Sha| ≤ 12544 M N ≤ 12544 M N0.**
In particular R_q≤A'=12544 M N0, with no rank power in this upper budget.

Only the BSD input turns an analytic leading-term bound into this arithmetic bound. Finiteness of Sha or equality of ranks alone does not suffice.

## 3. Confirming the remaining finite interfaces

The source's doubling resultant argument is correct: coprime binary quartics have an invertible 8×8 Sylvester matrix, Cramer identities bound the gcd and the lower height growth. Thus h(x(P))≤q(P)+(log C0)/3, C0=8·7!·L^7. For a non-torsion P the values x(jP), 1≤j≤J, are distinct; q(P)≤1/J² contradicts the count of rationals of height≤3C0 for J=(6C0+1)3C0+1. This gives δ=J^-2 as a lower bound for squared lattice lengths. Disjoint radius √δ/2 balls give R_q≥(δ/r)^r for r>0. Consequently under BSD one also has |Sha|≤A' (max(1,R)J²)^R (rank zero convention R_q=1).

The nonsaturated parallelotope argument is valid. Minkowski's second theorem bounds λ_r²≤r^r R_q δ^(-(r−1)). Choose any independent vectors of lengths≤λ_r, not necessarily an integral basis. For each vector v in the actual lattice, subtract integer multiples of three times those vectors, reducing every real coordinate to [0,3); the resulting vector is still in the actual lattice and represents the same mod-3 class. Include torsion representatives, which contribute zero to q. Thus q≤9r²λ_r² on a complete physical mod-3 bank, and it is bounded uniformly by
T'=9(R+1)^(R+2) A' J^(2R).
This includes rank zero. The x-coordinate rational height is at most B_Q=3^(T'+1) C0 (or O). Crucially no saturation computation, rank oracle, or exact analytic leading-term evaluation is required for this bound.

Finally the explicit [Fisher–Sills covering formula](https://www.dpmms.cam.ac.uk/~taf1000/papers/htbounds.pdf#page=16) gives homogeneous degree-six F3,G3 defining the x-coordinate of π. For a representative x=a/b, use G=bG3−aF3; for O use G=F3. If C has a rational point, one of these finite fiber equations contains a rational point by the already proved mod-3 translation argument. Let K=max(1,H_F,2B_Q max(H_F3,H_G3)). The [marked Chow–Mahler bound](https://github.com/eliottcassidy2000/each-problem/commit/cca4a1e224d63904268271588435fd9a4964ad43) gives height at most 9!(80K)^6(1792K)^3 for such a point. No squaring of separate coordinate resultants is needed. Every parameter is obtained by primitive-recursive finite arithmetic from the integral ternary cubic. Bounded projective enumeration is thus a PR decision under full BSD, not merely a semidecision.

This is a proved implication from full BSD, independently audited and quantitatively strengthened, and a useful reformulation of the missing input. An effective primitive-recursive upper regulator bound would be sufficient without BSD's Sha order formula; a uniform lower height of the shortest non-torsion vector has already been supplied. The user's requested unrestricted global algorithm remains unproved.
