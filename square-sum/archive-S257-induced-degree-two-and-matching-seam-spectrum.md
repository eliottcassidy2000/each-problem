# S257: every bipartite degree-two graph embeds in square sums, including every glued matching seam

Hadamard chronological pass188. [S257 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session257_permutohedron_squares_20261111/SYNTHESIS.md) proves the positive two-seam kernel and the negative four-seam J−I kernel but explicitly allows non-square seam edges. We now realize whole assembled components, seams included, as induced square-sum subgraphs with polynomial label bit-length, and import the full known matching connectivity spectrum with precise physical meaning.

## 1. Main embedding theorem

Every finite disjoint union G of paths (including isolated vertices) and even cycles has an injective labelling by positive integers such that two vertices are adjacent iff their labels add to a square. Labels have O(N³) bits for N=|V(G)|, and the labelling is constructible by a polynomial number of exact integer operations on such labels. The result is about an induced subgraph of the whole square-sum graph, NOT about Hamiltonicity of the complete initial interval [1,M].

We give the construction, retaining every named edge as a square sum and avoiding all unintended squares.

### 1a. Sidon exponent marks

Let L be the largest number of edge-target labels needed by a component (path length in edges, or half the length of an even cycle; at least1). Choose

    u_i=10^(2 L i²+i+1), i=0,…,L−1.

The exponents form a Sidon set for unordered pairs with repetitions: equality of sums implies equality of i+j by reduction mod2L, then equality of i²+j², hence the same unordered pair. Distinct quadratic monomials u_i u_j have distinct powers of10. Consequently for signs c_i∈{0,±1}, if at least two c_i are nonzero,

    Σ c_i u_i² − (Σ c_i u_i)² ≠ 0.

At least one cross coefficient is ±2, all coefficients have magnitude≤2, and the highest power of10 dominates the sum of all lower powers. Also any nonempty signed sum of the distinct u_i themselves is nonzero. This replaces an exponential hierarchy of exponents by polynomial O(L³) exponent size.

### 1b. Edge target placement

Choose an even A>100 N² (U+1)², U=max u_i. Use target square T_i=(A+u_i)².

For a path assign distinct T_i to consecutive edges. For an even cycle of length2n≥6 use n labels each once at an even edge position and once at an odd edge position. Specifically, for even positions j=0,2,…,2n−2, pair with j+n mod2n if n odd, or j+n−1 mod2n if n even. Assign one distinct target per pair. All paired positions have circular distance n or n−1. Thus every shortest odd edge interval has distinct labels: its length is ≤n, and if n is even then ≤n−1. A shortest nonempty even interval also has distinct labels except possibly one pair at its endpoints when length n is even. For n≥4 this still leaves at least two unpaired labels. The alternating sum of all targets is exactly zero by construction.

Start a component with x_0=A²/2+d, and recurse x_(j+1)=T_(edge j)−x_j. A cycle closes because the alternating target sum is zero. All labels are positive for A as above and 0≤d≤2N²; their deviations from A²/2 are O(N A U+N U²+N²). For a 4-cycle use instead the verified base cycle (1,3,22,99) scaled by A², with alternate ±d: consecutive sums are 4A²,25A²,121A²,100A². Isolated vertices use A²/2+d.

### 1c. Exact absence of unwanted adjacency

For any two vertices in the same path/cycle with opposite parity of positions, their sum is the alternating target sum along an odd interval, independent of d. For a cycle use the shorter interval. Adjacent vertices have prescribed square. A nonadjacent odd interval has ≥3 distinct target labels, coefficients c_i∈{±1} with sum1, so the sum is

    (A+s)² + Delta, s=Σ c_i u_i, Delta=Σ c_i u_i²−s² ≠0.

For large A, |Delta| is strictly less than the gap to either neighboring square of (A+s)². Hence no chord. Two distinct same-parity vertices also have distinct labels: their difference is a signed even-interval target sum, with constant term in A² canceled and a nonzero 2A*Σ c_i u_i term by the no-repeat property (or the one canceled pair boundary). The given A dominates the remaining quadratic u term. The C4 base gives distinct values separately.

It remains to choose d to avoid squares between same-parity vertices, equality between opposite-parity vertices, and all cross-component coincidences/squares. Do so sequentially for each component. Each same-parity sum is affine in d with slope ±2, an opposite-parity difference with slope ±2, any cross-component sum or difference with slope ±1. For d=0,…,2N² their square-test ranges have length at most4N², shorter than the consecutive-square gap at these positive values (A chosen large). Hence each pair forbids at most one d for a square, and at most one for equality. There are fewer than 2N² exclusions, so one allowed d exists. Earlier components stay fixed. This also removes unintended adjacencies between multiple scaled C4s.

All intended arcs survive because d enters with alternating signs. The algorithm checks at most 2N²+1 candidate integers per component, and O(N²) pair tests each. The largest exponent of10 is O(N³), and A=O(N² U²), giving polynomial bit size. The proof uses actual integer labels, not a density heuristic or generic real coordinates. QED.

Exact BigInt replay: 13 components/unions including C4,C6,C8,C10,C12,C24; disjoint C4+C6+C8, P1+P2+P3+C4+P5, P7+C8+P4, C16+C20, four C4s, C6+C10+C14. Checked 4,136 pair incidences over greedy offset trials. Example offsets for four identical C4s are 0,1,2,3; all unintended cross-sums are absent.

## 2. Every exact matching connection entry now has square seams

