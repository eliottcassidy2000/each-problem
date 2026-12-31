# Tournament switchboards: exact gradient distance versus orientation repair

Actual [codex S454 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59335-L59345) and [switchboard script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/tournament_analysis_switchboard_s454.py): the pass-flux lens keeps signed pair data and assist-rank sorts row totals. There are two mathematically distinct notions of how far those data are from a ranker, both exactly computable.

Let M be any real skew matrix of pair margins, M_ij>0 means i beats j. Define d_grad=inf_s max_{i!=j}|M_ij−(s_i−s_j)|. For each directed cyclic list of distinct vertices C in the complete signed bank (not only positive arcs), write w(C)=Σ_{i→j∈C} M_ij, ℓ(C)=|C|. Then
d_grad=max_C w(C)/ℓ(C).
Reversing C takes w to −w, so the maximum can equivalently use absolute values. Necessity follows by telescoping s differences around a cycle. For sufficiency at ε equal to this maximum, take directed constraints j→i of weight M_ij−ε; every cycle has nonpositive total. Add a super-source with zero edges and let s_i be the maximum weight of a path to i (finite, because nonpositive cycles can be removed). Appending an edge yields s_i−s_j≥M_ij−ε; the reverse constraint gives the upper bound. This provides an explicit exact certificate, using general difference constraints / maximum cycle mean, rather than a numerical rank score.

Let d_sign be the infimum uniform absolute perturbation of the skew margins needed to make the comparison orientation transitive (strict differences desired; ties can be moved by arbitrarily small extra error). Then
d_sign=max(0,max_C min_{i→j∈C} M_ij).
Indeed at budget ε all edges with margin>ε must keep their direction, and these can be extended to a total order iff their digraph is acyclic. Topologically sort if so and perturb all oppositely directed weaker margins just past zero. At an exact tie threshold the formula is an infimum, not necessarily attained under a preassigned tie policy. d_sign≤d_grad by averaging but neither sign transitivity nor triangle pressure measures the quantitative gradient defect.

## Sharp triangle-to-cycle tariffs

Let T=max_{distinct i,j,k}|M_ij+M_jk+M_ki|. Triangulating an m-cycle from one actual vertex bounds its sum by (m−2)T. Therefore
T/3≤d_grad≤(n−2)T/n (n≥3).
The upper constant is sharp: take M_ij=1 for i<j and −1 for i>j; every triangle has |sum|=1 and the increasing n-cycle closed backwards has sum n−2. The orientation is already transitive, d_sign=0, yet d_grad=(n−2)/n. In contrast the *minimum-margin* triangle read can be arbitrarily weaker than d_sign: take a directed n-cycle (n≥4) with every margin 1, and assign all other arcs arbitrary signs of magnitude ε∈(0,1). Each triangle has a chord of magnitude ε, but d_sign=1. No local triangle bottleneck certificate can replace all directed cycles.

The least-square rank shadow is explicit: s_i=Σ_j M_ij/n, fix Σs=0, and R_ij=M_ij−(s_i−s_j) has zero row sums, hence orthogonal to gradients in the upper-triangle Euclidean norm. Let c_ijk=M_ij+M_jk+M_ki. Expansion and row-sum cancellation give
Σ_{i<j<k}c_ijk²=n Σ_{i<j}R_ij².
Squared terms contribute n−2 copies per edge; the cross terms sum to −2Σ_i Σ_{j<k}R_ijR_ik=2Σ_{i<j}R_ij². Thus triangle energies determine the L2 residual exactly, triangle maximum gives the sharp L∞ bounds, and triangle bottleneck cannot determine sign repair at all. These are three distinct levels in the switchboard.

## Actual S454 synthetic pass-flux replay (not a real basketball dataset)
Read the literal eight source windows k=0..7 and form M_ij=passes_ij−passes_ji as in its flux lens. Enumerate all simple directed cyclic lists rooted at their minimum label, and compute d_grad, d_sign, and infinity norm of the row-sum residual respectively:
k0 (7/3,0,3)
k1 (4,2,22/5)
k2 (5/3,0,13/5)
k3 (7/4,0,12/5)
k4 (11/4,1,19/5)
k5 (11/4,0,4)
k6 (3,2,18/5)
k7 (3,0,17/5).
In particular windows with zero sign distance have a nonzero quantitative gradient defect; positive score ties may still require a tie policy. The source's ranker versus analyzer contrast is faithfully retained, now with certifiable numerical budgets rather than only H ranges or flip counts.

Archive lenses: [binary cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [normalized cocycle of a flipped board](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). Compare the peer's score-preserving residual-circulation exchanges: here residuals are real pair measurements and gradient fit is a quantitative optimization, not an unweighted arc-edit distance.
