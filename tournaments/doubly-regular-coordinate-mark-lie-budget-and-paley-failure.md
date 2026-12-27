# Coordinate marks attain the doubly regular Lie budget, but are not always interchangeable

For a doubly regular tournament of order n=2m+1, the minimum number of actual coordinate rank-one marks E_ii that generate gl_n with the skew adjacency S is exactly m. This matches the [generic continuous-mark budget](https://github.com/eliottcassidy2000/each-problem/commit/acf2c49a0a564dd3e1152285ab42b0e00d62d70d). There is a rank-only greedy algorithm. Every m-subset works in prime-order Paley tournaments; in Paley(27), and infinitely many odd-degree extensions of that example, some m-subsets fail.

## Greedy proof and an exact cut certificate

The standard doubly regular identities are S1=0 and S²=J−nI. Thus S has one zero direction and conjugate eigenspaces of dimension m, and any single coordinate's real cyclic span contains 1 by S²e_i=1−ne_i. All these cyclic spans intersect in that common direction. By the named orbit-projector lemma of the cited result, full combined span is equivalent to full gl_n. Alternatively, the one-coordinate Lie algebra already contains J since it contains gl on its cyclic span. Commutators with J and E_ii produce e_i 1ᵀ and 1e_iᵀ. Commuting with S generates (S e_i)1ᵀ and its transpose. Once the combined span is full, use
`[u1ᵀ,1vᵀ]=n uvᵀ−(vᵀu)J`
to obtain every elementary matrix. Proper cyclic span is an invariant subspace for every generator.

Start from W=span{1}; repeatedly choose any e_i outside W and add e_i and S e_i. The new pair is independent in the quotient: on W-perpendicular the square of S is −nI, so a nonzero projected vector and its skew image span a real two-plane. After exactly m choices W fills R^n. Fewer marks cannot fill either conjugate eigenspace. More explicitly, if M is a mark set and U its complement, full closure is equivalent to full row rank of the integer cut matrix `[1_U | S_(U,M)]`. For |M|=m this is a square determinant test, independent of how S is diagonalized.

There are always at least (m+1)·2^(−m) of the m-subsets that work as a fraction of all choices. After r marks the residual orthogonal projector has trace 2(m−r), diagonal entries at most 1−1/n (since 1∈W), and is positive on each coordinate that can be added. Hence at least 2(m−r)+1 choices remain. Multiply these greedy choice counts and divide by m! for order, then by binom(n,m) for the claimed fraction. This bound need not be sharp.

## Paley prime versus a concrete subfield obstruction

Use arcs x→y when y−x is a nonzero square. The additive Fourier characters diagonalize S, and the two nonzero eigenspaces correspond to the square and nonsquare frequencies (one may swap the names of the eigenvalues). Indeed quadratic-multiplication invariance makes one value on each frequency class; multiplication by a nonsquare interchanges signs, and the doubly regular identity gives their nonzero sizes.

For prime order p, a relation among m projected coordinate vectors would be a nonzero function supported on at most m sites whose Fourier transform vanishes on one full m-element frequency class. Its two support sizes would sum to at most m+(m+1)=p, contrary to [Tao's prime cyclic uncertainty principle](https://arxiv.org/abs/math/0308286). Thus all m coordinate subsets work there.

In F_27=F_3[z]/(z³−z−1), the affine frequency line 2z+F_3 consists entirely of nonsquares. In digit indexing a+3b+9c for a+bz+cz², the line is {6,7,8}; the nonzero squares are {1,3,4,5,9,11,12,13,15,16,20,22,25}. The inverse Fourier transform of the indicator of that line is a nonzero character times the indicator of the plane Tr(x)=0 (up to scale). The plane consists of labels 0,…,8 and has nine elements. Thus those nine coordinate columns have a relation upon projection to the square eigenspace, so any 13-set containing them fails. It contrasts with the explicit successful mark set
`[0,1,2,3,4,5,6,7,9,10,12,15,18]`,
whose complementary cut determinant is −5971968 (rows and mark columns increasing, 1 first). The same line persists in every F_(27^d) with d odd: odd-degree extension preserves nonsquares, and its additive orthogonal plane now has size q/3, still below the optimal mark count (q−1)/2. This gives infinitely many failures of blanket interchangeability, not of the optimal coordinate budget.

The proof concerns real Lie generation via rank-one coordinate marks on these named graph matrices. It does not assert a cryptographic construction or any implication for unrelated operator reconstruction tasks.
