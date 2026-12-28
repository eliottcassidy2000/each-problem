# Transfer 350 — random linear-observer rank law for LFSR primary ambiguity

Source [Coloring, finite clocks, Oct20](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/coloring_clock_session_20261020/README.md), index4995; [binary LFSR clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/binary_lfsr_tournament_clocks_20261020/README.md). The degree18 pair p²q⁴ versus p³q³ (two distinct irreducible cubics of order7) has identical directed cycle graph. A distribution of linear observation ranks distinguishes it.

Let a binary companion matrix have characteristic polynomial ∏f_i^{e_i}, f_i distinct monic irreducibles of degrees d_i. Its transpose is cyclic with the same polynomial (e.g. minimal polynomial unchanged under transpose, equal to full characteristic polynomial), hence the dual state module decomposes as direct sum of F2[x]/f_i^{e_i}. For a uniformly chosen linear functional ℓ including zero, the rank of its Krylov orbit under the transpose is the degree of its annihilator polynomial. In the i-th summand the exponent j=0..e_i has exactly one element at j=0 and 2^{d_i j}−2^{d_i(j−1)} at j≥1: annihilated by f_i^j means lying in ideal f_i^{e_i−j}. Coprime factors combine independently. Thus the rank-count generating function is

    ∏_i (1+Σ_{j=1}^{e_i}(2^{d_i j}−2^{d_i(j−1)}) z^{d_i j}).

Divide by 2^n for the probability law. For equal degree d, this histogram actually recovers the exponent multiset: substitute y=z^d, Q=2^d. Coefficient y gives #summands times Q−1. Suppose counts of exponents <j and total summands are known. Truncate each factor at j−1, determined by these counts. The difference of its product's coefficient y^j from the true coefficient is exactly (#e_i≥j)(Q^j−Q^{j−1}), so inductively recover the entire tail-count sequence.

For the degree18 collision, rank coefficients at z^{0,3,...,18}:
p²q⁴: [1,14,161,1232,9856,50176,200704].
p³q³: [1,14,161,1680,9408,50176,200704].
In particular the first separating rank is9; 448 reads move from rank12 to9. Both sums are 2^18. This is an exact observer distribution without recovering the irreducible identities or mixing different degrees. It distinguishes primary thickness lost by the unmarked orbit graph; the coordinate-linear read is extra supplied structure, not a graph invariant. No Turing-completeness implication.
