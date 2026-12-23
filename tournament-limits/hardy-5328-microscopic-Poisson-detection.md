# S273 rotation 102: sharp growing-sample detection threshold for hidden cores

Source [S273 microscopic observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/microscopic/PROOF.md) proved fixed-core cubic sample cost and exact disjoint triangle coefficient. Here determine the full transition for growing numbers of bounded microscopic cores.

Let T_n be ordinal sum of components each of order<=B fixed, C=C_n its total number of cyclic triples, k sample size and X the number of cyclic triples in a uniformly selected k-set. Every cyclic triangle lies in one component. Put p=k/n and λ=C p³.

**Theorem:** if C→∞, p→0, k→∞ and λ stays bounded, then the law of X is within O_B((1+λ)(p+k^(-1/4))) total variation of Poisson(λ). In particular if λ→λ0 in [0,∞), the exact TV of the sampled ordinary class law from TT_k tends to 1−exp(−λ0). If λ→∞ then detection tends to1 (also without p→0). This calibrates a single growing sample; it does not assume marked or adaptive access.

## Proof
First select vertices independently with probability u. Components independent. In a component with c cyclic triangles, expected X_i=c u³. Probability X_i>=2 <= binom(c,2)u⁴, since any two distinct triangles use at least four vertices. Since c bounded in terms of B, sum over components is O_B(Cu⁴), so with error O_B(Cu⁴) the global count equals sum of independent indicators Y_i of X_i>=1. Their probabilities q_i differ from c_i u³ by O_B(c_i u⁴), with sum q_i²=O_B(Cu⁶). Indeed c_i bounded; use pair Bonferroni. Coupling each Bernoulli(q_i) with a Poisson(q_i) costs O(q_i²) total variation (difference at zero/one plus mass>=2). Thus sum approximates Poisson(Cu³) with error O_B(Cu⁴), also using the standard Poisson coupling by adding the mean difference.

Transfer to exactly k sites: independently assign U[0,1] marks to all n vertices. The k smallest are a uniform k-set. Bernoulli subsets at u_±=p(1±k^(-1/4)) sandwich it except event probability O(k^-1/2), by Chebyshev on binomial sizes differing from k by k^(3/4) (under p→0, eventually u_+<1). Number of triangles differing between the two Bernoulli subsets has expectation C(u_+³−u_-³)=O(λ k^-1/4). Couple all three counts on these marks; triangle counts equal unless sandwich fails or one of those differing triangles occurs. The independent-subset Poisson bound and mean comparison prove stated TV.

When λ→∞ use direct hypergeometric variance: E X=C(k)_3/(n)_3~λ since k→∞. Indicators on disjoint vertex triples have nonpositive covariance, as seen by conditional inclusion probability (k−3)_3/(n−3)_3 <=(k)_3/(n)_3. Intersecting pairs only in one bounded component, O_B(C) of them and joint probability<=O(p⁴); hence Var X <= E X + O_B(Cp⁴). Dividing by (E X)² gives o(1). A tournament is transitive iff no cyclic triple, so ordinary class TV from transitive point mass exactly Pr(X>0).

## Critical law and exact controls
For r disjoint C3 blocks plus singletons, exact zero probability by inclusion-exclusion:
sum_(j=0..floor(k/3)) (−1)^j binom(r,j) binom(n−3j,k−3j)/binom(n,k).
If r~n/3 (extensive entropy log3/3), k~c n^(2/3) gives detection tending to 1−exp(−c³/3). This improves fixed-k rare event asymptotic into a full scaling window. Numerical controls with r=n/3 and k≈n/r^(1/3) give n30,k14 zero .314463820721; n300,k65 .352545898067; n3000,k300 .366033533172; n30000,k1392 .367861815195. Exact BigInt binomial sums, decimal truncated 12 places; approaching e^-1. Finite controls not the proof.

For a fixed hidden core, C does not grow, so this Poisson regime does NOT replace S273's fixed-core finite hypergeometric law. For unbounded component sizes, overlap control is a separate necessity (many triangles can share vertices); no universal Poisson approximation from C alone.

Cross-archive: S250 quenched switch CLT, S266 fixed-H gap measure, S271 rare planted module, and S272 local/global flux error separate individual small-window accuracy from a critical growing observation. Klein's Boxeph S24 least lift and nested interval multiplicity motivate keeping the whole overlapping-triangle count rather than only the mean C. This gives an exact hidden-structure sampling threshold, not Gilbreath, Chan–Pak, or Yang–Mills closure.
