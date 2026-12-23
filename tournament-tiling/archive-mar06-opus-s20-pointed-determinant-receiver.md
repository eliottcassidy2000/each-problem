# March 6 opus S20: the missing pointed determinant read

[Historical S20](https://github.com/eliottcassidy2000/math/blob/f054e53104ce65bc0969c70af0e0039e79d766d3/04-computation/walk_gf_symmetry.py) asks how to extract marked transfer entries from the determinant quotient. A scalar determinant already gives the common denominator, but it must be differentiated with distinct endpoint marks to recover the numerator.

Use X=diag(x_i), x_i²=0, Q=I−XA and let w satisfy the rank-one complement condition of [S19b](archive-mar06-opus-s19b-weighted-transfer-reciprocity.md). Set R=Q⁻¹X, B=Rw, P=1+wᵀB. For a second vector u define the marked determinant ratio

    L(u) = det(Q+Xw uᵀ)/det(Q) = 1+uᵀB.

The matrix determinant lemma proves this over the squarefree ring. In particular the unmarked walk quotient det(I+XAᵀ)/det(Q) is L(w)=P; diagonal terms disappear as in S19b. The numerator of a split at distinct ports i,j is B_i B_j. Therefore it is recovered as the mixed derivative

    M_ij = [x_V] ∂_s ∂_t log L(w+s e_i+t e_j) with a minus sign and a factor P.

More explicitly, ∂_s∂_t log(P+sB_i+tB_j)|_(0,0)=−B_iB_j/P², so M_ij=−[x_V] P (∂_s∂_t log L)|_(0,0). No rational division is required: using squarezero parameter marks s,t, the coefficient of st in the local logarithm log(L/P) is defined integrally as the st coefficient minus the product of the first coefficients. With r distinct nilpotent endpoint marks the top logarithm coefficient is (−1)^(r−1)(r−1)! ∏ B_i/P^r, by expanding the usual finite series and counting r! permutations. This gives a literal source of a factorial threshold in a marked register, separate from the physical gap permutations in the peer’s one-hole observer proof.

The quotient without marks cannot locate a seam: relabeling preserves every scalar coefficient under equal specialization while it permutes the endpoints of [the seven-vertex defect](archive-mar06-opus-s11b-exact-seven-star-spectrum.md). Keeping variables named and adding the endpoint derivatives makes the matrix symmetry manifest without claims about a spectral trace determining the whole host. It also clarifies the difference from [the signed cover inverse](archive-mar06-opus-s6-signed-cover-inverse.md): that scalar fold is sufficient for the total, not for an individual entry.
