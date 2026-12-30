# Exact two-voltage correction for an electrical rank-two join

This answers the rank-two question following [the rank-one ordinal join identity](https://github.com/eliottcassidy2000/each-problem/commit/bf5992ae53211dfd9d68ca7f04aaf0f734e1ca11). It is a theorem about a prescribed resistor seam, not a claim that a given rank-two seam comes from Hamilton paths.

Let C be the nonnegative cross-conductance matrix between two cores, normalized to total 1, with marginals b and a. Ground the outside sink; retain the outside source. Assume the original stitched network and the baseline with C0=b a^T are connected. If C has rank two, C-C0=u v^T for real columns u,v of zero sum. This follows by splitting off the one-dimensional marginal map: C(C-domain) decomposes into span(b) and C(1-perp to the linear functional a^T); the latter lies in the zero-sum hyperplane, and is the image of C-C0. The rank-one case has no correction.

Let L0 be the grounded baseline Laplacian, G its inverse; extend u,v by zero to all other nodes, including outside terminals. Let j be unit current at the outside source (removed at grounded sink), and f=G j. Keep just four numbers:
`A=u^TGu, B=v^TGv, p=u^Tf, q=v^Tf.`
Then the actual resistance is
`R = R0 + (B p^2 + 2 p q + A q^2)/(1-A B).`
Here R0 is the bracketed rank-one value (equal to the sum of the two bracketed core resistances minus 1 in the ordinal-join setup). The formula is independent of the arbitrary scaling u->s u,v->v/s.

Proof. Grounded Laplacians differ by -u v^T-v u^T: all diagonal degrees are fixed by the named marginals. The cross Green term u^T G v is zero. To see this, inject the zero-sum dipole u into the A-core while treating the B-core and its sink as one zero-voltage plateau. Ground the A interface terminal temporarily to solve the A equation with conductances b to that terminal and the A-side external source floating. Summing the A equations (including the floating source) shows sum b_i f_i=0, so the B-side equations genuinely see zero cross current, node by node. Uniqueness gives the global solution. The same argument works in the other direction, allowing a constant A plateau with floating source and using A gauges or symmetry of G. Thus the dipole self-energies A,B can be computed locally with each seam's own terminal grounded and its other terminal floating (subtract a constant on the B local problem if the global sink must be grounded). This calculation is different from measuring two independent unit boundary currents.

Write U=[u,v], K=[[0,-1],[-1,0]]. Then L=L0+U K U^T and
`R-R0 = -(p,q)(K^{-1}+U^T G U)^{-1}(p,q)^T`.
The inner matrix is [[A,-1],[-1,B]]. The positive definiteness of L (or the determinant lemma and positivity of both reduced Laplacian determinants) gives 1-AB>0. Inverting produces the stated expression. In particular p=q=0 suffices for exact rank-one additivity, even with a nontrivial coupling. In general the sign of the correction is not fixed: its numerator is an indefinite quadratic form unless p or q is constrained. This closes an exact rank-two compositional formula with two additional dipole voltages; it does not assert every tournament shadow can realize independent p,q.

The argument in fact works with a rank-r cross matrix, using an r-1 column zero-sum factor on each shore; G is block diagonal on these dipole factors, and only a 2(r-1)-dimensional inverse is needed. Again this is conditioned on the named physical marginals, not only the interface rank.

Related archives: [lattice-shape parity glue](https://github.com/eliottcassidy2000/math/commit/3b156ecd6d2e767043007d1ec99eac79b9adf7e8) emphasizes that the seam type is not just a count; [degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) cautions that a fixed observer count must be coupled to a structural rank bound; [shadow-or-loose](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) motivates separating explicitly controlled shadows from other physical interfaces.
