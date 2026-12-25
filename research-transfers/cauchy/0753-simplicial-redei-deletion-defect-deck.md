# Transfer 753 — Complete marked deletion deck of the simplicial Rédei defect

Source [Opus S90au](https://github.com/eliottcassidy2000/math/commit/43efc4bcf08dead8f1332b1e450757c3c7b9dd83) lists order-nine simplicial Rédei as unfinished. The later canonical [THM-220](https://github.com/eliottcassidy2000/math/blob/05790b9b0ec5041ab8be9f21a60a5bd2b85b2201/01-canon/theorems/THM-220-simplicial-redei.md) already proves the dichotomy for all n>=4. No order-nine brute force is needed. Its missing-edge argument gives an exact *all-induced-subset* extension.

For a tournament T, call its transitive core the graph of arcs lying in some transitive triple. For each directed edge e=u→v, let D_e={w:v→w→u} be its directed-triangle third-site set, and t_e=|D_e|. A retained card S of size k>=4 has e absent from its transitive core exactly when u,v∈S and S−{u,v}⊆D_e. Consequently the number of k-cards with a missing-core arc is exactly

M_k(T)=sum_e binom(t_e,k−2).

The sum is disjoint, not inclusion-exclusion. Indeed if e is absent, u has outdegree one and v indegree one in S, every other vertex being between v and u. No other missing arc can have the same source u or target v. It cannot have source v or target u (degrees at least two). An arc between two other sites has source outdegree at least two, using u as an additional target. Thus there is no second missing arc. This proof also shows the threshold n−2−max_e t_e for the first possible deletion card with a missing arc, provided max_e t_e>=2; otherwise no card of size>=4 has a missing edge.

Now let A_j(X) count transitive j-subsets of tournament X and let R_k(T) count nontransitive k-cards having simplicial Hamiltonian count one. Then

R_k(T)=sum_e A_(k−2)(T[D_e]).

Indeed a missing-arc card consists of v→middle→u plus return u→v; after dropping the return its core is acyclic iff the middle is transitive, and its order is then total. A full core is acyclic iff the entire card is transitive. Thus the total count of sim_H=1 cards is A_k(T)+R_k(T), exactly. For a near-transitive card its ordinary Hamilton path count is 2^(k−2)+1 by THM-220; the core count is still one. The case k=3 is intentionally excluded (a cyclic triple has three missing edges and six linear extensions).

The entire M_k deck recovers the histogram of t_e for t_e>=2 by binomial inversion, since M_(j+2)=sum_t H_t binom(t,j). This includes the prior count of triangle pairs sharing a directed edge as M_4. The first moment sum_e t_e=3c3 is separate, and the total edge count is known, so adding c3 recovers H_1 and H_0 as well. Knowing the t_e histogram alone does not reconstruct the R_k deck, which needs the internal orientation on D_e.

In a uniform independent-arc tournament, each arc on a specified k-card is missing with probability 4^(-(k−2)) conditional on its orientation. Thus the exactly known expected M_k is binom(n,k)binom(k,2)4^(-(k−2)). Conditional on the missing event the middle orientation remains uniform, so E[R_k]=binom(n,k)k!/2^binom(k,2), equal to the expected transitive-card count. This recovers the old 2k! counting statement from the actual missing-arc condition, not from a parity analogy.

Replay: enumerate all labeled tournaments at n=4,5,6 (33,856) and their retained k>=4 cards (727,104). Independently compute the missing arc and transitivity of its middle; all match both formulas exactly.

Three archive lenses: [outdegree versus inclusion failure](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). The [peer's full mod-2 odd-pack quotient](https://github.com/eliottcassidy2000/each-problem/commit/cb619b4ee0a9b0849592c95380db324236f295c9) similarly separates the marked local data from the global polynomial; here the unique missing arc makes the deletion sum disjoint. This is a core-order statistic, not a path homology assertion or proof of a global open conjecture.
