# Integral two-endpoint first-skew observer: complete Smith form

[Shannon's actual two-endpoint reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/8ac2d2f1b17fdca0233ad9f2668d311ae114e75f) shows that with both first and last vertex named, the first skew coefficient is (n−3)!(s_u−s_v−2S_uv), u≠v. We strip the common factorial and classify the physical integer-lattice observer. This is distinct from the [strict-spine paired-deletion complement Smith law](https://github.com/eliottcassidy2000/each-problem/commit/52e04249640dbabe511caa6034319bdf74f48be7), whose obstruction is solely 2/4-torsion.

## Theorem
For n>=3, let M=binom(n,2), r=n−1, c=binom(n−1,2). The reduced endpoint observer L:x↦(s_u−s_v−2x_uv) for u<v has
    det L=(n−2)^r (-2)^c.
Its cokernel is the explicit direct sum
    (Z/[2(n−2)])^(r−1) ⊕ Z/(n−2) ⊕ (Z/2)^(c−r+1).
For N=n−2 even the invariant factors (including units) are 1^(r−1), 2^(c−r+1), N, (2N)^(r−1). For odd N and n>=5, pair the coprime Z/N and one Z/2; the factors become 1^r, 2^(c−r), (2N)^r. At n=3 they are 1,1,2. In particular the inverse has least common integer denominator 2(n−2) for n>=3 (largest Smith factor), and all odd-prime loss is specifically from n−2. This is the integral relaxation, not an assertion that arbitrary integer data come from a tournament sign board.

## Proof: a unimodular root split, not real eigenspaces
Use the incidence matrix D of K_n with column +1 at u, −1 at v for each u<v. Then s=Dx, L=D^T D−2I. Its nonzero eigenvalues are n−2 on the r-dimensional cut space and −2 on the c-dimensional cycle space because DD^T=nI−J. This gives the determinant but not the Smith form.

Keep root n. Let y_i=x_(i,n) and z the remaining c internal edges; let C be the incidence matrix of K_r on the nonroot vertices. The reduced score s'=y+Cz. Change coordinates from (y,z) to (s',z); this is integral unimodular with inverse y=s'−Cz. The full score last coordinate is minus the sum of the first r. For the output use the same root split. Its reduced score becomes (n−2)s', since DL=(n−2)D, and its internal edges are C^T s'−2z. Thus in these coordinates the matrix is exactly

    [ (n−2) I_r       0  ]
    [ C^T          −2 I_c].

The integer incidence C^T has Smith r−1 units and the remaining zeros: a spanning tree gives a unit minor of size r−1 and the connected incidence rank is r−1. Apply unimodular diagonalization of C^T, using inverse basis changes on the scalar diagonal blocks so they are unchanged. We obtain r−1 independent 2×2 blocks [[n−2,0],[1,−2]], one unmatched (n−2) scalar, and c−r+1 unmatched −2 scalars. Each 2×2 block has Smith (1,2(n−2)). This yields the stated direct decomposition and canonical invariant factors by divisibility or the coprime combination. This handles both parities even when the real cut/cycle splitting is not integral.

## Exact reconstruction and lattice divisibility test
Given named edge data b, form d=D b. It lies in the zero-sum lattice. Recover s=d/(n−2), then x=(D^T s−b)/2. An integral preimage exists iff (i) d divisible coordinatewise by n−2 and (ii) D^T s−b even coordinatewise. These conditions are sufficient because Dx=(n s−d)/2=s, using zero-sum s. The tournament sign test is separately x_uv∈{−1,1}. For the original coefficient one first checks divisibility by (n−3)!; then use these two tests. No unmarked recovery follows.

## Replay
Constructed the literal upper-edge matrix from incidence endpoint products. Exact Bareiss determinant n=3..12, and ranks mod 2,3,5,7,11,13 at every n=3..14, all 82 checks matched. Examples: n=4 invariant factors 1,1,2,2,4,4; n=5 four units, two 2's, four 6's. The all-order proof uses the unimodular split rather than these finite checks.

Three archive lenses: [two-tiling seam](https://github.com/eliottcassidy2000/math/commit/14b21c56668a8634c0f75894d3ce9a3d0d0fda2a) (exact marked reconstruction rather than a rank mnemonic), [cut/cycle caveat](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) (real decomposition does not give an integral direct sum), and [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) (keeps the actual prime sums). The rooted complement observer and the endpoint response are separate physical reads; their torsion spectra explain the different integral costs of their inverse maps.
