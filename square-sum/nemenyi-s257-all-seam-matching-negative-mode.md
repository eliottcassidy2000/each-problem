# All even-seam matching kernels have a named negative mode

Archive session 257, frozen math source [two-seam and four-seam Gram](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session257_permutohedron_squares_20261111/gram/PROOF.md). Extends its four-port negative example to every even seam count >=4, with a large explicit eigenspace. Not a Chan–Pak resolution.

Let r>=2, v=2r, and M range over the perfect matchings of v named ports. Glue two matching graphs along all v named seams, one edge per port. The resulting graph is a single Hamilton cycle iff the union of the two matchings is a single alternating cycle. Write A for this 0/1 compatibility matrix. Equal matchings are incompatible. Its row degree is D=2^(r-1)(r-1)!: arrange the r contracted matching edges around a circle, choose which endpoint faces its successor, and divide by reversal. This includes r=2 by direct check.

For an edge e let x_e(M)=1[e in M]. If e belongs to M, no compatible N can contain it. If e does not belong to M, the stabilizer of M is transitive on all such cross edges; exactly r of the 2r(r-1) cross edges are used by each compatible N. Therefore
`A x_e = D/(2(r-1)) (1-x_e).`
Since the uniform matching mean of x_e is 1/(2r-1), each centered edge read is an eigenvector of eigenvalue -D/(2(r-1)).

**Exact dimension of this named mode.** On edge weights w with all v vertex sums zero, put f_w(M)=sum_{e in M}w_e. The vertex-sum constraints are independent (a dependency would imply a_i+a_j=0 on every edge of K_v), giving dimension binom(v,2)-v=r(2r-3). The weights sum to zero. For uniformly random M, P(e in M)=1/(v-1); disjoint pairs occur with probability 1/((v-1)(v-3)); intersecting distinct edges never co-occur. For each e the sum of w over edges disjoint from e is exactly w_e, using the two zero vertex sums and total zero. Hence
`E f_w^2 = (v-2)/((v-1)(v-3)) sum_e w_e^2.`
This proves injection and all these independent directions are negative eigenvectors. Conversely centered edge reads have v independent linear relations (the v vertex sums, independent as coefficient vectors), so their span has exactly this dimension. The result is a lower bound for total negative inertia, not a claim that no other representation has the same eigenvalue.

**Physical square-sum realization at every r.** Take s=2r+2, c=s^2/2, and labels c-i,c+i for i=1,...,r. Every pair sum lies in [s²-2r,s²+2r], containing no other square because neighboring square spacings are 2s-1 and 2s+1. Thus the induced square-sum block is precisely r disjoint pairs; relabel its ports to produce every matching. Compatibility remains literal Hamiltonicity after gluing; seam edges themselves need not be square-sum edges, and arithmetic labels are not port labels.

Exact controls: enumerate every matching, fix one reference matching, retain partners whose union is connected, tally every edge. Rows (r, matching count, degree, nonmember-edge frequency, named dimension):
```
2 3 2 1 2
3 15 8 2 9
4 105 48 8 20
5 945 384 48 35
```
The full negative sector already appears at four seams, and named port-edge directions grow quadratically even when the scalar count is constant.

Connections: S257's primitive reflection-chain endpoint Gram, its weighted braid refinement (named edges survive quotient), and S250's five-vertex named switching inverse (a scalar fiber hides which local comparison changed). The circular page crossing gap geometry gives a separate example where identical scalar cost need not imply identical physical incidence. Here a single edge read separates missing versus present pairing, with an exact spectral rate. Distinct models, no crossing-number theorem implicit.
