# Exact defect transform of the weighted Hamilton polynomial, and optimal physical probes

**Proved all orders.** This resolves the universal 2:1 coefficient phenomenon in [S28](https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2), as a specialization of the peer's stronger [graded deck theorem](https://github.com/eliottcassidy2000/each-problem/commit/17e5114881ca96c0b98af33181e1cdb750f98db2). It also identifies a minimal-size family of strong uniform-module probes recovering the entire weighted defect bank from ordinary Hamilton counts. This is an observer/realization of a bank, not a method constructing every odd target.

## 1. The precise information in the ungraded polynomial

For a tournament T on n≥1 vertices, define W_T(r) as the sum over all permutations of the product of centered weights r+s_ij, where s_ij=A_ij−1/2. Let a packing P be an unordered set of mutually vertex-disjoint directed odd simple cycles of length≥3. Set c(P)=#cycles, L(P)=total used vertices, d(P)=L(P)−c(P). Then d is even and d≤n−1. Define

B_d(T)=Σ_{P:d(P)=d} 2^c(P),

B_0=1. These are weighted defect counts, not the ordinary packing coefficients by c nor the full length profile.

Write y=r−1/2. Expand each arc as y+A_ij. A monomial with j−1 y-factors is exactly an ordered list of j nonempty directed paths covering V, with cuts where either arc direction is allowed. Write P_j(T) for the number of these ordered covers. Thus W_T(r)=Σ_j P_j y^(j−1).

Use the odd-cycle packing identity on every path block (a proof appears in the cited graded-deck theorem). Fix one actual pack P. Assign every cycle to one block and regard it as a single unit; the remaining vertices are isolated units. The number of units is n−L(P)+c(P)=n−d(P). Assigning these labeled units onto j named nonempty blocks has j! S(n−d,j) possibilities, with S the Stirling numbers of the second kind. Therefore

**P_j=Σ_d B_d·j! S(n−d,j)**,

**W_T(r)=Σ_d B_d F_(n−d)(r−1/2)**, where F_m(y)=Σ_{j=1}^m j! S(m,j)y^(j−1).

This is the exact all-degree compression. Since F_m has degree m−1 and leading coefficient m!, triangular inversion recovers every B_d from W_T, integrally on actual data. Two boards have the same full W_T if and only if their weighted defect histograms agree. Single pentagons and disjoint triangle pairs both have d=4; they have weights 2 and 4 respectively, hence the 2:1 coefficient ratio at **every** polynomial level, not merely S28's first two moment computations. More generally any two profiles of equal d and c give exactly the same contribution. The weighted Hamilton polynomial alone cannot distinguish them (as the [six-site collision](https://github.com/eliottcassidy2000/each-problem/commit/60a7ee1957d9c4002402191a2c63ac78575cf5fb) demonstrates).

The same formula yields C_q, ordered q-path covers allowing empty slots:

**C_q=Σ_d B_d q^(n−d)=Σ_j binom(q,j)P_j.**

Thus P_j=Δ^j C(0), and C_q is precisely the other basis for the same information. This explains why the peer's odd-order two-apex parity argument reads the whole defect bank only at q=2.

## 2. Strong physical probe family with exactly two exterior sites per accessed run

Place core A as a uniform module in the cyclic quotient A→Y→X→A, with X,Y independent transitive tournaments of size t≥1. Call the resulting strong tournament W_t(A). Any Hamilton path has some number j of nonempty A-runs, and between two A-runs it must pass through at least one Y and one X site, since it leaves via Y and reenters via X. Hence j≤t+1.

Contract each A-run to an ordered placeholder. For any fixed ordered j-cover of A, allowable sequences of these placeholders and the 2t exterior sites depend only on the quotient and the exterior arrows, not on the actual cover. Thus

H(W_t(A))=Σ_{j≤t+1} b_(t,j) P_j(A),

