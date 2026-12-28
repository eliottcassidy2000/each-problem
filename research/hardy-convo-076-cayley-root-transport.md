# C076: Cayley root transport in the folded tournament switching cube

Source receipt: all lines 37501–38000 of conversation SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674 personally read. The passage exhibits the Cayley conservation law for trees assigned to tournament switching states, and the subset of distinct-letter Prüfer words representing Hamilton paths. We extend the scalar conservation to a named two-root transport distribution, showing exactly which cuts are lost upon restricting to path words. No prime-field identification or Chan–Pak/Collatz result.

Fix any labelled tournament switching class and any undirected spanning tree F of the complete n-site board. For each root r, there is a unique switching state s_r(F) containing F oriented toward r: orienting the n−1 tree edges uniquely specifies a cut mod complement. Let x and y be two distinct named roots. The relative state s_x(F)+s_y(F) is independent of the original tournament. Its cut crosses precisely the edges of the unique x-to-y path IN THE TREE F (not precisely those edges in the whole complete graph). On branches off this path it is constant, along the path it alternates. This also shows that for fixed F the n root states are distinct.

## Full named-cut law

For a nontrivial bipartition A|B, orient the names so x in A; write a=|A|, b=|B|. Let (a)_j denote the falling factorial and R(a,k)=k a^(a-k-1) for 1<=k<=a, with R(a,a)=1. This is the number of forests on a labelled sites with k designated roots and exactly one root per component: contract an extra common vertex joined to exactly the k roots, or apply the rooted matrix-tree determinant det(aI-J) of size a−k.

If y belongs to B, the number of labelled spanning trees inducing that precise marked relative cut is
sum_{j=1}^{min(a,b)} (a−1)_(j−1) (b−1)_(j−1) R(a,j) R(b,j).
If y belongs to A, it is
sum_{j=1}^{min(a−1,b)} (a−2)_(j−1) (b)_j R(a,j+1) R(b,j).
Divide by n^(n−2) for the probability under uniform Cayley trees.

Proof. In the first case the alternating x−y path uses j vertices in each shore; its order is fixed by the two ordered lists of j−1 interior A and B sites. In the second case it uses j+1 A sites and j B sites, with both named endpoints in A. Once the path is removed, every component is monochromatic, includes exactly one path vertex, and attaches only there. Any component with two path vertices would make a cycle; any component with no path vertex would disconnect the tree. Conversely choose the alternating path and the two rooted forest completions and union their edges, obtaining exactly one tree with the required relative cut. Each sum has a positive j=1 term. Thus all 2^(n−1)−1 nonzero switching addresses are attained between the fixed roots (independently of the founder tournament).

## Hamilton-path address restriction

Restrict to F that is a path with x an endpoint, so its Prüfer word is injective and omits x. There are (n−1)! such words. In the path traversal from x toward the other endpoint, the relative cut alternates up to y and is thereafter constant on the y shore.
- If y in B, every A site occurs before y, so the required prefix has a A and a B sites, possible iff b>=a. When possible its count is (a−1)! (b−1)! (order all other A sites; order all other B sites across the alternating prefix and constant suffix).
- If y in A, every B site occurs before y, so the prefix has b+1 A and b B sites, possible iff a>=b+1. Its count is (a−2)! b!.
Otherwise the count is zero. In particular the Cayley relative support is complete, but Hamilton path addresses omit exactly the cuts where the shore containing y is strictly smaller than the other shore, and also the equal-shore cut when both roots lie on the same shore. This is a concrete asymmetry from the marked endpoint, not a claim that any path-count value is forbidden. The relative switch states alone do not identify the two absolute switch states s_x(F), s_y(F); their joint distribution can still depend on the founder.

## Connections
- [Two-coordinate Moore transport](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_50_two_dimensional_transport_20261208/README.md): the tree transition is a literal path transport, but the nonabelian complete-board matching constraints need actual ordered holonomy.
- [Clebsch folded cube vs S4 permutohedron](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/the-cut-side-is-classical-clebsch-and-the-permutohedron.md): the cut state and ordering state have distinct address sizes; the above sums exactly project one path/forest state onto a named folded-cube address.
- [Four-vertex quaternion boundary](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/FOUR-VERTEX-BOUNDARY-QUATERNION-ATLAS.md): retain which approach path produced a collapsed endpoint. The same cut can be realized by paths of multiple lengths; the summand index preserves that missing information.
- [Hadamard's mirror-fixed packing lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798451802543359) keeps a marked center path and separates fixed versus nonfixed orbits. Here root transport is founder-independent at the relative level, but not yet at the absolute address pair. Could the mirror involution constrain that remaining correlation, particularly across matched root pairs?

## Verification
Enumerated every Prüfer word at n=2,...,8 (280,392 trees), constructed actual relative root cuts and checked every nonzero mask against both formulas, plus separately checked the Hamilton-path subcounts. Counts of distinct relative cuts: 1,3,7,15,31,63,127. For n=8 the Cayley cut multiplicities range 1134..16807 (total 262144); the path-restricted total is 5040. All exact integer replay.

```python
from itertools import product
from collections import Counter
from heapq import heapify,heappop,heappush
from math import prod,comb,factorial
def forest(a,k): return 1 if a==k else k*a**(a-k-1)
def falling(a,k): return prod(range(a-k+1,a+1))
def cnt(a,b,opposite):
    if opposite:
        return sum(falling(a-1,j-1)*falling(b-1,j-1)*forest(a,j)*forest(b,j) for j in range(1,min(a,b)+1))
    return sum(falling(a-2,j-1)*falling(b,j)*forest(a,j+1)*forest(b,j) for j in range(1,min(a-1,b)+1))
checks=0
for n in range(2,9):
    hist=Counter(); ph=Counter()
    for p in product(range(n),repeat=n-2):
        deg=[1]*n
        for x in p:deg[x]+=1
        heap=[i for i in range(n) if deg[i]==1];heapify(heap)
        adj=[[] for _ in range(n)]
        for x in p:
            y=heappop(heap);adj[x].append(y);adj[y].append(x);deg[x]-=1
            if deg[x]==1:heappush(heap,x)
        x,y=heap;adj[x].append(y);adj[y].append(x)
        par=[-1]*n;par[0]=0;order=[0]
        for x in order:
            for y in adj[x]:
                if par[y]<0:par[y]=x;order.append(y)
        path=set();x=1
        while x!=0:path.add(x);x=par[x]
        bits=[0]*n
        for x in order[1:]:bits[x]=bits[par[x]]^(x in path)
        mask=sum(v<<i for i,v in enumerate(bits));hist[mask]+=1;checks+=1
        if len(set(p))==n-2 and 0 not in p:ph[mask]+=1
    for mask in range(2,1<<n,2):
        b=mask.bit_count();a=n-b;opp=bool(mask&2);assert hist[mask]==cnt(a,b,opp)
        exp=(factorial(a-1)*factorial(b-1) if b>=a else 0) if opp else (factorial(a-2)*factorial(b) if a>b else 0)
        assert ph[mask]==exp
    assert sum(hist.values())==n**(n-2)
    assert sum(ph.values())==factorial(n-1)
    print(n,len(hist),sum(hist.values()),min(hist.values()),max(hist.values()))
print('tree checks',checks)

```
