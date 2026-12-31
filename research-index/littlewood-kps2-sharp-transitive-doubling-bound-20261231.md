# June 9 S2: exact sharp doubling bound; refute HYP-2360 at order seven

[Archive](https://github.com/eliottcassidy2000/math/commit/f0abaf9bdcfa7aa43a1a4a84322c60dada02d3e8) HYP-2360 proposed that the skew-Sylvester tournament doubling increases the largest transitive subtournament by only one or two (checked through n=6). The correct universal difference grows linearly, and the claimed next rung fails at n=7.

## Theorem
Write t=trans(T), n=|T|. In the skew-Sylvester double D(T), top copy is T, bottom copy T^op, arcs between unequal indices in different copies follow T, and top i -> bottom i. Then:
1. Every transitive subtournament of D(T) containing a complete twin pair projects to a transitive subtournament of T after identifying that pair. Its size is at most t+1.
2. Every twin-free transitive subtournament of D(T) has size at most min(n,2t-1) when t>=2.
3. Consequently t+1 <= trans(D(T)) <= max(t+1,min(n,2t-1)); in particular <=2t-1 for t>=2. For t=1 the only input tournament has one vertex and the double has trans=2.
4. For every t>=2 there is an explicit tournament of order 2t-1 attaining trans(D)=2t-1 and trans(T)=t. More generally for t<=n<=2t-1 the upper bound above is attained.

## Proof
Lower bound: take a transitive t-set on top and append the bottom twin of its last vertex.

At most one twin pair can occur in a transitive subtournament. If i->j in T and both full pairs occur, then bottom i -> top j -> bottom j -> bottom i gives a directed triangle.

Suppose a selected transitive order contains top i and bottom i, in that order. For any other selected bottom j, if j->i in T then bottom j->top i->bottom i->bottom j is a triangle. Thus i->j, and top i->bottom j->bottom i. All other bottom vertices occur between the twins. Any selected top j distinct from i must be before both twins or after both, because both its arcs to those twins agree with its arc to i in T. The projected order can therefore be made transitive in T by replacing twins by i, placing i before all other bottom labels, and reversing the order of those other bottom labels. Cross arcs to top labels remain correct since the top labels lie entirely outside the twin interval, and within bottoms the reversal changes T^op to T. This proves part 1.

For a twin-free transitive order with a top indices and b bottom indices, each set is transitive in the base (reverse the bottom order), so a,b<=t. If a=t and b>=1, the top order plus any one bottom index in its original slot already gives t+1 distinct base vertices in a transitive order, contradiction. Thus either a=t,b=0, or a<=t-1,b<=t. The cardinality <=n follows from twin-free. This proves parts 2 and 3.

For sharpness, place 2t-1 distinct labels in the order
B_1,A_1,B_2,A_2,...,A_(t-1),B_t.
Orient every base arc forward in this order EXCEPT between two B labels, where it is backward. The t B labels themselves are transitive in reverse order. In any transitive subset with k>=1 chosen B labels, no chosen A may lie strictly between the first and last chosen B: such three vertices form a directed triangle. At least k-1 A labels between the selected extremes must be excluded, hence the subset size is <= (t-1)-(k-1)+k=t. With no B the same bound is immediate. Therefore trans(T)=t. In D(T), choose all A labels on top and all B on bottom in the displayed interleaving: every arc is now forward, so this is a transitive set of size 2t-1, attaining the upper bound. Delete any 2t-1-n A labels to obtain orders t<=n<=2t-1: all B remain, so trans(T)=t and the lifted interleaving has size n, together with the lower bound t+1 giving the exact extremum.

## First counterexample, exact and minimal
For t=4, order 7: B A B A B A B with all forward except B-B pairs. The lower-right reverse copy turns this into a transitive 7-set although base trans=4. Difference is +3. No tournament order <=6 can have difference >=3: the bound forces t>=4 and a witness of size >=7; a witness with a twin is at most t+1 and a twin-free witness is at most n<=6. This independently explains the archive's exhaustive n=6 boundary and disproves HYP-2360 at the first possible order.

The exact functional is max(t+1,M(T)), where M(T) is the largest number of distinct base labels admitting a linear order and a two-coloring such that all arcs point forward except pairs of bottom-colored labels, which point backward. This follows from the twin argument and the equivalence between such an order and a twin-free lifted order. This recasts the growth as a signed-order obstruction, not a scalar Ramadan/Ramsey effect.

## Exact replay
Using source-in-neighborhood dynamic programming on both tournaments, for t=2,3,4,5,6,7 the base and double values are exactly (2,3),(3,5),(4,7),(5,9),(6,11),(7,13). At n=7 the upper-triangle forward-bit mask (lex i<j, powers of 2 from bit0) is 1552341. The proof does not use this finite check.

Archive lenses: [alternating zero mask](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The twin is a true marked separator; without a twin, the alternating two-shore interleaving can nearly double transitive height. This is not an extremal computation for arbitrary tournaments of fixed order, nor a proof of the Erdős–Moser conjecture.
