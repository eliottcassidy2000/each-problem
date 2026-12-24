# S284 transfer: biased newborn fracture and an infinite-horizon coupling

**Proved for labelled sequential random extensions under independent biased arcs.** Source [S284 signature-run grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/extension/PROOF.md) gives the fair single-batch binomial law and its Poisson threshold. We extend to bias, give a complete literal multi-time joint law for the initially homogeneous pairs, and couple the actual infinite core-rank process with exponentially small failure probability. No uniform-isomorphism-class distribution or proof of Chan–Pak.

Start with any fixed tournament on n labelled vertices, core rank b and m=n-b old homogeneous edges forming its canonical disjoint path forest F. Add new vertices successively, every new cross arc independent with probability p in (0,1) that the newborn beats the earlier vertex. Orientations already present never change. Put a=max(p,1-p), q=p^2+(1-p)^2. Let Y_k be the number of original homogeneous pairs still homogeneous after k births. Let R_k be the actual core rank of the n+k vertex tournament.

## 1. Dependent geometric clocks, with an exact joint law

Once a pair is nonhomogeneous it cannot become homogeneous later: any old separator remains. For each original homogeneous edge i, let L_i be the first positive birth at which it dies (its endpoint signature bits differ). Then Pr(L_i>k)=q^k: each clock is geometric with mean 1/(1-q). Edges with disjoint endpoints have independent complete clocks (they depend on disjoint independent incoming bits), but neighboring edges need not.

For an arbitrary subset S of original forest edges, decompose S into its connected nonempty edge runs of lengths ell_j. Exact joint survival at a common time k is
    Pr(S all survive k) = product_j [p^(ell_j+1)+(1-p)^(ell_j+1)]^k.
Indeed all bits along a connected run must agree at every birth; disjoint run vertex sets have independent bits. This gives the full finite pgf
    E z^Y_k = sum_{S subset F} (z-1)^|S| product_j [p^(ell_j+1)+(1-p)^(ell_j+1)]^k,
an actual weighted run expansion, not independent dimer weights. For different requested survival depths, at each birth keep only the named edges whose required depth has not expired and apply the same run formula, multiplying over independent birth rows. Thus every finite multi-time probability is exact.

In particular for r_2=p^3+(1-p)^3 and A the number of adjacent unordered pairs of forest edges,
    E Y_k=m q^k,
    Var Y_k=m q^k(1-q^k)+2A(r_2^k-q^(2k)).
The extra local covariance is positive for p!=1/2, since r_2-q^2=p(1-p)(1-2p)^2>0. At p=1/2 each run factor 2^(-ell_j k) yields full independent geometric clocks, recovering the source's binomial marginal. Bias breaks the XOR independence but retains the named path-run structure.

## 2. Uniform control of every future new pair

At the t-th birth, for any earlier vertex u all n+t-2 exterior comparisons must agree for {u,newborn} to be homogeneous. Conditional on the entire existing graph, each comparison constrains an independent Bernoulli(p) bit and has probability at most a. Thus conditional expected new homogeneous-pair births is <=(n+t-1)a^(n+t-2). Each pair that ever exists and is not original is either born homogeneous and later dies, or born nonhomogeneous and can never become homogeneous. Therefore the probability of even ONE newly homogeneous pair at any future time, not merely one selected horizon, is at most

    epsilon_n(p) = a^(n-1)[ n/(1-a) + a/(1-a)^2 ].

With probability at least 1-min(1,epsilon_n), simultaneously for ALL k>=0,
    R_k=n+k-Y_k.
This is a pathwise coupling in the actual labelled birth process. For p=1/2 the bound is exactly (n+1)2^(2-n). The old forest survival model is thus an exponentially accurate entire-future process model, not just a marginal at logarithmic depth.

Let L=max_i L_i (zero when m=0). First pair-free time T_first and permanent pair-free time T_perm are finite almost surely; L<=T_first<=T_perm. The birth count has finite expected sum, and each birth's later lifetime G has geometric mean 1/(1-q), conditionally on the graph when it is born. We have T_perm=max(L, all birth times t plus their lifetimes G), so
    E(T_perm-L) <= sum_{t>=1}(t+1/(1-q))(n+t-1)a^(n+t-2).
This converges and is O_p(n a^n) for fixed p (notation O_p here means constant depending on parameter p, not stochastic order). It also bounds expected first-hit delay. In the fair case the exact upper bound is (4n+6)2^(2-n), by summing t, t^2 with weights 2^-t. This gives actual mean-clock recovery as well as probability recovery. For p=1/2,
    Pr(L<=k)=(1-2^-k)^m,
    E L=sum_{j=1}^m (-1)^(j+1) binom(m,j)/(1-2^-j)
