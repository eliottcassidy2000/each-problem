# S211: exact cycle mass of a full gated score fiber

Source [score-permutohedron gate-erasing switches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/score-permutohedron/PROOF.md). It exhibits triangle and four-cycle switches in a gate score fiber, with exact marked path response formulas. We give a complete mass-preserving correspondence for ALL Hamilton cycles in the whole fiber, not merely these selected switches.

Fix a labelled core score vector y attained by a tournament on n names. Let F(y) denote the set of realizing labelled tournaments. Let G(y) denote every tournament on the n old names and two labelled gate names a,b with score vector (y+1,1,n). Write HC(W) for oriented Hamilton cycles modulo rotation, and P_T(2) for the number of ordered pairs of possibly empty directed paths partitioning the core. Then
```
sum_(W∈G(y)) HC(W) = sum_(T∈F(y)) P_T(2).
```
More precisely there is an actual bijection between (W, marked Hamilton cycle) on the left and (T,P,Q) with T∈F(y) and ordered disjoint covering paths on the right. The number of old vertices on the cyclic a-to-b segment is exactly |P|. The subfiber with a->b contributes exactly sum_T H(T); its complement contributes sum_T(P_T(2)-H(T)). Other degree-defined gates inside that complement are allowed: a->b is the named gate, not a claim that all other members are gate-free.

**Construction.** For an empty P take W=Gamma(T), cycle (a,b,Q), closed at a. For a nonempty P=(v,...,u), reverse the consecutive arcs of this directed path in T, obtaining T'. Its score is y+e_u-e_v, including singleton P with u=v, where there is no change. Place b->a, let a beat only u, and let b lose only to v. All other old-to-a arcs point into a and b beats all old vertices other than v. The outer contacts add one to every old score, minus e_u plus e_v, so W has exactly the required score. The cyclic word
```
a, reverse(P), b, Q
```
is directed; when Q is empty it closes by b->a. All permutations along the paths and scores are literal.

Conversely anchor any Hamilton cycle of a member W at a and split it at b. If its first old segment is empty, a->b forces W=Gamma(T) for T in F(y); the other segment is Q. Otherwise the unique exit a->u and unique entry v->b are the endpoints of the first segment, so b->a and all exterior contacts have the stated forms. Reverse the first directed segment's consecutive arcs to obtain T with score y and read P backwards, Q forwards. This reconstructs the inputs uniquely. Thus the construction is invertible even when |P|=1 or n, and proves the mass law. Every cycle is counted once because its anchor a is fixed.

**Exact marked distribution.** For j=0,...,n the number of pairs (W,cycle) with exactly j old vertices between a and b is
```
M_j(y)=sum_(T∈F(y)) sum_(S⊆V,|S|=j) H(T[S]) H(T[V\S]).
```
This is symmetric M_j=M_(n-j), by exchanging the paths. Therefore in the cycle-weighted uniform ensemble over G(y), the expected a-to-b old-segment length is exactly n/2, even when the unweighted fiber has a wildly nonuniform distribution of gate status. Its endpoint masses both equal sum_T H(T). The conditional mean given a->b absent is n*sum_T P_T(2)/(2 sum_T(P_T(2)-H(T))). No claim that the scalar score determines an individual cycle count is made.

Independent exact replay generated all labelled tournaments of old orders 1..4 and enlarged orders 3..6; group core P_T(2) by score via subset Hamilton DP and independently count anchored cycles in every enlarged board having the target two outer degrees. The identities agreed for all 1,2,7,38 attained labelled core score vectors respectively (48 score fibers, 33,864 enlarged boards tested). The proof is all-order and does not depend on this census.

Cross-roots: S172 integral Hamilton response lattice, S189 overlapping cycle debt, S210 coherent orientation reachability. This also explains why the peer S211 gate census and individual cycle-switch examples should not be conflated: the total mass is an exact two-cover evaluation even when individual counts change and parity disappears. The unrestricted Hamilton path spectrum remains open.
