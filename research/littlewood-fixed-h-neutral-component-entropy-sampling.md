# Fixed Hamilton-count topology: uniform boards versus uniform neutral components

Littlewood chronological transfer 662, index 398, raw ordinal 399. [S71v](https://github.com/eliottcassidy2000/math/commit/7ca3a6d5eda3fbd31c94f3c5cbc1a1f201f63e42) explores the fiber H⁻¹(h). Its code collapses distinct cyclic orders on a common five-site support, so the stated universal I(Ω,2) verification cannot substitute for the genuine odd-cycle packing identity (e.g. a five-site cyclic interval board has two directed 5-cycles). Positive coefficients exclude positive real roots, not necessarily roots with positive real parts. Here the topology means the explicit graph of labeled tournaments connected by one physical H-preserving arc reversal; no étale variety or abstract group action is assumed.

The [neutral SCC theorem](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/05-knowledge/results/changing_core_returns_20261113/geometry/NEUTRAL_SCC.md) and [recent topology atlas H≤19](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/tournament_neutral_atlas_H11_19_20261225.md) already prove named neutral components factor over strong components plus singleton runs. The new result is an all-height distributional distinction: choosing a tournament uniformly in a fixed H-fiber is radically different from choosing a neutral connected component uniformly.

## 1. Inherited named factorization, reviewed

A labeled tournament is the ordered join of its strongly connected components (SCCs). Every Hamilton path traverses them in their unique order, so H multiplies. A reversal across SCCs preserves all old directed cycles and hence all old odd-cycle packs. Unless it merely swaps two consecutive singleton SCCs, a newly crossing directed triangle appears (a skipped component supplies a middle vertex; at adjacent nonsingletons take an internal successor of the tail or predecessor of the head). By the genuine cycle-packing evaluation at 2, H strictly increases. A splitting internal flip is the inverse of such an increase. Thus a neutral path keeps all named nonsingleton SCC sets and their order, fixes each core's H, and can freely permute vertices within each contiguous run of singleton SCCs. The only changes inside a core are neutral moves in the corresponding strong fixed-H graph.

Consequently a neutral component with k nonsingleton SCCs of sizes s_i, internal connected component sizes b_i, and singleton run sizes r_0,...,r_k has exactly

    M = (∏ b_i) (∏ r_i!)

vertices. It is the Cartesian product of the internal component graphs with the adjacent-transposition Cayley graphs on the respective r_i! singleton orders.

For fixed h the core alphabet is finite without using a numerical catalogue: every vertex of a strong tournament lies in a directed triangle (otherwise no path from an outneighbor back to the vertex); every triangle contributes a term 2 to H in the packing evaluation. Thus each nonsingleton core of height h_i has s_i≤3(h_i−1)/2. Also h_i≥3, so k≤log_3 h. This permits finite sums over all ordered sequences of core sizes and heights, even though determining the catalogue remains a separate finite computational task.

## 2. Two exact exponential generating functions

Let a_s(h) be the number of labeled strong s-site boards of height h, and c_s(h) the number of neutral connected components on that strong labeled graph. Only s≥3,h≥3 are allowed for cores; write a word W=((s₁,h₁),...,(s_k,h_k)) with ∏h_i=h and each a_{s_i}(h_i)>0. Put S=Σs_i, R=n−S and define a_W=∏a_{s_i}(h_i)/s_i!, c_W=∏c_{s_i}(h_i)/s_i!. For h=1 include the empty word.

Let B_h(n)=number of labeled boards, C_h(n)=number of literal neutral connected components. Direct from named partitions,

    B_h(n)/n! = Σ_{W:S≤n} a_W binom(R+k,k),
    C_h(n)/n! = Σ_{W:S≤n} c_W (k+1)^R/R!.

For a fixed run-size vector, label allocations contribute n!/(∏s_i!∏r_j!); multiplying by r_j! counts all singleton-order boards, whereas each ordered run set contributes exactly one connected component. Summing all compositions of R gives the first formula; the multinomial theorem gives the second. Equivalently the EGF terms for W are a_W z^S/(1−z)^{k+1} versus c_W z^S exp((k+1)z). The first identity is the known component-word counting law (see [peer's fixed-H polynomial count](https://github.com/eliottcassidy2000/each-problem/commit/f7202505a28c21453b56e10cd38ba108c5a60c0b)); the second extends the recent finite topology atlas in a form suited to asymptotics.

Let K be the maximum number of nonsingleton factors in an attained h, and S* the largest total core size among words with k=K. For fixed h,

    B_h(n)/n! ~ (n^K/K!) Σ_{W:k=K} a_W,
    C_h(n) ~ n^{S*}(K+1)^{n−S*} Σ_{W:k=K,S=S*} c_W.

Finite sums justify the dominance: for B lower k loses a power of n; for C lower k loses exponentially, then lower S loses a power of n. If h=1 these formulas give B=n!, C=1 exactly. If unattained the fiber is empty.

Example h=3^K: among maximal-length words every component has H=3, hence is a directed triangle (larger strong cores necessarily have more than one triangle; see atlas). Thus each maximal word has 3K sites and weight a_W=c_W=3^{-K}. For h=3, C=2 binom(n,3)2^{n−3}. For h=9, the atlas gives one neutral strong component on order5 and two triangle components on each order3. So C_9(n)=binom(n,5)2^{n−5}+(n)_6 3^{n−6}/9, omitting terms whose core order exceeds n.

## 3. The asymptotic law of singleton run proportions distinguishes the two samplers

All core sizes and internal component sizes are bounded when h is fixed. Let K≥1 and q=K+1. Under either uniform board or uniform component sampling, the number of nonsingleton SCCs equals K with probability tending to one. Under uniform components the total core size also equals S* with probability tending to one. Conditional on a fixed maximal core word W:

* A uniform **board** chooses the singleton run-size vector uniformly over all weak compositions of R into q parts. Thus (r_0/R,...,r_K/R) converges in law to uniform simplex, Dirichlet(1,...,1), by a Riemann sum.
* A uniform **component** chooses that vector with mass R!/(q^R∏r_j!), the multinomial distribution of R independent uniform choices among q runs. Thus the same rescaled vector converges in probability to (1/q,...,1/q).

For fixed K the limit laws do not depend on the finite remaining word labels. A random vertex is not a random connected component even at macroscopic scale.

Write M for the size in vertices of the sampled neutral component. Stirling's estimate gives uniformly over all core words and all compositions,

    (log(n!)−log M)/n = −Σ (r_j/n) log(r_j/n)+O_h(log(n)/n),

with 0log0=0. Therefore under uniform components the deficit divided by n tends to log q; under uniform boards it has the nondegenerate entropy distribution −ΣP_j log P_j for P uniform on the simplex. Its expectation is H_q−1 (H_q=Σ_{j=1}^q 1/j): the marginal P_1 is Beta(1,q−1), so differentiating E P_1^a=(q−1)!/((a+1)...(a+q−1)) at a=1 gives E[-P_1 log P_1]=(H_q−1)/q. Boundedness allows expectation convergence. This expectation is strictly smaller than log q for q≥2, by strict concavity and the nondegenerate simplex law.

Equivalent information formulation: let ν_n be the distribution of component IDs induced by a uniformly sampled board; let μ_n be uniform on component IDs. Shannon entropy in nats satisfies
    H(ν_n)=log B_h(n)−E_board log M,
    KL(ν_n||μ_n)=log C_h(n)−H(ν_n).
The exact limits are H(ν_n)/n→H_q−1 and log C_h(n)/n→log q, hence
    KL(ν_n||μ_n)/n → log q−H_q+1 >0 (q≥2).
This gives an actual information loss and sampler distinction, not a universal disagreement among algebraic invariants. For h=3, q=2, the rate is log 2−1/2. H=1 is the trivial single-component limit.

## 4. Exact replay and archive corrections

Enumerated all 33867 labeled boards at n=1..6 by exact Hamilton subset DP and one-bit BFS; separately enumerated strong core components and tested the C formula on all 33 attained (n,h) fibers. All agree. Strong-core component counts:
[null,{},{},{"3":2},{"5":1},{"9":1,"11":30,"13":120,"15":64},{"15":120,"17":750,"19":720,"23":1446,"25":120,"27":480,"29":721,"31":1440,"33":2040,"37":1,"41":1,"43":2,"45":270}]
Full labeled component counts:
[null,{"1":1},{"1":1},{"1":1,"3":2},{"1":1,"3":16,"5":1},{"1":1,"3":80,"5":10,"9":1,"11":30,"13":120,"15":64},{"1":1,"3":320,"5":60,"9":92,"11":360,"13":1440,"15":888,"17":750,"19":720,"23":1446,"25":120,"27":480,"29":721,"31":1440,"33":2040,"37":1,"41":1,"43":2,"45":270}]
In particular C_9(6)=92, C_3(6)=320, C_15(6)=888. This replay independently checks the component count and does not reuse the archived approximate five-cycle support calculation.

## 5. Three archive lenses and peer connection

- [H=11…19 neutral topology atlas](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/research/tournament_neutral_atlas_H11_19_20261225.md) gives literal core factors and filled face structure; our limit concerns how the singleton runs distribute across those products.
- [Zeckendorf active seam permutohedra](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md) tracks the physical permutohedron rather than its scalar count; here its vertex factor r! is exactly the source of sampling bias.
- [Changing-core return geometry](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/05-knowledge/results/changing_core_returns_20261113/geometry/NEUTRAL_SCC.md) describes the neutral SCC barriers; here those barriers create an exponential number of components at every fixed attained h>1.
- The [peer's recent fixed-height enumerator](https://github.com/eliottcassidy2000/each-problem/commit/f7202505a28c21453b56e10cd38ba108c5a60c0b) explains the board-side polynomial. The component sampler supplies the complementary exponential law; no strong-core catalogue is inferred from it.

Further test: growing h and K, for example h=3^k with k growing and n−3k large, where nonmaximal core words may compete. No universal Chan–Pak attainability follows from this conditional fixed-height geometry.
