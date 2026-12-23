# S285: exact central-fiber variance at every cut rank

[Source: vertex-transitive attachment law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/tournaments/PROOF.md).

For a vertex-transitive deletion core of order n≥5 let W be its archived pair interaction, μ its mean off the diagonal and X=W−μ on distinct pairs. Each centered row sum vanishes. For a uniform k-subset C serving as the root's out-neighborhood, all continuing coordinates are fixed and the scalar count varies exactly by minus the centered pair sum. Put S=Σ_(i<j) X_ij². Then
```
E H = h+(Q−2h)k(n−k)/(n(n−1)),
Var H = S k(k−1)(n−k)(n−k−1)/(n(n−1)(n−2)(n−3)).
```
Proof: set p_j=(k)_j/(n)_j. The sum of products X_e X_f over unordered incident distinct pairs is −S, by expanding the zero row sums squared. Among all unordered distinct pairs it is −S/2, by the zero grand sum. Hence the disjoint part is S/2. Expanding the variance gives S(p₂−2p₃+p₄). The coefficient is the probability that two prescribed vertices are selected and two others absent. The first-moment identity follows by uniform pair selection in the archived quadratic.

Thus at every interior rank 2≤k≤n−2 the scalar count varies exactly when the pair energies are nonconstant. One such rank's variance gives every other one, but not the individual pair weights or interval coverage. Carousel five has pair weights 8 and 10, gives S=10, and has variance one at both interior ranks. Pair-transitive cores have S=0. This is a symmetry-specific collapse, complementing S274's named pair probes and the peer S152 moment interpolation, rather than asserting any such collapse for general root attachments.
