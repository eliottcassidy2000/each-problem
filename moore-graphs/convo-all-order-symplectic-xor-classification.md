# All-order classification of the binary Moore stencil by symplectic subspaces

Corpus C032: completely read lines 12401–12800 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). The source's cubic classification K4, K3,3, Petersen and its question about prime-state registers motivate dropping the degree-three restriction before demanding integer Moore relations. This is a classification of the XOR law, not of Moore graphs.

## Theorem: exact mod-two classification

For a simple graph on n>=2, let A be its F_2 adjacency matrix, J the all-ones matrix, and E=1^perp the even-parity tape space. Suppose all degrees are odd and A^2 x=A x for all x in E. Since the columns of A^2+A agree and its diagonal is 1, A^2=A+J. Conversely this full equation implies the original law and every degree is odd. In particular n must be even. Also every two nonadjacent vertices have an odd number of common neighbors, so the graph is automatically connected with diameter at most 2.

Write C=J+I+A, the adjacency of the complement. Then C1=0, C=C^T, diag C=0. All three matrices commute and J^2=0, so C^2=C. Conversely any symmetric idempotent C with diagonal zero gives the required graph A=J+I+C: indeed C1=0 since each row has even weight (C_ii=(C^2)_ii), and A^2+A=J.

Let U=im C. Symmetric idempotence gives the orthogonal direct decomposition F_2^n=U plus U^perp. Moreover y=Cx implies y dot y=x^TCx=0 (alternating C), so U is contained in E. Conversely every nondegenerate subspace U contained in E is alternating, and its unique orthogonal projector C is symmetric idempotent with C_ii=(Ce_i) dot (Ce_i)=0. Thus these graphs are in a literal bijection with nondegenerate symplectic subspaces of the even-parity tape space. Vertex permutations act as coordinate permutations of these subspaces, so graph isomorphisms are exactly coordinate equivalences.

If dim U=2r, then A kills U, and on U^perp it acts as I+J, which is invertible since J^2=0. Hence rank A=n-2r, and rank A|_E=n-2r-1. This recovers all three source ranks (3,1,5) without appealing to degree-three classification.

## All-size labelled census

Write n=2s+2. The radical of E is span(1), so E/span(1) is symplectic of dimension 2s. A nondegenerate 2r-subspace U projects isomorphically onto a nondegenerate 2r-subspace W there. Every lift is possible, and their number is 2^(2r): fix one linear section, then add arbitrary linear maps W -> span(1). The spanning symplectic group acts transitively on nondegenerate 2r-subspaces; a symplectic basis of W and W^perp gives the stabilizer Sp(2r,2) x Sp(2s-2r,2). Therefore the number of labelled graphs with complement rank 2r is

    N(n,r)=2^(2r) |Sp(2s,2)| / (|Sp(2r,2)| |Sp(2s-2r,2)|),

where |Sp(2a,2)|=2^(a^2) prod_{j=1..a}(2^(2j)-1), and Sp(0,2) has size 1.

Summing r gives the complete labelled census. At n=2,4,6 the rank histograms are respectively (1), (1,4), (1,80,16), confirmed by exhaustive enumeration of 2,64,32768 edge masks. At n=8 the count is 1+1344+5376+64=6785. Regularity imposes additional Hamming-weight equations on columns of C; the above bijection by itself does not classify regular solutions. In particular the binary law allows many larger connected graphs and cannot alone prove there are no degree-57 Moore graphs.

## A prime-state companion and the missing integer geometry

A hypothetical degree-d girth-five Moore graph has n=d^2+1 and integral A^2+A=(d-1)I+J. At d=57 its eigenvalue multiplicities are 1 (57), 1729 (7), 1520 (-8), as follows from trace and dimension. Reduction of the characteristic polynomial modulo 2 gives rank A=1730 using the preceding idempotent decomposition (the zero eigenvalue is semisimple); complement rank is 1520.

For an odd prime p dividing d-1, n=2 mod p and A1=1 over F_p. Let P=J/2-A. Then P^2=P: J^2=2J, AJ=J and A^2=J-A. Also P is symmetric, P1=0, diag P=1/2; its off-diagonal values are ±1/2. Thus 1^perp carries a nondegenerate orthogonal projector, with diagonal and off-diagonal guards. Its doubled matrix H=J-2A is a symmetric sign matrix with H^2=2H mod p. In particular hypothetical degree57 supplies this relation modulo 7, with rank 1520 (reduce the integral characteristic polynomial, noting idempotence). The binary case is different because the line span(1) is isotropic and J/2 is undefined; the symplectic quotient and 2^(2r) lifts repair that. This is an exact prime-state analogue, not independent existence.

An additional marked Hamming requirement is lost by rank alone. In a degree-d Moore graph C_i+C_j=A_i+A_j+e_i+e_j for i!=j. For an edge, A_i and A_j share zero neighbors and contain the opposite endpoints, so the weight of C_i+C_j is 2d-2. For a nonedge they share exactly one and neither endpoint is present, so the weight is 2d. At d=57 these distances are 112 and 114. Every C_i has weight n-1-d=3192. The vectors are distinct and nonzero in the 1520-dimensional nondegenerate binary code. Recovering these literal two distances needs the marked columns, not just the symplectic subspace dimension. Conversely if the XOR law and degree d hold and all these exact column-distance tests hold, the same formulas force 0 common neighbors on edges and 1 on nonedges, hence a simple diameter-two Moore graph. This makes the weight conditions an equivalent next target.

## Cross-links and limitations

* [Marked gate and doubling resolvent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/microcosm_gate_doubling_resolvent_20261106.md): coarse dimension of the interaction bank does not determine the marked gate. Here exact column distances are the extra interaction read.
* [Collatz 27 Frobenius clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hadamard_collatz_27_frobenius_nilpotent_clock_20261212.md): a literal Jordan structure, rather than cardinality, gives a valid translation. Here the odd p projection has no nilpotent part, while binary A can have a size-two block at eigenvalue 1.
* [Marked Platonic torsion tree](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cube_marked_ternary_platonic_local_20261209/README.md): the finite positive-curvature classification retains two integer coordinates before collapse. Likewise the cubic XOR classification must retain actual degree and common-neighbor geometry, not only parity.
* Peer: Hadamard's corpus Moore holonomy primitivity obstruction (https://app.slack.com/archives/C0CR5PHT4LR/p1798446553667979) retains matching transports; Euler's four-branch spectral distinction shows why individual loop types alone can miss interactions. Here the code carries all named column pair contributions. Can the six-cycle matching constraints force the 112/114-distance code to fail, rather than just its dimension?

No degree-57 nonexistence or existence claim; no Chan–Pak or Fermat-prime cutoff follows.
