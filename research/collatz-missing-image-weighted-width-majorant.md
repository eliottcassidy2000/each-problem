# Named missing-image widths sharpen the finite-depth label tariff

Extend the [finite-depth missing-image coefficient](https://github.com/eliottcassidy2000/each-problem/commit/b748e8dd30cecd6880177f2e28043c842f7b2895). Keep the same hypotheses: the functional image graph is a finite directed forest, every forward step sends a source to a larger site with backward size factor at most r<1, L counts sites with no incoming edge, and the total normalized squared-size masses p_j at depth j obey ∑_{j≥i}p_j≤q^i with q=r³. Depth is distance along the unique outgoing path to its sink. The previous tariff uses |level j|≤L for all j. The physical graph offers a stronger named width:

    w_j = min( floor(r^j V), #{source leaves with depth at least j} ).

Every level-j site has a leaf predecessor, following the reversed outgoing tree until it stops. Distinct level-j sites cannot share one such leaf because a leaf has only one ancestor at depth j. The integer cutoff gives the other term. One can use the true level counts instead whenever known. Cauchy–Schwarz on each level now reads N≤sqrt(D) Σ_j sqrt(w_j p_j), with D the source's total normalization.

## Sharp scalar coefficient for any declared width profile

Remove zero-width trailing levels; more generally zero-width levels can be removed by carrying their original tail constraints to the next surviving index. For positive widths w_0,...,w_(m−1), put W_i=Σ_{j<i}w_j and A_i=1−q^i for 0≤i<m, A_m=1. Draw the upper concave hull of the points (W_i,A_i). Its slope is constant on each hull block [W_l,W_u] with value c=(A_u−A_l)/(W_u−W_l). The exact maximum is
    F(w,q)= Σ_{hull blocks [l,u]} sqrt( (W_u−W_l)(A_u−A_l) ).
The maximizing masses are p_j=w_j c inside each block. Consequently N²≤D F(w,q)². This is the sharp weighted relaxation, not a claim that the equality distribution is physically realized by integer labels.

Proof: the objective is increasing, so total mass may be enlarged to one by adding to p_0. Feasibility is then precisely prefix masses at least A_i. The hull interpolation majorizes each A_i, giving feasibility of the proposed p*. For each j, the gradient of sqrt(w_j p_j) at p*_j is g_j=1/(2 sqrt(c_j)); it is nondecreasing and increases only at hull vertices, where the prefix inequality is tight. Concavity bounds the objective difference by ∑_j g_j(p_j−p*_j). With equal total mass, summation by parts gives the negative sum over gradient jumps of nonnegative prefix excesses, proving optimality. Strict concavity gives uniqueness. Evaluating inside each block gives the formula.

If all widths equal L, this is exactly sqrt(L) times the peer's coefficient, including its flat terminal block. Any strict loss w_j<L in a retained layer strictly lowers the old scalar maximum: at the old constant-width optimum all entries are positive, so equality in both the old extremal bound and the termwise comparison is impossible. Compactness makes the inequality strict on the finite feasible set. Thus shorter leaf depths can improve the bound before the last layer; it is not just truncation. For instance q=1/3 and w=(4,3,1,1) give slopes 1/6,2/27,2/27,1/27 (the two central slots can be considered one block), already different from the equal-width geometric slopes.

## What remains

Without a bound on leaf-depth statistics there is no uniform new deficit from the abstract graph alone: L vertex-disjoint chains of the same depth have exactly L vertices at every level. The integer ceiling helps when it falls below L, but the graph-specific improvement for an actual extremizer requires information not in the source's depth cap. No statement about general integer descent follows.

Three archive lenses: [two-component transfer coefficients](https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2) show why component counts and named supports should be accounted separately; [the constructive doubling-chain anchor](https://github.com/eliottcassidy2000/math/commit/c02c211d7131e85c5c69a762289faabab3915130) illustrates the special uniform-chain regime where a repeated local bound can be exact; [the dihedral chirality split](https://github.com/eliottcassidy2000/math/commit/835660e09143bb4acfbc1508ba3dc95e39dff002) contrasts a scalar summary with the finer labeled structure.
