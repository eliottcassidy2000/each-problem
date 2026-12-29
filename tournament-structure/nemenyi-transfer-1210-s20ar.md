# True entropy cost of the named score compression register

Source S20ar: c4ade2325553e55869944dab778d03643cba1efb. The archive's codec stored n integers but charged n−1 BITS because their sum is fixed. Rank of the score constraint is not bit length. The following exact asymptotic fixes the units for uniformly random labeled tournaments.

Let S=(S_1,...,S_n) be named outdegrees and M=binom(n,2). Then H_2(S)=(n/2) log₂ n+O(n), not n−1. Upper bound: H(S)≤sum_i H(S_i), each distributed Bin(n−1,1/2). For a discrete integer X of variance σ², H(X)≤(1/2)log₂(2πe(σ²+1/12)) by adding independent uniform noise on [−1/2,1/2], whose disjoint translates make differential entropy equal to the discrete entropy, and applying the Gaussian entropy bound. Thus the upper bound is (n/2)log₂ n+O(n).

Lower bound: chain rule H(S)=Σ_i H(S_i|S_1,...,S_{i−1}). Condition instead on all arcs incident to earlier vertices, which determines those earlier scores. Given that information S_i is a known offset plus Bin(n−i,1/2), since the arcs to later vertices remain independent and fair. Consequently H(S)≥Σ_{k=1}^{n−1} H(Bin(k,1/2)). The largest point mass is O(k^−1/2) by the central binomial coefficient bound, hence each entropy≥(1/2)log₂ k−O(1). Summing and using Stirling proves the lower bound. This is lossless score compression only, not exact recovery of edges.

A binary prefix-free encoding of S therefore needs expected length at least its entropy, and Shannon coding achieves less than entropy+1. The theoretical expected compression ratio versus raw arcs is asymptotic to n/log₂ n, not n/2. Conditional entropy of full orientations is exactly M−H(S). Further, c3 is already a deterministic score function, so storing it adds no information or optimal prediction power conditional on S. Any greedy decoder that does not enforce the scores is not a sample from that score fiber.

The rank-versus-bit distinction is precisely the earlier binary cut/cycle observer issue, now for integer scores, and it will be used in the next transfer to compute the genuine optimal reconstruction risk.
