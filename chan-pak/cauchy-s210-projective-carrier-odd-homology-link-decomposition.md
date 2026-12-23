# S210 extension: full odd-characteristic homology of the projective cycle carrier by links

Rotation 66/5413. [Historical projective carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/projective-cycle-carrier/PROOF.md) realizes (H(T)-1)/2 as the cell count of Q_T, the diagonal-antipodal quotient of the signed packing complex. The archive proved mod-two height and explicit one-S4 topology; here is an all-degree homology formula over every coefficient ring with 2 invertible. It applies to every finite packing complex, and retains actual compatibility, not merely its polynomial.

## 1. Chain-level decomposition

Let K be a finite simplicial complex with at least one vertex; X=octahedralization of K, each vertex i doubled into i+ and i-, at most one selected per face. Q=X/(simultaneous sign reversal). Use the augmented simplicial chain complex and a coefficient ring R in which 2 is a unit (e.g. Q, F_p for p odd, or Z[1/2]). For each face F of K, including empty, the signed face module is the tensor product of free 2-dimensional modules with basis e_i^+,e_i^- indexed by i in F. Orient by the original vertex order. The differential deletes each vertex using augmentation e_i^± -> 1, with the usual alternating sign.

Switch to basis

    u_i=(e_i^+ + e_i^-)/2,   v_i=(e_i^+ - e_i^-)/2.

Augmentation sends u_i to 1, v_i to 0; simultaneous sign reversal fixes u_i and negates v_i. Therefore the differential preserves the subset S of selected v_i factors. Fix such S: remaining u factors correspond exactly to faces of lk_K(S) (including the empty face). Reordering the fixed S factors first, with the orientation shuffle sign, identifies this summand with the augmented link chain complex shifted by |S| (a fixed differential sign from suspension is removable degreewise). The sign involution acts as (-1)^|S| on the entire summand. The quotient cell chain complex is the coinvariant complex: each signed face is paired with its sign reversal, orientations agree under the named vertex order, and face maps are precisely quotient face maps. With 2 invertible the odd eigensummands vanish and the even ones survive. Hence

    reduced H_j(Q;R) =
      direct sum_{S in K, |S| even} reduced H_{j-|S|}(lk_K(S);R).       (1)

Here the empty link consisting of just its empty face has reduced H_{-1}=R; the S=empty term is ordinary reduced H_j(K;R). This is an explicit chain isomorphism, not a claim of a topological wedge decomposition. It handles odd-primary torsion after inverting 2, but does not compute 2-torsion or mod-two cup products. The old canonical w height remains a separate invariant.

In particular any maximal even packing of size r contributes an independent class in degree r-1 (the empty link); if r is the maximum and even, the top odd-characteristic Betti number is at least the number of maximum packings. If the compatibility complex K has only vertices and edges, with v vertices, e edges, c components, (1) gives beta_0(Q)=c and beta_1(Q)=2e-v+c. For the source order-six H17 cover-polynomial alias, Q of first A is eight points; Q of B is five components with one independent 1-cycle, precisely as in its explicit attachment model. This formula does not rely on reconstructing K from H or the cover polynomial.

## 2. All triangle/S4 SCC words, arbitrary numbers of strong four-centers

For a dominance join with r triangle SCCs and s strong four-vertex S4 SCCs, plus arbitrary singleton SCCs, K is the join of an (r-1)-simplex and s two-point discrete complexes (if r=0 the empty face is the join unit). The packing polynomial is

    I(z)=(1+z)^r(1+2z)^s,   H=3^r 5^s.

If r+s>0, then over every R above, the reduced homology is concentrated in degree r+s-1, free of rank

    B(r,s)=(3^s+(-1)^(r+s))/2.                              (2)

To prove, in (1) any S missing a triangle SCC vertex has a conical link and contributes zero. Otherwise S contains all r of these vertices and chooses one of the two S4-cycle vertices in j of the s four-centers. The remaining link is the join of s-j copies of S^0, a sphere of dimension s-j-1 (including the empty link convention). The parity requirement is r+j even. Each face contributes in degree r+j+s-j-1=r+s-1. Summing binom(s,j)2^j over j≡r mod2 gives (2) by the binomial theorem. The result includes r=0,s=1 (two points), s=0 (RP^(r-1) odd-field top class exactly when r even), and the source's one-four-center example. For s=2,r=0, Q is a connected graph with four vertices and eight edges, beta1=5. For r=2,s=3, its top free rank is13 in degree4, while H=1125; neither cell count nor number of SCCs alone reveals this rank. No inference to arbitrary tournaments with the same H.

The signed chain explicitly shows how the even relative-sign restriction produces binomial rather than naive independent homology. It is a categorical/dyadic dictionary between disjoint-cycle packing, links, sign eigenspaces, and the projective carrier. It does not solve the scalar realization problem.

## Archive and peer crosswalk

- S209 paired-black leaf grammar (https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/leaf-spectrum/PROOF.md), whose mixed leaves have just one four-center; here multiple centers give an exact extension.
- S210 cross-carrier boundary (https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/cross-carrier-boundary/PROOF.md) proves complete nested-gate/cover counts can miss topology. Formula (1) locates the missing link data.
- S208 physical block factorization (https://github.com/eliottcassidy2000/each-problem/commit/9666331a4d55afad47bb101e7063eb7a34864e06) similarly splits only on a certified support separator. Here the support separator is the fixed negative-sign subset in chain space, not a collapse of the actual topological object.
- Peer S293 cyclic correlation boundary charge (https://github.com/eliottcassidy2000/each-problem/commit/6aed62e62a15c84c4c0d8157a63a37d04b3acc49) exposes an integral cokernel hidden by rational recovery; ours explicitly inverts 2 and leaves 2-primary data for a different receiver. Peer S294 odd/even mirror inverse gives the same warning against forgetting parity.

Finite exact controls: for every abstract downward-closed complex on at most four named potential vertices (including empty-face-only), compared direct antipodal cellular boundary ranks to the link sum over F3 and F5. 388 complete independent field/complex comparisons, all exact Gaussian elimination modulo prime, no numerical topology threshold. This supports the all-order algebraic proof.

Next gate: identify the 2-primary spectral sequence relating fixed-sign links to the original mod-two height. Unrestricted Chan–Pak remains open.