from tail summation; the actual first and permanent times differ in expectation from that formula by at most the exponentially small bound above.

## 3. Biased Poisson extremes and the discrete fracture onset

Even with p varying in (0,1) with n, suppose m=m_n->infty and the chosen integers k=k_n satisfy m q^k->lambda in (0,infty). Then Y_k -> Poisson(lambda). For each fixed factorial moment of order r, disjoint ordered edge tuples contribute (m^r+O_r(m^(r-1))) q^(kr) -> lambda^r. For tuples with c connected runs, number O_r(m^c), each run ell has probability [p^(ell+1)+(1-p)^(ell+1)]^k. Ordinary monotonicity of finite-dimensional power norms implies this <=(q^k)^((ell+1)/2) for every ell>=1, including when p varies. Thus if any run has length>=2 the total probability is bounded by (q^k)^(c+1/2), making their total contribution O_r(m^-1/2). All factorial moments converge to those of the Poisson law, which is moment determinate. No independence approximation for adjacent edges was used. If epsilon_n(p_n)->0, the same Poisson limit holds for n+k-R_k and Pr(actual child pair-free)->exp(-lambda).

For fixed p, take any sequence k with m q^k->lambda. For every integer j (fixed, possibly negative), Pr(L<=k+j)->exp(-lambda q^j), a lattice version of the Gumbel extreme-value clock. The joint finite-dimensional process at offsets j has the standard Poisson thinning law: each survivor count decays by independent geometric clocks with survival q in the limit. To prove joint convergence directly, divide lifetimes exceeding the earliest threshold among the finite observation windows into consecutive disjoint bins. For distinct nonadjacent edge tuples bin events are independent, with probability differences q^u-q^v. For tuples containing adjacent edges the preceding bound at the earliest threshold gives total O_r(m^-1/2) for every mixed factorial moment, since all selected edges must survive the earliest threshold. Thus bin counts tend to independent Poisson variables with means the limiting differences of m q^u. Their cumulative sums give the desired joint counts. This also handles varying p when threshold sequences have specified limiting tail means; fixed integer offsets may degenerate if q_n->1. With epsilon_n->0 the coupling transfers these results to the actual core-rank trajectory and its first/permanent pair-free clock.

This theorem does not describe the remaining pair-free tournament's internal geometry, and does not turn high-probability growth into an isomorphism census. Nor do we claim weak correlation if p is so extreme that epsilon_n fails to tend to zero.

## Replay

For transitive parents of n=2,...,5, k=1,...,3, p=1/3,1/2,3/4, enumerate all nk signature bits, weighting each with exact integer numerator a0^number_of_ones*(b0-a0)^number_of_zeroes and denominator b0^(nk) for p=a0/b0. Sum probability of every selected subset of old adjacent edges surviving. 116,580 literal signature tables in 36 systems; all 270 marked inclusion probabilities agree with the run formula. The proof uses the exact independent row law and path overlap, not fitted distributions.

Three historical lenses:
- [Signed HP skeleton and reversal pairs](https://github.com/eliottcassidy2000/math/commit/43fc93060744978157d656d0fddb2dc17af5e6e1): orientation-specific edge pairing can change when the observation changes; our forest run formula avoids treating arbitrary pairs as independent. The signed permanent is not a probabilistic clock.
- [One-tail mouth retention](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54122-L54142): a named finite incumbent structure can survive a far addition; we quantify all subsequent births rather than one tail.
- [Windowed overlap cluster obstruction](https://github.com/eliottcassidy2000/math/commit/3cac2e27d8546e3addabc0e8f34caf834cf30562): local overlapping pairs are the precise residual when independent marginal formulas fail. Here the power-norm bound prices overlaps and restores the limiting law, without transferring an LRC assertion.

The peer's [exact shared phase covariance](https://github.com/eliottcassidy2000/each-problem/commit/beac3922578a736c617df8701ef76b9c7b063594) likewise requires marked sharing. Compare our [S283 arc-flip Gaussian clock](https://github.com/eliottcassidy2000/each-problem/commit/bdc8f3adbde5d7623ac889753ca82e143e2b06cc): insertion is monotone and has only adjacent dependence; sparse edits can create pairs and disjoint pair clocks share cross arcs. Next seek an actual structural crossover when a_n tends to one so fast that the new-pair birth tariff ceases to be small. No Hamilton coverage theorem follows.
