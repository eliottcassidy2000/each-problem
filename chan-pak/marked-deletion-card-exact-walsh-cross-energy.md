# Exact Walsh cross-energy of two named Hamilton deletion cards

Use the labelled uniform tournament on n vertices, and let e be an independent uniform unordered pair. For a named retained set S of size m≥1 put X_S=H(T[S])/(m!/2^(m−1)). Let R be another retained set of size m', and let k=|S∩R|. Put M=binom(n,2). Then

    E[X_S(T) X_R(T^e)] − 1
      = Σ_(l≥1) (1−4l/M) Σ_(c=1,…,l)
          2^c binom(l−1,c−1) (k)_(2l+c) / [c! (m)_(2l) (m')_(2l)].

Only 2l<min(m,m') contribute; (k)_i=0 if i>k. Without the flip simply omit 1−4l/M. For any deterministic shared set of independently chosen flip bits, the same proof weights individual forests by the appropriate expected sign.

**Proof.** The Walsh support of H/mean consists of unoriented forests with path components, all of even length, including the empty forest. A forest with 2l edges and c components has signed coefficient ±2^c/(m)_(2l) from contraction of the paths. The sign does not depend on the ambient card: reversal of each even path preserves its sign. Orthogonality leaves exactly forests supported within S∩R. Their number is (k)_(2l+c) binom(l−1,c−1)/(2^c c!) by ordering the positive half-lengths and dividing for path directions and component order. The uniform flip toggles the character with probability 2l/M, yielding the stated multiplier.

**Third-order expansion.** Set m=n−a, m'=n−b, k=n−d where a,b,d are fixed. Put U=2a+2b+2 and V the sum of the six pair products of the list (a,a+1,b,b+1). Define
    J = U²−V−(3d+3)U+3d²+6d+2.
Then the flipped cross moment equals

    1 + 2/n + [4a+4b−6d]/n²
      + [2J + 8a+8b−12d − 56/3]/n³ + O(n^−4).

For the same-board moment replace −56/3 by −8/3. To verify this, the l=1 term expands to 2/n + 2(U−3d−3)/n² +2J/n³, with flip cost 16/n³ to this order. At l=2 the two-wedge term is 2/n² +2(4a+4b−6d−3)/n³ and the four-edge path contributes 2/n³. At l=3 only three wedges contribute at order n^−3, with coefficient 4/3. The l≥4 tail is O(n^−4) by Cauchy–Schwarz and the [uniform individual Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). For no deletions the flipped coefficient is −62/3 as in the [ordinary correlation result](https://github.com/eliottcassidy2000/each-problem/commit/b5f349fc37b5bcaadb0b5a6e091b8a7e2c1c751e).

**Uniform deletion average.** Average X_S over all named d-deletion cards, writing the result as Y_d. Relative to the Walsh coefficient of X_V on a forest with j edges and c components, Y_d has multiplier (n−d−j)_c/(n−j)_c (zero if the forest cannot fit on a retained card). Indeed the retention probability of the entire j+c vertex support is (n−d)_(j+c)/(n)_(j+c); multiply by (n)_j/(n−d)_j for the card normalization. Thus for fixed d, Var(Y_d−X_V)=2d²/n³+O_d(n^−4): on the degree-two wedge the multiplier difference is −d/(n−2), and the wedge energy is 2(n−2)/(n(n−1)). Degrees four and six contribute at most O_d(n^−4) since at fixed degree the multiplier difference is O_d(1/n); the uniform tail controls all higher terms directly.

These are labelled, named-card statements, not a quotient of arbitrary weights on an unlabeled deck. The averaged deck is isomorphism- and converse-invariant; extending its flipped product moment to the simple quotient with the corresponding automorphism weights is possible by the same good-edge and fixed fourth-moment argument as for the full Hamilton count, but is not needed for the named-card formula. No extremizer claim follows.
