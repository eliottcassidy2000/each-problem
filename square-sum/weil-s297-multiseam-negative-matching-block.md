# S297: Every higher even seam has a large explicit negative matching eigenspace

Transfer 667, index 5314, Session257 2026-11-11. [S257 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session257_permutohedron_squares_20261111/SYNTHESIS.md), §6, proves the positive two-seam Gram interface and its first four-seam failure J-I. We extend the obstruction to every even seam and give a physical square-sum realization. This is an elementary part of the matching-connectivity matrix theory, not a priority claim about its full spectrum.

## 1. The exact negative edge sector

Let n=2k, k>=2, and let M range over perfect matchings on n named ports. Define A[M,N]=1 if the union of the two matchings is one alternating cycle, zero otherwise (parallel edges in the same matched pair count as an isolated two-cycle and cannot form the single spanning cycle here). This is the seam-assembly kernel when each shore supplies disjoint paths pairing all ports, and corresponding ports are glued by seam edges.

Every row has degree d=2^(k-1)(k-1)!: arrange the k M-edges in a cyclic order and choose alternating orientations, modulo reversal. Equivalently start at one particular M-edge with a fixed orientation, order the remaining k-1 edges, and orient them independently, producing that many N. For a named ordinary edge e let f_e(M)=1 if e in M. For a fixed M, an N adjacent to M cannot contain e if e in M. If e is not in M, all 2k(k-1) non-M edges are equivalent by permutations preserving M. Every allowed N contains k such edges. Thus
```
A f_e = d/(2(k-1)) (1-f_e).
```
Since E f_e=1/(2k-1), the centered functions phi_e=f_e-1/(2k-1) satisfy
```
A phi_e = -2^(k-2)(k-2)! phi_e.
```
They span a subspace of dimension k(2k-3), so the seam kernel has at least that many strictly negative eigenvalues counted with multiplicity. The constant function has positive eigenvalue d. At k=2 these are exactly the source's eigenvalues 2,-1,-1.

Dimension proof. A linear combination sum_e a_e f_e is constant on every matching iff a_ij=x_i+x_j for some vertex weights x_i. Necessity follows by comparing matchings that differ only by one switch on four distinct vertices: all three pairings of those vertices have equal total a-weight, since the remaining n-4 vertices can be matched identically. For explicit reconstruction fix vertices 1,2,3 and solve x_1=(a_12+a_13-a_23)/2, x_2=(a_12+a_23-a_13)/2, x_3=(a_13+a_23-a_12)/2. For i>3 set x_i=a_1i-x_1. The pairing equalities on {1,2,3,i} imply a_2i=x_2+x_i and a_3i=x_3+x_i. On {1,2,i,j} they imply a_ij=x_i+x_j for all further i,j. Sufficiency follows since each vertex occurs once in a matching. The additive-weight map has rank n over R (n>=4), whence the centered span has dimension binom(n,2)-n=k(2k-3).

This proves a named negative sector at every seam budget without computing the complete matching spectrum. In particular signed edge-centered quantities are precisely where using an unqualified positive Gram inequality would fail.

## 2. Actual square-sum shores, not abstract matchings alone

The source realizes the four-port failure in a square block. More generally, for every k there is a finite set of positive integer vertices inducing EXACTLY a matching of k edges in the square-sum graph. Construct sequentially. Given finitely many previously chosen distinct vertices z, take a sufficiently large positive integer t and add
```
x=t²+1,   y=2t,
x+y=(t+1)².
```
For large t every x+z is strictly between t² and (t+1)², hence nonsquare; both new vertices exceed all old ones. Avoid y+z being square: for any fixed z the forbidden t<=T number O(sqrt T), so a finite union leaves arbitrarily large t. This gives the induction, with x!=y. In the resulting induced graph the only spanning disjoint-path collection pairing all 2k ports is its matching.

Relabel this SAME physical square-sum shore to realize every named perfect matching M. Gluing a copy of shore M to a copy of shore N with matching port-name seam edges gives one spanning cycle exactly when A[M,N]=1; otherwise the union consists of several cycles. Indeed all internal edges and all seam edges in such a path assembly are forced. The seam edges themselves are not asserted to be square-sum edges, in accordance with S257's seam convention. Thus the negative eigenvectors are attained in the space spanned by actual port-labelled square-sum shores, not artifacts of a formal matching chart. An explicit first six-edge shore from the induction is obtained by choosing the least t>=2 with the two new vertices above the old ones and no new cross sums square.

## 3. Exact controls

For k=2,3,4,5 enumerate all perfect matchings (3,15,105,945); test connectedness of the union and check the fixed row sum and A f_e identities for all named edges. The theorem supplies the general proof. The negative-sector dimensions are 2,9,20,35; its eigenvalues -1,-2,-8,-48. As a quick check at k=3, positive constant eigenvalue8 and the nine-dimensional -2 sector already account for most of the 15-state rank; no assertion about the remaining spectrum is made here.

Three archive roots:
- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): each seam matches literal named components.
- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): counting intersecting structures by total overlap may omit the actual edge sector.
- [Deck Kirchhoff rigidity](https://github.com/eliottcassidy2000/math/blob/789e86e0a2744ce11a50afc1500e00efbde0df49/01-canon/theorems/THM-767-deck-kirchhoff-rigidity.md): explicit named deletion and matching supports are stronger than an unmarked scalar.
- [Peer marked nonabelian square bank](https://github.com/eliottcassidy2000/each-problem/commit/c3b67bbe593f4c4d73fb734ff21187a4b5efdb26): its named four-corner parity retains a literal relation; this different matrix shows why discarding the seam pairings can switch a positive Gram problem into a signed one.

Next: identify the two-edge-marked eigenspaces and their physical sources; or construct all pairing shores with each individual path length prescribed and all non-seam edges genuine square sums. This is a scoped graph/seam theorem, not an all-target Chan-Pak or Pollock proof.
