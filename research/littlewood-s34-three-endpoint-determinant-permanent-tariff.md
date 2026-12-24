# Pass 358 — KPS S34: exact rank-three permanent recovery tariff

Pinned index 94/raw95 [S34](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-078-from-kind-pasteur-2026-03-07-kind-pasteur-s34-continued.md). It tests deletion-contraction, the Irving–Omar determinant/permanent identity, and p-adic reads. The archived [program](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/permanent_dimer_test.py) removes the diagonal of the complement; this loses the singleton contributions. Also per(A)=det(A) at order four is false: a directed Hamilton 4-cycle contributes negative determinant sign and positive permanent sign, and a strong four-site tournament has such a cycle. H mod 3 needs all odd/even packing grades, not a truncation at grade two.

## 1. Squarefree determinant bridge and endpoint oracle

Let A be the adjacency matrix of a finite directed graph, X=diag(x_v), in the commutative ring with x_v^2=0. The inverse (I-XA)^-1 exists as a finite geometric series. Put K=(I-XA)^-1 X. K_ij sums all directed simple paths from i to j, weighted by the product of their vertex variables (including singletons). Products eliminate overlapping paths automatically.

The matrix determinant lemma gives det(I-XA+X11^T)/det(I-XA)=1+1^T K 1. Its full squarefree coefficient is H. Since inverse determinant expands in disjoint directed cycle covers in this ring, the corresponding subset sum uses det((J-A)[S]) per(A[S^c]); the diagonal of J-A is 1, not 0. The deletion-contraction identity on any arc is the simple path partition: paths not using the arc versus paths using it; contract the tail-head path, inheriting the tail's incoming and head's outgoing neighbors. Multiple prescribed arcs that form disjoint directed path blocks contract simultaneously; illegal directed cycles or branching cannot lie in a Hamilton path.

More generally det(I-XA+XUV^T)/det(I-XA)=det(I+V^T K U). For named start set I and end set J of size r, the coefficient of the full vertex squarefree monomial in per(K[I,J]) counts vertex-disjoint spanning paths with these endpoints, without alternating signs between endpoint assignments. The ordinary determinant reads the signed count only. Inserting arbitrary Hadamard sign masks on this small endpoint-resolvent matrix is a well-defined linear observer (not a claim about ordinary n-by-n numerical minors or physical orientation flips).

## 2. Exact four-query theorem at rank three
Let B be a 3x3 matrix of independent commuting entries over a field of characteristic !=2. Ask for a fixed linear combination of det(S⊙B), S a sign matrix, that equals per(B). Exactly four such determinants are necessary and sufficient.

Upper bound: for first row and column all +1, encode interior four signs in row-major binary mask s, bit1 means minus. Then
  2 per(B) = det(S_0⊙B) - det(S_6⊙B) + det(S_11⊙B) + det(S_13⊙B).
The signs are:
S_0 all plus;
S_6 rows (+++),(++-),(+-+);
S_11 rows (+++),(+--),(++-);
S_13 rows (+++),(+-+),(+--).
Verify coefficientwise on the six permutations. Exact replay over the normalized sixteen masks is {"ids":[0,6,11,13],"x":[0.5,-0.5,0.5,0.5]}. No necessity relies on enumeration.

Lower bound: product over the six permutations of the coefficient vector of det(S⊙B) is -1, since every entry of S occurs twice, while product of permutation signs is -1. Each coefficient column therefore has an odd number of minus signs. Suppose k<=3 columns with nonzero weights c_j yield all ones. Treat each of six rows as a sign pattern u in {+1,-1}^k satisfying c dot u=1. Two distinct patterns cannot differ at just one coordinate (2c_j !=0), nor at all three (opposite patterns would give 1=-1). Hence any distinct patterns have even Hamming distance and all six row patterns share parity. The total number of minus signs must be even, contradicting the odd total for k=1 or 3. For k=2, the two patterns of fixed parity are antipodes; they cannot both satisfy c dot u=1; a single row pattern repeated six times would give even column parity, also impossible. This proves the lower bound over EVERY odd characteristic and over characteristic zero. In characteristic two a single determinant suffices.

## 3. Integral denominator tariff at every rank

At r=3, evaluating at B=J gives per(J)=6 whereas every signed determinant det(S) is divisible by 4 (subtract the first row from the last two). Therefore any rational linear formula must have common denominator even. The four-query identity achieves valuation one.

At arbitrary r let k=floor(r/3). Specialize B to a block diagonal matrix of k copies of 3x3 all-ones matrices and r-3k singleton identities. Permanent is 6^k, while each signed determinant is divisible by 4^k. If D is a common denominator of rational coefficients, clearing denominators gives 4^k | D 6^k, hence v2(D)>=k. On the block-diagonal subclass this is sharp by multiplying the rank-three formulas; for unrestricted r this is a necessary bound and not asserted sufficient. Restricting to one 3x3 block also proves at least four queries over any odd characteristic for r>=3.

## 4. Physical tournament interpretation

Take two C3 shores as in pass 356; named starts are all of the first shore and ends all of the second. On the six-site support any three disjoint paths with these endpoints are exactly three single-edge paths, so the endpoint matrix is the cross-arc matrix. Each 0/1 cross matrix is physically attainable by orienting cross contacts. A permutation matrix as cross matrix is a strong tournament and isolates the corresponding permutation monomial; thus the characteristic-independent lower bound still applies if the observer is to work on these actual tournaments, not just on formal indeterminates.

For a rank-three example with arbitrary interior sites the squarefree endpoint coefficient is recovered by the same four signed masks because the identity is polynomial over any commutative coefficient algebra with 2 invertible. The integral statement only concerns fixed rational-linear sign-observer identities; no computational-complexity claim about permanent, adaptive algorithms, general path-cover methods or Chan–Pak.

## Related historical lenses
- [March endpoint conditioned Irving–Omar/Fibonacci determinant](https://github.com/eliottcassidy2000/math/commit/f278136069cb2bae4cbd3dcc820c2359a84a9f48): restores literal endpoint information.
- [Rejected link recovery](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/05-knowledge/results/rejected_link_proof_recoveries_20261208.md): distinguishes actual tie orientation from unsupported scalar criteria.
- [Path-weighted deletion deck](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/05-knowledge/results/primegame_deletion_tower_path_weighted_decks_20261104.md): support retained before summing.
- [Peer pair-only optimal quadratic bank](https://github.com/eliottcassidy2000/each-problem/commit/0dc2caee634d1ebd649ce64ec0987a305197c6b2) extracts named entries; the new obstruction concerns the next rank when the sign cannot be corrected by one read.

Next: rank-four minimal signed-determinant count and sharp denominator on unrestricted matrices; connection to matching-sign decoding. Also preserve the correct complement diagonal on contractions.
