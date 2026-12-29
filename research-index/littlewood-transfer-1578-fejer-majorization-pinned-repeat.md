# Transfer 1578 — exact Fejér majorization and the named first repeat correction

Source: [Fejér Kernel Wild Session, May 30 2026](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/fejer-kernel-wild-session-2026-05-30.md), actual index 1314/raw 1315. The source separates autocorrelation from pinned simple cycles, reports a fitted variance relationship, and requests a proof of local majorization and pinned J5 correction. Here the majorization is global, and J5 needs no repeat correction in a tournament. The first correction is at J6.

## 1. Exact score-shadow identity and global majorization

Let n=2m+1 and S choose one element from each nonzero antipodal pair in Z/nZ. The Cayley tournament has x→y iff y−x∈S. Define a(d)=|S∩(S−d)| and J_k(u,v) to count simple directed k-cycles containing distinct marked vertices u,v (cyclic rotations not counted separately).

For d∈S the outdegree of d in T[S] is a(d). Every outneighbor of d outside S lies in −S (d cannot point to 0); it closes the triangle 0→d→w→0. Hence J3(0,d)=m−a(d). Translation implies J3(0,−d)=J3(0,d). This identity works even for composite odd orders.

Sort the internal scores a(d) increasingly, with arbitrary deterministic tie-breaks, a_1≤...≤a_m. The interval connection set {1,...,m} gives scores 0,...,m−1, so its sorted descending pinned profile is m,...,1. For k=1,...,m, if L_k is the set of the k least-score vertices of T[S], then the exact prefix deficit is

sum_{i=1}^k [(m-i+1)−(m-a_i)] = sum_{i=1}^k a_i−binom(k,2) = e(L_k,S\L_k).

The right counts outward arcs across the named cut. The total at k=m is zero, so the interval profile majorizes every skew-set profile, both one-copy (d∈S) and doubled (d≠0). This is stronger than local signed-pair flip monotonicity. A strictly convex statistic has equality only when all score values match the transitive sequence. That is equivalent to T[S] transitive: the vertex of score m−1 dominates the remaining vertices, and induction applies.

In fact equality holds precisely for unit-multiplier images of the interval. If S is transitive, −S is also transitive in reverse order. In both ordered shores the regularity constraints determine the cross matrix uniquely: its row margins are 1,...,m and column margins m,...,1. The all-ones last row forces a zero last-column residual (after orienting columns in decreasing margin order); stripping this row and column iterates. This Ferrers board is exactly the regular interval carousel at 0, up to shore order. Every automorphism of the carousel fixing 0 fixes both transitive shores pointwise; rotations are all its automorphisms. An isomorphism from the given circulant to the carousel fixing 0 conjugates the n-cycle translation by 1 to a rotation by a unit, so the isomorphism itself is multiplication by that unit. Conversely unit images preserve all counts.

Moreover the sum of all prefix deficits equals the sum of index spans of all outward (backward relative to increasing-score order) shore arcs. It is a named weighted cut ledger, not just a scalar variance.

## 2. Exact Fejér energy deficit

The Fejér samples are |sum_{s∈S}exp(2πiks/n)|², the Fourier transform of a. Additive energy E(S)=sum_d a(d)²=m²+2 sum_{d∈S}a(d)². The average of a(d) on S is (m−1)/2, so

Var_{d≠0} J3(0,d) = E(S)/(2m) − (m²+1)/4.

This is the formerly fitted formula, including the prime case (n²−2n+5)/16. Let C be the number of cyclic triangles in T[S]. Since sum_d binom(a(d),2) counts its transitive triples, the squared-score deficit is exactly 2C. Thus E(interval)−E(S)=4C and the J3 variance loss is 2C/m. For example a positive energy loss need not imply a Hamilton-path loss: the archival Paley small examples are a separate statistic.

## 3. Named cycle correction: no error through length five

Let A be the tournament adjacency matrix and

W_k(u,v)=sum_{t=1}^{k−1} (A^t)_{uv}(A^{k−t})_{vu}.

This counts length-k closed walks rooted at u with one distinguished occurrence of v. A nonsimple closed walk splits into two nonempty closed walks by taking a repeat in its cyclic list of vertices. Each closed piece has length at least 3 in a tournament (no loops and no paired opposite arcs). Consequently for k=3,4,5 every such walk is simple, and W_k=J_k exactly. Pinned J5 is not a pure spectrum observable: matrix entries retain the endpoint Fourier phases.

At k=6, every nonsimple walk is two triangles. If these are the same triangle, repeated twice, each rooted word at u has two marked visits of v, giving correction 2J3(u,v). For two distinct intersecting directed triangles P,Q, there is exactly one cyclic closed word formed by concatenation: if their intersection is a singleton this is immediate, and if they share an arc, concatenating at either shared endpoint differs just by a rotation, since the common directed arc occurs twice. Conversely every repeat decomposition yields this same unordered pair (any second repeat must be at separation three, and the shared arc fixes its two continuations). The word has full period six. It can be rooted at each occurrence of u and tagged at each occurrence of v. Put m_x(P,Q)=1[x∈P]+1[x∈Q]. The exact first repeat law is

W6(u,v)−J6(u,v)=2J3(u,v)+sum_{P<Q, P∩Q≠∅} m_u(P,Q)m_v(P,Q).

## 4. Small marked bank; no explicit pair-of-triangles census required

For a marked singleton or pair M of vertices, let F_M be the family of triangles containing M, L_M=|F_M|, U_M=# containing u, V_M=# containing v, and C_M=# containing both u,v. The weighted sum over unordered distinct pairs within F_M is

P_M=(L_M−2) C_M+U_M V_M.

Proof: the within-triangle terms have multiplicity L_M−1; cross terms sum U_M V_M−C_M. Two distinct triangles can intersect in exactly one or two vertices, so inclusion–exclusion gives

W6−J6=2J3+sum_w P_{ {w} } − sum_{a<b} P_{ {a,b} }.

All inputs are counts of triangles containing named sets of at most three vertices (with larger required unions identically zero). This is a quadratic-size marked incidence ledger, not an unmarked overlap histogram. It works for arbitrary tournaments and not just circulants. The individual marked pair observations, unlike the total repeat formula, distinguish how multiple occurrences load a particular physical endpoint.

## 5. Checks and connections

Exact direct replay: 2120 labeled chart samples (all n=3,4,5; 512 deterministically selected distinct masks each at n=6,7) and 116320 pinned length 3–6 comparisons; enumerate simple cycles by DFS rooted at u, compute W by matrix products, compute corrections via the marked bank. Also 8192 cut-prefix equalities over every skew connection set at each odd order 5,...,19. No floating-point fits were used. Independent mathematical review passed the majorization, equality classification and marked repeat identities.

- [Rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) connects the named shore deficit to structural regular repair, but the Fejér identity now gives the complete majorization, not just total triangle loss.
- [Named log determinant](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) gives the unmarked sixth trace correction; the endpoint product is its pinned refinement. [Six-site correction and marked cancellation](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) keeps theta endpoints rather than bare traces.
- [Difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), and [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) give three old lenses for precisely the missing bridge between a spectral statistic and named packing constraints.

Open: whether a corresponding majorization holds for pinned J5, and whether the exact marked repeat removal can control OCF packing across the Paley versus interval transition. These results do not settle Hamilton extremality or any unrestricted conjecture.
