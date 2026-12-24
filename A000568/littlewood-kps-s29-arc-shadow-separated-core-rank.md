# Unlimited separated-core arc-multiset inverse from a finite rank certificate

**Pass 200/5413 · kind-pasteur:2026-11-13:S29 · 2026-12-24. Proved all-length classification in a specified small-core grammar, exact finite rank certificate.**

[S29 arc-usage census](https://github.com/eliottcassidy2000/math/blob/6d9b8a067d1356b203f15bc997d57140bce94d1c/05-knowledge/results/kps_s29_arc_usage_multisets_20261113/README.md) proves the ordinal seam-product law and finds that the unlabelled Hamilton arc-usage multiset determines Q through order10, while higher-order move completeness and strong injectivity fail. This note certifies an infinite-order subfamily: *every nontrivial SCC is of order at most7 and has a nonempty singleton run on BOTH sides*. The complete sequence may have arbitrarily many such cores and arbitrarily many singletons. Neither arbitrary adjacent cores nor unrestricted strong tournaments are covered.

## 1. A finite additive signature of a physical core

For a core S, let h=H(S), p_i and q_i count Hamilton paths starting and ending at vertex i, and a_e count Hamilton paths through its directed arc e. Write σ(S) for the multiplicity vector of the positive rational weights

    {a_e/h : a_e>0} union {p_i/h:p_i>0} union {q_i/h:q_i>0}.

These are actual intra-core arc weights and the two singleton seam weights, normalized by whole count. Let δ_1 mark weight 1 and put

    d(S)=σ(S)−(|S|+1)δ_1.

Let γ(S) be the vector of prime exponents of h, and let v(S)=(γ(S),d(S)) in the direct sum of the prime-coordinate space and the positive-rational-weight coordinate space. Converse swaps p,q and matches internal arc weights, so this column depends only on the merged strong class.

For T an ordinal sum of k such separated cores with singleton runs of total size s, H(T)=∏h_i, n=s+Σ|S_i|. The arc-usage multiset determines n from its length (zeros included; n≥2), then H=Σ_e a_e/(n−1). Let μ be its multiplicity vector of positive weights divided by H. By the inherited SCC product law, internal weights are those of σ, each core has its start and end seam, and every pair of consecutive singleton vertices has weight1. There are s−k−1 such singleton-to-singleton seams; arcs spanning multiple components are unused. Hence

    (v_p(H))_p ⊕ [ μ−(n−1)δ_1 ] = Σ_i v(S_i).            (1)

This identity explains why no separate core-count or singleton-run lengths are needed on the right. Even a pure chain has the empty column sum. The number of zero weights follows from n and the positive multiplicity count, so it causes no additional obstruction. The product of counts and vertex total are retained and not replaced with independent normalized data.

## 2. Exact full-column rank on ALL strong cores through 7

Enumerate all ordinary strong tournament classes of orders 3..7. There are 1,1,6,35,353 =396 total, 246 up to converse. Compute v(S) literally for each class. The 246 merged columns use exactly 1,834 distinct rational-weight/prime-coordinate rows. **Their rank is 246 over the field F_1000003.** Consequently the columns are linearly independent over the rationals (a nonzero modular minor is a nonzero integer minor). This is a finite certificate, but its implication concerns arbitrary multiplicities and sizes.

Full details of the replay, so the finite theorem does not rely on an unrecorded search:

1. Enumerate all bit masks on unordered pairs at each n=3..7 in lex pair order. Use forward bit1. Skip masks already marked after taking the orbit under all permutations. Retain if each vertex reaches the whole graph.
2. For each S, compute D(X,i) (paths covering subset X ending at i) and B(X,j) (paths covering subset X starting at j) by standard subset DP on S and its converse, respectively. Both initialize singleton=1. Then H=Σ_i D(V,i), p_j=B(V,j), q_i=D(V,i), and
       
       a_(i→j)=Σ_(X subset V: i∈X,j∉X) D(X,i) B(V\X,j).

   This cuts precisely the used arc, every path once. Reduce each positive weight w/H to lowest-term fraction. Count the internal and both endpoint histograms, subtract |S|+1 from weight1, append the prime valuations of H. Delete any zero coordinate.
3. Merge columns by actual converse orbit. Independent canonical min over permutations and complemented masks gives exactly246 merged classes. There are exactly246 distinct columns even without this merging algorithm; no nonconverse collision. The direct rational elimination of all396 raw columns has rank246 and150 null vectors, each supported on exactly a converse pair with coefficients +1,−1.
4. Create sorted union of all row names (prime rows disjoint from normalized rational strings); encode each integer column modulo1000003. Process columns one at a time against prior normalized pivot columns: for every previous pivot coordinate j subtract current a_j times that pivot, then choose first nonzero residual coordinate and divide by it in the prime field. Exactly246 nonzero pivots, none dependent in the merged list. This independent modular rank check is sufficient for the theorem; direct rational elimination agrees.

Additional hostile search: every unordered pair (including repetitions) of the396 ordinary cores produces 30,381 distinct summed signatures when retaining total size and H-product, 48,225 repeats; no repeat differs in product Q(2). More strongly the nullspace of the adjusted column family is exhausted by the exact converse relations. The pair search is not the all-length proof.

## 3. All-length inverse theorem and consequences

Given a physical T in the separated-core grammar above, use (1) and solve the finite full-column-rank linear system over Q. Each column's multiplicity is uniquely determined. No bound on multiplicities, total order or H is needed; the modular rank only certifies injectivity and the actual inversion uses rational/integer coefficients, not a mod1000003 solution. The solution must be nonnegative integral and obey s=n−Σ|S| times multiplicities with s≥k+1 when k>0; these tests plus literal integer H and histogram reconstruction are an exact membership/realization algorithm within this grammar. For k=0 they reduce to the chain.

Every T in this grammar with the same arc-usage multiset has the same multiset of merged nontrivial strong cores and the same total singleton count, hence the same Q by ordinal multiplicativity and converse invariance. The only unlabelled freedoms are independent core converse, arbitrary permutation of the separated cores, and redistribution of the fixed number of singletons among the k+1 positive runs (at fixed core multiset). All these operations genuinely preserve (1) and the full arc multiset. Conversely no extra collision is possible **in this grammar**. This is stronger than a bounded total-order census; the result extends to arbitrarily long repeated SCC constructions, including the order-12 interior-block reversal phenomenon when the appropriate separators are present, but does not claim to classify the audit's adjacent-core case without a singleton between them.

In particular HYP-9680's remaining conjecture (arc multiset determines Q) holds here at every length, though the unrestricted claim is open. If a larger bank ever has an integer kernel vector for adjusted signatures, it gives explicit candidate repeat-multiplicity trade: split positive and negative coordinates and pad singleton runs to common n. A prime valuation of Q(t) separating that trade for any integer test t would immediately refute the unrestricted conjecture. This specifies a finite linear-algebra search for genuine higher-order hostiles rather than enumeration by total size.

## 4. Structural dictionary

S29's actual endpoint seams motivated the corrected δ_1 adjustment; S28's monic Q-factor recurrence is the target invariant whose preservation we certify. S274 named cycle tomography gives a complementary gauge-linear inverse, S286 noncoprime residue kernel translates equality of physical carries into a finite matrix, and S289 entropy explains why arbitrary repetition of restricted cores has limited scalar count support. Gauss's latest S274 named fundamental-cycle reads (bf1006257f0ead8f871ecff56d39f901762bca49) recover charges rather than relying on marginal histograms; here the unlabelled multiset happens to retain exactly the needed additive coordinates after the singleton seam correction. Fermat's Moore binary kernel rigidity (683fe64c8329a67c7ef9d8f81644348d62acbb74) similarly separates a finite rank certificate from unrestricted graph existence. No equality between these problems is asserted. No unrestricted Chan–Pak solution.
