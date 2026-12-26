# Marked triangle cascades: complete three-seed chamber and sunflower law (transfer 651)

Source [Kind-Pasteur March 15 S116h2](https://github.com/eliottcassidy2000/math/commit/f5e8ccd04864c784eb0b283dfb32e67f5332baab). Its conclusion excluding H=7 is already known, but steps claiming the three triangles through a vertex must use three different outgoing and three different incoming arcs are false. The no-common-vertex case also does not force disjointness of the three named pairwise-intersecting triangles. A correct local reason is that the union of any connected family of directed triangles is strong. Three distinct cyclic triangles cannot fit on four sites (the maximum is two), so their union has at least five vertices. Cycle extension in a strong tournament supplies a fifth-cycle, which meets all three named triangles because the union has at most seven vertices. This supplies a fourth odd cycle on the *same* union; for pairwise-intersecting triangles it extends their clique in the conflict graph to K4. No need for an assumed common vertex or disjoint arcs. See the prior [small-budget SCC proof](https://github.com/eliottcassidy2000/each-problem/commit/e9a1a72cd71a6deba47c4414c16b6918f4fa8e48) for the elementary cycle extension argument. The older universal-vertex theorem for full conflict graphs is not claimed new.

## 1. Exact complete marked Venn chamber

Take three named directed triangles whose intersection graph is connected, and hold all their arcs fixed, including orientation. Every possible completion of their union can be classified by 7 Venn counts, in order of bitmasks 1,2,3,4,5,6,7 of the set of triangle names. Each triangle has total size three, and two names may not denote the same triangle. Canonicalize by the six permutations of triangle names.

For each template the table gives number of compatible orientations and completions **in aggregate** (not number of isomorphism classes), minimum odd cycles A, minimum directed triangles c3, minimum longer odd cycles L, minimum *additional* cycles U meeting all three named triangles, and minimum actual Hamilton paths H in the union. Minima in different columns need not be attained on one board.

| Venn key | sites | pair intersections | completions | min A | min c3 | min L | min U | min H |
|---|---:|---|---:|---:|---:|---:|---:|---:|
|0010111|4|2,2,2|0|--|--|--|--|--|
|0021110|5|2,1,1|16|6|4|2|3|13|
|0111101|5|2,2,1|16|4|3|1|1|9|
|0122100|6|2,1,0|512|6|4|2|3|17|
|1101002|5|2,2,2|16|4|3|1|1|9|
|1111110|6|1,1,1|512|10|6|4|5|25|
|1112001|6|2,1,1|512|7|4|3|4|15|
|1212100|7|1,1,0|32768|9|5|4|4|27|
|2202001|7|1,1,1|32768|15|6|9|12|31|

Thus in the six-site pairwise-intersecting loose triple with no common vertex (1111110), ten named odd cycles and five additional universal-to-the-three carriers are forced; the seven-site sunflower with common hub and disjoint petals forces fifteen odd cycles, twelve additional carriers and H>=31. This distinguishes the two geometries even when all three pair intersection sizes equal one. The smallest complete local cascade is H=9 and is realized on five sites, but merely omitting a triple from a conflict graph is not a physical triangle deletion.

### Literal replay

The exact count is **67,120** compatible completed labeled template boards across 40 compatible triangle orientations. JS replay enumerated all cycles by fixing the smallest vertex as directed cycle start, and computed alpha2 by literal disjoint support. As at most 7 sites, H=1+2A+4alpha2 exactly. The minima are exhaustive without classifying tournament isomorphism; the code below reproduces all entries.

```python
from itertools import product, permutations
from collections import Counter
keys=set()
for a in product(range(4),repeat=7):
    if not all(sum(a[j-1] for j in range(1,8) if j>>i&1)==3 for i in range(3)): continue
    n=sum(a)
    ints=[a[2]+a[6],a[4]+a[6],a[5]+a[6]]
    if not (4<=n<=7) or 3 in ints or sum(x>0 for x in ints)<2: continue
    images=[]
    for p in permutations(range(3)):
        b=[0]*7
        for j in range(1,8):
            t=sum(1<<p[i] for i in range(3) if j>>i&1)
            b[t-1]=a[j-1]
        images.append(tuple(b))
    keys.add(min(images))
total=0
for a in sorted(keys):
    V=[j for j in range(1,8) for _ in range(a[j-1])]
    n=len(V)
    triples=[[j for j,v in enumerate(V) if v>>i&1] for i in range(3)]
    seeds=[sum(1<<v for v in t) for t in triples]
    cnt=0
    mins=[10**9]*5
    for o in range(8):
        adj=[0]*n
        bad=False
        for i,t in enumerate(triples):
            if o>>i&1: t=t[::-1]
            for u,v in zip(t,t[1:]+t[:1]):
                if adj[v]>>u&1: bad=True
                adj[u]|=1<<v
        if bad: continue
        free=[(u,v) for u in range(n) for v in range(u+1,n)
              if not(adj[u]>>v&1 or adj[v]>>u&1)]
        for b in range(1<<len(free)):
            O=adj.copy()
            for i,(u,v) in enumerate(free):
                if b>>i&1: O[u]|=1<<v
                else: O[v]|=1<<u
            cyc=[]
            for r in range(n):
                def dfs(u,s,l):
                    if l>=3 and l%2 and O[u]>>r&1: cyc.append((s,l))
                    for v in range(r+1,n):
                        if not s>>v&1 and O[u]>>v&1: dfs(v,s|1<<v,l+1)
                dfs(r,1<<r,1)
            A=len(cyc)
            C3=sum(l==3 for s,l in cyc)
            U=sum(s not in seeds and all(s&m for m in seeds) for s,l in cyc)
            d2=sum(not(s&t) for i,(s,l) in enumerate(cyc) for t,_ in cyc[:i])
            mins=list(map(min,zip(mins,[A,C3,A-C3,U,1+2*A+4*d2])))
            cnt+=1
    print(''.join(map(str,a)),cnt,mins if cnt else None)
    total+=cnt
assert total==67120
```

The 4-site template has no compatible orientation. The proof of completeness is the Venn-cell classification rather than a random tournament sample.

## 2. Arbitrarily many disjoint petals

Let v be a common hub and let k marked directed triangles have pairwise disjoint other vertices. A hub-rooted odd cycle has a unique support S of petal labels it touches. For every nonempty S, the induced union of precisely those petals is strong on 2|S|+1 sites and therefore has a spanning odd cycle through v. The spanning cycles for distinct S differ. In particular there are >=2^k-1 mutually conflicting cycles through v, much stronger than counting the k marked triangles. This bound transfers to any ambient extension.

For |S|=2 and 3 the exact minima of the number of hub cycles touching every label of S are 2 and 6 respectively, *not* just one. To verify, fix the directed edges v->a_i->b_i->v; enumerate all 16/4096 between-petal orientations and all rooted odd cycles. Counts for r=1,2,3 are 1,2,6 (exact total minima 1,4,15). As these are literal S-classes they add without double counting. Consequently for all k:

    A_hub >= 2^k - 1 + binom(k,2) + 5 binom(k,3).

It is sharp for k<=3; those minimal completions have all inter-petal arcs pointed according to a total order of petal blocks. This ordered construction has an exact full polynomial for EVERY k, namely 1+a_k z. Outside the root the entire tournament is transitive, all cycles therefore include v. A cycle touching r>=2 specified petals must follow their block order; it can use one or both vertices of the first petal (starting at a), one or both of the last (ending at b), and one of three nonempty increasing selections in every middle petal. The number with even total selected vertices is 2*3^(r-2), since the first choice balances parity. For r=1 exactly one. Therefore

    a_k=k+sum_(r=2)^k binom(k,r) 2*3^(r-2)=(2*4^k-2+3k)/9,
    H=1+2a_k=(4*4^k+6k+5)/9.

Values k=1,2,3,4,5 give a_k=1,4,15,58,229; H=3,9,31,117,459. These are an upper construction on the minimum number of forced hub cycles, not an all-order extremality theorem. The open strengthening is whether every orientation of the between-petal arcs forces at least 2*3^(r-2) hub cycles touching all r petals. It is a literal marked cascade, not a claim about arbitrary families of directed odd cycles.

## 3. Archive and peer links

- [Conflict images](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/05-knowledge/results/session81_counterexample_families_20261028/CONFLICT_IMAGES.md): known SCC/forest obstruction, refined here by the actual Venn addresses.
- [Square-sum curvature and six-site closure](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/05-knowledge/results/square_sum_curvature_torsion_triangle_partitions_20261204/README.md): the disjoint-pair correction changes the minimum H independently of the minimum cycle count.
- [Rooted triangle-window shield](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/05-knowledge/results/radix_three_shields_20261116/TRIANGLE_WINDOW.md): a marked local closure budget, now partitioned by literal petal support.
- The peer's [single-arc packing derivative](https://github.com/eliottcassidy2000/each-problem/commit/c3a7cb47842c939caaac427e697233cc64893bbb) organizes changed cycles by named support. Here the supports of added hub cycles are independently recorded before scalar summation. Another peer's [exact-H arbitrary-depth merge rail](https://app.slack.com/archives/C0CR5PHT4LR/p1798245249021479) answers the preceding transfer's question for low coefficients. The marks in the sunflower theorem force a scalar lower bound but not an unrestricted H-spectrum result.
