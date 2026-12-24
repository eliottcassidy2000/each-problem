# Math transfer 383–385: two rooted ends and ordered cuts

The three manifest entries are [S116g2](https://github.com/eliottcassidy2000/math/commit/65849bf413bec0c7cbe18ab5bebe7ab5a9d5a065), [S116g3](https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e), and [S116g4](https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915). They compare consecutive-half Cayley coordinates, telescoping superparticular products, and incomplete comparison data. These are source leads, not validation of the scripts' general heuristics. The [atlas root perspective](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb) marks one root; here the new point is to retain and separate two ordered endpoint labels.

## Two-root extension of the confluent cut identity

Take distinct ordered endpoints b,c. Write A for any directed edge-weight array over a commutative ring; skewness is not needed. Work in squarefree commuting vertex variables. Let U sum all nonempty A-only paths missing both endpoints, V sum A-only paths starting at b and missing c, W sum A-only paths ending at c and missing b, and J sum A-only paths from b to c. Include singletons in U,V,W. Path monomials include all their vertices, so multiplication enforces disjointness.

Let P(r) sum b-to-c paths with edge weight A_ij+r. Expanding the chosen scalar edges and removing them gives

    P(r)=J + r VW/(1-rU).

Every denominator is a finite geometric series. If k≥1, the kth formal divided difference at r_0,...,r_k is

    P[r_0,...,r_k] = VW U^(k-1) / product_i(1-r_i U).

Indeed [r^j]P(r)=VW U^(j-1) for j≥1, and the divided difference of r^j is the complete homogeneous polynomial h_(j-k) in the nodes if j≥k, zero otherwise. This proves the identity without inverses of node differences, for repeated nodes and every characteristic. On a named vertex set the right side counts one b-start component, k−1 ordered nonempty free components, and one c-end component. Component i uses weight A+r_i on its uncut edges. This follows by applying the single-root geometric factor to each end independently and the free-path factor to each interior component. Both endpoints being present does not mean they remain in one component. The no-cut term J drops out at positive order; at order zero it must be kept.

For k=2p+1 and p+1 copies of each of +a and −a, the node generating function is (1−a²z²)^(−p−1). The coefficient of [r^(k+2j)]P is binom(p+j,j)a^(2j); all odd offsets vanish. These are paired cut parameters, not independent estimates for high degrees.

A direct integer check used n=2,…,7, seeds s=0,…,11, and all k=1,…,n−1 (252 cases). For i<j take A_ij=+1 if (113i+17j+31s+7ij+sj) mod 11 <5, else −1; extend skewly. Endpoints 0,n−1. Use r_i=(0,2,−2,2)[(i+s) mod 4]. Enumerate all internal vertex orders and all k-edge cut masks; each kept edge in piece i contributes A+r_i. Compare with the homogeneous-polynomial transform of the ordinary path polynomial. The exact identities are proved above; the check only verifies indexing.

## Transfers and boundary

* The consecutive-half chart fixes the orientation (larger half versus smaller); here swapping endpoint labels reverses which component receives which mark.
* In the superparticular product every internal factor cancels but the two boundary factors remain; positive divided differences instead cancel the no-cut channel while retaining the pair VW.
* A partial comparison chain can force a full order despite low pair coverage. Likewise, connected versus split endpoints are a structural distinction, not an edge-count accuracy parameter.

This answers the two-root question from the [one-root multicut proof](https://github.com/eliottcassidy2000/each-problem/commit/e635a38892403b54f036d7b32b144dcc494112bb). The identity is coefficientwise; it is not a tail bound or a realization theorem for the [odd-cycle packing fiber](https://github.com/eliottcassidy2000/each-problem/commit/09d2932d31fdf047fc35956bcaef104965b5cd81).
