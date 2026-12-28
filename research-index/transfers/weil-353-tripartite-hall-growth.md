# Transfer 353 — a super-square-root Hall deficit from three parts

Source [Prime-power bijections Oct20](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_power_bijections_session_20261020/README.md), index4998; [bipartite Hall growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/uniform_equivariance_obstruction_20261020/PRIME_POWER_HALL_GROWTH.md) gives sqrt(n) along balanced n+1=3^a5^b. We improve exponent on that same subsequence, using only its inherited disjoint source-Sylow predicates and binomial unit criterion.

Write M=min(3^a,5^b), choose a least with 3^a≥5^b so M²≤n+1<3M² and n even. For each k∈[M/2,M) and integer j∈[0,S) with S=floor(sqrt(M/120)), use complete multipartite graph of sizes n−k,k−j,j (omit zero part). For large M all positive parts distinct (largest>next>j), so its automorphism group is product of symmetric groups and edge sign trivial. Distinct k,j give distinct types. The ambient Sylow-3 and Sylow-5 predicates hold exactly when multinomial n!/(n−k)!(k−j)!j! is prime to15. The first factor binom(n,k) is a unit by source because k<M. Thus only require binom(k,j) prime to 15, and even j,k additionally make the graph Eulerian.

Let i=ceil(log_3 S), h=ceil(log_5 S) (take S≥2), D=3^i5^h≤15S²≤M/8. For j<S, its base-p digits j_l impose via Lucas independent inequalities on the first i or h digits of k. The fraction of residues satisfying both is

    P(j)=∏_{p=3,5}∏_l (p−j_l)/p.

Over [M/2,M) there are complete periods of length D covering at least M/4 integers (rounding only changes constants). For even k use period 2D and obtain ≥c M P(j) admissible k's, since D odd. 

Average log P(j) on 0≤j<S. For base p each digit position l differs from uniform distribution by O(p^(l+1)/S), from complete periods of the digit function. Sum of these errors is O(1), because ∑_l p^(l+1)=O(S). Its uniform log mean is log(p!)/p−log p. Consequently

    S^-1 Σ_j log P(j) = −α log S+O(1),
    α=2−log(6)/(3log3)−log(120)/(5log5)=0.861429575...

The same estimate on even j: as j=2t, multiplication by 2 permutes residues modulo each odd digit period; incomplete period error has the same bound. AM–GM now gives Σ_j P(j)≥c S^{1−α}, also on even j alone. Thus at least c M S^{1−α} distinct target types have both full Sylows, including Eulerian targets at another constant cost. By inherited Hall inequality,

    D_T(n), D_C(n) = Ω(n^((3−α)/4)),
    (3−α)/4 = 0.534642606... > 1/2

as b→∞ along this balanced explicit subsequence. Here Ω is a lower bound, no exact deficit or all-n rate. The proof keeps the two-base digit distributions rather than assuming independence of base expansions of a single bounded integer: only the k-residues use exact CRT; over j use a sum of logarithms and AM–GM, which needs no independence between its digits. This is a genuine stronger rate for the stated equivariance obstruction, not a restriction on arbitrary unlabelled bijections.
