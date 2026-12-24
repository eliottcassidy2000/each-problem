# Rotation 319 — phase-uniform seven-speed wall with a strict margin

Source [Opus S355](https://github.com/eliottcassidy2000/math/commit/0501e1800d24ea1af10a1f601dd04ae524fd8a54) wires the Hunter assembly into a unit restricted measure: any positive pair-floor sum at total bad mass <=1 yields a point *inside the named window*. Previous unshifted [pass312](https://github.com/eliottcassidy2000/each-problem/commit/21c3f7f6183eaa8008124e33a322aed4eaa7b5ec) gives 65/693 safe mass but uses zero relative phase. Here we prove a weaker floor that survives **arbitrary independent shifts of all seven combs** and thus an explicit improvement over the raw 1/14 threshold even with arbitrary phases.

Let seven distinct positive integer speeds a_i and arbitrary phases φ_i be given. At ρ=1/7, set D_i={t:||a_i t+φ_i||<ρ/2}. In every unit-length window,
    μ(all seven safe) >= 1/36.
Consequently there exists a time strictly more than 1/14 from all walls, and the maximum of min_i ||a_i t+φ_i|| in that window is at least 37/504. This is a seven-speed statement, not arbitrary thirteen speeds.

## Phase-free pair lower matrix

For each pair reduce by gcd to coprime A<B. [Pass316](https://github.com/eliottcassidy2000/each-problem/commit/14c87eb59bfadb18514d1096287df3c3572dc402) supplies the exact worst relative-phase overlap
    w(A,B)=(AB−min(u v,(7−u)(7−v)))/(49AB),
where u=A mod7, v=B mod7. In particular w>=1/49−12/(49AB). Use these lower weights on the complete speed graph; they hold simultaneously for all phases regardless of consistency among actual relative phases.

Let G_t keep edges of w>=t. Vertices in different components of G_t necessarily have pairwise ratios in the low bank R_t. Choosing one representative per component gives a clique in the multiplicative low-ratio graph. Divide by any one of those representatives: now it is 1, and all others belong to finite R_t. Therefore the number of components is at most 1+the maximum clique size of the graph on R_t, where x,y are adjacent iff x/y∈R_t.

At thresholds t=1/84 and t=1/63, AB>=54 implies w>=1/63, hence only 84 coprime pairs A<B with AB<54 need inspection. The low unoriented ratio lists are:
- t=1/84: (1,2),(1,3),(1,4),(1,5),(1,6),(1,13),(2,3),(2,5),(3,4),(3,5).
- t=1/63: (1,2),(1,3),(1,4),(1,5),(1,6),(1,10),(1,11),(1,12),(1,13),(1,19),(1,20),(2,3),(2,5),(2,11),(2,19),(3,4),(3,5),(3,10),(3,11),(4,5).

On the oriented low banks (both reciprocals included), the maximum clique sizes are respectively 4 and 5 (exact recursion below). With the anchor 1 restored the components of G_(1/84) are at most 5 and G_(1/63) at most 6. Kruskal gives a spanning tree containing at least two edges >=1/84, at least one of them >=1/63. Other overlaps are nonnegative. Because the seven bad sets have exactly total measure 1 in every unit window, Hunter yields
    μ(uncovered)>=1/84+1/63=1/36.

## Robust threshold increase

Increase λ=ρ/2 from 1/14 to 1/14+ε. Each unit-window bad comb increases its measure by exactly 2ε while λ<1/2; this is independent of phase by periodicity. Hence the union bound on the newly added danger strips gives safe measure >=1/36−14ε. For every ε<1/504 this is positive, including strict safety after ignoring finitely many boundary points. Continuity on a closed unit period gives an attained max >=1/14+1/504=37/504. Equivalently take a sequence of witnesses and compactness. This is not a claim of positive mass at the endpoint threshold. In a length-one open or half-open window positive safe measure for the smaller thresholds still holds; the endpoint max convention may be read as supremum.

## Finite exact clique certificate

Executed all ratio computations using integer gcd and cross multiplication, exact depth-first clique search 45 and 212 recursive nodes (can vary with list order). Standalone Python:
~~~python
from fractions import Fraction as Q
from math import gcd
for t,expected in [(Q(1,84),(20,4)),(Q(1,63),(40,5))]:
    R=[]
    for A in range(1,54):
        for B in range(A+1,54):
            if A*B>=54 or gcd(A,B)!=1:continue
            u,v=A%7,B%7
            w=Q(A*B-min(u*v,(7-u)*(7-v)),49*A*B)
            if w<t:R += [Q(A,B),Q(B,A)]
    S=set(R);adj=[{j for j in range(i+1,len(R)) if R[i]/R[j] in S} for i in range(len(R))]
    best=0
    def visit(P,k):
        global best
        best=max(best,k)
        while P:
            if k+len(P)<=best:return
            i=P.pop(0)
            visit([j for j in P if j in adj[i]],k+1)
    visit(list(range(len(R))),0)
    assert (len(R),best)==expected
assert Q(1,84)+Q(1,63)==Q(1,36)
~~~
This checks a fixed finite *certificate*, not random phase samples. It is a universal phase-independent sufficient floor; no optimality for this actual weighted tree problem is asserted.

Archive lenses:
- [Detuned safe-measure minimum](https://github.com/eliottcassidy2000/math/commit/080188e6cddcf8a193b49e965f7d0e449125e791) motivates preserving the full phase freedom.
- [Degree vs complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4) distinguishes the low-bank clique from the resulting cut graph.
- [Prime-game counter/control separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_minimal_tournament_lift_20261130/README.md) motivates retaining actual ratio quotient constraints.
- [Klein's all-phase peel](https://github.com/eliottcassidy2000/each-problem/commit/a26afacc41c332c1e91bc42ce9b2426d4cf01cd7) likewise shows that arbitrary phase need not be fatal to a restricted wall.

This transfers the formal architecture and adds a fully phase-independent margin, not a Lean proof of the new statement. It does not imply placement within a short predecessor interval or solve LRC(14).
