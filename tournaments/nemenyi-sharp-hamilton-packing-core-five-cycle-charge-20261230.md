# Sharp 27/4 exceptional-core bound above the Hamilton packing floor

Let T be a tournament with k specified vertex-disjoint odd directed cycles. Choose a directed triangle in each and regard these marked triangles, together with remaining singleton vertices, as units. Write R=H(T)/3^k. Then the total number of vertices in units touched by an off-mark directed triangle is at most

**floor((27/4)(R-1)).**

In particular the nonpadding SCC core has at most this many vertices; at most floor((9/4)(R-1)) marked triangles belong to it. The constant 27/4 is sharp. This improves the original [243/2 core bound](https://github.com/eliottcassidy2000/each-problem/commit/afb51c25125ed67040875290c32307208b004546) by a factor 18; the extra gain comes from five-cycles, not a stronger bound on triangle overlaps alone.

## Positive charge ledger

The Grinberg–Stanley positive odd-cycle packing formula supplies R-1 >= sum_C 2/3^r(C), where C ranges over *all* off-mark simple odd cycles and r(C) counts marked triangles met by C. Indeed the unique-off-mark-cycle packs for each C have disjoint identities and can choose any subset of the k-r(C) untouched marks. We use only cycles of length 3 and 5 and never count the same cycle twice.

A unit is called mixed if its cross-arc matrix with some other unit is not constant. Charge all mixed units first.

* A nonuniform triangle-singleton pair has at least one mixed directed triangle: along the internal 3-cycle a change of cross orientation creates such a triangle. That yields cost at least 2/3, paying its four vertices at ratio at most 6.
* A nonuniform triangle-triangle pair has at least four off-mark odd cycles in its six-site induced tournament. This is the finite 512-pattern lemma below. Each meets both marks, hence its cost is 2/9. Their combined cost at least 8/9 pays all six vertices at ratio at most 27/4.
* A singleton-singleton pair cannot be mixed.

Assign every nonuniform pair all its vertices (overlap only overpays). Cycles used in these charges meet exactly the two named units, and are disjoint as a list of cycle identities for different pairs. Thus all mixed units are paid at ratio <=27/4.

Now consider an untouched-by-this-charge unit U occurring in an off-mark triangle. Its relations with every other unit are uniform. If the triangle meets only two units, a doubled marked triangle and an outside vertex make their pair mixed, a contradiction. Thus the triangle uses exactly three distinct units. For each such triple of units with at least one nonmixed unit and a directed triangle, pay all its nonmixed units from cycles on the triple.

* If two or more of the units are nonmixed, every pair on this triple is uniform. Its quotient is cyclic. There are exactly the product of the three unit sizes directed triangles, i.e. 3^r. Their total cost is 2. This pays at most nine vertices, ratio <=9/2.
* If exactly one unit U is nonmixed and is a singleton, one cyclic triangle has cost at least 2/9, paying one vertex at ratio <=9/2.
* If exactly one unit U is nonmixed and is a marked triangle, fix the two named outside vertices of a cyclic triangle. All three choices of the U vertex give cyclic triangles. In addition, substitute each of the three directed Hamilton paths inside U for that occurrence, giving three distinct five-cycles. The uniform exterior arcs make these substitutions legal. All six cycles have r<=3; total cost >=6(2/27)=4/9 pays the three vertices at ratio <=27/4.

Each three-unit charge uses cycles meeting precisely those three units. They are disjoint from all two-unit cycles and disjoint from choices for different unit triples. Again overlap in paid vertices only strengthens the bound. Summing proves the asserted 27/4 constant.

An uncharged unit is not touched by any off-mark triangle. As in the original core proof, a singleton in no directed triangle is a singleton SCC; a marked triangle with no off-mark contact is a module whose quotient vertex lies in no directed triangle, hence is an SCC by itself. Delete these spectator SCCs without changing R. Therefore the finite census reduction holds with the new bound.

## Exact two-triangle lemma, sharpness

For each of 512 cross matrices between two directed triples, count 3- and 5-cycles with the least vertex as the unique cyclic start. Two uniform matrices have no off-mark cycles. All 510 others have at least four off-mark cycles; exactly 18 attain four, namely single cross-edge reversals from either uniform direction. Their cycle counts are (4 triangles, 2 pentagons), including the two marked triangles. A reversal of just one cross-edge yields H=17: the floor is 9, and the four off-mark cycles contribute 8; no disjoint pack involving an off-mark cycle survives (the complement of a mixed triangle on the six sites is transitive for this matrix). Thus R=17/9, so (27/4)(R-1)=6, attained by the strong six-site board.

Exact replay (all 512 cases; pure Python):
```python
from itertools import permutations
from collections import Counter
hist=Counter()
for m in range(512):
    A=[[0]*6 for _ in range(6)]
    for s in (0,3):
        for i in range(3): A[s+i][s+(i+1)%3]=1
    for i in range(3):
        for j in range(3):
            a,b=i,j+3
            if m>>(3*i+j)&1: A[a][b]=1
            else: A[b][a]=1
    c=[]
    for k in (3,5):
        count=0
        for v in permutations(range(6),k):
            if v[0]!=min(v): continue
            if all(A[v[i]][v[(i+1)%k]] for i in range(k)): count+=1
        c.append(count)
    H=sum(all(A[v[i]][v[i+1]] for i in range(5)) for v in permutations(range(6)))
    if m in (0,511): assert c==[2,0] and H==9
    else:
        assert sum(c)-2>=4
        if sum(c)-2==4: assert c==[4,2] and H==17
        hist[sum(c)-2]+=1
assert hist[4]==18
```

The finite kernel is sharp, not a computation of the entire normalized spectrum or a Chan–Pak solution. The source formula is [Grinberg–Stanley](https://arxiv.org/abs/2307.05569).

Archive lenses: [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) motivated the exact six-site census; [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) distinguishes the deletion of spectators from deletion of marked obstructions; [normalized cocycle of a flipped board](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) suggests isolating the changed cross-edge in the equality example. Those homological archives are analogies for bookkeeping, not dependencies or assertions of homology.
