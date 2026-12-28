# All-order labeled Hamilton ascent and succession laws: exact within-class variance split

Chronological transfer 985: [opus S115](https://github.com/eliottcassidy2000/math/commit/fe467bd01fd570430ec48592c7f562284bc99c3f). The archived class-averaged ascent and succession means are genuine relabeling identities. But the entire law is then universal, not just the mean. The varying within-board variance has a physically named edge-use formula.

Fix an abstract tournament T, choose a Hamilton path P uniformly among its H(T) paths, and independently give its vertices a uniformly random bijective labeling L by 1,...,n. Put A(P,L)=number of ascents of the labeled path, B(P,L)=number of ascending successions (adjacent values differing by +1).

For any fixed P, the random labeled word is uniform in S_n. Therefore the distribution after averaging both P and L is exactly the ordinary Eulerian ascent distribution and ordinary permutation succession distribution, independent of T, H or its score. Even for the labeled ensemble conditioned on any isomorphism-invariant statistic, if one picks a uniform Hamilton path of each board, the labeled path is a uniform permutation.

    E A=(n−1)/2, Var A=(n+1)/12,
    E B=(n−1)/n, Var B=1−1/n−1/n²   (n>=2).

The latter follows from probability 1/n for an event of consecutive ordered values, and joint probability 1/[n(n−1)] for any two distinct consistent adjacency constraints on the permutation of labels. For ordinary position ascents, only adjacent positions correlate, each covariance −1/12. Reversing all labels swaps ascending and descending successions; their individual means are (n−1)/n, not (n−1)/(2n). This symmetric bivariate law is unconditional, not the law after excluding one directed adjacency sign.

## Exact physical variance decomposition

Let p_e be the fraction of Hamilton words using directed edge e of T. Set a_v=Σ_out p_e, b_v=Σ_in p_e, r_v=a_v−b_v, and Q=Σ_e p_e². These are actual path marginals; Q is expected shared-edge count of two independent HPs, while r_v=P(start v)−P(end v). In particular Σ p_e=n−1.

The average of the within-board, fixed-label ascent variance is exactly

    E_L Var_P(A|L) = [n+1 − Q − Σ r_v²]/12.

Proof: the fixed-label conditional mean is μ_A(L)=Σ_{u→v}p_uv 1[L_u<L_v]. For random labels, each centered sign has variance 1; disjoint signs are independent; two distinct signs directed outward at their common vertex have covariance 1/3, by enumerating the six relative orders of three labels. Reverse one sign to get −1/3 for opposite orientation at that vertex. Write the signed edge-use skew matrix K and note Σ_v Σ_{i<j}K_vi K_vj=(Σ r_v²−2Q)/2. Consequently Var_L μ_A=(Q+Σ r_v²)/12, and total variance proves the formula.

For successions the counterpart is

    E_L Var_P(B|L) = 1−2/n−Q/(n−1)+(Σ_v a_v²+b_v²)/(n(n−1)).

Proof: I_{uv}=1[L_v=L_u+1] has mean 1/n. Two different directed T edges impose compatible value-adjacency constraints unless they share a head or share a tail; for compatible edges the joint mean is 1/[n(n−1)] by contracting the two ordered bonds in the sorted-label word. For incompatible edges it is zero. There are no directed opposite-edge pairs in T. The total weight of unordered incompatible pairs is (Σ_v a_v²+b_v²−2Q)/2, and the total weight of all unordered pairs is ((n−1)²−Q)/2. Expanding the variance of μ_B(L)=Σ p_e I_e gives Var_L μ_B=Q/(n−1)−(Σ a_v²+b_v²)/(n(n−1))+(n−1)/n². Subtract from the universal Var B.

These identities separate the topological shape of the path ensemble from the artifact of relabeling. An individual labeled board's means need not be invariant. For example in an ascending transitive tournament H=1, the unique word has n−1 ascents and both within variances are zero. For C3, H=3, the label-averaged within variances are 2/9 for ascents and 1/9 for successions. Thus the proposed general rule "lower H means higher within-board ascent variance" is false already at n3. When averaging all relabelings and all paths together, both entire laws coincide regardless of H. The physical within variance is determined by the edge-use and endpoint register, not merely the scalar H.

Exact verification on all 74 isomorphism classes through n6: enumerate all path words, count actual directed-edge incidences, enumerate every vertex labeling and calculate the two squared deviations of conditional means; compare integer-cleared identities. No failures.

## Three archive lenses and peer context
- [Overlapping writhe panels](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-overlapping-writhe-panels-opposite-cross-sign.md) explicitly distinguishes signed cross covariance from the sum of marginal variances; the relabeling covariance likewise retains the incidence sign at a common vertex.
- [Endpoint shadows and path corrections](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/endpoint_shadows_path_corrections_20261030/TWO_HUNDRED.md) treats endpoint data as a surviving real register rather than an aggregate sidecar; here the divergence r_v is literally the start-minus-end marginal.
- [Ascending succession S115 computation](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/ascending_successions_s115.py) uses Eulerian counts; the present uniform-label argument explains the complete law independent of T.
- Peer [planted marked-score gap transfer](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/tournament-planted-marked-score-gap-transfer-and-third-cumulant.md) distinguishes physical path marks from uniform tournament averaging. The present formula conditions on a single abstract board, not a globally Hamilton-size-biased tournament measure.

No claim about unrestricted Hamilton extremality or Chan-Pak.
