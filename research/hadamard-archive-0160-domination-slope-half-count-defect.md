# Universal marked slope defect, with sharp all-order equality classification

Archive rotation 160/5413, kind-pasteur S22 (2026-11-10). [S22 domination ray](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s22_sign_flip_towers_20261110/SOURCES_AND_DOMINATION.md) proves M>=delta_dom by a limiting quantitative domination inequality, and checks equality exactly only through order6. [Session261's positive even-component fibres](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/EXTENSION4.md) control a different full-count defect. Here a direct positive decomposition of the *slope* proves the all-order equality classification and a sharp multiplicity-sensitive bound.

## Statement

For tournament B and nonempty selected set O of size m, write
 M=sum_(o in O) U_B(o), where U_B(o) counts ordered two-path covers with the second nonempty and starting o;
 delta_dom=sum_(nonempty S⊂O) 2^|N^+(S)-O|;
 H=H(B).
Then
             M-delta_dom >= ceil(m/2) (H-1)/2.                   (1)
Equality holds precisely when B is transitive, or when B is a transitive prefix followed by a single cyclic triangle and O is a nonempty subset of that triangle (so m<=3). In particular M=delta_dom iff B is transitive *at every order*. For m>=4 and nontransitive B the uniform bound is strict. This is a slope theorem for physical interfaces, not cancellation of the defect or arbitrary Chan-Pak realization.

## Direct nonnegative fibre identity

For Q⊂V(B) with S=Q∩O nonempty, let A(Q)=1 if each vertex of Q-O is beaten by at least one vertex in S, else 0. Let s(Q) count Hamilton paths of B[Q] starting in S. Then
 M-delta_dom = sum_(Q with S nonempty) [s(Q) H(B-Q)-A(Q)].        (2)
Each bracket is nonnegative. Indeed, if A(Q)=1, choose a Hamilton path of S. Insert each outside chosen vertex x at the last position following some vertex beating x: such a vertex exists in S, and if insertion is not at the end the next vertex must be beaten by x by the choice of position. The first vertex remains in S. Hence s(Q)>=1.

For Q={o}, the bracket is H(B-o)-1. For a set Q supporting at least one spanning directed odd cycle C, write c_Q for the number of such directed cycles (cyclic rotation identified). Each cycle cut at a selected vertex gives a different path starting somewhere in S; closing that path recovers the cycle. Therefore s(Q)>=|S| c_Q. If |S|=1 and A(Q)=1 the selected vertex beats every other Q vertex, so no directed cycle exists; thus for a cycle-support singleton S the bracket is at least c_Q H(B-Q). For |S|>=2 the bracket is at least (|S|-1)c_Q H(B-Q), because subtracting at most one is paid by a full c_Q H term. Both can be summarized with f(j)=max(1,j-1) for j>=1 and f(0)=0. Summing distinct singleton and odd-cycle fibres gives
 M-delta_dom >= sum_(o in O) [H(B-o)-1]
               +sum_(odd directed cycles C, C∩O nonempty) f(|C∩O|) H(B-V(C)).   (3)

## Odd-cycle packing charge, and the uniform bound

Use the established positive odd-cycle formula H(B)=sum_F 2^|F| over disjoint uncolored odd-cycle packings. Rewrite (3) by expanding the smaller H values. For each nonempty packing F of k cycles, let u=number of selected vertices outside their union and j_C=|C∩O|. Its total coefficient on the right is
 2^(k-1) [2u+sum_(C in F) f(j_C)].                              (4)
This is exact as a lower-charge expression: the singleton terms count every uncovered selected vertex, and the marked cycle can be chosen independently among the F cycles meeting O.
Since f(j)>=ceil(j/2), the expression in brackets is at least ceil(m/2), because u+sum j_C=m. Sum all nonempty F to prove (1). This is a stronger statement than a pure triangle count: it charges every odd-cycle gas configuration, including arbitrarily long or disjoint cycles. It also gives the sharper state-dependent bound (4).

## Sharp equality, including all small m

Transitive B: every induced tournament has its unique increasing Hamilton path. A(Q)=1 iff the first vertex of Q belongs to O (if it does, all outside vertices are dominated; if it does not, no selected vertex beats it). Thus every bracket in (2) vanishes.

Suppose H>1 and equality in (1). For any packing of one odd cycle, the bracket in (4) must equal ceil(m/2). If m>=4 and j selected lie on the cycle, then 2(m-j)+f(j)>=m-1>ceil(m/2) for j>=2, and the cases j=0,1 are even larger. Therefore m<=3. For m=1,2,3 equality at each singleton-cycle packing forces j=m: every odd cycle contains all selected vertices.

If m>=2, every directed triangle contains the selected set. For m=3 there can only be one such triangle. For m=2, orient the selected pair u→v. If two cyclic triangles share u,v, their other vertices x,y both satisfy v→x,y→u. On Q={u,v,x,y} there are at least two Hamilton paths starting in {u,v}, namely u,v,x,y and v,x,y,u after choosing x→y. This even-order Q contributes positive extra slack to (2), whereas (3) used only singleton and odd-cycle supports. Hence equality is impossible with two distinct triangles. The unique directed triangle is a module: a vertex seeing it nonuniformly would create another cyclic triangle, and the quotient by the module is transitive because any quotient cyclic triangle lifts a second triangle. Thus B is a transitive prefix, triangle, transitive suffix. A nonempty suffix is forbidden by taking Q=triangle plus its first suffix vertex: at least m paths start in O and end at that suffix vertex, the order is four, and A(Q)=1, leaving strictly positive uncharged slack. It follows B is exactly the claimed prefix-triangle form.

If m=1, root o belongs to every directed triangle, so B-o is transitive on x1,...,x_l. Nontransitivity means some o→x_i→x_j→o with i<j. If there is a third index k>i distinct from j, Q={o,x_i,x_j,x_k} admits a path starting o in increasing chain order but A(Q)=0 since x_j beats o. This even-size Q gives uncharged positive slack. Thus any such (i,j) has i=l-1, j=l. No earlier vertex can be beaten by o, since it would similarly form a pair with x_l and a third intervening label. The base is a transitive prefix followed by the triangle o,x_(l-1),x_l.

Conversely in the prefix-triangle form with any nonempty O in the triangle, no Q containing a prefix vertex can have a path starting in O or be admissible (the prefix dominates it). Every complement of a triangle subset has the same H as the complementary triangle subset. Thus M and delta reduce to the three-vertex calculations: for m=1 M=3,delta=2; m=2 M=6,delta=5; m=3 M=9,delta=7; H=3. These attain (1). This completes both directions.

## Verification
All 32,767 nonempty selected-set/labelled-tournament interfaces at orders1..5 were checked by direct subset Hamilton start-DP, independent neighborhood-union calculation of delta, and a structural test for equality. Of 28,638 nontransitive interfaces, exactly 300 attain the unscaled half-count bound, all matching the prefix/triangle classification. All 32,767 also pass the stronger ceil(m/2) bound. A separate 158,002 random interfaces, n=6..10, agreed with the half-count bound. The proof is fibrewise and all-order, not inferred from these finite tests.

## Archive and peer bridges
- [Opus S218 G_n metrics](https://github.com/eliottcassidy2000/math/commit/39c9bf983cd270c9b2584754c9d4d867f790fe4b) inventories tiling and class statistics separately. The slope decomposition keeps the precise selected-side predicate in every packing fibre rather than trying to transfer a tiling count.
- [Klein S138 rational grid value](https://github.com/eliottcassidy2000/math/commit/de89be2a7cb992937fad8716e5e70e29411c8884) separates witness and upper certificate for an exact value. The present equality also needs both directions: a marked strong module classification and literal prefix-triangle witnesses.
- [Opus S403 Pisano/1001 triage](https://github.com/eliottcassidy2000/math/commit/b3c361005f69d57ec19a78a7d2d2c341ba72ddd3) distinguishes a genuine structural step from a numeral echo; here ceil(m/2) comes from the exact charge of each covered or uncovered selected vertex, not from matching constants in domination and Hamilton counts.
- [Shannon S177 exact named valuation balance](https://github.com/eliottcassidy2000/each-problem/commit/74e6bfb3aee18236276d647035b12dc51a704e8d) keeps all prime budgets coupled in a Laurent constant term. Our packing charge is similarly coupled over all selected vertices in the actual cycle components. This does not prove an odd-perfect or RH criterion.
