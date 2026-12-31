# Weighted tournament Banach metric, D4 torsion seam, and sparse Clifford reads

December 31, 2026. Three scoped mathematical extensions of public research sources, not a solution of ordinary Collatz, Chan–Pak, or the tensor spectral conjectures.

## 1. Exact barycentric distance and its completed fixed point

Extend [the S178 source extra-degeneracy theorem](https://github.com/eliottcassidy2000/each-problem/commit/d8f7926203c799caa19327ff2722bf106035df6a) and the paired regular chart in the seminar. Let X be the realization of the full ordered tournament semi-simplicial system: a point is a finite linearly ordered tournament with positive vertex weights summing to 1, modulo order-preserving isomorphism. Zero weights may be inserted/deleted as simplex faces. Equip each ordered simplex with its barycentric ℓ¹ metric and give the realization the intrinsic chain/path metric d (take infima over finite chains of moves within simplices).

**Theorem.** For two weighted ordered tournaments x,y,
d(x,y)=2(1−M(x,y)),
where M is the maximum, over order-preserving isomorphisms between induced sub-tournaments of x and y, of the sum of the minimum of the paired vertex weights. The same formula holds for the un-ordered version with arbitrary induced isomorphisms.

For the upper bound, amalgamate the two ordered sets along their matched sites, keeping their respective orders (interleave the intervals between matched sites). Keep their arcs and choose arbitrary arcs across the unmatched portions; there are no conflicts on the shared induced tournament. In this single simplex the two points, zero-padded on the other side, have ℓ¹ distance exactly twice one minus the retained mass.

For the lower bound, M(x,z)≥M(x,y)+M(y,z)−1. Indeed compose the two partial isomorphisms along middle vertices present in both. At a middle vertex of mass v retain min of its two retained masses; this is at least their sum minus v. Sum over the middle vertices, using total middle mass 1. The resulting expression forces a triangle inequality for 2(1−M), and it is no greater than the ℓ¹ cost of any elementary simplex move (use its coordinate matching). Thus it is no greater than the chain metric. Nondegeneracy follows because M=1 forces a full weight-preserving isomorphism. This is a literal common-subobject metric, not a spectral or homology equivalence. In particular the paired regular charts, with *pair* weights, inherit the formula under the founder isomorphism in the seminar.

**Completion.** It consists exactly of at-most-countable linearly ordered tournaments with strictly positive weights summing to 1 (isomorphism preserving order, arcs and weights), with the same distance formula, now using supremum over partial matches. It is sufficient to match finite subsets, because a convergent sum can be approximated by its finite partial sums. Finite truncations approximate every countable point: keep a finite set of mass 1−ε and renormalize, at distance at most 2ε.

Conversely choose a subsequence of any Cauchy sequence of finite points with summable successive distances. At each step realize a maximizing partial isomorphism. Track identities along those matched vertices; allocate genuinely new labels to all unmatched vertices. The weight vectors on the countable union of labels form a Cauchy sequence in ℓ¹, since their successive ℓ¹ distances equal the original pairwise metric distances. Their limit is nonnegative with total mass 1. Retain its positive labels. Each such label is present permanently from some step onward (an absent label was retired forever); thus every pair's order and edge eventually become fixed, since the matchings preserve both. This defines the required countable tournament. The weight-vector ℓ¹ difference bounds the distance from each finite stage to the countable limit by their common permanently retained labels. A zero distance between countable models implies isomorphism: partial matches with retained mass tending to 1 match each fixed positive vertex eventually to one of finitely many vertices with mass ≥ half its mass. Diagonal subsequence in both directions gives compatible bijection (each fixed vertex's entire mass is eventually retained), and all finite order and arc tests persist. Consequently the description is a genuine metric completion, not a heuristic limiting simplex.

**Quantified Banach boundary.** Fix 0<λ<1. The extra-degeneracy map F prepends a new source with weight 1−λ, scaling all other weights by λ. The matching formula immediately gives Lipschitz factor at most λ, and it extends to the completion. Its unique fixed point ω_λ is the transitive ordered tournament on the nonnegative integers, with vertex j weight (1−λ)λ^j. No finite simplex is fixed, since F increases the positive support by one. More sharply,
dist(ω_λ,{points on at most n vertices})=2λ^n.
Indeed every such match retains at most the total of the largest n masses, 1−λ^n, and equality is attained by retaining the first n on the source order, moving all discarded weight to the first one. In the regular pair chart this is a distance to at most n named pairs, not an integer descent bound.

