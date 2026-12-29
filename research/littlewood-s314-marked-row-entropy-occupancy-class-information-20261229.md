# S314: exact entropy of marked residual rows under class symmetry

Source: [March 24 S314](https://github.com/eliottcassidy2000/math/commit/3581fbe5a41baa442b72e31e723c9408cede417f), reporting H(r|C,s)=H(r|s) through n=5 and a 1.2% deviation at n=6. Under the literal interpretation r=the named root's outgoing bit row, s=that root's scalar outdegree, C=unlabeled tournament class, the equality is exact for every n. A deviation requires a different observation (e.g. canonical-selected root, other scores, or non-equivariant chart sampling). Here is the general marked-row theorem.

Fix k named roots and let A be their internal labeled tournament. Let m=n−k outside sites. Define the binary k×m matrix R with entries indicating root i beats outside site j. For each p∈{0,1}^k let N_p count columns equal to p, and write N=(N_p)_p. Let s be the k named root scores, so given A the exterior row sums are fixed. Let C be ordinary or converse-merged tournament class, or any invariant under permutations of the outside labels. The distribution of labeled orientations is assumed invariant under those permutations (uniform labeled tournament and equal-class then uniform-relabeling sampling both satisfy this).

## Orbit-conditional uniformity

The group S_m of outside-site permutations acts transitively on arrays R of a fixed column-pattern histogram N. Conditioning on A,N,C preserves that action. Therefore on every positive-probability fiber the conditional row-array distribution is uniform, independent of C:

H(R|A,N,C)=H(R|A,N)=E log₂(m!/∏_p N_p!).

This is exact without independence of the orientation bits. In particular for a single fixed root, internal A is empty, the histogram is simply N_1=s,N_0=n−1−s, and

**H(R|C,s)=H(R|s)=E log₂ binom(n−1,s)** for all n. The root's named neighbor subset is uniformly random among subsets of its size even after revealing the entire unlabeled class. This does not say the full named score vector is independent of the row or that a non-equivariantly selected canonical root obeys this identity.

Under uniform labeled sampling s∼Bin(n−1,1/2), giving the exact entropy decomposition H(R)=(n−1), H(R|s)=n−1−H(s). The score-only saving is log₂(n)/2+O(1), not a fixed fraction of row bits. The fraction H(R|s)/(n−1) therefore tends to one; the exact class-conditioned equality is not a special n≤5 phenomenon.

## For multiple marked roots the only class leakage is occupancy

Since N is a function of R and the row margins s are functions of A,N, the conditional mutual information decomposes exactly:

I(R;C|A,s)=I(N;C|A,s)+I(R;C|A,s,N)=I(N;C|A,s).

The second term vanishes by the orbit uniformity. The 2^k occupancy counts have one total constraint and k row-margin constraints. Specifying all counts other than the zero pattern and the k unit-vector patterns determines those k+1 remaining counts uniquely: each unit-vector count is determined by its corresponding margin, then the zero-pattern count is determined by the total. Hence the number of possible histograms is at most (m+1)^(2^k−k−1), and

I(R;C|A,s)≤H(N|A,s)≤(2^k−k−1)log₂(m+1).

For fixed k this grows only logarithmically, while the physical marked row bank comprises k(n−k) bits. The statement is about class information beyond root margins, not about reconstructing the unknown edge labels or all scores.

## Two-root specialization: the exact overlap carries all such leakage

At k=2, fixed margins a,b determine all four pattern counts from the single overlap J=number of common exterior wins (N_11). Hence I(R;C|A,s)=I(J;C|A,s). Under the uniform labeled law, conditional on A,a,b, the two exterior win sets are independent uniform subsets of sizes a,b of the m sites (their arc sets are disjoint); J has hypergeometric distribution with variance ab(m−a)(m−b)/(m²(m−1)) ≤ O(m), uniformly for m≥2.

For any integer-valued J of variance v, add an independent uniform U on [−1/2,1/2]. Its differential entropy equals the discrete entropy of J because the translated interval densities have disjoint interiors. Gaussian maximal differential entropy gives H₂(J)≤(1/2)log₂(2πe(v+1/12)). Thus under labeled sampling I(R;C|A,s)≤(1/2)log₂ n+O(1). This is a concrete all-order information ceiling on class assistance even when the entire atom-by-atom two-root array is the prediction target. It does not imply that the class actually determines J or that named *outside scores* alone recover the latent overlap.

This sharpens the observation in the archive using the same named-condition discipline as the [full weight histogram obstruction](https://github.com/eliottcassidy2000/each-problem/commit/99269acfd3201c4f956f182743391b18e227999f), the [growing-deck information capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/c0acc145654d9624c92bc448b81b453499d67123), and the [fixed-vs-hidden representative Markov distinction](https://github.com/eliottcassidy2000/each-problem/commit/55087c263eae7d34ce5b6ef687d522a51c549f76). It is not a claim of independence under non-exchangeable chart selection, or an all-order compression of the full tournament.

Independent review confirmed the group-orbit argument, mutual-information equality and hypergeometric entropy bound.