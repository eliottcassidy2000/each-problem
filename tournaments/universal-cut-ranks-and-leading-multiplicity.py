"""A universal optimizer and the exact leading coefficient in the
stretched-gap Hamilton decoder. Python 3.10+, no external packages.

Background: the signed gap expansion
https://github.com/eliottcassidy2000/each-problem/commit/468a7d0fe795e93f36b1158c1cff5609bc90f800
and the preceding filtered-core decoder
https://github.com/eliottcassidy2000/each-problem/commit/f3266093064f1fcd528f3f8942044fa70d2ca144
Motivation: the positive descending-forest expansion and spine circulation.
Here the optimal load profile is unique and independent of all positive
widths. No logarithmic optimization or limiting cost comparison is needed.

Let 0,...,k-1 be ordered marked vertices. B is the set of all reversed arcs
u->v (u>v). Insert m_i ordinary vertices in each cut after i, all their
incident arcs consistent with the order. Let r_i be the maximum bipartite
matching size of the allowed arcs spanning cut i (tail > i >= head).
Use separate tail and head copies of each vertex throughout. Set r_{k-1}=0.

THEOREM. A single matching simultaneously realizes every r_i. Indeed
ANY maximum-weight matching with arc weights u-v does. With m=min m_i
tending to infinity, fixed k>=2, the number of Hamilton paths is

  product_i (1+r_i)^m_i * ( C + O_k((k/(k+1))^m) ),

where C is the sum over maximum-length matchings F of

  product_{j with no incoming F arc} (1+r_j).

Thus even nonproportional growth is allowed. Moreover C is exactly
the leading coefficient of the polynomial matching partition function

  product_j (1+r_j) * sum_F product_{(u,v) in F} z^(u-v)/(1+r_v).

Here 'leading' refers to highest z-degree, not a count of *all* forests.
Computing C is at least as hard as counting bipartite perfect matchings.
Given two shores of size p, place the head shore first and the tail
shore second. Reverse precisely the input edges (tail toward head).
If there is no perfect matching this can be detected by the middle
matching size. Otherwise every maximizing forest is a perfect matching
and conversely: the middle load must be p, and every perfect matching
has the same total length. Its p runs all overlap the middle cut, so
there are p! orders. Thus C divided by p! is exactly the number of
perfect matchings. A polynomial algorithm for the profile does not
give polynomial-time counting of the prefactor or a finite exact H.

PROOF. The load d_i of a matching is the number of selected arcs spanning
cut i. Each edge u->v contributes [v<=i]-[u<=i], so the sum of the loads
is the integer length objective. Compare a maximum-length F to any G.
On an alternating component of their bipartite symmetric difference,
matched internal slots cancel. A cycle changes no load. On a path only
the two endpoints remain. Their signs in the load difference are opposite:
even length has same-side endpoints of different matching colors, odd
length has opposite sides of the same color. Therefore swapping that path
changes the loads by +1 on an interval, -1 on an interval, or nothing
(one sign throughout, empty interval allowed). Positive change is
impossible since the single swap is feasible and would increase total
length. Hence F dominates G coordinatewise. Taking a matching in the
crossing subgraph alone gives d_i(F)=r_i. Maximality for any strictly
increasing function of the loads is thus equivalent to maximal length.

Now group special permutations by their exact adjacent downward steps F.
These must be allowed arcs, as no ordinary vertex can lie in a downward
gap. F is a union of strictly decreasing runs (include singleton runs).
An ordering of runs is admissible iff each join ascends, from the last
of one to the first of the next. Within a run the first vertex is its
maximum and the last its minimum.

Remove the run with SMALLEST maximum j. Its successor always has larger
maximum, so removing it preserves admissibility. Conversely insert it
first or immediately after any other run whose minimum is <j. Every
such run spans cut j, and each contributes exactly one crossing edge.
This gives 1+d_j choices, independent of the remaining order. Earlier
removed runs cannot span later cuts. Multiplication gives the stated
product for each maximizing F and the analogous product with d for any F.

Pad each permutation with a formal low source and high sink. At cut i,
upward crossings minus downward crossings is 1, so each ordinary vertex
has 1+d_i possible ascending gaps. Vertices in each gap are sorted.
An absent upward direct arc requires a nonempty gap. Such a gap spans
at least one block of m ordinary vertices, each choosing it with
probability at least 1/(k+1) under independent uniform assignments.
Union bound over gaps gives the indicated relative error. Any other
load profile loses a factor <=k/(k+1) on at least one block per vertex
in that block, and cannot gain elsewhere. There are only k! orders.
Finally multiply the partition function factors: used heads cancel
their respective prefactors, proving the leading-coefficient formula.
"""
from collections import Counter
from itertools import combinations, permutations
from math import prod
from random import Random

def forests(B):
    E=sorted(B)
    def go(t,F,left,right):
        if t==len(E):
            yield F
            return
        yield from go(t+1,F,left,right)
        u,v=E[t]
        if u not in left and v not in right:
            yield from go(t+1,F|{(u,v)},left|{u},right|{v})
    yield from go(0,frozenset(),set(),set())

def check(k,B):
    freq=Counter(frozenset((u,v) for u,v in zip(p,p[1:]) if u>v)
                 for p in permutations(range(k)))
    loads={}
    for F in forests(B):
        d=tuple(sum(v<=i<u for u,v in F)for i in range(k))
        loads[F]=d
        assert freq[F]==prod(1+d[j] for j in range(k)
                             if j not in {v for u,v in F})
    r=tuple(map(max,zip(*loads.values())))
    top=max(map(sum,loads.values()))
    assert sum(r)==top
    assert all((sum(d)==top)==(d==r) for d in loads.values())
    return len(loads)

if __name__=='__main__':
    cases=total=0
    for k in range(2,6):
        E=[(u,v)for v,u in combinations(range(k),2)]
        for m in range(1<<len(E)):
            total+=check(k,{a for i,a in enumerate(E)if (m>>i)&1})
            cases+=1
    rng=Random(6820)
    for k in (6,7):
        for _ in range(16):
            total+=check(k,{(u,v) for v,u in combinations(range(k),2) if rng.randrange(2)})
            cases+=1
    print('ordered boards, forest checks:',cases,total)
