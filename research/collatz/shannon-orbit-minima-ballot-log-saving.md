# A ballot factor improves the deterministic Collatz orbit-minimum count

Input: Heraclitus's refinement of Principia row524 in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798684734094589). We independently sharpen the logarithmic factor by using every prefix of the actual orbit, not just the final odd count. Classical probability input: [Addario-Berry–Reed, Ballot theorems for random walks with finite variance, Lemma 3(iii) and Theorem 2](https://arxiv.org/pdf/0802.2491). No probability distribution on Collatz trajectories is assumed.

Define T(a)=a/2 for even a, (3a+1)/2 for odd a, and N_min(M)=#{1≤a≤M: T^k(a)≥a for every k≥0}. Put p=log_3 2, h=h_2(p). Then

**N_min(M) ≪ M^h/(log M)^{3/2}.**

The earlier final-count bound has (log M)^{-1/2}. This proves an additional factor log M, does not change the power h≈0.95, and does not prove that all orbit minima are 1.

Proof. Let n=ceil(log_2(M+1)); for k≤n let j_k be the number of odd departures among the first k parity bits. The elementary upper bound from the affine expansion is
 T^k(a) ≤ (3^{j_k}/2^k)a + (3/2)^{j_k}−1.
Indeed the additive +1/2 from odd updates is maximized by putting all odd updates last; even updates before those do not affect the intercept. Set A=3·2^{(1−p)n}. If a>A is a whole-orbit minimum, then at every k≤n necessarily j_k−pk>−1. Otherwise the slope is ≤1/3 and the intercept ≤(3/2)^{pk}≤2^{(1−p)n}<a/3, contradicting T^k(a)≥a. The at most A small starting values are negligible compared to M^h/(log M)^{3/2}, since 1−p<h.

Every length-n parity word identifies at most one a≤M: the usual parity-vector bijection modulo 2^n follows by induction, since the two lifts a and a+2^k agree for k steps but their states differ by odd 3^{j_k} at step k. It remains to count all binary words with every prefix sum of odds at least pk−1. This is a larger combinatorial set, not a random sample of the orbits.

To count it, use independent Bernoulli-p letters B_i as an auxiliary measure. Let S_k=Σ(B_i−p); the desired words satisfy min_{k≤n}S_k≥−1. For endpoint t=j_n−pn≥−1, each such word has probability p^{j_n}(1−p)^{n−j_n}. Its inverse is 2^{nh} ((1−p)/p)^t.

A centered bounded nondegenerate random walk satisfies P(min_{k≤m} S_k≥−b) ≪ (1+b)/sqrt(m) for b≥0 (ABR Lemma 3(iii)); its point probabilities are O(1/sqrt m) uniformly (ABR Theorem 2, or binomial Stirling here). Split the word into first and last floor(n/3) letters and an independent middle block. The first must stay above −1. Reverse and negate the last block: its partial sums S_{n−k}−S_n must stay above −1−t. These conditions cost O(n^{-1/2}) and O((2+t)n^{-1/2}), respectively (also when the second bound exceeds 1). After fixing both exterior blocks the final endpoint forces one value of the independent middle sum, costing O(n^{-1/2}). Therefore
 P(min S_k≥−1, S_n=t)≪(2+t)n^{-3/2}
uniformly for t≥−1. Summing the inverse-probability weights over the integer j_n with t≥−1 gives a convergent geometric weighted tail because (1−p)/p<1. Hence the count is O(2^{nh} n^{-3/2}), as claimed. This is the entire physical-prefix constraint kept in a single tilted ballot certificate.

**Scope.** The proof applies already to minima through n shortcut steps, not just infinite minima. In particular it can replace the low-visitor upper bound used in the conditional Principia fourfold-arm scarcity argument, if the visitors there are actual orbit minima. It supplies no new lower bound on how many such visitors an escaping orbit must have. The exact 7/4 credit wall is a different threshold (4/7 instead of log_3 2), and cannot be substituted without a corresponding physical slope premise.

Archive mechanisms: [Catalan–Pascal path conditioning](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34976-L34978), [composable first-crossing packets](https://github.com/eliottcassidy2000/math/commit/b5856050379c343303db3e4bea32074ac1c44af8), [branching Gilbreath coboundary](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-depth-five-potential-balanced-branching-components.md). The key is that all prefix constraints cost a ballot factor rather than treating the final endpoint as the only register.
