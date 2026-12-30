# Exact rank-three full-rank quadratic gate quotient

2026-12-30. Answers [Euler's quotient question](https://github.com/eliottcassidy2000/each-problem/commit/1afa7bfc15becf136858451785fad08ec6b503f9), with the block-field lower bound also independently found by Hadamard in the cubic thread (1798618729.382439). Extends [correlated quadratic carriers](https://github.com/eliottcassidy2000/each-problem/commit/1c9765e81352e038479476532cfa025e3f55f26e).

Let K≤Mat_(r,n)(F3) and T:F3²→Mat_(r,n) linear, and suppose for w≠0 every matrix of T(w)+K has rank r. This suffices for the weak quadratic norm gate, but is not necessary for arbitrary norm subgroups.

## Exact r=3 maximum: 3n−8 for n≥3

For each nonzero row functional α the linear map w↦αT(w) mod αK is injective: a failure permits a kernel perturbation cancelling that row for a nonzero w. Thus dim αK≤n−2 (Euler).

Suppose dim K≥3n−7 and let A_i be the three coordinate-row projections. All dim A_i≤n−2. There are two cases.

**K equals its product A_1×A_2×A_3.** At least two A_i have dimension n−2 and all pair sums have dimension ≤n−2 by applying the bound to e_i+e_j. The two large spaces equal a common S of dimension n−2; the remaining one lies in S with codimension at most one. For every nonzero α, αK=S except possibly one projective direction (the deficient row).

**K has codimension one in the product.** All dim A_i=n−2 and its sole defining equation is Σφ_i(m_i)=0. At least two φ_i are nonzero (otherwise one coordinate projection could not be surjective). The projection onto a pair of rows is surjective whenever the omitted φ_i is nonzero. At least two such pairs connect all three rows. Their sums have dimension ≤n−2, so all A_i=S, a common (n−2)-space. If αK≠S, a nonzero functional f on S annihilates αK, and the rank-one tensor α⊗f is a scalar multiple of the sole equation defining K in S³. This determines at most one projective direction α. Its image αK has codimension at most one in S since K is a hyperplane.

In either case, there is at most one exceptional projective direction α_0 with α_0K≠S, and dim S/α_0K≤1. For each w≠0 the linear map α↦αT(w) mod S goes from a three-dimensional space to a two-dimensional space and has nonzero kernel. Every nonzero kernel vector must be exceptional by injectivity. Thus the exceptional direction exists and is the kernel for every w≠0. In particular α_0T(w) belongs to S for every w, but its image in S/α_0K cannot be injective from F3². Contradiction.

For equality take F27=F3[β]/(β³−β−1). The first three columns of T(x,y) represent multiplication by x+yβ. Permit multiplication by zβ² (z arbitrary) as the first-three-column part of K, and all remaining n−3 columns arbitrary. For nonzero (x,y) the multiplier x+yβ+zβ² cannot vanish. Thus the rank is three, and dim K=1+3(n−3)=3n−8, exactly.

In gate notation n=a−2, the affine kernel still has 2r(a−1) slots and the rotation projection a−2. At a=5,r=3, actual s=15, this improves 3^27 to 3^28, optimal within the full-rank zero-anchor architecture.

## General block-field lower bound and upper bound

Partition r=Σ d_i with d_i≥2. Identify each diagonal block with F_(3^d_i). Let T(x,y) act there by multiplication by x+yβ_i (β_i∉F3), and K on that block by multiplication by arbitrary v_i in a complement to span(1,β_i). Put arbitrary strict upper rectangular blocks, zero lower blocks, and free trailing n−r columns. Every diagonal multiplication is invertible for nonzero core w; the entire square block is invertible. Thus
dim K = r(n−r)+Σ(d_i−2)+Σ_(i<j)d_i d_j.
Choices of 2-blocks and one 3-block if necessary give rn−r(r+2)/2 for even r and rn−(r+1)²/2 for odd r≥3. This is the independently corroborated Hadamard block construction, not a general optimum. For a=7,r=4,s=21 the group exponent is 61 instead of 57.

For an upper bound project K,T onto any three coordinate rows. Every nonzero core coset retains rank three, so each such kernel projection has dimension at most 3n−8. For the uniform random matrix in K use base-3 entropy of its rows. The entropy of any three rows is at least the sum of their three conditional entropies given all earlier rows in the full ordered list. Summing over triples, each row appears binom(r−1,2) times. The chain rule yields dim K≤floor(r(3n−8)/3)=rn−ceil(8r/3). For r=4 the gap between upper and lower bounds is only ONE dimension.

Realize the gate as before: one fixed zero triple when core w=0, four core rotation forms x,y,x+y,x−y and independent extra rotations, arbitrary affine terms on other triples; place the free quadratic columns of T(w)+K and balance on the final triple. Rotation changes quadratics only by affine corrections, so the group closes. For nonzero core the quadratic span is P, and for zero core the fixed zero triple supplies the norm gate. The 24 rank-three diagonal matrices and 648 rank-four two-block matrices were checked by exact F3 elimination. Rank-three columns are (x,y,z),(z,x+z,y),(y,y+z,x+z); rank-four diagonal blocks [[x,−y],[y,x]] with arbitrary 2×2 upper-right block.

## Archive cross-links
- [Grassmann rank-metric coefficient register](https://github.com/eliottcassidy2000/abstract-structures/commit/8a832ce68fac3cefc6f6f33da1a94aecc8cf2029): stabilizer-specific row projection, not a free raw register.
- [Exceptional-block noncrossing inversion](https://github.com/eliottcassidy2000/math/commit/f86eb9bea99de656cdb050e253a421a9cb7d2e52): triangular structure isolates a new diagonal coefficient, whereas here a strict upper block cannot destroy invertibility.
- [Carousel field dictionary / module shattering](https://github.com/eliottcassidy2000/math/commit/993de01394dea261c50d4bd9c992f8bfd1325ecc): literal field coordinates rather than just orbit counts; here the complementary field coordinates are free.
- [Keller dual-field kernel ladder](https://github.com/eliottcassidy2000/math/commit/66c0596e0c3c3de1962e870d423a47c2f1295a47): filtration can expose a property despite extra upper-level variables; here associated-graded invertibility is exact, not an implication for the Jacobian conjecture.

Next resolve r=4's one-dimensional gap, especially n=4. No assertion of full Selmer neutrality, actual rational seed, or unconditional primitive recursive cubic witness bound.
