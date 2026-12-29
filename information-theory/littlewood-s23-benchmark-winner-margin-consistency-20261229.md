# S23: exact consistency law for benchmark winner margins

Historical source [Opus S23](https://github.com/eliottcassidy2000/math/commit/bba3b4e582717d6d76768376fcddd87bcb56ddbb). Twenty-one screenshots (11 real, 10 synthetic). Report states overall winners WebP 15, JPEG XL 5, TIC 1, PNG 0; pairwise TIC wins PNG 20, WebP 0, JPEG XL 1. Under one common sample and strict pairwise and overall winners, these cannot all be true: a strict overall TIC win necessarily beats WebP. A tied minimum selected by an overall tie-break but not credited as a strict pairwise win could reconcile this, as could differing definitions or samples; raw size table is absent. Do not manufacture a resolution.

## The all-order margin theorem

There are N samples and K>=2 competitors, strict ranks at each sample, reference R. Let w_i be number of samples on which R beats rival i. Let g_R,g_i be number of times each codec is the unique overall winner. Nonnegative integer margins with sum g=N are feasible exactly when

    g_R <= w_i <= N-g_i   for every rival i.

Necessity: all reference wins beat every rival, and all wins by i beat R. Sufficiency: partition the N rows into named winner sets of sizes g. For each rival choose a subset W_i of size w_i containing the R-winner rows and disjoint from i-winner rows; inequalities are precisely feasibility. In every row order the named winner first, then all other rivals outside W_i before R, then R, then the rivals whose W_i includes the row. On a reference-winner row the first group is empty. This constructs strict ranks, realizable by assigning distinct integer sizes.

In the absence of individual rival-winner margins, possible g_R form the full integer interval

    max(0, sum_i w_i - (K-2)N) <= g_R <= min_i w_i.

Indeed g_R is the intersection size of reference-beats-rival sets. Equivalently the union of complement sets has size N-g_R; that union size can range from the largest complement size to the sum of sizes capped at N. For any such union size u, place complement sets consecutively around a cyclic array of u cells, each set length <=u and total length >=u; their union covers it. This proves all intermediate values are attainable.

Exact enumeration of attainable full margin vectors for K=2..4,N=1..4: [{"K":2,"N":1,"states":2,"formula":2},{"K":2,"N":2,"states":3,"formula":3},{"K":2,"N":3,"states":4,"formula":4},{"K":2,"N":4,"states":5,"formula":5},{"K":3,"N":1,"states":5,"formula":5},{"K":3,"N":2,"states":15,"formula":15},{"K":3,"N":3,"states":35,"formula":35},{"K":3,"N":4,"states":70,"formula":70},{"K":4,"N":1,"states":13,"formula":13},{"K":4,"N":2,"states":76,"formula":76},{"K":4,"N":3,"states":295,"formula":295},{"K":4,"N":4,"states":889,"formula":889}]. All agree with the criterion.

## Average ratio is not aggregate storage

If per-object ratio r_i=TIC_i/PNG_i and 20/21 are strict wins, exact unweighted mean .785 (treating rounded figure as exact) says sum r_i=16.485. The losing ratio >=1; its removal leaves average winning ratio <=15.485/20=.77425. But aggregated byte ratio is sum PNG_i*r_i / sum PNG_i, a weighted mean. With an unequal source size on the one losing object it can exceed 1 even though 20/21 objects improve. For example r=(.7 repeated 20 times,2.485), exactly that mean and that strict win count; choose sufficiently large weight on the last object, or sufficiently small weight, to reverse the total verdict. Positive integer sizes realizing the rational example exist by clearing denominators. This is an identifiability contrast, not a reconstruction of the archive's numbers.

Three archive lenses: [physical contact constraints](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886), [named orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). Analogous to the [rooted staircase row-sum witness](https://github.com/eliottcassidy2000/each-problem/commit/9dc77d79cfb63b235ca2968084d23dad56499c60): a scalar marginal need not encode a joint witness, but sometimes exact feasibility is simple.

No universal codec ranking or current app claim.
