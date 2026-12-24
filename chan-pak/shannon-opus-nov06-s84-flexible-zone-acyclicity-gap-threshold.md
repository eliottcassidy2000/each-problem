# Exact 7/21 flexibility thresholds inside square coherence
Rotation 132/5413, opus 2026-11-06 S84, [archive letter](https://github.com/eliottcassidy2000/math/commit/bb0a7d440834ce72506a05d068956aceb214ed6c), THM-4891. S84 showed that square-coherent and hexagon-coherent relaxations separately admit 7 and 21 at order five. We identify a much narrower intermediate relaxation, using actual named flexible comparison pairs, and give an all-order acyclicity theorem.

## 1. Exact all-order acyclicity threshold
Let F be a simple graph on the label set. Orient adjacent-transposition edges of the permutohedron by a preferred order of the swapped pair {a,b}, allowed to depend on the SET S of labels preceding the pair (not their order). For pairs outside F their preference is independent of S. Call these orientations F-flexible; the actual nonconstant pairs can be a subset of F. This is exactly a square-coherent orientation with zone-wide coherence retained off F.

**Theorem. Every F-flexible orientation is acyclic if and only if F is triangle-free.**

Proof: assume F triangle-free, and suppose a directed cycle exists. Every pair outside F can only switch in one direction, so its relative order remains constant on the entire cycle. Fix those orders and take their transitive closure P, a poset because all appear in a common permutation. Every permutation on the cycle is a linear extension of P. Incomparable pairs must be edges of F. An antichain of size three would be a triangle in F, so P has width at most two. By Dilworth split the labels into at most two chains. Adjacent incomparable a,b are in opposite chains. Their preceding set in any extension where they are adjacent consists of exactly all earlier elements of their respective chains. Thus along this linear-extension graph the preference for this pair is constant, despite its context-dependent definition on the full permutohedron. Count the pairs in their preferred order (use the induced preference for each incomparable pair and any fixed order for comparables). This increases by one at every directed adjacent swap. No cycle can exist.

Conversely if F contains a triangle, fix the other labels after those three. On the six permutations of the triangle, the available three pair contexts at the empty prefix and the singleton prefixes give six independent choices. Orient the six-cycle cyclically; choose all other contexts arbitrarily while keeping nonflex pairs constant. This is square-coherent by construction and contains a directed cycle. QED. This is a sharp support criterion, not a claim that all orientations with a triangular flexible graph are cyclic.

## 2. Minimum flexibility for 7 and 21 at order five (finite exact)
Specify 0 preference if smaller label first at a sink, 1 if larger first. Let ordered pair list be lexicographic. For a flexible pair, compress the subset of the other three labels in increasing order to a 3-bit integer r; its preference is bit r of an 8-bit mask. For a fixed pair use one constant bit.

At n=5 the smallest flexible graph allowing 7 sinks has **one edge**. The smallest allowing 21 sinks has **four edges**. Among all four-edge graphs, ONLY the four-cycle plus isolated vertex permits 21. This graph is triangle-free, so every orientation in that minimal class is automatically acyclic. Thus the square-coherent gap at 21 is not broken by a collection of four arbitrary exceptions: it is broken by a cycle of four named zones, while 7 can be broken by one exceptional context of one zone.

Complete maxima:
|flexible edges|lex representative (zero-based pair labels)|maximum sinks|
|---:|---|---:|
|0|none|15|
|1|01|16|
|2|01,02|18|
|2|03,12|17|
|3|01,02,03|18|
|3|01,02,12|18|
|3|01,03,12|19|
|3|03,04,12|18|
|4|01,02,03,04|19|
|4|01,02,03,12|19|
|4|01,03,04,12|20|
|4|02,03,12,13|21|
|4|02,04,12,13|20|
|4|04,12,13,23|18|

For 7, flex pair 01, all other 9 constant bits packed lex low-first, mask 131. Flexible mask 254 (one context differs from coherent mask 255). It has seven sinks, acyclic since graph is one edge. With the fixed pair 01 there are exactly 48 assignments of other bits and one-bit context exceptions producing 7. With no flex edges the archived tournament spectrum at n=5 excludes 7 and21; direct enumeration of 1024 constant boards confirms. The one-edge family has every count 1..16; two intersecting flexible edges every count 1..18, and two disjoint every count 1..17 (literal subset-sum check).

For 21, flex pairs (02,03,12,13) in that order, masks (66,197,24,172); fixed pairs (01,04,14,23,24,34) mask 18. Its sinks:
01234, 01342, 01423, 02314, 12034, 12340, 13402, 14023, 14230, 23014, 23140, 23401, 30142, 30214, 34012, 34201, 40123, 40231, 40312, 42130, 42301.
Direct adjacency reconstruction visited all 120 vertices in topological sorting. Each of its four flexible context cubes has exactly six crossing edges (disagreeing adjacent contexts); a single exact bit flip for 7 has three. These are witnesses, not a minimum total hexagon-defect assertion.

## 3. Exact maximum search proof/replay
Each permutation requires four literal preferences. For fixed nonflex assignments, discard permutations that violate any such preference, and record each surviving permutation as conjunction of at most k flexible literals. To maximize #satisfied conjunctions, recurse only on a variable demanded in both signs. Branching on its two possible choices removes precisely the incompatible candidates. If no variable is requested in opposite signs, every remaining candidate can be satisfied simultaneously; choose the common signs. Upper bound at any node is the number of remaining candidates, so pruning at current best is safe. Enumerate all unlabeled flexible-graph types by taking the minimum edge mask under S5 relabelings. The search through k=4 used 2944 constant boards and 127650 recursive nodes; no heuristic assumption. The following concise reference code spells out the exhaustive certificate (standard Python):
```python
from itertools import permutations, combinations
n=5
pairs=list(combinations(range(n),2))
ix={e:i for i,e in enumerate(pairs)}
ps=list(permutations(range(n)))
maps=[[ix[tuple(sorted((p[a],p[b])))] for a,b in pairs] for p in ps]
seen=set()
for k in range(5):
  for mask in range(1<<10):
    if mask.bit_count()!=k: continue
    c=min(sum(((mask>>i)&1)<<m[i] for i in range(10)) for m in maps)
    if c in seen: continue
    seen.add(c)
    sp=[i for i in range(10) if mask>>i&1]
    fx=[i for i in range(10) if not mask>>i&1]
    rows=[]
    for p in ps:
      f=v=0; lits=[]; S=set()
      for a,b in zip(p,p[1:]):
        j=ix[tuple(sorted((a,b)))]; s=int(a>b)
        if j in sp:
          r=sum((x in S)<<i for i,x in enumerate(x for x in range(5) if x not in (a,b)))
          lits.append(2*(8*sp.index(j)+r)+s)
        else:
          i=fx.index(j); f|=1<<i; v|=s<<i
        S.add(a)
      rows.append((f,v,tuple(lits)))
    best=0
    def dfs(R,assigned):
      global best
      if len(R)<=best: return
      cnt=[0]*(16*k)
      for L in R:
        for l in L:
          if (l//2) not in assigned: cnt[l]+=1
      j=max(range(8*k),key=lambda j:min(cnt[2*j],cnt[2*j+1]),default=-1)
      if j<0 or min(cnt[2*j],cnt[2*j+1])==0:
        best=len(R);return
      for b in (0,1):
        dfs([L for L in R if 2*j+1-b not in L],assigned|{j})
    for x in range(1<<len(fx)):
      dfs([L for f,v,L in rows if x&f==v],set())
    print(k,[pairs[j] for j in sp],best)
```

## 4. Further odd-order maximum
Let f(n) be the unrestricted square-coherent maximum. For arbitrary cut n=a+b, fix the first a LABEL SET. Within the two blocks the oriented rules are still square-coherent on their own labels; omit the boundary adjacency and count at most f(a)f(b). Thus f(n)<=binom(n,a)f(a)f(b), or normalized extrema are submultiplicative. Using archived f(5)=25 and f(2)=1 gives **f(2h+1) <= (5/6)(2h+1)!/2^h for h>=2**, a strict improvement over the old disjoint-pair bound. In particular f(7)<=525. A finite constructive lower bound f(7)>=422 was obtained by annealing and then checked by exhaustive permutation evaluation (not an extremality claim). Reproducible bit bank: enumerate numeric keys 64*S+8*a+b in increasing order, a<b, S a subset mask disjoint from {a,b}, n=7. Pack four successive preference bits low-to-high in each hex character:
6261388d3f3240e4dbe21be3a219038f4fe8417105fb1f5a1f952d842cba08d92f9255fe71141f948afe880edc5fb84a087baebcdd4904a0c1f5f1ad7f14d3b7906e535cd82800596496651ec941d1d9d67c586b
Exactly 672 variables, 5040 permutations checked. This witness is not claimed acyclic. The exact maximum remains open between 422 and 525.

## 5. Niche roots and crosslinks
* [March20 opus S92r](https://github.com/eliottcassidy2000/math/commit/760e42a9fd8d6ff9540d070b03e8e9b82d4fa10a): k-nacci Vieta/Newton identities and p3=7 correlation, explicitly not causal. Here 7 is actually forced into the relaxed spectrum by one physical marked context; no identification with that polynomial statistic.
* [July03 mac-mini S29](https://github.com/eliottcassidy2000/math/commit/004d06be589e2af64e883c990a9b532525ac2513): weak rational witness denominator vs actual safe measure; likewise one may count context violations rather than arbitrary orientation-space distance and thereby isolate the first failure.
* [July13 Klein S294](https://github.com/eliottcassidy2000/math/commit/3cac2e27d8546e3addabc0e8f34caf834cf30562): partial Farey overlap requires simultaneous cluster data, not pairwise decay; our 21 exception likewise depends on the *topology* of the four free pairs, not just their number.
* Littlewood's current S309 fresh-root covariance and Germain's S197 clone conflict pair emphasize preserving shared names before quotienting. Euler's Fano overlap and current arc-vs-vertex packing rank illustrate the same obstruction: a triangle of flexible pairs is the exact all-order acyclicity obstruction, whereas C4 provides the 21 witness without cyclic orientation. Distinguish flexibility of the permutohedron from Hamilton-path counts of genuine tournaments.