where b_(t,j) is the number of such marked skeletons, the A-placeholders required to occur in their designated order. For j=t+1 every exterior site is consumed in the t required separating pairs Y_i X_j; there are no exterior endpoints or extra exterior sites. Hence

**b_(t,t+1)=(t!)²**.

The first rows are (3,1), (11,17,4), (51,229,216,36), (227,2921,7396,4752,576). Direct subset DP verifies the first three rows against arbitrary sample cores n≤6 (270 comparisons). The b_(t,j) can also be computed by use of the abstract skeleton with no edges between its A placeholders and with their designated order forced.

This is size-optimal among ordinary uniform-module probes for a particular highest run j: every reentry needs at least two external vertices, because a uniform exterior vertex is either entirely an outneighbor or entirely an inneighbor of A and cannot serve both roles. Thus any such probe witnessing j separate A runs needs ≥2(j−1) exterior vertices; W_(j−1) attains the lower bound and its top coefficient is nonzero.

Let m=floor((n−1)/2)+1, the number of possible even defect indices. Given ordinary H(A)=P_1, use strong probes W_1(A),...,W_(m−1)(A) to solve P_2,...,P_m triangularly. Then for q=1,...,m compute C_q via the binomial formula. Divide C_q by q^n; this gives evaluations of the degree≤m−1 polynomial Σ_d B_(2d) z^d at z=q^(−2), m distinct rational points. Vandermonde interpolation recovers every B_(2d).

Thus the weighted Hamilton polynomial's entire information can be decoded from the ordinary H(A) plus only m−1 actual *strong* tournament counts with at most 2(m−1) extra vertices. For the largest run, the size bound is optimal in the uniform-module architecture. No universal count target or unrestricted Chan–Pak conclusion is inferred.

## 3. What the named induced deck adds

The fully named odd-subset Hamilton counts alone recover much more. For every odd S⊆V, |S|≥3, let h(S)=H(T[S]) and c(S) be the number of directed simple cycles whose support is exactly S. By the packing identity,

h(S)=1+2c(S)+sum over all nonempty packs using only proper subsets of S of 2^#cycles.

In the last sum count a family of disjoint odd support sets by multiplying the already known c(A) on those supports. Induct over increasing |S|; all proper odd supports are known, so this formula uniquely recovers c(S) by exact division by 2. This reconstructs the full named odd-cycle support multiset (not individual orderings of cycles with the same support). The full odd-cycle packing profile, all even-subset H values and every length/vertex-support marked packing polynomial then follow by explicit disjoint-support enumeration. Thus the odd-subset H deck is sufficient even without the r-bank. In the formal unrestricted hypergraph model with one independent multiplicity variable per odd support, the map is triangular with diagonal 2, so all odd-support coordinates are genuinely independent. This is not a lower bound on tournament-specific compression, where the edge constraints couple the variables.

This answers the reading hierarchy: weighted ungraded H gives B_d; the graded cut bank gives length profiles; the named odd-subset H deck gives support multiplicities.

## 4. The corpus's Collatz/Fermat bridge and scope

The corpus's conditional lifting scheme asks for ordinary H-target closure under the inverse transformations H→2H−1 and division by 3 along the appropriate Collatz rails. The above physical probes recover B_d of a given tournament but they do not give those inverse lifting operations. In particular an aggregate optimizer that only knows the weighted polynomial cannot distinguish the physical placement of odd cycles; the named subset deck is strictly more data. This supplies an exact observer boundary for attempts to infer joint realization from scalar Chan–Pak counts.

Archive lenses:
* [S28 coefficient experiment](https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2), now all-degree by the Stirling compression.
* [Two-coordinate Moore chart](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_50_two_dimensional_transport_20261208/README.md) separates a compact address from independent transport choices. Here the exterior two-port quotient retains explicit run permissions, whereas B_d is only a count.
* [Cramer cancellation on exact Chan–Pak fibers](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-wedge-double.md) separates numerical equalities from actual marked port realizations. The cyclic module probe gives a literal physical realization of these cover reads, not arbitrary affine heights.
