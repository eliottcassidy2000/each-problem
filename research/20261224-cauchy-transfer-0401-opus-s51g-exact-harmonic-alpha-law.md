# Transfer 401 — S51g: HYP-373's universal alpha = 1/sqrt(2) is false; exact energy law and unbounded family

Source [S51g](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) claims unit harmonic child lifts require bad-TT coefficient magnitude 1/sqrt(2). Our prior [filling flux](https://github.com/eliottcassidy2000/each-problem/commit/a3c2ddd54ccab63e3e532cbed8bd36479f7e09c2) reduces this claim to the norm of the primitive harmonic child cochain. Here is the exact closed formula.

For any N-vertex H1-positive tournament Q, let L(Q) be the number of parent-live directed triangle supports, i.e. the cyclic triangles in its unique surviving component by the [integral presentation](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9). Let h be its primitive positive cocycle in complete-edge harmonic gauge. For every triangle, its alternating read is 0 if transitive or dead, and ±1 if live. On any antisymmetric cochain f on a complete N-vertex graph one has the exact Hodge energy identity
 Σ_{i<j<k}(f_ij+f_jk+f_ki)^2 = N Σ_{i<j}f_ij² − Σ_i(Σ_j f_ij)².
Expansion verifies the identity: square terms contribute N−2 times each edge square; the cross terms are the negative cross terms of the divergence square. For harmonic h all divergences vanish, so
  ||h||²=L(Q)/N.
In the three-bad-vertex parent, ζ|_Q equals h up to a gradient. Therefore the compulsory coefficient on B in a TT-only filling of unit harmonic vector h/||h|| equals
  α = ||h|| = sqrt(L(Q)/N)
(up to the arbitrary SVD sign). The primitive integral cycle coefficient is 1 as previously proved. This explains exactly why the observed n5 case has 1/sqrt(2): N=4 and L=2. For N≥5 the live-triangle component contains at least N−2 triangles (see [transfer388](https://github.com/eliottcassidy2000/each-problem/commit/bb00d6f28a4bd304f6343dd98e134a4fed5c6518)), so α≥sqrt((N−2)/N)>1/sqrt(2). Thus universality cannot extend even to n6.

For the exact [mask344 n6 witness](https://github.com/eliottcassidy2000/each-problem/commit/2dc0e142803b69923d706e061bc152960d0e9cd9), deletes of bad vertices 1,3,5 have respectively L=4,5,3 on N=5; unit-alpha magnitudes sqrt(4/5),1,sqrt(3/5). All three differ from the claimed constant, and differ from one another.

## Unbounded family inside three-bad-vertex parents
Take two nonempty transitive shores A,C of equal size m; add middle singleton w and apices u,v, with A→w→C and A→C, u→A, w,C→u, v→A,w, C→v and v→u. This is the exact three-bank geometry. All parent cyclic triangles are killed: cycles u,a,w are coned by v and share u→a with every u,a,c; cycles v,w,c are coned by u and share c→v with every v,a,c. There are no other cycles since shores are transitive. Thus parent H1=0. Deleting u or v leaves a single cyclic apex over two nonempty transitive banks, whose cyclic triangles form one live component. Deleting w gives two external twins u,v with arcs to A and from C; the primitive cochain with value1 on each apex→A and0 on other edges proves all their cyclic triangles live. These three deletions are bad and [the universal bound](https://github.com/eliottcassidy2000/each-problem/commit/2653689fb4025522cb7ab12d45c3eca827a1c6f8) excludes any others.

Child order N=2m+2. Delete u or v: L=m(m+1), α=sqrt(m/2). Delete w: L=2m², α=m/sqrt(m+1). Both diverge as m→∞ in this literal strong family. At m=1 all three equal 1/sqrt(2). There is consequently no universal constant unit-normalized α upper bound either.

The all-order corrected HYP-372 remains true for TT-only fillings (nonzero coefficient), not for arbitrary redundant full Ω2 presentations with diamonds. The right invariant is live-triangle energy; the harmonic coordinate norm is not a uniform constant.

Archive lenses: S51g TT ubiquity; [S51f zero quotient](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a); [S51d hidden lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). This is the homology counterpart of the mixed score-norm triangle incidence correction: a triangle-weighted energy holds information lost in a fixed scalar normalization. H2 remains open.