For λ≠μ the two completion fixed points have exact distance
d(ω_λ,ω_μ)=2 max_(k≥1)|λ^k−μ^k|.
Proof: sorted mass vectors give a lower bound on ℓ¹ distance (matching nonincreasing weights minimizes absolute difference after zero-padding). Both are already sorted transitive models, so aligning equal positions attains it. The ratio of their jth weights is monotone in j; their difference has one sign change. Therefore the total positive difference is the largest prefix difference, namely the largest difference of geometric tails. This also gives the exact separation between different contraction parameters.

Scope: this completes the metric problem for the external ordered deletion carrier, *not* internal GLMY path homology or orbit descent on integers. Geometric convergence to an infinite completion point is compatible with never reaching any finite state. For a hereditary sublevel, its intrinsic metric need not equal the unrestricted distance (amalgamation can violate a defect cap); nonetheless it lies between d and 2d by shrinking each point to the normalized common matched support. Thus full and restricted metrics have equivalent Cauchy behavior on that sublevel. Every tournament embeds in a regular tournament by the public paired regularization: two shores with copies of the founder, opposite cross orientations off the matched pairs, and an apex forming a directed triangle with every pair. Hence the hereditary closure of *all* regular tournaments is already the unrestricted carrier. One must retain pair labels or a genuinely different constraint when looking for nontrivial restricted homology.

## 2. The D4 24-cell signed cover has an exact dyadic torsion seam