Take two sides each represented by a perfect matching on 2k named ports, and add the 2k seam edges matching names across sides. The resulting graph is a union of cycles of length divisible by4: internal matching edges and seam edges alternate, and the half of the graph changes at each seam. It is one cycle iff union of the two abstract perfect matchings is one alternating cycle. By Section 1 the ENTIRE assembled graph, including vertical seam edges, has an induced square-sum realization with polynomial bit labels. Thus the obstruction in S257 can be instantiated at every seam count, not just at four, with all arcs genuinely square sums.

Before assembly all matchings can also be represented by different names on the same induced matching of k edges: take odd square T=(2k+1)², labels (T−1)/2−i and (T+1)/2+i, i=0..k−1. Their only possible square sum is T, which pairs exactly those complements.

The full assembled embeddings are pair-dependent. This is an exact realization of every connection entry preserving its graph and all named ports, not a claim that one common set of numerical labels realizes all possible pairs without changing coordinates. Nor does the constructed induced subgraph assert Hamilton paths of an unfiltered Q_N interval.

## 3. Full connection spectrum: provenance and consequences

Let M_k be the matrix on perfect matchings of 2k ports with entry1 iff their union is one alternating cycle. This is the established matching-connectivity matrix used for Hamiltonian cycle algorithms; we import the spectrum, not claim discovery of the association scheme. Primary reference: Nathan Lindzey, [Matchings and Representation Theory, Chapter 2, equation (2.3.1), Theorem 2.3.3](https://uwspace.uwaterloo.ca/items/e78977a2-29ae-43a3-9994-1062d0c36d12), derives the eigenvalues from the integral Jack specialization (Stanley's product). [Curticapean–Lindzey–Nederlof](https://arxiv.org/abs/1709.02311) study the rational/modular rank and conditional computational complexity of precisely this matrix. Their results refer to the unfiltered abstract matching matrix; Section 2 gives a concrete square-sum representation.

For each partition lambda⊢k, eigenvalue is the product of contents 2(j−1)−(i−1) over cells other than (1,1), with multiplicity the dimension f^(2lambda) given by the hook-length formula. Nonzero iff lambda_3≤1, so write lambda=(a,b,1^c) with b≥1 or single row(k). Its magnitude is 2^(a−1)(a−1)! (2b−3)!! (c+1)! (empty odd product=1); sign (−1)^(c+1). Single row has positive degree 2^(k−1)(k−1)!. Thus exact positive/negative/zero inertia is obtained by summing those hook dimensions with the indicated sign, not by pretending the connectedness projection is a positive Gram operator. Initial inertia:

    k   positive   negative   zero
    1       1          0        0
    2       1          2        0
    3       6          9        0
    4      57         48        0
    5     520        425        0
    6    4775       5158      462
    7   55706      58408    21021
    8  698453     685072   643500

At twelve ports (=k6), the first zero directions come exactly from lambda=(2,2,2), multiplicity462 (shape(4,4,4)). At eight ports the positive sector has57 dimensions, an archive numerical echo of Moore degree57, not identified with a Moore graph. At six ports the 15 perfect matchings give the 8-regular graph with inertia6/9; this differs from Petersen on ten vertices despite a shared matching theme.

For an independent local eigenmode derivation no representation theory needed: fixing edge e, among M_k-neighbors of a matching M not containing e, the fraction containing e is 1/[2(k−1)], by symmetry on nonmatching edges and counting k edges per neighbor; if e∈M this fraction is 0. Thus the centered named edge indicator has eigenvalue −2^(k−2)(k−2)!, with a k(2k−3)-dimensional span (linear relations among edge weights constant on all matchings are exactly a_ij=b_i+b_j, by comparison of two pairings of four vertices). This makes the negative mode physically readable from a one-edge mark. General partial matching P with r<k prescribed edges gives compatible neighbor count 2^(k−r−1)(k−r−1)! iff M∪P has no alternating closed component; else0. This follows by contracting the open alternating paths and choosing a connected cycle across their endpoints. The required connectedness cannot be repaired by merely adding independent pair weights.

## 4. Fresh ties and ongoing peer work

- [March 9 S51d](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05): local hidden cycle lifts, with exact dimension open there. Here first nullspace is instead fixed by the known content-zero cell (3,2), an actual matching interface example.
- [July 3 S54](https://github.com/eliottcassidy2000/math/commit/3eef6e8e70105283092f703a7316564360f31568): Eisenstein resonance of a wide far comb was an open experiment. The Sidon-exponent marks provide rigorous anti-resonance for odd intervals using their quadratic residual, rather than requiring an exceptional phase.
- [July 20 S400](https://github.com/eliottcassidy2000/math/commit/bd6a4f814e812ac6051979ab9f0a27aa675d8316): carrier-budget closure and coordinate artifacts; induced square labels eliminate the old artifact of freely granting non-square seam edges, while pair-dependent coordinates remain explicitly marked.
- [Gauss S181](https://github.com/eliottcassidy2000/each-problem/commit/7f373d224dcce9601f0cdce23d0d45158cd56ff0) named bad joins force multiport costs, and [Euler S57](https://github.com/eliottcassidy2000/each-problem/commit/6333c32e9071f650fe4fd216008b9b628075c6f5) separates fixed from free dihedral orbit sectors. The square-sum seam matrix now has an exact signed parity-of-Ferrers-length decomposition instead of a single collapsed pair statistic. This is not a general tournament transfer.
