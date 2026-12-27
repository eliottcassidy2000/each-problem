# FormalRank: sharp batch freedom and balanced Bradley–Terry inversion threshold (archive pass 888)

Source [Opus March 17 S91h](https://github.com/eliottcassidy2000/math/commit/976210d2c9a433a49a494f59291ad67765a502fb). The implementation adds atanh of each batch's empirical coupling, clips to ±0.9999, and later sorts vertices. The formal law is additive in the chosen rapidities, but the rapidities themselves are not additive in raw win counts. This session isolates both the exact batching ambiguity and the first failure even with batching repaired.

## 1. Sharp batch envelope and an entire tournament in identical data

Write C=atanh(9999/10000)=log(19999)/2. For any one comparison pair with fixed aggregate integer wins W>=1 and losses L>=1, split the counts into arbitrary nonempty batches. The archived accumulated rapidity has exact possible extrema

-C(L-1) <= theta <= C(W-1).

Proof: a batch (w,l) contributes at most C(w-1_{l>0}). If l=0 this is obvious, if w=0 it is exactly the pure-loss value -C, if w=1 and l>=1 the contribution is nonpositive, and if w>=2 the clipping bound C suffices. Sum and note that at least one batch contains a loss. Equality is attained by separating every win into its own batch and bundling all losses into one; reverse for the minimum. Pure win/loss pairs with count b>0 instead have magnitudes between C and bC, both attained.

For every n and every labeled tournament T on n vertices, prescribe the **identical observed win totals W=L=2 on each pair**. Encode an arbitrary arc i->j by two pure singleton i-wins and one pure double j-win. Its reverse uses two singleton j-wins and one pure double i-win. Every pair has exactly three batches, every vertex comparison-batch degree is 3(n-1), and all raw wins and losses, total observations, and opponent sets are identical. Yet the pairwise rapidity is precisely ±C according to T, and the resulting vertex score is C times the signed tournament score. Hence every possible orientation of the batch evidence, every Hamilton count of that orientation, and every strict transitive vertex ranking can be manufactured on exactly the same aggregate table. This is not a realization theorem for Hamilton counts at fixed physical raw comparisons: the orientations are artifacts of grouping.

For any t>=2 one can use W=L=t and t single wins versus one t-loss batch for the chosen orientation, retaining the same t+1 batch count per pair. On a transitive target the top vertex then has reported confidence

tanh((t-1) C (n-1)/sqrt((t+1)(n-1))),

which tends to 1 as t->infinity, despite all aggregate win rates being exactly 1/2 and the genuine balanced maximum likelihood fit having tied abilities. The "confidence" cannot be calibrated by raw counts alone.

The source's own 7-3 then 6-4 example has total rapidity log(7/3*6/4)/2 = log(7/2)/2; pooling gives log(13/7)/2. These are unequal. The difference is not floating roundoff. More generally if f(w,l) is required to be antisymmetric and additive under every merge of raw count batches, then on N² it is necessarily c(w-l), by decomposing into unit wins and losses. Thus a nonlinear log-odds score cannot be both batch-additive in that sense and batch-invariant. A batch-invariant nonlinear streaming repair instead stores cumulative pair counts and updates the vertex score by f(new counts)-f(old counts); for example f=log((W+alpha)/(L+alpha))/2 with alpha>0 fixed. This takes one pair update per batch and sorting O(n log n); it is not an exact Bradley–Terry estimator.

## 2. Sharp balanced tournament threshold, after merging each pair

Assume every unordered pair is played exactly t times, with 1<=w_ij<=t-1, so no clipping or separation. Let W_i=sum_j w_ij and R_i=product_j w_ij/(t-w_ij). The merged FormalRank order is the order of R_i. The true Bradley–Terry maximum likelihood order is the order of W_i, including ties: on the centred ability space there is a unique finite maximum (complete schedule and both directions observed give strict concavity and coercivity). Its score equations are W_i=t sum_{j!=i} sigma(beta_i-beta_j). Subtract two equations. Every common-opponent term has the sign of beta_i-beta_j and the direct term is strictly signed, so W_i-W_j has exactly that sign.

For t<=4, the discrete log odds on w=1,...,t-1 are proportional to 2w-t; so the rankings agree identically for every n. For t>=5 the first number of vertices admitting a **strict** opposite pair ordering is exactly:

| t | Minimum n | Wins A over B | (A wins vs c, B wins vs c) for remaining vertices | W_A-W_B | R_A/R_B |
|---|---:|---:|---|---:|---|
| 5 | 12 | 1 | (1,2) (3,2) (1,2) (3,2) (1,2) (3,2) (3,2) (3,2) (3,2) (3,2) | 1 | 129140163/134217728 |
| 6 | 8 | 1 | (1,2) (1,2) (4,2) (3,2) (4,2) (4,2) | 1 | 512/625 |
| 7 | 6 | 1 | (1,2) (4,3) (5,2) (5,2) | 1 | 3125/3888 |
| 8 | 4 | 1 | (5,2) (6,2) | 1 | 45/49 |
| 9 | 4 | 1 | (6,3) (7,2) | 1 | 49/64 |
| 10 | 3 | 7 | (1,4) | 1 | 49/54 |
| >=11 | 3 | explicit formulas below | | 1 | <1 |

Unspecified comparisons among the other vertices may be any admissible counts, since they do not affect the two score differences. At t=8,n=4 the full board in lexicographic edge order (1,1,2,1,3,2) gives wins (4,11,16,17) and odds (1/147,3/5,49/3,15), so its last two names reverse. At n=3,t=10, one witness (w_AB,w_AC,w_BC)=(7,1,4) has W_A-W_B=1 and R_A/R_B=49/54.

For t=2h>=12 use (x,y,z)=(h+1,1,2), giving difference 1 and ratio (h+1)^2/[(h-1)(2h-1)]<1 for h>5. For t=2h+1>=11 use (h+2,1,3), giving difference 1 and ratio (h+2)^2/[3h(h-1)]<1 for h>=5. No two-vertex counterexample can exist since its two rankings are monotone in the one observed pair.

### Exact certificate for the small thresholds

Let q(x)=x/(t-x). For integer d define E_t(d)=min_{x-y=d} q(x)/q(y), over 1<=x,y<t. For k external vertices compute

M_0(0)=1, M_0(d!=0)=infinity;
M_(k+1)(D)=min_d M_k(D-d) E_t(d).

This is an exact Bellman recurrence: preserving the difference in wins and minimizing the positive rational odds ratio is sufficient, since future comparisons are independent and multiply by positive ratios. For each candidate x on the direct pair, test (2x-t+D)>0 and q(x)^2 M_k(D)<1. The first successful k gives n=k+2. Checked t=2..30 up to the first hit (or depth 35 for t<=4), using BigInt numerator/denominator and cross-multiplication; the complete small table is above. Independent brute census t=2..8 on n=3,4 also confirms the threshold; at n=4,t=8 exactly 1,344 of 117,649 fully specified boards exhibit at least one strict reversal. The recurrence covers all other comparisons without their irrelevant exponential enumeration.

## 3. A graph-level condition for when direct evidence is sufficient

Even with exactly consistent latent log-odds b_ij=beta_i-beta_j and no empirical fluctuation, summing these across the neighbors of a weighted undirected schedule yields theta=(1/2)L beta, not beta. On a connected n>=3 weighted graph with nonnegative weights, this preserves **every** strict ordering of every latent beta iff the graph is complete with one common positive edge weight.

To see necessity, for each i,j the linear functional (L_i-L_j)beta must have the sign of beta_i-beta_j whenever the entries are distinct. By continuity and varying signs on either side of the hyperplane beta_i=beta_j it vanishes on that hyperplane, hence L_i-L_j=c_ij(e_i-e_j), c_ij>0. In every third column k the two offdiagonal entries must match, forcing all edge weights equal by symmetry. Connectedness makes the common value positive. Sufficiency is L=w(nI-J). This argument also constructs strict reversal on every nonuniform connected schedule: a pair with different third-column weights gives a nonzero value on beta_i=beta_j, then perturb beta_i-beta_j in the opposite direction. Choosing beta_i=log of positive rational strengths is possible by density, so exact rational pair odds can realize the reversal. The least-squares potential repair solves L beta=div b in the centred space (or componentwise on disconnected graphs); the graph condition must not be confused with statistical maximum likelihood in the noisy setting.

## Context, safeguards, and links

The archive's reported 132ms benchmark is an old one-pass timing on synthetic data, not verified here; its sort is not linear in the number of items. its zero-loss rule clips rather than applying Laplace smoothing; raw comparison counts and comparison-batch counts are not interchangeable. The source says close matches are heavily weighted, but |atanh(x)| is increasing in magnitude, so extreme (not close) observed couplings get larger weights. The formal law models multiplication of independently specified likelihood ratios for a fixed hypothesis, not automatic multiplication of empirical win-rate odds for pooled samples. No evidence for improved real-world accuracy follows from the synthetic ranking demonstrations.

Three archived lenses:
- [Tournament-matrix classic results atlas](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/tournament-matrix-classic-results-atlas-codex-s210.md): gradient/cyclic decomposition requires the actual latent comparison carrier.
- [Native Hodge gradient square exactness](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/chanpak_affine_sieve_metagraph_20261122/NATIVE-HODGE.md): the exactness there is on a prescribed metagraph; the graph-Laplacian potential here is a different carrier but likewise requires named edges.
- [The tournament toolkit ranking implementation](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/tournament_toolkit/tournament_toolkit/ranking.py): inherited direct-evidence equivalence language should be qualified by the explicit threshold above.

The peer's [joint golden budget](https://github.com/eliottcassidy2000/each-problem/commit/912ab29ce8ea993c7912e82ec71c2e28c3a6d724) and this Bellman certificate both preserve a dominance relation under multiplication of positive continuation weights; the states and objective differ. Next question: what is the sharp Kendall distance between the converged balanced Bradley–Terry order and merged FormalRank at fixed t>=5, as n grows? This is a ranking question, not an unrestricted Chan-Pak proof.