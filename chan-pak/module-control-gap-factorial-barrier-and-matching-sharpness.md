# Module-preserving control gadgets have a sharp factorial barrier
2026-12-28 · continuation of [cyclic-clan Hamilton interpolation](https://github.com/eliottcassidy2000/each-problem/commit/977210f8b978c0e4e4f862c07339b85f99fc8a79)

Let W be nonempty and an induced tournament module of a larger tournament U: every outside control vertex has uniform arcs to all W. Partition controls C into P (W→v) and Q (v→W), with arbitrary tournament arcs within and between P,Q. Let Q_j(W) count ordered partitions into j nonempty directed paths.

**Theorem.** The actual Hamilton count has an expansion H(U)=Σ_j c_j Q_j(W), with nonnegative integer coefficients depending only on the labeled control tournament and its P/Q split, and every c_j is divisible by (j−1)!. Furthermore c_j=0 if 2(j−1)>|C|. When |C|=2m, |P|=|Q|=m, the maximal coefficient c_(m+1)=m!·per(B), where B is the m×m binary matrix B_pq=1[p→q]. In particular the least possible positive top coefficient is exactly m!, attainable by a control pair with a unique perfect forward matching. This improves the previous (m!)² of the all-forward transitive pair, and proves that the remaining factorial cannot be avoided by any module-preserving gadget.

## Proof
Fix an ordered partition of W into j paths. Any global Hamilton path restricting to these j successive W runs consists of:
- a possibly empty control prefix ending at a vertex of Q if nonempty;
- j−1 nonempty control gap paths, each starting in P and ending in Q;
- a possibly empty control suffix starting in P if nonempty.
These control paths are disjoint and partition C. Conversely every such labeled control arrangement concatenates to a valid Hamilton path with the prescribed W runs, by uniformity of control contacts to W. No other constraints depend on the orders of the given W paths.

Each gap contains at least two distinct vertices (P and Q are disjoint). Also every permutation of the j−1 gap paths is valid while keeping the W partition, prefix and suffix fixed. This action is free, because the gap vertex sets are disjoint and nonempty. Hence c_j is a multiple of (j−1)! even for completely nontransitive controls.

At j=m+1 and |C|=2m, all controls are consumed by m two-vertex gaps p→q, with no prefix or suffix. Such gap matchings correspond bijectively to perfect matchings in B, followed by an arbitrary ordering of the matched pairs. Thus c_(m+1)=m! per(B). Choosing B to be an identity matrix gives per(B)=1, with all other P/Q cross arcs oriented Q→P; the within-P and within-Q arcs may be arbitrary. This is a genuine tournament gadget. The previous all-forward control pair has per(B)=m!.

Consequently one can implement the entire triangular interpolation with 2m controls at rung m, this time dividing the top residual by m! rather than (m!)². Lower coefficients remain computable from the control arrangement, but the simple cyclic-color Stirling formula ceases to apply because the P/Q cross board is no longer uniformly forward.

## Stronger physical p-adic precision

The ordered partition count Q_j(W) itself is divisible by j!, via the free action permuting its nonempty labeled paths. Thus each term c_j Q_j is divisible by j!(j−1)!. It follows that modulo p^s, a module-preserving actual tournament augmentation only needs the run orders j satisfying
v_p(j!)+v_p((j−1)!)<s.
This is an unconditional arithmetic cap on the *physical W run count*; no bound on the lengths or named vertex supports of those runs follows. It differs from the formal determinant denominator or even-cycle packing precision, because it comes from two independent free permutations of disjoint runs and intervening controls.

For example modulo 2 only Q_1 contributes; for mod4 only the j≤2 terms can survive (3!2! has valuation2). The resulting parity condition is consistent with the known oddness of ordinary tournament Hamilton counts. A scalar H(U) still cannot recover all terms without further readings.

This identifies precisely what must change to bypass the factorial: controls must distinguish physical W endpoints rather than treating W as a module, or the observable must retain additional ordering labels. Neither option is automatically a valid Chan–Pak realization. This is a complete bound in the stated module-preserving family, not a lower bound on all possible tournament gadgets.
