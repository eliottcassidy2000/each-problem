# The shifted cycle polynomial has arbitrarily many invisible initial digits

[Kind-Pasteur March 13 S62](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) shifts the odd-cycle polynomial from activity −1 to 2 and interprets width three. The shift has an exact all-degree formula, and a small literal family shows why the first derivative cannot have an order-only sign law.

Write I_T(z) for the polynomial of vertex-disjoint collections of directed odd cycles. If b_j=[y^j]I_T(y−1), then

    b_j = Σ_(F, |F|=j) I_(T−support(F))(−1)
    H(T) = Σ_j 3^j b_j.

The first equality follows by expanding (y−1)^k for each collection of k cycles and marking precisely the j selected y-factors; the remaining compatible cycles lie on the complement. The second follows by substituting y=3 in the [Rédei–Berge specialization](https://arxiv.org/abs/2307.05569). Thus every digit is a sum of **actual complement** Euler reads (I(−1) is minus the reduced Euler characteristic of the independence complex), not just a formal subtraction between total pack counts.

If T is the ordered join of components T_i, no directed cycle crosses between components, so the shifted polynomial is the product of the component shifted polynomials. In particular the order of vanishing at z=−1 adds across components. Take r disjoint directed triangles with all cross-arcs ordered, padding with any number of transitive vertices before or after. The result has

    I_T(z)=(1+z)^r,  I_T(y−1)=y^r,  H(T)=3^r.

Thus for every r the first r shifted coefficients are exactly zero, while the next is 1. One and two triangle cores padded to the same order n≥6 give b₁=1 and 0; a single strong four-vertex board with two cyclic triangles and no possible disjoint pair has I=1+2z and b₁=2. Negative b₁ occurs at every n≥8: join two copies of that four-vertex core to get (2y−1)² with b₁=−4, then pad. Thus all three signs occur at the same order n≥8. Padding preserves these values. The archive's qualitative frequency transition can still be a distributional phenomenon, but is not an order-only theorem.

## One more exact digit calculation

If two tournaments agree on b₀,…,b_(r−1), their H counts agree modulo 3^r. Even just matching those coefficients modulo the respective powers 3^r,…,3 suffices. Conversely the isolated triangular examples show that truncated initial digits cannot reconstruct later ones: at the same total order n≥3(r+1), padded joins with r and r+1 triangles have the same zero initial r digits but distinguish the digit at r and the exact 3-adic valuation.

Archive roots: the S60b distinction between static packing and moving windows, S60's named complement derivatives, and prior ordered-join SCC factorization. The 2→3 bridge is an exact port-marked digit transform rather than a three-term identity restricted to tiny boards.