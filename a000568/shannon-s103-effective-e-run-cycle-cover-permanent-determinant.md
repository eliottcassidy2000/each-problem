# S103 continuation: every adjacency cycle-cover count read from e-runs

Source [S103 five-letter unique-Hamilton-cycle grammar](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session103_words_necklaces_20261029); in particular its [all-order acyclicity and unique permanent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session103_words_necklaces_20261029/triangularity/AVOIDING_WORD_TRIANGULARITY.md). S103 explicitly asserted no permanent recurrence. The following closes the adjacency cycle-cover spectrum for the entire actual grammar, including forbidden words. It does not classify the full singular ordered path-cover observers M_k.

## Exact e-run law

For each maximal nonempty run of e letters of length ℓ, assign an effective run length t=ℓ+1 if the preceding letter is b, and t=ℓ otherwise (initial e-runs also use t=ℓ). Let

    g_0=1,g_1=2,g_2=3,       g_m=g_(m−1)+g_(m−3),
    δ_0=1,δ_1=0,δ_2=−1,      δ_m=δ_(m−1)−δ_(m−3)  (m≥3).

For the adjacency matrix A of the tournament of order n built by that word,

    per(A)=∏_runs g_(t−1),
    det(A)=(−1)^(n−1) ∏_runs δ_(t−1).

The empty product is 1. Thus adjacency cycle-cover counts are a weighted run language, not an unrestricted recursion over prime types. A single factor from t=2 causes det=0, but t=3 causes det magnitude one while M₂ is singular: the first such example is word eee, order seven. The permanent has factor3 there. This cleanly separates the ordered-two-path observer from the scalar determinant.

## Proof: exact normalized SCC blocks

Normalize the marked Hamilton cycle to the diagonal by B[i,j]=A[pred_C(i),j]. Its offdiagonal digraph D is exactly S103's D_C. Insertion after p, old successor q, has the source's exact rule:
new vertex x is a source, x points to q and all old outneighbors of q, q's row is replaced by arcs to every old vertex other than p,q, all other outgoing rows unchanged.

The source's preservation proof applies even when the rest of D contains cycles: if q is a source, or its only incoming neighbor is a source p, then q cannot be in a newly created cycle. All older nontrivial SCCs remain unchanged, since the sole changed old row is q and no new cycle containing q is possible. Letters a,c,d meet the first case; b meets the second. These statements use their native parent/maximum definitions, not an acyclicity hypothesis on the rest of D.

Consider a maximal e-run. If preceded by b, include that preceding b as its launch; otherwise the first e is the launch (preceded by d, or at the seed). In either case, immediately before the launch, the relevant successor q has exactly one incoming neighbor p₀, and p₀ is a source. This is precisely S103's local case-(ii) argument: for b the previous insertion is a or c; for a first e after d the just-inserted second maximum precedes the old second maximum; at the seed inspect vertices 1,2.

The launch and all following e letters insert after the current second maximum, immediately before the **same** q. The launch b attaches at its unique maximum and leaves the new vertex as second maximum, so subsequent e letters behave in exactly the same way. Label the successive inserted vertices p₁,…,p_t (launch included). After j such insertions, q has incoming neighbors p₀,…,p_j; its replacement outgoing row contains all old vertices except q and p_(j−1), hence it points to p₀,…,p_(j−2) among them. Each of p₀,…,p_j has an arc to q. Vertex p₀ originally has no incoming arcs, and p_i is a source on birth; during the run only row q is repeatedly replaced. Consequently no outside vertex points into this cluster, and the only nontrivial new SCC is {q,p₀,…,p_(j−2)} for j≥2. The last two p_(j−1),p_j are outside it. For j=1 no nontrivial SCC is born.

Within {q,p₀,…,p_(t−2)}, q points both ways to all p_i. Among the p's, the only arcs are p_i→p_j for i−j≥3. Indeed p₀ points to q and cannot point to later vertices before their birth; p₁ copies q's prelaunch row, which cannot point to source p₀. For i≥2, p_i copies q's row after insertion of p_(i−1), when precisely p_(i−2) was omitted from the old vertices, so among the p's it points to p₀,…,p_(i−3), and no later p can enter its fixed outgoing row. This proves the block shape. Once the run ends, the next non-e insertion meets one of the preservation cases and freezes this SCC. Induction over all runs proves that these are exactly the nontrivial SCCs, with t=1 contributing a harmless singleton factor.

The normalized adjacency restricted to one such block with m=t−1 is

    [ 1   1^T ]
    [ 1   I+L ],

where L_ij=1 iff i−j≥3. The p-only part is acyclic; every nonidentity permutation-cycle cover within the block must use q, and thus has exactly one nontrivial cycle. Such a cycle visits a nonempty decreasing chain of p indices, with consecutive gaps≥3. There is exactly one cycle for each chosen nonempty gap-separated subset; the empty subset is the all-diagonal cover. Its sign is (−1)^|subset|. Therefore the unsigned and signed sums are g_m and δ_m, the usual gap-three subset recurrences obtained by omitting or including the last site. A permutation cycle cannot cross SCCs, so permanent and determinant multiply over blocks. Undoing the n-cycle row normalization costs the sign (−1)^(n−1). QED.

## Useful integral refinement and validation

For each individual SCC the p-only matrix I+L is unit triangular; eliminating it integrally leaves one scalar δ_m. Thus the block's Smith form is units and that single possibly zero scalar. The entire adjacency Smith structure can still couple different blocks through offdiagonal entries; no direct-sum Smith assertion is made for all words.

Exact independent recreation of the native constructor tested all 4,180 legal words through order 12 using Bareiss determinants. All 609 words through order 10 were checked with direct subset-DP permanent, and all agree with the product laws. The first signed sequence is 1,0,−1,−2,−2,−1,1,3,4,3,0,−4,−7,...; notably there is a later zero at m=10, whereas singularity of M₂ is already decided by the first forbidden pair. We do not claim a complete zero-index classification for δ.

## Archive joins

* [Actual word refinements](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session103_words_necklaces_20261029/languages/ACTUAL_GRAMMAR_REFINEMENTS.md) count forbidden pairs and overlaps; the effective run length, not their aggregate count, determines the cover factor.
* [Bridge–sink star](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session103_words_necklaces_20261029/bridge/BRIDGE_SINK_STAR_LEMMA.md) preserves an actual M₂ kernel even when det A returns to ±1.
* [Faithful chord necklaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session103_words_necklaces_20261029/necklaces/FAITHFUL_CHORD_NECKLACES.md) keep cyclic marks; the run product is an exact readout but not a faithful isotype classifier.
* The gap-three subset recurrence is a stricter spacing variant of Zeckendorf/Ferrers no-adjacent selection. Unlike a generic analogy, the q hub gives the explicit permutation-cycle bijection.

Next: exploit the frozen SCC blocks as named port modules for the full ordered-k observer, and classify zeros of δ using a separate arithmetic recurrence argument. This does not close Chan–Pak or the unrestricted tournament classification.
