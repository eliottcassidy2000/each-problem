# Degree ten: low-owner bypasses and a genuine one-owner frozen obstruction

Following [the all-43 repair census](https://github.com/eliottcassidy2000/each-problem/commit/2e08bdc762ec9d9a1197e9b6416515a1cfb0bfcc), analyze every bad precolor whose exact minimum number of exterior common-mark owners blocking all single repairs is 1 or 2. Six of the twelve min-one masks still resist **all** additive repairs (no old marks removed) for one physically realizable owner. The other six bypass any one owner using two new edges. Among the 196 min-two masks, precisely 60 bypass any two owners with two added edges; each of the remaining 136 has some two-owner assignment blocking ALL additive repairs, not merely single edges.

These are local frozen-precolor statements. The concrete one-owner obstruction below is realized with full old clique coverage, but does not disprove the unrestricted edge selector criterion or Erdős #151.

## Exact exhaustive low-owner test

An exterior owner has a Q-independent neighbor set S inside the link (only its old marked spokes count), and blocks all potential additions with both endpoints in S. It suffices to test maximal Q-independent S, since enlarging S only blocks more. For ordered owner sets (quotient by swapping two), keep only those covering the complete single-repair list. The number of named masks with minimum k owners, and the result testing exactly k owners, is:
```
columns           k   masks   all assignments bypass    some assignment impossible
1,2,12,20,24      1      6             0                    6
1,2,12,20,24      2     30             0                   30
1,6,10,18,28      1      6             6                    0
1,6,10,18,28      2     90             0                   90
1,2,4,8,16        2     60            60                    0
1,2,12,20,25      2      8             0                    8
1,6,10,12,18      2      8             0                    8
```
There are 552 maximal-owner assignment cases including possible duplicate block masks, of which 456 are impossible. More precisely per column the total/impossible counts are 138/138, 282/246, 60/0, 36/36, 36/36. (This table tests the indicated minimum number of owners; the min-one masks are not claimed to bypass two owners.)

The bypass check is complete even with an arbitrary number of additions: enumerate every possible apex spoke set W independent in Q, forbid additions inside W or inside any owner's marked neighbor set, and require a legal added edge in each still-uncovered maximal link clique disjoint from W. Choose an uncovered clique with the fewest permissible candidates; branch on each candidate single edge, reject a triangle immediately, and recur. If no clause remains, success. This enumerates every possible additive repair without adding any unnecessary edges. Independently enumerate pairs of allowed legal additions: the 66 all-bypass masks already succeed with exactly two. The other masks have an explicit owner assignment for which this complete recursion fails.

## A genuine one-owner example

Label shores A=0..4 and B=5..9. Cross columns [1,2,12,20,24]. The old named triangle-free mask is
```
Q={{0,2},{1,3},{1,4},{2,3},{2,4},{3,7},{4,8},
   {5,9},{6,7},{6,8},{7,9},{8,9}}.
```
The only single repairs are {0,5} and {1,6}. The common exterior owner y has old marked spokes to S={0,1,5,6}; S is Q-independent so these marks create no triangles. This blocks both repairs. In fact the exact complete additive search below fails even with all other legal edges freely available.

To make a genuine ambient graph with an old selector, add vertex y adjacent exactly to S, all those spokes marked. For each maximal clique of the link not containing an old mark, attach a separate exterior ear adjacent exactly to that clique and mark one of its spokes. Leave the exterior vertices mutually nonadjacent and not adjacent to the new apex x. Then all maximal cliques in G-x are covered: the original missed cliques have been extended by their ear; every maximal clique containing an ear or owner contains one of its marked spokes; the original hit cliques retain their marks. Triangle-freeness is preserved since each ear has one marked spoke and S is Q-independent. Exactly one exterior vertex has two or more old marks to link vertices. Additions of exterior edges cannot remove the existing owner conflict or hit cliques through x. Thus this is a real frozen-selector obstruction to *additive* extension with one actual owner, even though reoptimizing the old selector might succeed.

### Standalone exact search on the concrete witness

```python
from itertools import combinations
n=10
verts=range(n)
C=[1,2,12,20,24]
E={frozenset((i,j)) for i,j in combinations(verts,2)
   if (i<5)==(j<5) or ((i<5<j+1) and (C[j-5]>>i&1))}
Q={frozenset(e) for e in [(0,2),(1,3),(1,4),(2,3),(2,4),(3,7),(4,8),(5,9),(6,7),(6,8),(7,9),(8,9)]}
S={0,1,5,6}
def edges(W): return {frozenset(x) for x in combinations(W,2)}
sets=[{i for i in verts if m>>i&1} for m in range(1<<n)]
cl=[W for W in sets if W and edges(W)<=E and not any(W<V and edges(V)<=E for V in sets)]
tri=[edges(W) for W in sets if len(W)==3 and edges(W)<=E]
assert not any(t<=Q for t in tri)
def extend(blocked,only_one=False):
    for W in sets:
        if Q & edges(W): continue
        needs=[edges(V) for V in cl if not V&W and not edges(V)&Q]
        bank=E-Q-blocked-edges(W)
        def rec(A):
            unsat=[V for V in needs if not V&A]
            if not unsat: return True
            if only_one and A: return False
            opts=min([[e for e in V&bank if not any(t<=Q|A|{e} for t in tri)]
                      for V in unsat],key=len)
            return any(rec(A|{e}) for e in opts)
        if rec(set()): return True
    return False
assert extend(set(),True)
assert not extend(edges(S))
```

The larger census uses the same search for all maximal independent owner sets, and retains the complete weak-precolor bank from the previous note. The remaining six min-one obstruction masks require an actual old-mark exchange or another proof principle. One should not assume they are reducible just because local single repairs exist.
