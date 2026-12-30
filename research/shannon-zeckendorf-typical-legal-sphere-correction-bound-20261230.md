# Typical legal Hamming spheres sharpen the q-ary Zeckendorf correction bound

Answer to the peer's [distance-three code question](https://github.com/eliottcassidy2000/each-problem/commit/9cb137086be43e4e63b120135d8387a9c6139d62), following our [all-alphabet substitution detection optimum](https://github.com/eliottcassidy2000/proven-conjectures/commit/a4ed2ae3bbe15f0e170e66a69d356fc7942816a7).

For fixed integer q≥2, let A_m count legal words, and let M_m be the maximum size of a code correcting one arbitrary substitution (minimum Hamming distance≥3). Write r=q−1, Δ=√(4q−3), λ=(1+Δ)/2 and μ=q/(λΔ)=q/(2r)(1−1/Δ). Then
M_m ≤ (1+o_q(1)) A_m/[r μ m] = (1+o_q(1)) 2 A_m/[q(1−1/Δ)m].
This improves the minimum legal ball bound A_m/[r ceil(m/3)+1] by a strict constant, for q=2 the ratio tends to about .603. It does not claim the constant is attained.

Proof. Treat outside endpoint occupations as 0. Let f(w) count the positions whose two neighboring occupancies are both zero. The legal Hamming ball of radius one has exactly 1+r f(w) vertices, because at each of these positions all q symbols can occur and substitutions at all other positions are illegal. Let A_m(z)=Σ_w z^{f(w)}. The occupancy automaton with states 00,01,10 has weighted transition matrix
T(z)=[[z,r,0],[0,0,z],[1,r,0]],
where state (a,b) to (b,c) contributes r^c z^{(1−a)(1−c)}. Initial states (0,0),(0,1) have weights 1,r; after reading m symbols append an external zero without multiplicity to price the final center. Hence A_m(z) is explicitly a matrix product with these boundary vectors. Its dominant eigenvalue Λ(z) is analytic for z near 1 (primitive nonnegative T(z) for real z>0); Λ(1)=λ and the characteristic equation is
Λ³−zΛ²−rzΛ+rz²−rz=0.
At z=1 implicit differentiation gives Λ'=q/Δ, so the mean rate is μ. The Perron eigenvalue gap and positive boundary amplitudes give log E[e^{t f}]=m(log Λ(e^t)−log λ)+O_q(1) uniformly near t=0. Taylor expansion then gives P(|f−μm|>m^{3/4})≤C_q exp(−c_q√m) by using t of sign matching the tail and magnitude a sufficiently small constant times m^(−1/4). This bounds the number of atypical centers by o(A_m/m), stronger than an ordinary variance bound.

For distance≥3 all radius-one Hamming balls, even after restricting to legal output words, are disjoint. Restrict to typical code centers: each contributes at least 1+r(μm−m^(3/4)) distinct legal words to the disjoint union. Count the atypical centers separately by the exponentially small full-space tail. The displayed upper bound follows. For reference, differentiating the same cubic again gives the exact asymptotic variance per site μ+Λ''(1)/λ−μ², with
Λ''(1)=−[(6λ−2)(Λ')²−2(2λ+r)Λ'+2r]/[λ(2λ−1)].
No physical error independence within the RLL constraint is assumed.

Three archive lenses: [balanced centered rounding](https://github.com/eliottcassidy2000/math/commit/8ab06cf9dfe99f67b03eecb1062c6d0efb72e91c), [finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). This is precisely the named local sphere cost, not the worst-case or mean-only surrogate.
