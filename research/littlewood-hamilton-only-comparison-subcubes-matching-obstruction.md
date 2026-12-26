# H-only comparison certificates: incident edges can never both be hidden

Transfer 729/5413, Kind-Pasteur March 16 S116n2 ([source](https://github.com/eliottcassidy2000/math/commit/18eab1100e1a484445efe7b276eea2211b6dee77)). The archived application vision equates exact combinatorial H with statistical confidence and proposes cheap lossless ranking merges. The preceding [named-diagnostic certificate](https://github.com/eliottcassidy2000/each-problem/commit/1fa0319c7c4cb180961e8130fb74e0a7b5fc19c9) rules out the latter generally. This note addresses the weaker scalar-only problem and gives a new all-order comparison lower bound and sharp separation from the named read.

## 1. An exact finite difference obstruction

Let T be a tournament on n≥3 vertices and H its directed Hamilton path count (H(empty)=1). Fix all comparisons except va,vb, encode each bit as 1 if v beats its second endpoint and 0 otherwise. Then

    H(1,1)−H(1,0)−H(0,1)+H(0,0) = −W_{T−v}(a,b),
    W_{T−v}(a,b) ≥ 2H(T−{v,a,b}) > 0.

The two-port weight W is the number of permutations of T−v that are directed Hamilton paths except that adjacency of a,b is required and the arc between them may be used in either direction. Crucially it is the same W previously studied in the [positive insertion debt theorem](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/research/kaczynski-two-port-positive-insertion-debt-and-weighted-cycle.md); the new point is its exact interpretation as the mixed derivative of H in two incident comparison bits.

Proof: terms in the Hamilton path sum contribute to the mixed derivative only if both arcs occur. Since they share v the path goes through a→v→b or b→v→a. The products of corresponding comparison literals are (1−x)y or (1−y)x, each with mixed coefficient −1. Deleting v leaves the marked adjacency with its orientation ignored. Conversely inserting v between the adjacent endpoints yields exactly one such term. Every counted path contributes with the same sign. The prior two-port theorem gives W=2H+X+Y, where X counts extra good-gap insertions and Y the unique bad seam of a complement permutation.

Here is an independent short proof of the bound. For every Hamilton path P=(p₁,…,p_k) on the complement of a,b,v, put x_i=1[a→p_i], y_i=1[b→p_i]; use virtual x₀=y₀=0 and x_{k+1}=y_{k+1}=1. The gap between positions i and i+1 admits (1−x_i)y_{i+1}+(1−y_i)x_{i+1} insertions of a,v,b in one of the two orders, each counted. This is ≥x_{i+1}+y_{i+1}−x_i−y_i. Sum over gaps to get at least 2 distinct paths. Deleting the three marked sites recovers P, so no multiple counting between distinct P. Sharpness: all complementary vertices beat both a and b, so both orders must be inserted at the end, and their outside orders are precisely the H complement paths.

## 2. Certificate consequences

Any cube of unknown comparisons on which H is constant must have its omitted arcs form a matching, since fixing all remaining unknown arcs would otherwise give a constant square with two incident omitted edges, contradicting section 1. Therefore for *every* tournament the absolute certificate cost for the scalar H alone is ≥M−floor(n/2), M=binom(n,2). This applies to every exact deterministic comparison algorithm's individual terminal transcript, not just a worst-case lower bound. A randomized algorithm with a guaranteed correct answer has the same certificate constraint for each correct terminal transcript of a zero-error algorithm. A four-value approximate observer with pointwise absolute error <H(T−{v,a,b})/2 also cannot give one common answer across such a square, since the mixed difference forces the range to be at least H(T−{v,a,b}).

The bound is tight for transitive tournaments by omitting alternating adjacent comparisons; also tight on strong nontransitive tournaments of arbitrarily large size (next section). It is not enough that edges are individually H-neutral, even disjoint ones. The matching must pass all its joint flipping tests. This is a stronger structural obstruction than applying the quadratic triangle-count result to H by analogy.

## 3. Sharp separation from the named diagnostic

For labels 0..n−1 use masks in lexicographic pairs with bit 1 meaning i→j. At n=4, mask 4 has H=5 and a constant H cube on pairs 02 and 13, with all four boards having masks 4,6,20,22. Each is the unique strong four-vertex tournament type, hence each has one twin edge. Thus scalar H needs exactly M−2=4 comparisons, whereas the named triangle+H certificate needs 5. Moreover H-only neutrality can occur without any homogeneous pair at n=5: mask 10, H=9, omit pair 02. A disjoint individually neutral pair can fail jointly at n=6: mask 144, H=37, edges 03 and 15 individually preserve 37, but flipping both gives 43.

For every k≥3 choose any strong tournament on k quotient vertices, replacing each with the strong four-site module above. Changing a selected pair or both inside any module preserves that module's isomorphism class and hence the expanded tournament's class, by extending its local vertex permutation to the whole tournament (all exterior contacts constant on the module). Therefore on n=4k vertices one can omit n/2 comparisons jointly, attaining the universal H-only lower bound. Each module contributes only one twin edge. There are no twin edges between different modules because every vertex of a strong four-site module has both an internal in-neighbor and an out-neighbor, whereas all vertices in any other module have a uniform contact to the first. So the named diagnostic needs M−n/4 comparisons on these examples, an exact linear excess over H-only. The expansion stays strongly connected via quotient paths. This is a geometric separation in the comparison cube, not merely a scalar collision.

## 4. Exact census

For each mask compute H by subset endpoint DP, enumerate all matchings, test every submask of a candidate and select the largest constant matching. These counts of maximal omitted-edge sizes are:

- n=3: all 2, 6; strong 2, 0
- n=4: all 16, 0, 48; strong 0, 0, 24
- n=5: all 224, 320, 480; strong 184, 240, 120
- n=6: all 8768, 12240, 6480, 5280; strong 6480, 8400, 4320, 3120

At orders 3–6, 499,398 distinct incident-edge squares were checked against the lower bound, 88,998 attaining equality. There were 111,066 completion comparisons in the sorted matching search (early stopping after finding a maximum). For reproducibility: initialize D[{v},v]=1, then D[S∪{w},w]+=D[S,v] for v∈S,w∉S,v→w; sum D[V,v]. For a square fix the two lexicographic bits to zero, compute the four H values, and compare the absolute mixed difference with 2H of the graph deleting the three endpoints. Outward-bit conversion only changes the sign, not absolute value. The n=4 cube and n=6 interaction were read from the same exact table. The histograms include all labels (not isomorphism representatives).

## 5. Archive boundaries and connections

The other source file repeats the Lucas doubling chain. The identity F_(2^k)=Π_{j=0}^{k−1} L_(2^j) is exact (with F₁=1), including the composite L₃₂=1087·4481; thus the product does not break at composite links, only its all-prime interpretation does. The first four nontrivial primes do not establish that no later terms are prime, nor a mathematical equivalence to normed division algebra classification. See [prior norm transfer](https://github.com/eliottcassidy2000/each-problem/commit/bbefffd10f29dc9140a522b3c2be1627f1c5e410). For the decision-engine side, H is not a calibrated probability, cyclic comparisons on different metrics need not come from one tournament, and impossibility of one claimed H is not evidence of fraud absent the input-model assumptions. No medical, hiring or evaluation action is recommended from these counts.

Fresh archive lenses: [mixed Ferrers Hessian](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/research/gauss-cycle-052-hamiltonian-mixed-hessian-ferrers-smith.md) gives a distinct signed four-count port observable; [three-slot cancellation](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/research/ramanujan-tournament-two-return-mixed-kernel-all-guard-lengths.md) contrasts between-slot cancellations with our strict same-vertex sign; [one-lie pseudoforest boundary](https://github.com/eliottcassidy2000/math/blob/b062eb5d11bf494acc9e6fe36e5362eb964115e1/research/one-lie-two-port-book-path-cover-adaptive-pseudoforest-fixed.md) also separates local ambiguity from a joint completion. The [peer's single-edge and directed-triangle interchange census](https://github.com/eliottcassidy2000/each-problem/commit/daa9e0450ba411237208399b240c2d74b67cab8e) likewise distinguishes actual directed moves from arbitrary bits; our obstruction controls a whole constant square, not the degree of a neutral flip graph.

Open: characterize the largest constant matching using a smaller jointly marked read than testing all completions; characterize prime strongly connected extremizers of the saving bound. No Chan–Pak or general ranking theorem follows.
