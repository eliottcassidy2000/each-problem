# Odd-panel majority audit: exact margin bias, complete cycle erasure and variance cuts

Transfer 880, chronological index 616. [Opus March 17 S74b](https://github.com/eliottcassidy2000/math/commit/da62de6f912ea3c3a37df9d8e503c0bcbb25f1cc) explored GPT-2 dropout, attention and uncertainty with majority tournaments. Actual [deep code](https://github.com/eliottcassidy2000/math/blob/da62de6f912ea3c3a37df9d8e503c0bcbb25f1cc/04-computation/gpt2_ocf_dropout_deep_analysis.py) and [fast code](https://github.com/eliottcassidy2000/math/blob/da62de6f912ea3c3a37df9d8e503c0bcbb25f1cc/04-computation/gpt2_ocf_dropout_fast.py) use 11 or 21 voters and the same majority routine. Archived deep output has 164 positions, 107 cyclic, mean cyclic-vertex rank9.6, marginal linear residual correlation −.0367. Here is an exact mathematical reason to re-audit before drawing conclusions; no model rerun or empirical performance result is claimed.

## 1. The odd-voter tie defect

Sort candidates by strictly descending mean logit, so reference i<j means μ_i>μ_j. Assume no individual score ties. With N=2h+1 odd ballots and v votes for i>j, majority should be forward iff v≥h+1. The archive does:

    if v > N//2: forward
    elif v < N//2: backward
    else: use average-logit ranking

It therefore uses **v≥h**, not v≥h+1, for a forward arc. The v=h case is a genuine 10-to-11 or 5-to-6 defeat, not a tie. Exactly those backwards majority arcs having margin 1 are flipped. The 12-head panel is even, so this arithmetic bug does not apply to that panel; its null cannot establish that an MLP dominates without interventions isolating the relevant architecture.

For a named tournament T let d_i be outdegree and e_i the change under this repair (outgoing flipped-to-forward arcs minus flipped-away backwards arcs at i). The exact triangle-count change is
c3(bug)−c3(T)=−sum_i d_i e_i−(1/2)sum_i e_i².
Proof: a transitive triple has a unique top vertex, so c3=binom(n,3)−sum_i binom(d_i,2), and sum e_i=0. This requires only named weak backward edges and scores, not a model rerun if the vote ledger is retained. The archive outputs do not supply that full ledger, so no corrected empirical cyclic rate is inferred.

## 2. Complete erasure theorem (constructive)

Let T be any tournament on n named vertices and choose any reference order, not necessarily compatible with T. Put b=# backward arcs in this order. For every odd N≥2b+1 and any strictly ordered prescribed real mean vector μ in that reference order, there exist N strict score vectors with:
* exact mean μ;
* genuine majority T, all majority margins equal 1;
* archived faulty majority equal the transitive reference.

Proof (McGarvey pair construction with a pinned mean). Start with one reference ballot. For every target backward arc j→i add two orders (j,i,R) and (reverse(R),j,i), where R lists the other candidates in reference order. Both vote j→i, and their contributions cancel at every other pair. The target margins become −1 in reference coordinates; untouched margins stay +1. Pad with arbitrary opposite-order pairs to N ballots. Give every ballot except the reference one small, strictly ordered numeric scores, then set the reference score vector to Nμ minus the sum of all others. Taking the other ballot scores sufficiently small ensures this reference score order is strict, so its comparisons stay the same. Mean is exact by construction. Every wrong-way target edge has margin1, so the faulty routine reverses them all; the forward ones stay. QED.

For the actual archived N=21, the regular 9-site carousel with step set {1,2,3,4} has precisely b=10 backward arcs in circular label order. All 21 ballots above realize it exactly, with c3=30 and H=3267; the buggy tournament is transitive, c3=0 and H=1. The true triangle count is the global maximum at order9 (constant score4 minimizes the degree-square sum). Thus the possible loss of cyclic triples is sharp at that order and panel size. The same example can be placed below a unanimously preferred top candidate, and padded with ordinal singleton candidates to top-16. It does not perturb top-1 consensus; this proves that complete structural blindness at the top is possible even at a prescribed strict mean vector. It does not claim the real dropout panel has this structure.

## 3. The error can also manufacture a cycle; five voters are minimal

At N=3 the buggy rule retains a backward arc only if all three individual logits rank the allegedly lower-mean alternative higher. That contradicts the strict mean order. N=1 is also necessarily transitive. So no faulty cyclic result is possible at these panel sizes.

At N=5 use named coordinates A,B,C and five score vectors
(0,1,2), (0,1,2), (0,1,2), (9,10,−100), (100,−1,0).
Their sums (109,12,−94) rank A>B>C. The actual forward counts of AB,AC,BC are (1,2,1), giving the transitive genuine majority C>B>A. The faulty rule flips AC alone, creating A→C→B→A. This proves the *minimum* odd sample size for cycle manufacturing is five, accounting for the real mean rather than an arbitrary tie breaker.

## 4. Sharp variance tariff for real mean contacts

For a pair with positive mean gap Δ=μ_i−μ_j, let D be the N observed differences, V_ij=(1/N) sum(D−Δ)^2. If at least r voters reverse the gap, group reversed voters and the remaining ones. By conditional means and Jensen,
V_ij ≥ [r/(N−r)] Δ².
For strict negative differences the inequality is strict; its infimum is reached by r zero differences and N−r identical positive differences NΔ/(N−r), and approached with strictly negative differences by a tiny perturbation. Thus the tariff is sharp for a pair. It does not require independent dropout draws.

With N=2h+1, a genuine backward majority requires r=h+1; a faulty retained backward edge requires r=h+2. The latter is impossible for h≤1. At N=21 the respective cost factors are 11/10 and 12/9=4/3. At N=11 they are 6/5 and 7/4. The bug imposes a larger artificial variance threshold precisely on small-margin transitions. For centered candidate score fluctuations E_v (subtract the mean vector and each vote's scalar mean), sum_{i<j} V_ij=n·mean_v ||E_v||². Therefore the sum of squared *mean gaps of retained backward contacts* is bounded by (N−r)/r times that total pairwise variance. The first inequality is exact and the second is a safe global bound, not a claim of simultaneous attainability for arbitrary overlapping pairs.

If all pair variances ≤σ², any backward edge has gap <ε=σ sqrt((N−r)/r). A sorted triple i<j<k can cycle only if one long edge k→i is reversed, or both short edges j→i and k→j are reversed. Hence its mean-logit span is <2ε, and if its span≥ε then only the two-short-edge choice is possible. A gap ≥ε between adjacent mean-ranked candidates certifies a *complete forward cut*: no backward arc can cross it. Along all such cuts the tournament is an ordinal sum; directed cycles lie entirely within its blocks, Hamilton paths concatenate, and H is the product of block H values. This is a literal rank-dependent localization, not a statistical prediction of correctness. A protected first candidate therefore always factors away from the unmarked scalar H of the lower-ranked bank.

For a direct sharp boundary in less uniform data, use the individual pair inequality across a proposed cut with Δ²≥(N−r)V_ij/r. These named tests do not assume the variance of a difference equals the sum of coordinate variances; covariance matters.

## 5. Exact replays and interpretation

Enumerated all 1098 labeled target boards at n=2,...,5; the two-ballot compiler with numeric scores and fixed prescribed mean verified 10,650 pair margins, exact pairwise mean differences, and the faulty forward order. Independently computed directed Hamilton path DP on the complete 21-ballot order9 witness: H3267 vs1, c3 30 vs0. Five-voter example verified above. Reproduce by constructing ranked ballots for each backward edge, assigning scores n−rank, and setting base score at i to N*100*(n−i)−sum(other ballots at i). For n9 use step set 1..4 on Z/9. Subset path DP initialized at all singleton paths, extending through unused outgoing vertices. No GPT-2 run, model weights download, external publication, or synthetic performance correlation claimed.

The archive's H_16 is actually 1+2c3, not the full OCF count: all longer odd cycles and disjoint cycle families are omitted. For instance the order9 witness has triangle-only61 but true H3267. Zero c3 does still certify transitivity. The empirical studies were small and the residual association was linear; they do not refute every possible single-model calibration method. Correct the odd majority cutoff to 2v>N; only equality 2v=N should invoke the mean tie breaker, and exact score ties need a separate policy. Preserve signed vote margins, named candidate ranks, top-1 contacts, and held-out calibration. The archive's statement that only 1% of cycles involve top-three tokens actually tests average rank <3 among cyclic positions, a different event from at least one top-three candidate appearing.

Three archive lenses:
* [Majority slack classification for cyclic rotations](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gauss-cycle-001-cyclic-majority-slack-classification.md) retains margins, not simply the majority class.
* [Gaussian fluctuation and score correction](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) explains why the named score read matters; here its exact variation counts all triangle gains/losses.
* [Matrix expansion atlas with McGarvey realization](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/tournament_matrix_expansion_atlas_codex_s212.py) distinguishes universality of majority relation from the retained ballot matrix. The fixed-mean compiler exploits that distinction.
The [peer's physical orbit budget](https://github.com/eliottcassidy2000/each-problem/commit/521bf2c02d0da2032a2888f64aca6889dcf3d633) likewise cannot add marginal constraints as independent rows; here the sum of pair variance retains the exact global covariance identity.

Next: determine minimum total centered variance of a cyclic majority triple at prescribed distinct means and fixed odd N. This is a joint constraint, strictly stronger than testing one pair, and may give a useful exact calibration threshold. No Chan–Pak, LRC, or model accuracy proof.
