# S107b: logarithmic Hamilton count has a vanishing variance, with a second-order coefficient

Actual archived S107b source [417-line script and 298-line output](https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302) suggests Var(log H) might grow, based on orders 3–6, and incorrectly argues extreme values exclude a Gaussian bulk. Here H is the number of Hamilton paths of a uniform independent-edge tournament on n vertices; μ=n!/2^{n−1}; X=H/μ−1.

The following asymptotic holds with absolute error O(n^{−5/2}):

 E log(H/μ) = −1/n − 5/(3n²) + O(n^{−5/2}),
 Var(log H) = 2/n + 6/n² + O(n^{−5/2}).

In particular the early finite increase is not asymptotic growth. This is a random-tournament theorem, not a deterministic extremal statement.

## Uniform moments and rare log singularity

Use the corrected even-block Walsh formula: for the homogeneous degree-2j piece X_{2j}, its energy is S(n−2j,j)/(n)_{2j}, where S(m,j)=Σ_{c≥1}2^c binom(m,c)binom(j−1,c−1), (n)_r is the falling factorial; see [the corrected all-shell proof](https://github.com/eliottcassidy2000/each-problem/commit/ae6868410dc1242a6821f74f08ea0e8d4a3d076a). The finite bound S≤2^j binom(m+j−1,j) yields E_j≤2^j/[j!(n)_j]≤(4/n)^j/j!. Therefore for every fixed p≥2 the level hypercontractive inequality and the triangle inequality give ||X||_p=O_p(n^{−1/2}) and ||Σ_{j≥r} X_{2j}||_p=O_{p,r}(n^{−r/2}). For completeness the needed fixed p powers of two follow from the elementary 2→4 noise inequality: writing f=a+εb and applying induction to T_{1/√3}, the fourth moment is bounded by ||a||₂⁴+2||a||₂²||b||₂²+(1/9)||b||₂⁴≤||f||₂⁴. A homogeneous degree d function thus satisfies ||f||₄≤3^{d/2}||f||₂. Apply it to f² repeatedly to obtain ||f||_{2^s}≤C_s^d||f||₂ for fixed s.

Since every tournament has a Hamilton path (inductive insertion), 1≤H≤n!, hence |log(H/μ)|=O(n log n) deterministically. Taking p=16 gives P(|X|>1/2)=O(n^{−8}); contributions of this event to the first two log moments are o(n^{−5/2}), and its polynomial moments through degree4 are O(n^{−8}). On the complement the Taylor remainder through degree4 is O(|X|⁵) with expectation O(n^{−5/2}). This addresses the singular lower tail rather than assuming that mean-square concentration controls the logarithm.

## Second, third, fourth moments of X

The corrected shell law gives E X²=2/n+O(n^{−3}). Indeed E_1=2(n−2)/(n(n−1)), E_2=2(n−4)²/(n)_4, and higher energy totals O(n^{−3}); the n^{−2} terms cancel.

Let ε be the vector of independent signs on the unordered edges, B an oriented incidence matrix of K_n, C=BᵀB, and D=C−2I. Set Z=X_2=−εᵀDε/[n(n−1)]. This is the score-square projection: the sign for a wedge is minus the product of its two outward signs. D has zero diagonal and eigenvalues n−2 (multiplicity n−1) and −2 (multiplicity binom(n,2)−n+1). The third moment of εᵀDε is 8 tr D³, since an even multigraph formed by three distinct off-diagonal monomials must be a triangle in the edge-index graph. Thus exactly

 E Z³=−8(n−2)(n−4)/(n²(n−1)²)=−8/n²+O(n^{−3}).

The degree-four term W=X_4 contributes the opposite correction. For two vertex-disjoint 2-edge wedges, the coefficient in Z² is 8/(n)_2² times their path-orientation sign product, and the coefficient in W is 4/(n)_4 times the same sign. There are (n)_6/8 such supports. All other nonzero four-edge W supports use at most five vertices, have O(1) decompositions into two wedges, and coefficient product O(n^{−8}); their total is O(n^{−3}). Hence

 E[Z² W]=4(n)_6/[(n)_2²(n)_4]+O(n^{−3})=4/n²+O(n^{−3}).

The product Z² is degree at most4, so is orthogonal to every degree≥6 term. By fixed-p norm estimates, E[Z(X−Z)²]=O(n^{−5/2}), E[(X−Z)³]=O(n^{−3}). Consequently E X³=4/n²+O(n^{−5/2}).

For E Z⁴ the usual three pairings yield 3(E Z²)² up to O(n^{−3}). To see this directly expand four off-diagonal monomials: parity of each independent edge index forces paired identical monomials or a simple 4-cycle in the graph of edge-index adjacencies. The simple-cycle supports involve four original edges connected by shared vertices, hence at most five original vertices, giving O(n⁵) terms each O(n^{−8}). The all-identical correction is O(n³ n^{−8}). Therefore E Z⁴=12/n²+O(n^{−3}); replacing Z by X costs O(n^{−5/2}) by the norm estimates. Thus E X⁴=12/n²+O(n^{−5/2}).

## Finish

Taylor gives E log(1+X)=−E X²/2+E X³/3−E X⁴/4+O(n^{−5/2}), and E log²(1+X)=E X²−E X³+(11/12)E X⁴+O(n^{−5/2}). Subtract the squared mean. The result is as stated.

Independent finite control: enumerated all 33,864 labeled tournaments at n=3,...,6 by bitmask Hamilton DP and checked the exact third score moment; reproduced source's log variances 0.2263029302, 0.5018744409, 0.6440313504, 0.6395299720. These finite values are not evidence for the asymptotic coefficient by themselves. The proof explains why log is genuinely more sensitive at small n but still concentrates.

Archive lenses: [three deletion moments](https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5) distinguishes score moments from hidden obstructions, [moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) motivates controlling rare events, [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) keeps the quadratic projection. The peer's protected-flow law also decomposes the triangle/score read into explicit Walsh pieces. No Jensen approximation or deterministic high-tail bound is used.
