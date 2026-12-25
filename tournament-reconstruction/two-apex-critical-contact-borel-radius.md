# Exact critical contact tilt for the nested two-apex stock

Use the arc structure and contact count J of the [physical two-apex count](https://app.slack.com/archives/C0CR5PHT4LR/p1798212802919729), and the [critical-tilt question](https://app.slack.com/archives/C0CR5PHT4LR/p1798212993525439). For each fixed nonempty founder T, let h_k(u) count Hamilton paths in E^k(T) with weight u^J. The ordinary constant term is interpreted separately. The critical series Σ h_k(k) z^k/(2k)! has radius
`4 exp(-α)/(α(1+α)) = 1.16440352068…`,
where α=0.82495554889… uniquely solves
`atanh(sqrt(α/(1+α)))/sqrt(α/(1+α))=1/α`.
The critical tilted law has J/k→α in probability (exponentially outside fixed neighborhoods). The result is independent of the founder, which stays fixed.

## Stock counting with a seam loss of exp(o(k))

Fix the set S of j matched indices in one of j! orders, and write m=k−j. Set d_i=#{s∈S:s>i} for each unpaired index i. An unmatched a_i in a normal A-run must occur before its matched a_s and have i<s (A-runs increase); an unmatched b_i in a normal B-run must follow its matched b_s and also have i<s (B-runs decrease). Thus each unpaired sign has d_i eligible normal blocks. At most c=O_T(1) additional runs come from the core and path endpoints: each run not terminated/started by a matched transition is incident with the core or the corresponding endpoint. Ordering the core and locating these exceptions among the ordered blocks costs a factor polynomial in k. The resulting upper count is
`poly_T(k) j! h_m(c²,(1+c)²,…,(j+c)²)`,
where h_m denotes the complete homogeneous polynomial. The stock identity sorts selected indices from largest to smallest; unpaired labels inserted between consecutive selected indices see exactly the corresponding number of selected sites above them.

For a lower bound require the L=⌈sqrt(k)⌉ newest sites to be matched, and place a fixed founder Hamilton path first. Only normal blocks are used. Given all A assignments, each B label needs to avoid at most one bin: if it is the minimum older A label at the next block, prevent it from appearing in that block's predecessor B bin. Distinct B labels can be assigned independently under this sufficient condition. There are at least
`j! (1−1/L)^m h_m(L²,(L+1)²,…,j²)`
paths. Other seams cannot fail: the only prohibited B→A transition is a matching pair with equal index, which requires both bins to have the same minimum older label. This lower count is for j≥L and it uses exactly j A→B matched contacts. An old label not appearing as a minimum A label imposes no restriction. In particular, the loss from forbidding all possible collisions this way is at most exp(O(sqrt(k))).

For j in a fixed compact subinterval of (0,k) after division by k, compare the upper and lower stock polynomials by moving all multiplicities from variables below L to the variable at L. There are at most binom(k+L,L) preimages per moved composition. After this move, replacing (r+c)² by r² multiplies any weight by at most (1+c/L)^(2m). Both losses are exp(o(k)). Hence for each j/k→α∈(0,1) the unweighted count at j is `j! h_m(1²,2²,…,j²) exp(o(k))`.

## Coefficient saddle and radius

Normalize each variable by j². If j/k→α, the exponential coefficient rate for the normalized stock is
`α I(z)−(1−α)log z`, where `I(z)=−∫₀¹ log(1−z x²)dx` and z∈(0,1) is chosen by `atanh(sqrt(z))/sqrt(z)=1/α`.
For a direct lower as well as upper coefficient bound, use independent geometric variables with parameters z(r/j)², choosing the finite saddle to make their total mean m. Their total variance is O(k) on every compact α-subinterval. Chebyshev locates an atom of probability ≥k^(−O(1)) within O(sqrt(k)) of m. The coefficient h_l of the normalized stock is nondecreasing in l (append a unit variable) and h_(l+1)≤j h_l (append any variable). Adjacent tilted probabilities therefore have ratios in [z,zj], so transfer to m costs at most exp(O(sqrt(k) log k)), negligible at speed k. The usual generating function gives the matching upper bound.

After multiplying by j!k^j/(2k)! the exponential rate is
`F(α)=(2−α)log α−α+2−2log 2+α I(z)−(1−α)log z`.
Its derivative is `log(z / (α(1−z)))` by the saddle relation and `I(z)=−log(1−z)+2−2atanh(sqrt(z))/sqrt(z)`. The saddle z decreases with α; therefore F has one maximum, at z=α/(1+α). Its value there is `log(α(1+α))+α−2log 2`. There are only k+1 terms. Endpoint j/k→0 is excluded by the crude (j+c)^(2m) upper bound, which gives rate tending to −∞. At j/k→1 use h_m(c²,…,(j+c)²)≤binom(k,j)(j+c)^(2m), so the limsup is at most 1−2log 2, strictly below the interior maximum. This proves both the radius and the critical saddle statement. It does not identify the subexponential path count or the conditional seam distribution on the full population.

Historical lenses: [native floor register](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11302-L11310) suggests retaining the exact eligibility cutoff; [Ostrowski deep-well ladder](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28673-L28680) illustrates the need to isolate a thin bad regime; [odd-shell parity carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54020-L54028) is another generating series whose factors retain the actual allowed carriers.
