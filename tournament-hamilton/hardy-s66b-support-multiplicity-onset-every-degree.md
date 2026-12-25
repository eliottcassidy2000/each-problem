# S66b — the first support-multiplicity error in degree k is exactly 3k+2 vertices

Source [S66b](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a). [Littlewood's diagnostic](https://github.com/eliottcassidy2000/each-problem/commit/88b923f66a0fd2ab5382beb498fb83bcf624e200) shows why archived all-conflicting H=21 arose: it counted occupied supports rather than actual directed odd cycles. Here is the full degree-by-degree onset law beyond all-conflicting boards.

For each occupied odd cyclic support S let m(S) count distinct directed cycles modulo cyclic rotation. Define Q(x)=Σ q_k x^k by packing pairwise disjoint occupied supports, each counted once; P(x)=Σ α_k x^k counts actual cycles. The coefficientwise correction is
α_k−q_k=Σ_(disjoint k-support sets B) [∏_(S∈B)m(S)−1].
Each term is nonnegative. With d(S)=m(S)−1, expand as a sum over nonempty marked subsets J⊆B of ∏_(S∈J)d(S). This is an exact named derivative ledger, not a correction inferred from the number of cyclic supports.

Every directed triangle has multiplicity one; the first possible repetition is a five-site support. Consequently a nonzero correction at degree k needs at least 5+3(k−1)=3k+2 vertices. At **exactly 3k+2**, and also 3k+3, one support must have size 5 and all others must be triangles. Hence
α_k−q_k=Σ_(|S|=5) (m(S)−1)_+ · number of (k−1)-triangle packs in T\S.
At 3k+2 the complement must be fully partitioned into triangles. At 3k+4 two marked 5-supports or a 7-support can first contribute; the general marked expansion distinguishes these joint cases. In particular degree two first changes at n=8, degree three at n=11, degree four at n=14. A first-degree correction cannot simply be propagated to all packing degrees.

Sharpness at every k: lexicographic 5-site pair mask 40 (bit 1 means smaller→larger) has four directed triangles and **three distinct** 5-cycles on one support. Its P=1+7x and Q=1+5x. Join it ordinally with k−1 cyclic triangles, giving P−Q=2x(1+x)^(k−1), nonzero coefficient at degree k at order 3k+2. The threshold is sharp even among strong tournaments: in the ordinal join of these strong blocks reverse a single cross arc from the last block back to the first; each block is internally strong and the new return makes the entire tournament strong while preserving every internal cycle and its disjoint supports. The correction remains at least 2 by nonnegativity. For k=1 take the original five-board.

## Complete small-order support-defect histograms
Canonical enumerations through 8, using stable degree-refined colors and within-color canonical permutation. Enumerate cycles by DFS starting at least named site, and for each support compute m. For degree two sum m(S)m(U)−1 on each unordered disjoint occupied pair. These are unweighted isomorphism-class counts, not labelled counts.
[{"n":2,"classes":1,"max":[0,0],"degree2":{"0":1},"wit":null},{"n":3,"classes":2,"max":[0,0],"degree2":{"0":2},"wit":null},{"n":4,"classes":4,"max":[0,0],"degree2":{"0":4},"wit":null},{"n":5,"classes":12,"max":[2,0],"degree2":{"0":12},"wit":null},{"n":6,"classes":56,"max":[6,0],"degree2":{"0":56},"wit":null},{"n":7,"classes":456,"max":[44,0],"degree2":{"0":456},"wit":null},{"n":8,"classes":6880,"max":[142,16],"degree2":{"0":2356,"1":448,"2":774,"3":532,"4":666,"5":456,"6":580,"7":370,"8":389,"9":142,"10":108,"11":28,"12":29,"16":2},"wit":{"A":[222,60,56,240,224,1,166,38],"r":[76,16]}}]

At n=8 maximum degree-two loss is 16, attained by two isomorphism classes; only 2356/6880 still have zero loss. This is a distinct effect from the maximum single-support loss of 142.

The named correction can be tied to [Cauchy's Hamilton portal reconfiguration](https://github.com/eliottcassidy2000/each-problem/commit/29c65b2c35c1742943a46d6fcf3743ce6edb8efc): each occupied support acquires its own cycle occurrences, rather than one abstract point, and the marked expansion distinguishes repeated occurrences even before any traversal adjacency is imposed. No claim about path homology or global H coverage.
