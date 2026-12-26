# S163 transfer: stabilizer-weighted exceptional interfaces

Read [S163](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S163.md) and its [capacity-two interface theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/nonuniform/NOTE.md). This improves the all-or-nothing touched-block estimate by retaining the actual contact stabilizer, and extends it to every ordered path-cover number. No spectrum closure or general automorphism-tower claim.

Let B_i be disjoint blocks of a tournament V, exceptional vertices S disjoint from the blocks, and all nonexceptional external contacts with each B_i uniform. Fix a prime p and a p-subgroup P_i of Aut(B_i), of order p^{a_i}. For x in S, define K_ix<=P_i as the setwise stabilizer of the out-neighbor subset N^+(x)∩B_i. It is also the stabilizer of its complement. For T⊆S put K_i(T)=intersection_(x∈T)K_ix, and K_i(empty)=P_i.

For any number of ordered path slots, with empty paths allowed or forbidden, partition each cover by its reduced word in each slot, collapsing maximal B_i runs and keeping exceptional and other singleton names. Let T_i be the subset of exceptional vertices neighboring B_i in this reduced-word list (uniform contacts may be omitted). Each exceptional vertex is in at most two of the T_i: it has at most two neighboring runs in its own path slot. For fixed reduced words, local run covers of B_i are acted on by K_i(T_i); all boundary conditions are preserved, unmarked outside contacts are uniform, and the group action is free. Indeed, fixing an ordered list of directed paths covering B_i fixes every vertex position and hence every vertex. The product action on the whole word class is likewise free. Therefore every such class size is divisible by product_i |K_i(T_i)|. Sum over classes.

In particular every ordered nonempty-cover count C_j(V) and every empty-slot profile count F_r(V) is divisible by p^d, where
d = sum_i a_i - max_{(T_i): each x in at most two T_i} sum_i log_p [P_i:K_i(T_i)].
For an untouched block one may independently include any extra run-content divisor not supplied by P_i, using the least common multiple for that factor. The minimum valuation over all feasible word boundary assignments is a lower bound, not a claim that the maximizing assignments occur physically.

A simpler pairwise-cost version uses loss l_ix=log_p[P_i:K_ix]. Since [P_i:intersection K_ix] <= product [P_i:K_ix], all are powers of p and
log_p[P_i:K_i(T_i)] <= min(a_i, sum_(x in T_i) l_ix).
This gives another valid universal divisor, now with at most two distinct block contacts per exception and a saturated loss budget at each block. A block seen nonuniformly need not lose its full p-adic exponent. This differs from the archive's matching on whole-block weights, and can be combined with it rather than replacing a better known untouched-block divisor.

## Literal sharp examples with partial loss

Take B=C3[C3,C3,C3], with all three inner triangles cyclic and their quotient also cyclic. Let P=(C3)^3 rotate the three inner fibers independently, so a=3. Add one exceptional vertex x. For each fiber where x's out-neighbor subset is neither empty nor the full triangle, its rotational factor is killed; the untouched inner fibers retain their full C3. Thus if x breaks j fibers, all C_k and F_r of the new tournament remain divisible by 3^(3-j), even though the original B is not a homogeneous module.

Label B by 0..8 in consecutive triples and x=9. If x beats only vertex 0, then j=1 and independent endpoint subset DP gives H=7893=9*877, F2=163584=9*18176; both have exact valuation two. If x beats only vertices 0 and 3, then j=2 and H=11463, F2=213168; both have exact valuation one. If x beats vertices 0,1,2 (a whole fiber), j=0, H=13635 and F2=243216, both valuation three. All these tournaments are strong (B is strong and x has both an in- and an out-neighbor). The original binary touched-block bound is zero for all three because there is one block and one exception; the partial stabilizer retains exactly the witnessed divisibility.

## Reproduction
Construct B by directing i->j, i!=j, iff the fiber labels differ by +1 mod3, or if the same fiber, the within-fiber labels differ by +1 mod3. For the three stated masks orient x->i exactly when bit i is one. Standard subset-endpoint DP h[S] counts Hamilton paths of each induced S (set h[empty]=1). Then H=h[all], F2=sum_S h[S]h[all\S]. The replay above also tested masks 2,3,8,15,73,511 (all counts divisible by the proven subgroup exponent). The two exact examples show that the surviving group exponent cannot always be increased.
