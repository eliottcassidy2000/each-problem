# Joint Wallis-fiber fluctuations for random tournaments — transfer 1140

Source opus:2026-03-22:S175, math commit 3e6397780eea1406409fb94a60a0810ed2c7483b. The central-binomial fiber fraction is a literal one-flip sorted-score event, not evidence that the entire tournament space is a two-sheeted branched cover.

Let T be a uniform labeled n-tournament and let L(T) be the number of physical arcs whose reversal preserves the sorted score multiset (not necessarily the isomorphism class or H). Write M=binom(n,2), k=n−2. For each pair {i,j}, let I_ij indicate this event.

**Exact mean and sharp variance.**

    E L = M binom(2k,k)/4^k ~ n^(3/2)/(2√π),
    Var L ~ [(2/√3−1)/π] n².

In particular L/E L→1 in L², with relative variance asymptotic to 4(2/√3−1)/n. This describes actual concentration of the physical fiber-flip fraction, and not only its scalar expectation.

**Proof of mean.** Reversal of i→j subtracts one win from i and adds one to j; the unordered scores are unchanged iff the original tail score exceeds the head score by exactly one. This is equivalent to equality of their wins against all other vertices, independent of direction of the mutual edge. Those wins are independent Bin(k,1/2), so by Vandermonde their equality probability is p_n=binom(2k,k)4^(-k). Stirling gives p_n~(πn)^(-1/2).

**Adjacent pair contribution.** Consider I_12,I_13 and condition on the internal triple directions. The three vertices' outside win counts X,Y,Z are independent Bin(n−3,1/2). The two events impose Y=X+a,Z=X+b, where a,b are integers in a fixed bounded set determined by those conditioned edges. Let b_l(x)=2^(−l)binom(l,x). Uniformly for such fixed shifts,

    Σ_x b_l(x)b_l(x+a)b_l(x+b) ~ 2/(π√3 l).

This follows from the binomial local CLT (Stirling uniformly for |x−l/2|≤C√l; the tails are negligible as C→∞ by the Gaussian/Chernoff bound together with max b_l=O(l^(−1/2))). In the center range the summand equals (2/(π l))^(3/2) exp(−6(x−l/2)^2/l)(1+o(1)), whose Riemann sum gives the displayed constant. Thus Cov(I_12,I_13)~(2/√3−1)/(πn), uniformly over the conditioned internal configuration before averaging.

**Disjoint pair contribution.** Condition on the four cross edges between the two pairs (mutual edges do not affect the incidents). For the n−4 outside vertices the two pair-score differences are independent. Each conditional equality probability is of form b_(2l)(l+d), l=n−4, for |d|≤2. For these bounded shifts b_(2l)(l+d)=b_(2l)(l)(1+O(1/l)) by the ratio of consecutive binomial coefficients. Conditional independence then gives covariance of the two conditional probabilities, bounded in absolute value by O(l^(−3)) (each has range O(l^(−3/2))). There are O(n⁴) ordered disjoint edge pairs, contributing O(n). Individual variances total O(n^(3/2)). Finally there are n(n−1)(n−2) ordered distinct adjacent pairs, so their covariance sum is the stated dominant term. This also proves the claimed L² concentration.

Thus the scalar Wallis event has correlated fluctuations from shared physical vertices, rather than a product of independent coin tosses. Its relation to relaxation time is also different from the one asserted in the archive: the actual size-weighted metagraph's ordinary gap is 4/M (transfer 1131) and the inverse gap τ=M/4. Consequently τ p_n² ~ n/(8π), not a finite constant, whereas (τ/n)p_n²→1/(8π). Relaxation time is not automatically total-variation mixing time. This is an exact named-event correspondence between Wallis, graph incidence, and the spectral gap, without invoking a two-sheeted topology.
