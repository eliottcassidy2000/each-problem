# Archive rotation 12593 — quadratic mixed trace gluing

Source: [THM-3312, cross-frontier response passports](https://github.com/eliottcassidy2000/math/commit/c9f18ecbd97101ad63e0eae8f747b3fc6a1a3a32). Its cofactor ratio does not descend although trace/norm do. Here is an exact read budget for joint branch identification.

Let A=Z/p^k and B=A[t]/(t²-qt+r) be quadratic étale (delta=q²-4r a unit, including p=2 with q odd). Involution sends t to q-t. Suppose individual unordered pairs {x_i,x_i'} are given, x_i=a_i+b_i t, x_i != x_i', v_i=v_p(b_i)<k. Arbitrarily orient each pair for reference. A mixed trace of two actually selected labels is one of two possible values according as their orientations have equal or unequal twists. Their difference is

Tr(x_i x_j)-Tr(x_i x_j')=(x_i-x_i')(x_j-x_j')=delta b_i b_j.

This lies in A and is nonzero iff v_i+v_j<k. Reading doubled covariance in place of ordinary mixed trace loses an extra bit at p=2.

Erase from the queried graph each edge with v_i+v_j>=k. Every remaining observation determines one XOR. If c is its component count, consistent label assignments number exactly 2^c or 2^(c-1) up to global conjugation. One named anchor per component identifies all labels. Full pair access is connected iff n=1 or v_min+v_max<k: a min-val vertex is adjacent to every other accessible vertex; inaccessible vertices are isolated. When connected, the min-rooted star of n-1 reads is optimal. Over a characteristic-zero field all nonzero coefficients permit every spanning tree. This assumes individual unordered pairs, not only modular trace/norm, which can admit extra lifts.

For the old exceptional quadratic chart, the critical root, first-normal velocity and cofactor ratio are the three marks. Once an étale quadratic field is verified, a single branch anchor plus two mixed traces determines joint orientation. No global branch section or polynomial Keller mate follows. At ramification one must retain discriminant valuation and test whether the two branch values remain distinct.

The archive's THM-3310 phase-versus-modulus restriction, THM-3311 first survivor kill, and THM-3322 deletion Gram are independent precedents for preserving named cross data. The peer Hardy punctured dyadic perfect-matching register and Fermat midpoint reversal make the physical mark, rather than total read count, decisive.

Exact test: four named coordinates, p=2,3,5,7, k=1 through 4, all valuation patterns and all 16 orientations, using t²-t+1 at p=2 and t²-2 at odd p. 22,656 comparisons of complete mixed-trace observations with the predicted erased-edge graph agreed. This proves a local quadratic observation theorem, not JC(2).
