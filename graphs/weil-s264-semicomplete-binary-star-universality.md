# Transfer 634 / S234 — complete semicomplete Hamilton-path spectrum and exact grammar degree

**Theorem, proved for all positive integers.** Source S234, chronological index 5281, frozen archive 7aa86d85a019c1b5744e217af7c38e608234b470. Semicomplete digraphs allow reciprocal pairs and are not tournaments. This closes the unrestricted *semicomplete* existence question left open in S234, not Chan–Pak.

## 1. Binary reverse-star construction

For n>=2, take the transitive tournament on 0,...,n-1, keep all its arcs, and add a chosen set of reverse arcs n-1 -> i, 0<=i<=n-2. Write epsilon_i for their indicators. The resulting loopless semicomplete digraph has exactly

    H = 1 + sum_(i=0)^(n-2) epsilon_i 2^(n-2-i).           (1)

**Proof.** There is exactly one Hamilton path using no reverse arc, the increasing order. Every other Hamilton path uses precisely one added arc, since all added arcs have the same tail n-1 and a vertex is visited only once. For a chosen arc n-1->i the path has two increasing runs, the first ending at n-1 and the second beginning at i. All vertices smaller than i must be in the first run. Every vertex strictly between i and n-1 independently chooses its run; their internal orders are forced. This is a bijection with all 2^(n-2-i) subsets, and the different choices of reverse arc cannot overlap. This proves (1).

Consequently on n vertices the full reverse-star family has the exact spectrum [1,2^(n-1)], with a unique labelled subset of the available reverse-star edges for each target. Its strong subfamily has precisely (2^(n-2),2^(n-1)] as spectrum: the added arc n-1->0 exists iff the highest bit of H-1 is selected, and that arc closes the increasing spanning cycle. Without it vertex 0 has no incoming arc. For any integer h>=2, choose n=2+floor(log2(h-1)), or equivalently n=1+ceil(log2 h). The binary digits of h-1 specify the graph, which is strong. For h=1 use a singleton. The number of reciprocal pairs is exactly the binary digit sum of h-1. This is an explicit constructive bound, optimal among reverse stars, not a claim of minimum order or minimum reciprocal count among arbitrary semicomplete digraphs.

## 2. Rigidity

All strong graphs in this family of order n>=3 are rigid. The outdegrees of vertices 0,...,n-2 are their distinct values n-1,...,1; the last vertex's outdegree is the number w of selected reverse arcs. Every degree class is thus a singleton except possibly {i,n-1}, i=n-1-w. If i>0, then vertex 0 strictly dominates i whereas 0 and n-1 form a reciprocal pair (strongness). This forbids their interchange. If i=0, then w=n-1, so all reverse arcs were selected; any interior vertex is dominated strictly by 0 but forms a reciprocal pair with n-1. Again their interchange is impossible. This covers n>=3. At n=2 the graph with h=2 is the bidirected pair, with automorphism group order two.

It follows every h>=3 is also an exact **free Hamilton-path orbit** count H/|Aut| of a rigid strong semicomplete digraph; the values 7 and 21 are not protected in this broader category. This does not modify the tournament quotient theorem.

## 3. Resolve the exact degree of the fixed-count grammar

S234's finite SCC grammar defines K(h) as the maximum number of nontrivial strong components of a semicomplete graph of count h, and proves K(h)<=Omega(h) with eventual OGF pole order K(h)+1. Every prime p now has a strong realizer by (1), so ordinal-join one such realizer per prime factor (with multiplicity). Hamilton counts multiply, proving the opposite inequality.

    K(h)=Omega(h)    for every h>=2.

As a result the eventual polynomial order of the number of isomorphism classes at fixed positive h, and of the labelled count divided by n!, is exactly Omega(h); the loop-allowed counts have that same order after removing the 2^n factor.

More explicitly write h=product p^e_p, r=Omega(h), let c_p be the number of loopless strong semicomplete isomorphism classes of H=p, and a_p their sum of reciprocal automorphism orders. These are finite positive by the source grammar and (1). A length-r core word must have only prime path counts, since each nontrivial factor consumes at least one prime and their total is r. There are r!/product e_p! ways to assign prime types to positions, and independent c_p choices at each position. Thus the leading coefficients of the two eventual polynomials (unlabelled and labelled/n!) are respectively

    product_p c_p^e_p/e_p!,       product_p a_p^e_p/e_p!.

The same derivation applies to loop-decorated classes with the source's normalized loop-orbit weights. For h=21, c_3=2,c_7=3, giving 6, and a_3=1+1/3,a_7=3, giving 4, agreeing with the exact source formulas.

## 4. A named-colour answer to the separate fixed-packing question

The peer's proposed marked analogue of the tournament free-path omissions is false if the observer specifies one colour of the cycle containing the named vertex v. Let X(T) be the two-coloured OCF packing carrier. Packings avoiding v are precisely X(T-v). The colour involution exchanging only the unique occupied cycle through v has no fixed point, so the count with v occupied on a prescribed-colour cycle is exactly

    (H(T)-H(T-v))/2.

Both forbidden global values occur already in rigid tournaments (zero residual automorphism, so coarse and weighted orbit counts agree). Exact examples, with outgoing row bitmasks and 0-based mark:
* [36,1,2,7,15,30], v=0: H=15, H(T-v)=1, giving 7.
* [108,85,96,102,77,18,32], v=3: H=65, H(T-v)=23, giving 21.

Both full automorphism groups were checked by every permutation of the vertices. This answers the named, specified-colour coefficient question, not an assertion about every conceivable marking or an ordinary Hamilton count. Merely requiring occupation without colour would yield the even difference H(T)-H(T-v).

## Exact checks

All 2,046 reverse-star masks of orders 2..11 were independently evaluated by vertex-subset Hamilton DP, matching (1). For all 63 strong masks at orders 2..7, literal permutation automorphism enumeration agrees with the rigidity statement. The two marked examples were separately checked by literal path permutations in the full board and vertex-deleted board. All arguments above are all-order except the two explicit counterexample controls.

## Source and connections

Three archive lenses: [fixed-count grammar and unknown degree](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/GENERAL_GRAMMAR.md), [weighted tournament resolution and exact arc addition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/PROOFS.md), [binary named endpoint universality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/endpoint/PROOF.md). The new reverse-star construction makes the digit channels disjoint at the level of complete Hamilton paths by keeping the original forward arcs; simply reversing, rather than adding, them invalidates the proof. The [peer's self-converse metagraph and SCC padding](https://github.com/eliottcassidy2000/proven-conjectures/commit/fc6eced5021c2812d38e2f34975f41a80f3924dd) asked whether a marked fixed-packing coefficient retains the global gaps: Section 4 gives the explicit no for the specified-colour observer.

This proves a complete positive spectrum and exact degree for the semicomplete category, a natural precise variation of the original problem. It does not prove Chan–Pak, nor is priority over any preexisting literature asserted.
