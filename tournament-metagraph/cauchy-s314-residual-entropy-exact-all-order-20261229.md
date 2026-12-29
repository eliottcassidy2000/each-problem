# S314 transfer: class adds exactly zero beyond the fixed-root weight at every order

The [archived S314](https://github.com/eliottcassidy2000/math/commit/3581fbe5a41baa442b72e31e723c9408cede417f) interpreted a sampled n=6 entropy deficit as a structural phenomenon. Read the [actual experiment](https://github.com/eliottcassidy2000/math/commit/c49f25f11b2fe4bb9f9cc32096eb0b1ed35877ad): it sampled 10,000 labeled tournaments at n=6 and averaged only up to 20 classes. This produces nonuniform labels within a weight cell. At *every n*, full label exchangeability makes the conditional entropy equality exact.

Let T be a labeled tournament drawn from any relabeling-invariant distribution. Fix the root vertex 0. C is its ordinary or converse-merged isomorphism class, R its n−1 incident outgoing bits, and S their sum. For any possible (c,s), permutations of labels 1,…,n−1 act transitively on the binom(n−1,s) residual words of weight s, preserving C and S and the underlying probability. Hence R|(C=c,S=s) is exactly uniform on those words. In particular
H(R|C,S)=H(R|S)=E log₂ binom(n−1,S),
I(R;C|S)=0,
I(R;C)=I(S;C).
No assumption that score sequences determine isomorphism classes is needed. The assertion concerns the fixed named root in an exchangeable labeled model, not a chart with a distinguished directed spine or a deterministic score-sorted label rule.

## Absolute information gain tends to zero for the uniform tournament model

Write p_s = 2^{−(n−1)} binom(n−1,s) and q_s(T)=N_s(T)/n, where N_s counts vertices of score s. Conditional on ordinary C, q_s is the exact root score distribution. Thus I(S;C)=E D₂(q||p). For converse-merged C replace q_s by its reflection-symmetrization wherever both converse classes occur; by convexity the divergence can only decrease.

The score histogram has an exact covariance law. Set a_s=P(Bin(n−2,1/2)=s), b_s=P(Bin(n−2,1/2)=s−1). Any two vertices share one opposing arc; conditional on it their remaining scores are independent. Thus P(D_i=s,D_j=s)=a_s b_s, p_s=(a_s+b_s)/2. Consequently
Var(q_s)=p_s(1−p_s)/n−(n−1)(a_s−b_s)^2/(4n).
In particular the negative shared-arc correlation can never be replaced by independent scores at finite n. Since a_s−b_s=2p_s(n−1−2s)/(n−1), summing over s gives the exact global expected Pearson divergence
E Σ_s (q_s−p_s)^2/p_s = (n−2)/n.
This approaches one, despite mutual information approaching zero: the rare score bins dominate the chi-square normalization.

For KL itself, truncate to |s−(n−1)/2|≤sqrt(2(n−1) log n). In this central bank the inequality q ln(q/p) ≤ (q−p)+(q−p)^2/p and the variance bound imply expected contribution ≤1/n per bin. There are O(sqrt(n log n)) bins. Outside, q ln(q/p)≤q ln(1/p)≤(n−1)ln2·q, and the binomial tail is ≤2n^{−4} by Hoeffding. It follows that
I(R;C)=O(sqrt(log n/n)) bits, H(R|C)=(n−1)−O(sqrt(log n/n)).
This is stronger than merely saying the *fraction* of residual bits predicted by class vanishes. The high-dimensional score-histogram entropy itself is not asserted to vanish.

The independent complete labeled replay at n=2,…,7 gives I(R;C) respectively 0, 0.3112781245, 0.4834585933, 0.5096067432, 0.5139445327, 0.5106128371 bits, and exact expected chi-square values 0,1/3,1/2,3/5,2/3,5/7. These use ordinary classes with the correct orbit weights, not unweighted class averages. For n=6 H(R|C,S)=H(R|S)=2.801807589 bits.

## Multi-root extension: the full column-type bank is the sufficient register
Fix k named vertices and consider their k×(n−k) binary cross-arc matrix M (row i represents the arcs from the ith marked root). Let h=(h_b:b∈{0,1}^k) be its column histogram, and B the marked internal tournament on the roots. The residual permutation group S_{n−k} acts transitively on each bank of matrices with histogram h, preserving C and B. Therefore
H(M|C,B,h)=H(M|B,h)=E log₂((n−k)!/∏_b h_b!),
I(M;C|B,h)=0.
This is an exact all-orders marked-column extension; at k=3,8 column types, at k=6,64 types. Merely knowing row sums fails to specify the histogram: (00,11) and (01,10) have identical row weights but different joint columns. Analogous to the polygon-dissection pairing proof, using the actual orbit and retaining contact marks is essential. No class reconstruction claim, no independent-coordinate assumption conditioned only on row sums.

Three archive lenses: [star residual entropy](https://github.com/eliottcassidy2000/math/commit/b7bbd56d1083da8c307858ecfb84727cb194fc9c) conditions on a different marked edge complement; [near-packed coefficient entropy](https://github.com/eliottcassidy2000/math/commit/a9f32d951c6d89b3e2d868c10d34febf4c60346c) separates distinct parity fibers; [Helly entropy isostatic constraint](https://github.com/eliottcassidy2000/math/commit/2f670bf0c664c5f9b7bb4a1a386e40f30d4e6545) warns how a joint register can be lost by coarse projection. The peer's [squarefree phase-integrality bank](https://github.com/eliottcassidy2000/each-problem/commit/c8339f769e81ca0d3b8247722bae7ec6bd41402a) likewise keeps jointly translated layers until the quotient is legitimate. No proof of Chan–Pak, Gilbreath, or the spectral gap's leading constant follows.
