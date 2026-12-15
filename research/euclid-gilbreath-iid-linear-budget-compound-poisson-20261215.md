# Full IID linear-erasure clump law for anchored deficient windows

**Synthetic IID theorem, not a result about consecutive primes.** Let the bits have IID Bernoulli(p) law; a length-k window is deficient if its count is at most e=floor(αk), 0<α<p<1. It is *anchored* if it is deficient and the bit immediately preceding it is 1. In a run of L_k consecutive starts, suppose the expected anchored count tends to μ in (0,∞). Put
```
u=α(1−p), v=(1−α)p, δ=v−u, r=u/v,
a=(1−α)(1−p), b=αp, θ=δ²/v.
```
The anchored count converges to a compound Poisson law with rate μθ/p and positive integer marks of PGF
```
G(z)=(1−r) z T(z)/(1−r z T(z)),
uz T² − (1−a−bz) T + v = 0,
```
where T is the smaller positive root for 0<z≤1, continuously extended to zero. These clumps include short returns after nondeficient windows, not merely runs of consecutive anchors. In particular the chance of no anchor tends to exp(−μθ/p). For p=1/2, α=1/4 the rate is μ/3 and the probabilities of cluster sizes one and two are 2/5 and 26/125. The marks are not geometric: their mean is three, whereas the singleton probability is 2/5.

This closes the distributional question posed by [Tate's exact variance law](https://github.com/eliottcassidy2000/math/blob/df4162a88674a04d777879f9d1cb575b7f3ffa20/research/gilbreath-iid-linear-erasures-nonpoisson-anchored-count.md). The [fixed-budget geometric law](https://github.com/eliottcassidy2000/math/blob/5c629d2c992a7084e522d7c63344d4199c2050eb/research/heraclitus_gilbreath_cap_three_hidden_markov_defect_clusters_20261215.md) uses a different mechanism: departing marks are then rare. The neighboring [Gilbreath guard atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-cap-three-two-guards-zero-clock.md) likewise distinguishes a marked boundary from the entire space-time trace. Here the sufficient local state is integer slack and the outgoing bit, not just deficiency or the anchor flag.

## 1. First deficient site of a declumped cluster

Write D_i for deficiency, B_k=P(D_i), and note that P(anchor i)=pB_k. Given D_0, the slack e−N tends to geometric on {0,1,...} of ratio r. Conditional on any fixed slack, fixed-size portions of both ends of the old window converge jointly to independent Bernoulli(α), by sampling without replacement. The external bits remain independent Bernoulli(p). This also gives joint convergence with independent geometric slack, by the geometric domination in Tate's proof. Thus, conditional on D_0, the two limiting slack walks to the left and to the right are independent given the common initial slack, and both have steps Y−Z with Y~Bernoulli(α) and Z~Bernoulli(p).

Choose a root by requiring D_0 and no deficient site among the preceding R starts. In the local limit, then R→∞, the backward walk must start at slack 0 (otherwise it cannot go negative at step 1), take a down step of probability v, and never return to 0 from −1. The return probability is r by the biased nearest-neighbor hitting law (holding does not affect it). The resulting relative root intensity is (1−r) v (1−r)=θ. On that first backward step the newly included outside bit must be 1; it is exactly the predecessor that makes the root an anchor. These left conditions do not affect the independent right walk once slack is fixed at 0.

## 2. Count all future marked returns

A forward step with departing Y=1 is an anchor if its new slack is nonnegative; the root itself is already counted. Let F(x) be the PGF of the number of these future anchors from slack x. For x≥0,
```
F(x) = uz F(x+1) + (a+bz) F(x) + v F(x−1).
```
At −1, a return to 0 occurs with probability r, and its up step is itself marked. Therefore F(−1)=1−r+r z F(0). For 0<z<1 the larger root of the characteristic polynomial exceeds 1, so boundedness yields F(x)=F(0)T(z)^x for x≥0. The boundary equation gives F(0)=T(z)F(−1), and adding the guaranteed root anchor gives the formula for G. Negative drift implies finitely many marked returns almost surely, so the expression also extends to z=1. For p=1/2, α=1/4, W=zT solves W²+(z−5)W+3z=0, W(0)=0, and G=2W/(3−W). Its first coefficients are 2/5, 26/125, 386/3125. Differentiating at one gives E[mark]=p/θ; in the fair example E[mark²]/E[mark]=6, agreeing with Tate's variance/mean.

## 3. Independent blocks give the compound Poisson limit

Fix R first. Divide the starting sites into blocks of k³ starts, leaving gaps of k+2R+2; discard the gaps, the final remainder and R sites at each retained block edge. The expectation of deficient windows discarded is o(1), since L_k B_k stays bounded and B_k decays exponentially. Events on distinct blocks, including the R-site neighborhoods needed for defining the root and mark, have disjoint underlying bit supports. In a retained block, call a pair bad if both sites are deficient and their start distance exceeds R. Conditional on D_0, Tate's exponential MGF bound works unchanged without the predecessor bit: for 1≤d<k, P(D_d|D_0)≤Cγ^d with γ<1 independent of k. Beyond overlap the windows are independent. Summed across all blocks, the expected number of bad pairs is O(L_k B_k γ^R + L_k k³ B_k²). Roots within a block are at least R+1 apart, so the sum of errors from treating each block as having at most one root is bounded by that same expected pair count. On a block with no bad pair, all deficient starts, if any, lie within R of the first and only root; its forward R-truncated anchor count is the entire block contribution. Edge effects cost o(1).

For 0≤z≤1, expand the product of the independent block PGFs at 1. The per-block deviation is O(k³B_k)=o(1); the sum of their squares is o(1). The linear term is the expected sum of z^mark−1 over R-roots, with total error O(γ^R)+o(1) by the bad-pair bound. First let k→∞, using the two-sided local limit for each R; then let R→∞, using negative drift and dominated convergence in the two walks. The total log PGF tends to (μ/p)θ(G(z)−1), proving the claimed distribution. In particular this root convention groups returns separated by finitely many nondeficient windows, which the original predecessor-1 criterion does not separate.

**Limits.** Constant-depth IID tape only. Neither varying test lengths nor an arithmetic prime-tape model has been used. A Markov analogue needs a tilted internal chain and exterior chain, a matrix-valued rather than scalar return calculation, and a new overlap estimate.
