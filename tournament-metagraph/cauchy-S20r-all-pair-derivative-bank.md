# Exact arc-flip derivatives and apex insertion from one subset-path bank

Transfer 1109, [S20r](https://github.com/eliottcassidy2000/math/commit/bc2cc1a6a69b67925d485b56ee56b22f87215361). The archive's endpoint and consecutive-edge matrices are useful but its insertion formula is incorrect: deleting a newly inserted vertex from a Hamilton path need not leave a Hamilton path. Already let old T be 1→2, new v→1 and 2→v. The enlarged directed triangle has H=3. Starts/ends in v contribute two paths, and the path 2→v→1 is missed by the old consecutive-edge matrix, which has no 2→1 entry. The alternative H+2 times the directed cut consecutive-count also fails (e.g. old C3 with apex beating one site gives H=5, not7).

## Compute the complete derivative bank once
For every nonempty subset U and i in U let e(U,i) count Hamilton paths of T[U] ending at i, s(U,i) count those starting at i, each obtained by standard subset DP (starting counts are ending counts in the converse). Define for distinct i,j
`
W_ij=sum_{U: i in U, j not in U} e(U,i) s(V\U,j).
`
This counts ordered two-path covers with left ending at i and right starting at j, *irrespective of whether i→j*. Compute all entries by accumulating the outer product e(U,.) s(V\U,.) over all proper nonempty U; time O(n²2^n) arithmetic operations and O(n2^n+n²) memory, with exact integers. This is asymptotically the same setup cost as a full Hamilton DP, not O(n²) total.

If i→j in T, the old number E_ij of paths containing that consecutive arc equals W_ij by concatenation. But W_ji need not be zero, even though E_ji is zero. The count W_ij is independent of the orientation of pair ij, since the endpoints lie in opposite path blocks. After reversing i→j, the exact Hamilton difference is
`
H(T^ij)-H(T)=W_ji-W_ij.
`
This is immediate: all paths not using adjacency ij are unchanged; the first old type is lost and the reversed type is gained by joining those same two blocks. In particular there is a true O(1) lookup for the delta of *any one* proposed flip after the shared bank is built, not an O(1) update of the entire bank after a flip.

For any apex signature x, the correct formula is
`
H(T+v)=sum_i x_i s(V,i)+sum_i(1-x_i)e(V,i)
       +sum_(i!=j)(1-x_i)x_j W_ij.
`
It answers every apex signature in O(n²) after the same bank. For new named endpoints, keep starts of the left block and ends of the right block as two extra indices, or compute a full subset DP; the scalar or consecutive-count matrix alone does not justify the archived claimed incremental update. In particular there is no proof of a polynomial-time algorithm for arbitrary tournaments here.

## A useful exact finite boundary in the old E data
Exhaustively enumerate all 8+64+1024+32768 labeled tournaments on 3–6 sites. Enumerate their n! vertex orders and mark an entry (i,j) if that consecutive arc appears in at least one directed Hamilton path. The support of the E matrix is distinct for every labeled board at each of these four orders (zero collisions, including the coarser support-only read; simultaneous vertex relabeling is not taken). Replay procedure: for each mask in 0..2^binom(n,2)-1, for each permutation with all successive arcs present, mark its consecutive ordered pairs in an n²-bit mask; hash that mask and assert no existing board at that n. This is an exact finite check only. It should NOT be read as a proof that E support always uniquely reconstructs T, or that if it does then the desired update is efficiently computable.

Moreover one plausible reconstruction shortcut is already false at order five: an arc absent from E need not point in the same direction as the endpoints appear in every Hamilton path. Using zero-based vertices, mask 10 in increasing-pair bit order has 4→1 absent from all consecutive pairs, but the Hamilton path (1,0,4,3,2) puts 1 ahead of 4. Thus the finite injectivity does not yield a simple forced-order proof.

Three archive roots: [finite endpoint score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [marked physical spine](https://github.com/eliottcassidy2000/math/commit/5c11c801aa85cdbea41910ffb8930baa08d1f3b0), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Compare the [peer's two-port reset](https://github.com/eliottcassidy2000/each-problem/commit/4ce38bf50e6c63959f9ba3d32d64ff145e90ed87): a full boundary register enables many fast evaluations but must be recalibrated after changing the underlying graph. No Chan–Pak proof.
