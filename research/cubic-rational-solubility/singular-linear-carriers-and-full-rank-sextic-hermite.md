# Singular linear carriers: positive sectors and a full-rank sextic Hermite test

## Every Galois orbit of singular planes gives a rational point on an integral cubic fourfold

Let X be a geometrically integral cubic in P^5 over Q. For two singular geometric points the joining line is contained in X: a binary cubic has two double zeros only when it is identically zero. Hence the entire span of any two singular linear spaces lies in X. No P^4 lies in X, since its defining linear form would divide the cubic.

Take the finite Galois orbit of a geometric singular plane. If it is a singleton the plane descends. Otherwise any two distinct planes meet in a line, because a smaller intersection would make their span contain a P^4. Fix two A,B, with line L=A∩B and 3-space H=<A,B>. If every plane contains L, their common intersection is precisely L and descends over Q. Otherwise choose C not containing L. The lines C∩A and C∩B are distinct and span C, so C⊂H. Any plane D outside H must contain L by the same argument with A,B, and then D∩H=L; it cannot meet C in a line. Thus every plane lies in H, the orbit span H descends, and H⊂X. Both cases yield a rational linear space by linear algebra on the supplied orbit. No restriction on its degree modulo three. This covers any plane component of a two-dimensional geometric singular locus, but not nonlinear surface components.

For a transitive orbit of exactly three distinct singular lines, if two meet then all pairs meet. They are concurrent (the common point descends) or coplanar (their span descends and lies in X). If they are skew, each pair spans a 3-space in X. If the orbit span has projective dimension at most 4, those three 3-spaces have nonempty common intersection inside it, which descends. Only full span remains. Then the vector space is the direct sum of the three two-dimensional line spaces, and the cubic is trilinear in their three blocks: all monomials supported on just two blocks vanish on that pair's span. This identifies a distinct norm-like branch, not a solubility claim.

## The degree-six Hermite matrix need not lose rank even for an isolated nodal cubic and a genuine sextic orbit of lines

Use the cyclic sextic E=Q(zeta_7), and the cubic F=e_3 of the six embeddings of a variable x in E, written in six rational coordinates. Over E the split coordinates are independent. The only geometric singularities are the six coordinate vertices: writing S=Σx_i, the partial derivatives are e_2−x_i(S−x_i), they sum to 4e_2, and hence at a singular point every x_i is 0 or S. This gives exactly one nonzero coordinate. At a vertex, the five-dimensional transverse Hessian has zero diagonal and all off-diagonal entries one, and is nonsingular.

Order embeddings by exponents (1,2,4 | 3,6,5). The two triples are the quadratic-residue and nonresidue cosets. At index i label W_i as the line on the other two coordinate axes of its own triple. This is a transitive, exact degree-six orbit under the cyclic Galois action. Its lines share endpoints within each triple: this is NOT a configuration of twelve distinct isolated nodes. The gradient on W_i is the product of the two remaining coordinates times h_i, where h_i sums the other four coordinates.

Choose alpha=27+5z+12z^2+4z^4+10z^5 for z=zeta_7. At the split prime over 29 sending z to 16, the six roots in order are (16,24,25,7,20,23) mod 29 and the conjugates of alpha reduce to (0,1,2,3,4,5). Thus alpha is primitive.

Write U(alpha_i)=m'(alpha_i)v_i for the minimal polynomial m. By Lagrange interpolation the condition deg U≤4 is Σv_i=0. For each coordinate k, two v_j's can carry that component; assign +u_k to the smaller index, −u_k to the larger. The derivative equation at i is Σ_(j≠i) h_i(v_j)/(alpha_i−alpha_j)=0; the diagonal drops since h_i vanishes on W_i. Reducing at the indicated prime and clearing denominators by 60 gives the following six-by-six integer replay with indices in order:

    -30   0   0  -3  -8  -5
      0 120   0  -5 -15 -10
      0   0 -30 -10 -40 -30
    -30 -40 -10 -30   0   0
    -10 -15  -5   0 120   0
     -5  -8  -3   0   0 -30

Determinant 9353272500, which is 28 mod 29. In particular this sextic Hermite kernel is zero, even over E after splitting. This answers the proposed formal collision-divisibility strategy: no identity from the marked-line interpolation conditions alone can force rank loss. It does not rule out extra constraints from twelve distinct endpoints. At the unrelated rank-deficient end, [Euclid's positive-dimensional norm countermodel](https://github.com/eliottcassidy2000/each-problem/commit/228747457df24a013e51a25afd51afede3a34572) shows that a degree-zero residual still need not vanish.

Archive checks: [Klein-quadric star](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/nemenyi-star-independent-twist-rank11-klein-quadric-local-panel.md) records the marked intersection, not just dimension; [unequal Witt budgets](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/witt-projective-unequal-precision-pairwise-gluing.md) distinguishes local frames from a common one; [span-three renewal](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/tournament_cut_history_span_three_renewal_width_twelve_20261213.md) motivates separating a finite three-block case by its literal span. These are parallels, not hypotheses.
