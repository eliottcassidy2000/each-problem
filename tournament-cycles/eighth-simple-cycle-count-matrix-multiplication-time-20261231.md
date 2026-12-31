# Simple cycle counts through length eight in matrix multiplication time

Historical [kind-pasteur S4](https://github.com/eliottcassidy2000/math/blob/19394d323a05e254360426d3f60de0bec71b1c7e/07-reflections/efficiency-becomes-proof-kps4.md) used the old length-five trace identity and asked for the length-seven degeneracy correction. [Lagrange's subsequent exact trace correction](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/lagrange-seventh-trace-small-overlap-bank.md) already supplied the correct overlap terms at lengths seven and eight, not a compressed incidence bank for eight. Here we turn that correction into a fixed number of ordinary and Hadamard matrix multiplications: for every tournament all simple directed cycle counts c3,...,c8 are computable in O(n^omega) arithmetic operations, or O(n^3) by classical matrix multiplication. The exponent means the arithmetic cost of square matrix multiplication (up to the usual epsilon convention), not a bit complexity claim.

## 1. Exact small marked incidence through length five

Let A be the ordinary zero-diagonal 0/1 tournament adjacency matrix. Write c_l(U) for the number of directed simple l-cycles up to rotation containing a specified nonempty vertex set U of r vertices. For l<=5 every closed walk of length l>=3 is simple: repetition would create two closed positive subwalks each of length >=3 because loops and directed digons are absent.

Fix a vertex u1 in U. Then for l=3,4,5 and r<=l:
c_l(U) = sum over cyclic orders u1,...,u_r of U and compositions l1+...+l_r=l, all l_i>=1, of product_i (A^(l_i))_(u_i,u_(i+1)),
where u_(r+1)=u1.
Every product expands into actual closed walks of length l; since they are simple, the marked vertices occur exactly once and split each walk uniquely into the indicated paths. Conversely every containing cycle gives the unique rooted cyclic order and composition. The expression for r=1 reduces to the diagonal (A^l)_ii. All r<=3 formulas use constant many terms from A,...,A^5, independent of n.

## 2. Inclusion-exclusion bank for repeat counts

For different lengths a,b let I_ab be the number of intersecting directed a-cycle/b-cycle pairs, and I_aa the unordered pairs of distinct intersecting a-cycles. For a,b among 3,4,5 where min(a,b)<=3,
I_ab=Σ_{|U|=1} c_a(U)c_b(U)−Σ_{|U|=2} c_a(U)c_b(U)+Σ_{|U|=3} c_a(U)c_b(U)
for a≠b.
This is inclusion-exclusion on the shared vertices (an intersecting pair with h shared vertices receives Σ_{j=1}^h (−1)^(j+1) binom(h,j)=1).
For I33 and I44 replace the products by binom(c_a(U),2) with the same signs. Distinct directed triangles cannot have identical support, and distinct directed quadrangles cannot have identical support: on 4 vertices a directed 4-cycle has two chords, neither changes the uniqueness of its directed Hamilton cycle. To see uniqueness directly label the first cycle 0→1→2→3→0: of the other five rooted permutations, each uses a forbidden reverse arc of this cycle, regardless of chord choices. Consequently two distinct quadrangles share at most three vertices. The triple cutoff is exact, not a truncation.

## 3. Recover simple cycles from short traces

Put t_l=tr(A^l). For lengths 3..5, c_l=t_l/l. For the next lengths:
c6=t6/6−I33−c3/2;
c7=t7/7−I34;
c8=t8/8−I35−I44−c4/2.
These are the prior repeat-correction laws, here with a fully evaluable bank. A compact proof uses the formal identity −log det(I−zA)=Σ_{l>=1} t_l z^l/l. In det(I−zA) a disjoint simple-cycle collection has coefficient sign (−1)^(number of cycles). No cycles of length 1,2 occur. Up to total degree 8, at most two directed cycles occur. For degree 6, the logarithm introduces c3²/2 minus the number of vertex-disjoint pairs of distinct triangles, which equals I33+c3/2. In degree 7 it introduces c3c4 minus disjoint 3+4 pairs, which is I34. For degree 8 the two terms are c3c5 minus disjoint 3+5 pairs and c4²/2 minus disjoint pairs of distinct quadrangles, yielding I35+I44+c4/2. This avoids choosing a nonunique decomposition of repeated closed walks. The same argument does not dismiss triple-cycle corrections at length 9.

Direct evaluation of all marked U through |U|=3 after computing powers is O(n^3), and all pair and singleton contributions take O(n²).

## 4. Compress the triple bank to ordinary triangle contractions

For distinct ordered i,j,k, each c_l({i,j,k}) is a constant-size sum of products B_ij C_jk D_ki. For every composition a+b+c=l, the first cyclic orientation gives B=A^a,C=A^b,D=A^c. The reverse orientation gives the product (A^a)_ik(A^b)_kj(A^c)_ji, so align it by B=(A^c)^T,C=(A^b)^T,D=(A^a)^T. Zero all diagonal entries of these factors so that terms with repeated i,j,k vanish. This changes no distinct triple term.

For any two such products, their ordered-triple sum is exactly
tr((B ⊙ B') (C ⊙ C') (D ⊙ D')),
where ⊙ is entrywise multiplication. The unordered sum is one sixth of the ordered expression, since the marked-incidence polynomial is symmetric in its three names. For a linear term use the corresponding single triple trace. Binomial factors are (c_l(U)^2−c_l(U))/2, hence also expressible by a finite combination. Thus every triple sum in I33,I34,I35,I44 reduces to a constant number of n×n products and O(n²) Hadamard operations; no explicit O(n³) triple loop is necessary. Powers through A^8 likewise need only constant many square products. Combining sections 1–4 proves the arithmetic complexity claim.

The identity is exact on all tournaments, independent of score regularity or spectral coincidence. It is not a statement that the unmarked ordinary spectrum determines c6,c7,c8: the marked factors are essential. Nor is this an algorithm for c9 and higher without new correction terms.

## Replay and audit

Direct independent enumeration of simple cycles and the marked powers formula agree on all Hamiltonian-spine masks at n=3..7 (33,866 boards), plus 100 seeded arbitrary orientations each at n=8..11 (400 boards), total 34,266. A separate mathematical pass independently checked the determinant correction on additional small labeled masks and reviewed marked-product bijection, shared-support cutoff and the matrix-time contraction. No claim of literature priority; the new result is the explicit eighth-order matrix contraction and complete small-length evaluation, with prior repeat identities credited.