The public [S179 D4 signed-triangle register](https://github.com/eliottcassidy2000/each-problem/commit/1678399227716e0987156baf776b1e461263d783) identifies the 24-cell graph as the signed double cover of the complete tripartite graph K_(4,4,4). Choose the 12 line representatives r_i=e_a±e_b, a<b, and form the 12×4 matrix V. The signed adjacency S=VV^T−2I (each off-diagonal inner product is 0 or ±1); each of the three orthogonal frames has four vectors of squared norm 2, so V^TV=6I₄.

Thus S has eigenvalues 4 (multiplicity 4) and −2 (multiplicity 8). The unsigned quotient has eigenvalues 8 (1), −4 (2), 0 (9). Under the antipodal involution the 24-dimensional cover splits over any ring in which 2 is invertible into the plus and minus sectors, respectively unsigned and signed. Its adjacency spectrum is exactly 8,4⁴,0⁹,−2⁸,−4². In particular the spanning-tree count is
(4⁴·8⁹·10⁸·12²)/24 = 2⁴⁴·3·5⁸.
The torsion is not the naive integral sum of the two sectors.

Let K be the cover's critical group, K_+ the quotient critical group, and K_−=coker(8I−S) finite. The plus Laplacian L_+ has one-dimensional kernel; the minus L_− is nonsingular. The signed and unsigned pair expansion is the map F(a,b)=(a+b,a−b) with cokernel C=(Z/2)^12. On C, the induced Laplacian is L_− mod2=L_+ mod2, which is the adjacency of K_(4,4,4) over F₂. Its rank is 2: the three part row-types sum to zero and two are independent. Thus its kernel and cokernel both have dimension 10. F maps the generator of the plus constant kernel isomorphically onto the cover constant kernel. The snake lemma yields
0→F₂^10→coker(L_+)⊕coker(L_−)→coker(L)→F₂^10→0.
On free cokernels the map multiplies the sum of the plus coordinates by 2, hence has image 2Z. Restricting to torsion gives the exact dyadic seam
0→F₂^10→K_+⊕K_−→K→F₂^9→0.
In particular all odd-primary parts split, and the total order of K is half the product of the two sector orders. This is actual integral gluing across a common physical mark.

Exact primary group of the cover:
K_(2) ≅ (Z/2)^2 ⊕ (Z/4)^3 ⊕ (Z/16)^6 ⊕ (Z/64)^2,
K_(3) ≅ Z/3, K_(5) ≅ (Z/5)^8.
The finite calculation can be reproduced without floating point or a black-box determinant/SNF. Delete the last root from L=8I−A. The lists below give the number of Smith factors divisible by p, p², ...; their sum matches the valuation of the spectral product. Reduce modulo p^E, eliminate all unit pivots by the Schur complement (invert the pivot mod p^E), divide the remaining matrix by p and repeat one digit down. This performs invertible integral operations at the retained precision. Exact replay:
```python
from itertools import combinations,product
R=[]
for i,j in combinations(range(4),2):
    for a,b in product((1,-1),repeat=2):
        r=[0]*4; r[i]=a; r[j]=b; R.append(r)
L=[[8*(i==j)-int(sum(a*b for a,b in zip(x,y))==1)
    for j,y in enumerate(R[:-1])] for i,x in enumerate(R[:-1])]
def primary(M,p,E):
    out=[]
    for e in range(E,0,-1):
        q=p**e
        M=[[v%q for v in row] for row in M]
        while M:
            pivot=next(((i,j) for i,row in enumerate(M)
                        for j,v in enumerate(row) if v%p),None)
            if pivot is None: break
            i,j=pivot
            M[0],M[i]=M[i],M[0]
            for row in M: row[0],row[j]=row[j],row[0]
            inv=pow(M[0][0],-1,q)
            M=[[(M[i][j]-M[i][0]*inv*M[0][j])%q
                for j in range(1,len(M))] for i in range(1,len(M))]
        out.append(len(M))
        assert all(v%p==0 for row in M for v in row)
        M=[[v//p for v in row] for row in M]
    return out
assert primary(L,2,7)==[13,11,8,8,2,2,0]
assert primary(L,3,2)==[1,0]
assert primary(L,5,2)==[8,0]
```
Independently SymPy integer Smith reduction gave ten units and the remaining factors 2,2,4,4,4,80,80,80,80,80,80,320,960. This is finite 24-cell torsion and a proved signed-cover exact sequence, not D4 triality on arbitrary tournaments.

## 3. CliffordNet-style rolled product: exact rank-one read criterion

The actual [CliffordNet preprint §3.5, equations (9)–(11)](https://arxiv.org/pdf/2601.06793#page=6) defines a shifted elementwise product with SiLU and a signed cross-product difference. To isolate an algebraic question, consider first the *linearized literal read*: on an undirected graph G of named channel pairs {i,j}, read a_i b_j and a_i b_j−a_j b_i, equivalently both opposite entries of the raw rank-one matrix ab^T. Assume all a_i,b_i≠0. This is a model of those raw measurements, not a claim about the nonlinear trained neural network.

**Criterion.** A connected nonbipartite G uniquely determines the full raw rank-one matrix. A connected bipartite G leaves exactly a one-dimensional multiplicative ambiguity even if every undirected edge is read, and one diagonal read resolves it.

Proof: any other nonzero pair a',b' with the same reads gives ratios u_i=a'_i/a_i, v_j=b'_j/b_j satisfying u_i v_j=1 for both orientations of every edge. On the bipartite double graph with left vertices A_i and right vertices B_i, the edge equations constrain one gauge scalar per connected component (u=scalar on left, v=inverse scalar on right). The double graph is connected iff the original connected graph has an odd closed walk, i.e. is nonbipartite: lift walks by alternately changing shores, and an odd cycle connects either lift of a vertex. If connected, its one gauge cancels in *all* matrix entries. If bipartite its two components permit independent scaling, giving one ratio gauge in the full matrix; an extra diagonal A_i B_i links them. More generally the same exact component count applies to the known nonzero supports of a,b (the bipartite incidence graph need not be the full double graph). This isolates the lost frame in the sparse product.

Consequences for cyclic offsets: let G be the undirected circulant graph generated by S on Z/n. Its connectivity is gcd(n,S)=1; for a connected G, it is bipartite iff n is even and all effective shifts are odd. Indeed a parity character on the cyclic group is the only nontrivial homomorphism to Z/2, and bipartite coloring of the connected Cayley graph is such a character. A single offset 1 suffices for odd n; for even n, 1 and 2 suffice (n≥4). Without diagonal observations and for n≥3, the least number of named undirected pairs in the unrestricted graph chart is n: a connected tree is bipartite and fails, while a connected odd unicycle works. Thus an O(n) raw read can determine the dense n² rank-one interaction, without entailing an O(n) algorithm for multiplying arbitrary dense matrices.

**Quantitative marker:** for positive variables, log of the two directed products gives differences of potentials on the double graph (log a on one shore, −log b on the other). If every observed log product has error ≤ε, the exact minimax worst-case additive error of an unobserved log product is ε times the graph distance between its two ports. Telescope along a shortest path for the upper bound; for the lower bound use opposite potentials ±ε times distance from one of the ports, yielding the same all-zero noisy observations with permitted error but opposite queried values. Distinct rank-complete sparse charts may therefore have very different stability; the marked distances matter.

**Nonlinear obstruction:** In the actual paper the scalar channel uses SiLU, not the raw product. SiLU(x)=x/(1+exp(-x)) is noninjective on the negative real half-line (it tends to 0 from below both at −∞ and at 0 and attains a negative minimum). Take two distinct negative x,y with SiLU(x)=SiLU(y), and constant feature vectors a_i=1, b_i=x versus b_i=y. Every wedge is zero and every scalar rolled read agrees, for *any* choice of shifts, although even the full raw matrices differ. Thus the nonlinear measurement itself does not have an all-real raw reconstruction theorem. Nonnegative raw products (where SiLU is strictly increasing) or retained separately linear marks are different hypotheses. Nothing here evaluates the model's empirical performance or asserts a neural approximation lower bound.

Archive links for the mechanisms: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). The same marked seam distinguishes a complete metric from an infinite integer descent, scalar spectra from integral torsion, and sparse rank-one observation from dense matrix multiplication.
