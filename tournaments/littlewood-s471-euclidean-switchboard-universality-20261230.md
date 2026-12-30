# S471: Euclidean threshold switchboards are universal near the simplex

Source [Tournament Analysis framework](https://github.com/eliottcassidy2000/math/commit/a7f2e3b4a2cabf59e494326e4871e2ea314697ae). A symmetric metric thresholded against the base label path produces a tournament. The following gives two exact dimension bounds, and explains why unconstrained high-dimensional pair geometry cannot by itself certify a special tournament family.

## Static wall order, dimension at most n−2

For n≥3, let R be any real symmetric hollow n×n matrix with all off-diagonal pair values distinct. It may encode an arbitrary permutation of the M pair walls by assigning ranks 1,…,M. Let P=I−J/n be the orthogonal projection on 1-perp. Let c be the largest eigenvalue of PRP restricted to 1-perp. Set D_ij=R_ij+c for i≠j and D_ii=0. Then
    B=−PDP/2=(cP−PRP)/2
is positive semidefinite, has kernel containing 1 and a top eigenvector on 1-perp, and hence rank ≤n−2.

Choose points whose centered Gram matrix is B. Their squared pair distances are exactly D. For completeness, if E is the matrix of squared distances from B, then E_ij=B_ii+B_jj−2B_ij; PEP=−2B=PDP. Thus H=E−D satisfies PHP=0 and is symmetric hollow. Such H has form 1a^T+a1^T (expand I=P+J/n); hollow forces a=0, giving E=D. This argument also verifies D≥0 without assuming that c shifts every rank above zero. No two points coincide: if i and j coincide, their distances to a third point are equal, contradicting distinct pair values. Therefore their positive squared distances have exactly the prescribed strict ordering. A single scalar distance threshold sweep realizes ANY single-flip wall order from transitive to converse, including the hostile movies in [S454 cyclic persistence](https://github.com/eliottcassidy2000/each-problem/commit/b3ab10ae42db7f1f12530755e0907744703b8e6e). The dimension n−2 is an upper bound, not a claim of sharpness.

## Arbitrary continuous wall movie, fixed threshold, dimension at most n−1

Let e_ij(t) be any continuous symmetric hollow array on a parameter interval, with |e_ij(t)|≤ε<1/(n−1). Assign signed threshold values e to edges, with tie path at zero as in S471. Set D_ij(t)=1+e_ij(t) for i≠j and zero diagonal. The centered Gram is
    B(t)=(P−PE(t)P)/2.
Since ||E||₂≤||E||∞≤(n−1)ε, B(t) is strictly positive on 1-perp, uniformly between [1−(n−1)ε]/2 and [1+(n−1)ε]/2. Choose a fixed orthonormal basis Q of that subspace and coordinates X(t)=Q(Q^T B(t)Q)^(1/2); matrix square root is continuous in this uniformly positive cone, and X X^T=B. The same hollow-matrix calculation proves all squared distances are D(t).

Thus every continuous edge signal (after rescaling) is literally a moving Euclidean point cloud in R^(n−1), with the SAME distance threshold 1 throughout: sign(d_ij−1)=sign(e_ij). This includes arbitrary finite tournament walks with single, repeated, or simultaneous edge flips, by choosing continuous piecewise-linear edge signals with specified zeros. At exact zero the tie rule determines the state. All distances stay positive, and no labels are merged. It is stronger than just realizing each snapshot independently. For any fixed finite margin, choose e signals equal to ±ε at the desired nonwall times; the squared-distance gap across the threshold is exactly ε there.

## Consequence

Without a dimension or dynamical restriction, the Euclidean threshold shadow places no combinatorial constraint on arbitrary labeled tournaments or their wall trajectories. Low-dimensional circle laws, shared motion equations, and marked arithmetic restrictions are substantive; embedding in a large simplex is not. In the user's 3→5 theme, three objects already realize arbitrary strict pair order in dimension1, four in dimension2, five in dimension3 by the static construction. This is a concrete upper-bound ladder, not a claim of a Moore or Fermat cutoff.

Archive lenses: [Tournaments as pair observables](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/definitions.md), [marked circular threshold trichotomy](https://github.com/eliottcassidy2000/each-problem/commit/52c96b91a8f391a1739cda42c9de3b8a3cf5bb14) is a real one-dimensional obstruction, [named wall persistence](https://github.com/eliottcassidy2000/each-problem/commit/b3ab10ae42db7f1f12530755e0907744703b8e6e) describes the arbitrary ordering that the static lift realizes, and [two-coordinate lattice correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) distinguishes Gram compression from integral data. The proof above is real Euclidean, not a rational-coordinate realization or a fixed low-dimensional classification.
