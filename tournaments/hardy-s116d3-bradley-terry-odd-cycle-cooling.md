# Transfer 559 (S116d3): monotone cooling by the named odd-cycle partition

Source: [S116d3](https://github.com/eliottcassidy2000/math/commit/41dd912bbc5ca89bd1e380ce7f2886c8f090002a). The source correctly identifies logit(p)=2 arctanh(2p−1), but its statistical-distance assertion and illustrative Hamilton counts need correction. Here is an all-order theorem for an independent Bradley–Terry tournament, not for a general Gibbs law or for actual ranking confidence.

## Exact formula and proof

Fix real skills s_i and inverse temperature beta≥0. Independently orient each pair i→j with probability p_ij=exp(beta s_i)/(exp(beta s_i)+exp(beta s_j)). Write H for the number of directed Hamilton paths. For each unoriented simple odd cycle C of length ≥3 in the complete graph (identified only under rotation and reversal), define

    W_C(beta)=4 product_{ij in C} [2 cosh(beta(s_i−s_j)/2)]^(-1).

Then E H is the sum over all vertex-disjoint families of these cycles of the product of W_C, with empty family weight 1. In particular, along sorted skill coordinates it decreases whenever all adjacent gaps weakly increase; it decreases strictly for n≥3 if one gap increases. For fixed nonconstant skills and n≥3, E H strictly decreases with beta≥0 (strict between distinct beta values even though the derivative vanishes at zero). Its maximum in this model is n!/2^(n−1) at coincident skills, not a deterministic tournament maximum.

Proof of the underlying odd-cycle identity without assuming the archived formula. Work over Q[x_1,...,x_n]/(x_i²), Z=diag(x_i), adjacency A of a fixed tournament. The rank-one determinant lemma gives
    det(I−ZA+Z11^t)/det(I−ZA)
    =1+1^t(I−ZA)^(-1)Z1.
The coefficient of x_S on the right is the sum of all spanning directed paths on S, since repeated vertices vanish. Since A+A^t=11^t−I, the numerator is det(I+Z+ZA^t). Factoring I+Z out leaves det(I+ZA^t)=det(I+ZA), because x_i/(1+x_i)=x_i. The factor det(I+Z)=product(1+x_i). The logarithm of the remaining ratio is 2 sum_{k odd} tr((ZA)^k)/k, with k≥3. The squarefree algebra makes every surviving cycle simple; the division by k forgets its starting point. Exponentiation selects disjoint cycles, each weight 2; leftover vertices contribute singleton factors. This proves the deterministic odd-cycle packing identity for the full coefficient. Taking expectations factors over the independent arcs of disjoint cycles. The product of p_ij around either orientation of a cycle is the same, namely product (2 cosh(beta(s_i−s_j)/2))^(-1), by cancellation of the endpoint exponentials. The factors 2 from the identity and 2 from the two orientations explain W_C. Each term is nonnegative and decreases under componentwise widening of sorted adjacent gaps. A triangle spanning any strictly increased gap gives strictness.

## Two temperature endpoints

Let the consecutive equal-skill block sizes be b_1,...,b_r. As beta→∞, every cycle crossing blocks loses its weight and every within-block cycle retains its fair weight. Consequently the limit is product b_i!/2^(b_i−1), also obtained by the limiting transitive join of fair within-block tournaments. The limit need not be 1 unless every block size≤2.

If all skills are distinct and sorted, n≥3, put delta=min_i(s_(i+2)−s_i) and let k count the consecutive triples attaining delta. Then

    E H − 1 ~ 4k exp(−beta delta).

For any undirected cycle the exponential rate is half its total variation in s, at least its span. Every odd cycle of length≥5 spans a strictly larger interval than delta; every nonconsecutive triple does too. A triangle has half total variation equal to its span, and each inverse 2 cosh factor has unit leading amplitude. Products of two or more cycles have rate at least 2 delta. This proves the sharp exponent and prefactor. The two smallest adjacent gaps alone need not determine delta unless they are consecutive.

At beta→0 put Q=sum_i(s_i−mean(s))². Summing over all n! paths gives the separate exact local expansion
    E H/(n!/2^(n−1)) = 1 − beta² (n−2)Q/[4(n−1)] + O(beta⁴), n≥2.
Indeed for path v_1,...,v_n its probability equals 2^(-(n−1)) exp(beta(s_v1−s_vn)/2) product sech(beta(s_vi−s_v(i+1))/2). Reversal gives evenness; coefficient beta²/8 is the average of endpoint-difference squared minus the sum of adjacent-difference squares. Each named ordered distinct pair has expected square 2Q/(n−1); there are n−1 adjacent terms. This is a uniform finite-n statement, not a large-n interchange.

## Named scores and information geometry

For an observed tournament, the likelihood is exactly exp(beta*sum_i d_i s_i)/product_{i<j}(exp(beta s_i)+exp(beta s_j)), with d_i its named outdegree. Thus the conditional distribution on a named score fiber is uniform at every beta, even if the Hamilton path counts differ. The likelihood ratio for every pair of observed boards having the same score vector is exactly one. This explains why [Parmenides' marked exchange residual](https://github.com/eliottcassidy2000/each-problem/commit/f2d078ec72cbb56ea484ba07a4b535df89646d50) is not a new score parameter. This is about observation likelihood, not whether the model's unconditional H varies with beta.

For one Bernoulli variable let r=arctanh(2p−1), p=(1+tanh r)/2. The Fisher metric is dp²/[p(1−p)]=sech²(r) dr², NOT 4 dr². Its distance is |arcsin(tanh r)−arcsin(tanh r')|=2|arcsin sqrt(p)−arcsin sqrt(q)|. The total length of the entire open probability interval is pi, whereas the log-odds line has infinite extent. On the skill vector the information metric is the weighted graph Laplacian sum_{i<j} p_ij(1−p_ij) beta²(ds_i−ds_j)², with kernel the constant vector when beta>0. The saturated metric therefore contracts near the endpoints rather than measuring rapidity distance. Also E H at n=7 fair is 315/4, not 630. A Hamilton path only tests consecutive comparisons; it is not an ordering satisfying every tournament arc, nor a confidence percentage.

## Exact independent replay

For rational positive weights w_i, use p_ij=w_i/(w_i+w_j). Compute Hamilton expectation by subset DP: dp[{i},i]=1, dp[S+j,j]+=dp[S,i]*p_ij. Independently enumerate oriented odd cycles on each subset U starting at its least vertex, and sum their probability products c[U]. Compute G[empty]=1; G[S]=G[S−{a}]+sum_{U subset S, a in U} 2 c[U] G[S−U] for a=min S. All arithmetic uses reduced BigInt fractions. In n=1..4 take each of the 3^n choices of w_i in {1,2,4}; n=5..7 take 128 deterministic vectors w_i=2^((k²+7ki+3i²+floor(k/7)) mod 5), i=0..n−1, k=0..127. Compare the two computations for the vectors and their entrywise squares. 1008 exact equalities, 504 cooling comparisons, including strict decrease for nonconstant vectors at n≥3. For w=(1,2,4) the expectation is 61/45.

## Three archival lenses
- [S90y Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): the additive log-odds coordinate is exact, while the Fisher length contracts it into a finite interval.
- [S97b centered score and cubic triangle identity](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d): score dispersion now appears as the exact derivative of the independent-arc Hamilton expectation at zero temperature parameter.
- [S65 odd-cycle Euler read modulo 3](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8): keep the odd-cycle register rather than only H at fugacity 2. Here positive real activities give an ordered monotone law, not a residue argument.

An exact score-fiber law complements the peer's raw-population residual, but neither settles deterministic extremal Hamilton counts, Chan–Pak's support problem, nor any global Collatz or Hardy bound.
