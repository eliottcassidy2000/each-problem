# Bradley–Terry temperature: completely monotone Hamilton mean, and failure of scalar skill dispersion

Transfer 636, raw373, [Kind-Pasteur March 15 S116d3](https://github.com/eliottcassidy2000/math/commit/41dd912bbc5ca89bd1e380ce7f2886c8f090002a). The archive is right that logit(p)=2 artanh(2p−1), but the Bernoulli Fisher–Rao metric is not constant in that coordinate: with φ=artanh(2p−1), dp/dφ=2p(1−p), so ds²=4p(1−p)dφ²=sech²φ dφ² and d_FR(p,q)=2|arcsin√p−arcsin√q|. The ordinary log odds distance is unbounded; the intrinsic Bernoulli distance has diameter π. With the usual continuous stable half-plane convention, the stable unit disk maps to the left half-plane by the appropriate signed Tustin transform, not to an unstable system. A transitive majority tournament does not establish unanimous voter rankings. We treat the archive's statistical tournament model as a specified distribution, not a claim about calibration of real games or medicine.

## 1. All-order radial temperature theorem

For fixed real scores s_i and scale t≥0, orient every unordered pair independently with p(i→j)=exp(ts_i)/(exp(ts_i)+exp(ts_j)). Write F_s(t)=E H(T). For any directed cycle C with edges (i,j),
```
Pr(C is present) = ∏_(i,j) [exp(t(s_i−s_j)/2)/(2 cosh(t(s_i−s_j)/2))]
                 = ∏_(i,j) [1/(2 cosh(t(s_i−s_j)/2))].
```
The signed numerator telescopes exactly, and either orientation of an undirected cycle has the same probability. Use the odd-cycle packing Hamilton identity of [Grinberg–Stanley, Rédei–Berge symmetric function](https://arxiv.org/abs/2307.05569): actual directed cycle occurrences, disjoint on vertices, weight 2 per nontrivial odd cycle, not collapsed supports. Since edges on disjoint cycles are independent, the expectation is
```
F_s(t)=Σ_𝒫 4^{|𝒫|} 2^{−e(𝒫)} ∏_{ij∈E(𝒫)} sech(t(s_i−s_j)/2),
```
where 𝒫 ranges over all packs of vertex-disjoint undirected simple odd cycles of lengths ≥3 in the complete graph, including the empty pack. A cycle is counted up to cyclic rotation and reversal, with actual edge set. This accounts for the two orientations and the coefficient 2 in the path theorem.

Every summand is monotone under simultaneous expansion of all |s_i−s_j| (or all adjacent sorted gaps). Thus F_s(t) decreases with t; for n≥3 and nonconstant s it is strictly decreasing for t>0, since some triangle has a nonzero gap. The global maximum is attained exactly at equal scores, with F_s(0)=n!/2^{n−1}. For score groups of equal value with sizes m_j, the limit as t→∞ is ∏ m_j!/2^{m_j−1}: arcs between groups become deterministic in score order, whereas within a tie group remain fair. In particular large total spread alone is not enough to guarantee F≈1.

This monotonicity holds separately for every expected packing coefficient, by keeping a fugacity y per cycle in the same nonnegative formula. It is not stochastic monotonicity of the entire distribution of H.

## 2. Complete monotonicity, not merely first derivative

With u=t², use the [hyperbolic cosine product DLMF 4.36.2](https://dlmf.nist.gov/4.36.E2):
```
sech(√u a/2)= ∏_{k≥0}(1+u a²/(π²(2k+1)²))^{-1}.
```
Each factor is the Laplace transform of an exponential with mean c=a²/(π²(2k+1)²), or the zero variable when a=0. The sum of these means is finite, so the product is a Laplace transform of an actual almost surely finite nonnegative sum. For a cycle pack, sum independent such variables over its edges and k. The formula in §1 is a finite positive mixture of their Laplace transforms; normalizing by F_s(0) makes this a probability mixture. Thus (-1)^r d^r/du^r F_s(√u)≥0 for all integer r≥0 and u>0, and log F_s(√u) is convex in u (Cauchy–Schwarz on the representing measure). Nonconstant scores and n≥3 give strict signs for r≥1. The empty packing is an atom at zero; additional zero-weight atoms arise only for cycles contained within equal-score groups. This is an exact temperature regularity law, with no claim about a particular sampled tournament.

Small scale gives an independent simple normalization:
```
F_s(t)/F_s(0)=1−[(n−2)/(4(n−1))]·||s−mean(s)||² t²+O_s(t⁴), n≥2.
```
Average the path probability over a uniform permutation σ. Divide by 2^{−(n−1)} to get exp(t(s_start−s_end)/2) ∏ sech(t(s_i−s_j)/2). The quadratic coefficient is 1/8 times expected squared endpoint difference minus expected sum of squared adjacent differences. Write centered scores. A uniformly selected ordered distinct pair has expected squared difference 2||s||²/(n−1); the path has n−1 adjacent pairs. Odd powers vanish by reversal. This verifies the displayed formula independently of the packing identity.

Cold limit for strictly ordered scores s_(1)<…<s_(n), n≥3: set Δ=min_{i≤n−2}(s_(i+2)−s_(i)), m=# minimizing triples. For any cycle, exponent of its product weight as t→∞ is one half its total absolute gap sum, at least its range. Any longer odd cycle has strictly larger range than Δ, and every minimizing triangle must be on three consecutive sorted sites. Disjoint multi-packs pay ≥2Δ. Thus
```
F_s(t)−1 ∼ 4 m exp(−tΔ).
```
The first obstruction to an ordered outcome is the narrowest *three-site* interval, not the smallest pair gap.

## 3. Majorization is not a valid global temperature order

At n=3 the expected count is 1+½∏_{three pairs}sech((s_i−s_j)/2). The log of the nonconstant factor is a symmetric concave sum, so F is Schur-concave (strict up to permutation on a fixed sum). At n≥4 the property genuinely fails.

Use four positive skills (exponentials of scores) A=(1,1,M,M) and B=(1/r,r,M,M), with r>1 and M≥r. Log B majorizes log A by a mean-preserving spread on the two lower entries. For n=4 the only cycle packs are empty and triangles, giving
```
F(A)=1+4 Σ_{i<j<k} a_i a_j a_k/((a_i+a_j)(a_j+a_k)(a_k+a_i)).
```
Write v=r+1/r. As M→∞, the triangle sum for A is 2/M+O(M^{-2}), and for B is (v/2+2/v)/M+O_r(M^{-2}). Since v/2+2/v−2=(v−2)²/(2v)>0, the more spread vector eventually has *more* expected Hamilton paths, contrary to Schur concavity. Exact finite witness r=2,M=50 (multiply every skill by 2 for integers):
```
a=(2,2,100,100): F=3001/2601.
b=(1,4,100,100): F=3980643/3447938.
F(b)−F(a)=6390505/8968086738>0.
```
These expectations also follow by direct sum over path permutations. Append any number of distinct very high scores at mutually large gaps to both vectors, so added vertices become deterministic singleton shores; by continuity this gives the strict counterexample at every n≥4, preserving majorization. Schur convexity fails too because scaling any nonconstant centered vector makes it more majorized and strictly decreases F. The pair-gap expansion condition in §1 is stronger than scalar spread or majorization.

Exact independent replay: 50 rational-skill examples at n=3,…,7, using a_i=1+(((i+1)(k+3)+i²) mod11), i=0,…,n−1,k=0,…,9. Multiply expectations by D=∏_{i<j}(a_i+a_j); enumerate all path permutations independently of all permutations with only odd cycles (fixed points allowed). For the latter multiply 2 per nontrivial cycle and the arc probability numerator/denominator on every nontrivial cycle, then clear by D. The two integer numerators agree in every case, including the separate rational witness above. No sampled-data calibration assumption is used.

## Archive and peer bridges

* [Tournament-attention comparison model](https://github.com/eliottcassidy2000/math/blob/0f4e1a55b618fb65c5d0cf0004e86bdc09c3041d/04-computation/tournament_attention_s91l.py) gives the logistic score difference; our cycle telescoping theorem prices exact residual path ambiguity.
* [Lossless preference system](https://github.com/eliottcassidy2000/math/blob/0f4e1a55b618fb65c5d0cf0004e86bdc09c3041d/04-computation/lossless_system_s116n.py) distinguishes a fitted latent order from observed cycles. Here even the transitive logistic parameter can generate cycles, with an exact expectation law under independent outcomes.
* [Preference aggregation archive](https://github.com/eliottcassidy2000/math/blob/0f4e1a55b618fb65c5d0cf0004e86bdc09c3041d/05-knowledge/results/preference_aggregation_s168.out) uses the Hamilton count as a preference read. The exact non-Schur-concave pair shows why coarse skill variance alone cannot determine that read.
* The peer's [support-collapsed vs actual cycle occurrences](https://github.com/eliottcassidy2000/each-problem/commit/b9e77ea8eb86b40dff85c92d472290e788fb6076) is essential: retaining actual cycle edge sets allows the telescoping product to vary within a common vertex support. Replacing them by a support-only count would give the wrong temperature polynomial.

Next: quantify the same monotonicity for an actual two-endpoint Hamilton observable; its path numerator no longer telescopes completely, so the unmarked cycle-packing proof does not directly extend. Neither expected H nor its complete monotonicity proves a deterministic Hamilton extremal theorem or unrestricted Chan–Pak.
