# S235: two-path deficit and orthogonal partition bound for tournament resolutions

Status: proved, independent finite checks through order five. Inherits [Session235 PB2–PB4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session235_arc_pair_models_20261109/theory/PROOFS.md). Source priority correction to [S234 transfer](https://github.com/eliottcassidy2000/each-problem/commit/e689354497ac934dcb1bb3e34e0b12a824dce608): the binary sink construction itself was already proved in [THM-5071(4a)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5071-weighted-cycle-formula-for-digraph-path-totals-and-one-reciprocal-pair-exclusions.md), KPS S18. The sharp grammar pole and explicit resolution polynomial in S234 are deductions/extensions, not a novelty claim for universal semicomplete counts.

## Named completion subcubes

Let O be an oriented graph, M its missing unordered pairs, L its semicomplete lift, q=H(O), h=H(L), g=h−q. Each of the g new named paths P specifies a nonempty set S_P⊆M and one direction σ_P(e) for each e∈S_P. Its compatible completions form a nonempty coordinate subcube C_P of {±1}^M. For each tournament T,

H(T)=q+Σ_P 1[C_P contains T].

The family is counted with multiplicities because different paths can have identical subcubes. Rédei's oddness theorem for tournaments implies every point's coverage multiplicity is congruent to 1−q mod 2. In particular g≥0 is even by Berge's theorem (inverse lift and decoding). This uses the actual directed constraints, not merely the unsigned marginal P_O(z) in PB2.

## 1. Complete characterization of the first positive deficit g=2

If q is odd, the two indicators must agree at every completion. Thus C_P=C_Q, equivalently the two paths use exactly the same nonempty missing-pair set S and exactly the same directions on it. The signed subcube product is twice one term and the unsigned response polynomial is q+2∏_{e∈S}z_e. All resolved tournament counts are q or q+2; their latter fraction is 2^(−|S|).

If q is even, exactly one of the two paths survives in every tournament. The subcubes partition the full cube. Both have measure at most 1/2 and their measures sum to one. Both have measure 1/2, hence each fixes exactly one bit. Disjointness forces the same bit e with opposite values. The unsigned response is q+2z_e and ALL completed tournament counts equal q+1.

Thus for every oriented graph whose semicomplete deficit is exactly two, select one e∈S in the odd case, or the forced e in the even case. Keep e missing; orient every other missing pair on S in its prescribed direction in the odd case, and all inactive pairs arbitrarily. Call the resulting oriented graph O'. It has exactly one missing pair and still exactly q paths: old paths survive and both extra paths require e. Its lift has exactly h paths: no path outside original L can appear, and both extras survive. This preserves the literal old and extra path sets, not just the two counts. It also preserves their vertex labels.

Consequently every attainable joint pair (h,h−2), at every order, has a same-order one-reciprocal-pair representative on the lift side. The [all-order one-reciprocal exclusions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5071-weighted-cycle-formula-for-digraph-path-totals-and-one-reciprocal-pair-exclusions.md) then forbid (h,q)=(4,2),(7,5). These are joint-fibre consequences; they do not assert that every other pair is feasible. In the q=0,h=2 case S234's H2 core is a doubled pair, as expected.

## 2. Exact orthogonality bound whenever the new paths partition the completion cube

For even q, coverage is at least one at every point. Consequently Σ_P 2^(−|S_P|)≥1. In particular if every new path touches at least r missing pairs, g≥2^r. Equality in the measure inequality holds iff the subcubes partition the cube. In the depth-bound equality g=2^r, all subcubes have codimension r and partition.

In the partition case let X_e independent fair signs be the completion and Y its unique surviving extra path. Put z_e(P)=E[X_e|Y=P]. Conditional uniformity within the coordinate cube C_P gives z_e(P)=σ_P(e) for e∈S_P and zero otherwise. In weighted L² on the g labels with weights 2^(−|S_P|),

E z_e(Y)=0,
E z_e(Y)z_f(Y)=E X_e X_f=0 (e≠f).

The second equality uses conditional independence of the two coordinates on each subcube, including when one is deterministic. Furthermore ||z_e||²=P(e∈S_Y)>0 exactly when the pair is active in some extra path. The active-pair vectors are mutually orthogonal in the dimension g−1 centered subspace. Therefore there are at most g−1 active reciprocal pairs, regardless of count q or vertex order. Resolve every inactive pair arbitrarily; all path sets and h,q are preserved, yielding a lift with at most g−1 doubled pairs. For general abstract subcube partitions the bound is sharp: a full depth-r binary decision tree with a distinct coordinate at each internal vertex has 2^r leaves and 2^r−1 active coordinates. This example establishes abstract sharpness, not realizability by Hamilton paths.

## 3. A maximal-support parity check beyond the partition regime

Regard each completion bit as x_e∈F₂. Every subcube indicator is a multiaffine product of x_e or 1+x_e. Its top-degree monomial is ∏_{e∈S_P}x_e, coefficient one. The sum of all new-path indicators is constant mod 2. For an inclusion-maximal nonempty support S occurring among new paths, the coefficient of ∏_{e∈S}x_e is exactly the number of paths with support S mod2. Thus each such maximal support occurs an even number of times. This works even when coverage exceeds one, but does NOT imply even multiplicity of arbitrary nonmaximal supports or of every signed pattern separately.

## 4. Exact finite check

Enumerate all 59,809 labelled semicomplete boards on 1–5 vertices (three options per unordered pair). For each vertex permutation test adjacency and record the two bit masks of missing-pair support and prescribed reverse directions. There are 961 boards with g=2: 414 with odd q (all q=1,h=3), 547 with even q (283 with q=0,h=2; 264 with q=4,h=6). The two named pattern laws hold in every case; all 961 compress. At these orders the maximal support size in the odd case is one, but the proof allows larger shared S. Exactly 709 boards satisfy q even and Σ_P 2^(−|S_P|)=1; every active-pair count is ≤g−1. Example order 4 with pair states on lexicographic pairs (01,02,03,12,13,23) = (reverse,reverse,both,both,forward,forward) has four extra paths, whose common reciprocal support consists of 03,12 with all four sign assignments. It attains depth r=2 and g=4, not the abstract upper bound of three active pairs.

Replay pseudocode: for n=1..5 iterate t in {0,1,2}^binom(n,2) representing forward/reverse/both. For permutation p, discard if any adjacent pair's fixed direction disagrees. Otherwise accumulate mask U of both-pairs and mask V⊆U of traversals opposite the forward direction. If U=empty increment q; else append (U,V). For g=2 test identical masks in odd case and singleton identical U/different V in even case. For q even with Σ 2^(−|U|)=1 (exact dyadic), test popcount(OR U)≤g−1.

## 5. Three fresh roots and peer connection

* [Goldbach additive basis normal forms S494](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59241-L59251): its representation hypergraph distinguishes arity from coverage. Here each new Hamilton path is a literal certificate with arity |S_P| and dyadic mass.
* [Erdős 592 tree-grid ladder S1](https://github.com/eliottcassidy2000/math/commit/574f839fc173fc7a7baaaa608e0a544d5c4ba88e): represents witnesses by named coordinate interactions, not merely their pattern totals. The present cube partition is an exact finite conditional-independence certificate, not an ordinal Ramsey transfer.
* [Lipschitz margin converter S79](https://github.com/eliottcassidy2000/math/commit/49703d9fcdcb5f704629c5937ddaf73bb0035fa5): separates positive measure from the actual live witness. Here parity turns the measure lower bound into a partition precisely at equality, explaining why the rank bound requires the equality regime.
* [Peer Abel's all-direction covariance](https://github.com/eliottcassidy2000/each-problem/commit/897182082a3b574c053f7cd62dba1abd34bcc26c): exact covariance follows from keeping named coordinates before aggregating. Here conditional expectations of completion signs produce an orthogonal family. This is an exact small-deficit compression, not a general Chan–Pak proof. Next question: if the coverage is odd but not one, can higher moments bound active conflicting coordinates in terms of g under physical Hamilton-path constraints?
