# GLn source pass: optimal signed mixed cup read and quaternionic repair

Pinned constantterm/gln@9924a353b78b2920c20fdf585ae0e302d6206451. Personally read [Challenge.lean L18851–19750](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L18851-L19750), following the previous [L17951–18850 ledger](https://github.com/eliottcassidy2000/each-problem/commit/0350ca650179479dba8014efad2446559c79b1a0). New sequential cursor: 19750. This range includes rational Gaussian points, height classes, irreducibles and order, H1 cup-volume and duality, HardExampleExists, abelian cusp form compatibility, Tate modules and cited facts, weight-one correspondence, geometric Galois systems, Serre local/completed factors, conductors, and the beginning of the second main statements. This is a comparator source pass and independent algebra; no Lean kernel build, no verification of global existence or analytic-order equality.

## 1. Literal source read

[H1.IsCup L18979–18986](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L18979-L18986) has an alternating complex bilinear form omega with sign epsilon in {+1,-1}; the limit rank equals a height product minus 4 times the real sum of the Gram products plus epsilon conjugate(omega(u_j,u_l))*omega(v_j,v_l). [RationalPointsDuality L18998–19006](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L18998-L19006) separately states existence, uniqueness up to phase, translation, and a conjugate-linear contraction J representing omega; on the specified saturated conjugate irreducible parts it is isometric and squares to -I. [ZerosArePoints₂ L19008–19026](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L19008-L19026) asks for full analytic multiplicity equality and quaternionic isometry, with Hard L in the outer target.

The following finite algebraic theorem applies to the **value formula**, assuming one can evaluate it on the named test tuples with known Gram data. It does not infer joint SharpOn realizations, disjoint site supports, the hyperfilter limit, or the outer Hard premise.

## 2. Signed cup tomography with at most d(d−1)−1 real reads

Let H be a complex d-dimensional Hilbert space, with d>=2, ordered orthonormal basis e_i, r=binom(d,2). Write a_j=omega(e_i,e_l) for each ordered coordinate pair j=(i<l). For n=2 in the source volume formula, normalize away the known height product A=(w−2 sum ||u_j||²)(w'−2 sum ||v_j||²) and the known Gram sum G=Re sum <u_j,u_l><v_l,v_j>. The ideal scalar read is

    R(u,v)=(A−rankLimit−4G)/8
           = epsilon Re(conj(omega(u_1,u_2))*omega(v_1,v_2)).

Both alternating contributions j,l=(1,2),(2,1) are equal and the diagonal contributions vanish. Thus this reads a real cross product of two independently named coefficients, rather than just absolute norms.

Algorithm:
1. In any fixed order scan coordinate self-reads R(j,j)=epsilon |a_j|² until the first nonzero at k. All earlier coefficients vanish. If all r are zero, omega=0 and epsilon is unidentifiable from this formula.
2. Otherwise epsilon=sign R(k,k); choose the global phase so a_k=c=sqrt(|R(k,k)|)>0.
3. For every j>k, read R(k,j) and R(k,ij), where ij multiplies the first vector of the j-th tuple by i. Since omega is complex bilinear, omega(ij)=i a_j. Recover exactly

    a_j = epsilon [ R(k,j) − i R(k,ij) ] / c.

The total number of scalar reads when the first anchor is k in 1-based indexing is k+2(r−k)=2r−k<=2r−1. For the zero case r<=2r−1. The signed mixed test therefore identifies every nonzero alternating form up to exactly the unavoidable common phase and also recovers its sign epsilon. No full r by r Gram observer is necessary. This is stronger than an unmarked norm-only statement.

On the chart with a fixed nonzero anchor and fixed epsilon, any fixed continuous real-valued complete observer needs at least 2r−1 real coordinates: phase gauge leaves one positive real anchor and r−1 complex coordinates, an open real manifold of dimension 2r−1; invariance of domain forbids injection into smaller Euclidean dimension. This lower bound concerns fixed continuous observers (or the fixed anchor chart), not arbitrary discontinuous encodings or all adaptive oracle protocols.

The imaginary twist cannot in general be dropped: restricting both test tuples to real linear combinations of the e_i leaves every R invariant under conjugating all coefficients. For d=3, coefficients a_12=1,a_13=i,a_23=0 versus 1,−i,0 are not common-phase equivalent. Thus even arbitrary real input vectors miss this gluing coordinate.

### Stability on a known nonzero anchor

Let each normalized real read have absolute error at most delta<c²/2. The sign stays correct; the estimated anchor c'≥c/sqrt(2) and |c'−c|≤delta/c. In the same positive-anchor gauge each recovered coefficient b has error bounded by

    |b'−b| ≤ 2 delta/c + sqrt(2)|b| delta/c².

This follows by the triangle inequality on the two real cross-reads and division by c'. No uniform inverse continuity at an anchor approaching zero is claimed. The full rank-limit reads must already carry error estimates for their Gram and height terms; this is not an estimate for the source's physical convergence.

## 3. Exact finite quaternionic repair tariff

Independently let J be a conjugate-linear operator representing an alternating bilinear form, omega(u,v)=<Ju,v>, where the Hermitian product is linear in its second argument. In an orthonormal basis Jx=B conjugate(x), and alternation gives B^T=−B. Hence J²=B conjugate(B)=−BB*, so D=−J² is positive self-adjoint. J commutes with D. On the lambda>0 eigenspace of D, J/sqrt(lambda) is antiunitary and squares to -I. Its dimension is even: a unit vector u and Ju/sqrt(lambda) are orthogonal (alternation) and span a J-stable plane; take orthogonal complements inductively. Thus every positive singular value occurs an even number of times.

For even d, without an extra group-equivariance constraint, construct Q on each positive eigenspace as J/sqrt(lambda), and on ker J use any standard quaternionic antiunitary in orthogonal pairs (kernel dimension even). Q²=−I and Q is antiunitary. If s_1,...,s_d are the singular values of a contraction J, then the exact distance minima over quaternionic antiunitaries are

    min ||J−Q||_op = 1−min s_j,
    min ||J−Q||_HS² = sum_j (1−s_j)².

For any such Q, the reverse triangle inequality on each orthonormal D-eigenvector gives at least 1−s_j, establishing the lower bounds. The displayed construction attains both, including on ker J. Odd d admits no such Q (det(B conjugate(B))=|det B|² cannot equal det(−I)=−1). The result measures the missing isometry condition on a finite-dimensional subspace, not existence of a globally equivariant extension: if a group must still commute with Q, its action on ker J can obstruct quaternionic normalization. Nor does approximating J supply equality of analytic multiplicities.

## 4. Literal exact check

For d=2,3,4 take each coordinate coefficient independently from {0,1,−1,i,−i,1+i,−1+i}, and both signs. The exact integer replay has 235,998 signed forms, 6 zero cases, 235,992 correctly recovered nonzero signs, and 8,476,824 ordered coordinate-product comparisons; maximum 11 reads at d=4. For orthonormal coordinate-pair tuples the height product with synthetic w=w'=100 is 96² and 4G=8. Evaluate the synthetic real volume as 96²−8−8 epsilon Re(conj(a_j)a_l), also replacing a_l by i a_l. Recover all P_j=conj(a_k)a_j as Gaussian integers through the algorithm, then verify conj(P_j)P_l=|a_k|² conj(a_j)a_l for all j,l. This tests exact squared-phase recovery without needing floating square roots. These are synthetic formula evaluations, not actual Gaussian rational sections or Lean proof replay.

## 5. Three archived readings and the peer gluing connection

* [THM-2294 anchored Plucker tournament and Kakeya address bank, L1–60](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2294-anchored-plucker-tournament-and-kakeya-address-bank.md): valued anchored two-form keeps much more than signs of oriented edges; its extra affine offsets reconstruct a rank-three plane. Our form is reconstructed directly through signed mixed products, not assumed decomposable.
* [BSD quaternion rooted harmonic gap, L1–60](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/bsd-quaternion-root-star-harmonic-gap-sharp.md): rooted weighted triangle observations can read an entire switching class, but the admissibility and separation margin depend on the actual Gram constraints. Here the anchor magnitude directly prices the numerical stability; arbitrary equivariant Gram realizations are not supplied.
* [LRC quadratic phase tree minimal calibration, L1–60](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc14-quadratic-phase-tree-minimal-calibration-opus-20260725.md): one diagonal plus connected phase-transport graph reconstructs currents; actual lawful labelled twists are a separate issue. The source's cup formula has a two-bank mixed product, so a star plus an imaginary twist gives the 2r−1 count.

Heraclitus's [four-line cross-ratio obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798717271168369) shows identical meet/join ranks and pair Smith data may miss a continuous gluing coordinate. In the present complex setting, a real-only observer misses coefficient conjugation; a named imaginary mixed read restores phase. Both show what must be kept when moving from scalar rank or spectral traces to coherent marked geometry. The arithmetic issue of constructing the actual independent SharpOn tuples and identifying the source's global models remains open in this audit.
