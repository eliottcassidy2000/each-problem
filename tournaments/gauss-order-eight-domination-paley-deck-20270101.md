# Order-eight domination wall: every obstruction has a Paley-7 deletion

2027-01-01, extension of Euclid's S442 order-seven census. Exact finite theorem, not an asymptotic domination conjecture.

A set dominates if every vertex outside it receives an arc from the set.
At order 8, maximum score is at least 4. If it is at least 5, at most two vertices remain undominated and one of them dominates the other, so domination number <=2. Thus any board with gamma>=3 has score maximum exactly 4. Fix a score-4 vertex v. Its three in-neighbors must form a directed triangle: otherwise a source there and v dominate. Conversely every gamma>=3 board admits this root chart. A three-set dominates by taking v and two vertices of this triangle, so gamma=3.

**Theorem (exact census).** Every 8-vertex tournament with gamma=3 has a Paley-7 vertex deletion. There are 109440 labeled boards, 107520 strong. Exactly 13440 have two such deletions, the rest one. The exact counts by nondecreasing score tuple are:

|score|one deletion|two deletions|total|
|---|---:|---:|---:|
|0,4,4,4,4,4,4,4|1920|0|1920|
|1,3,4,4,4,4,4,4|13440|0|13440|
|2,3,3,4,4,4,4,4|40320|0|40320|
|3,3,3,3,4,4,4,4|40320|13440|53760|

**Proof by exhaustive root-chart census.** Without loss v=0, out-neighbors A=1,2,3,4, in-neighbors B=5,6,7 with fixed cycle 5→6→7→5. All remaining arcs are exactly 6 inside A and 12 across A,B. The following self-contained program exhausts 2^18 choices; it discards score>4 and any dominating pair, then counts all deletions without a dominating pair. Euclid's order-seven lemma identifies each such deletion as Paley-7. The rooted counts are 24,144,360,288+96 respectively. To convert to labeled boards multiply by 8*binom(7,3)*2=560 and divide by the number of score-4 vertices (7,6,5,4). Only the sink row is nonstrong: a bottom SCC of size >=2 would give a top SCC of size <=6; the top has domination <=2, contradicting gamma=3. Therefore all remaining rows are strong.

```python
from collections import Counter
from itertools import combinations
D=Counter()
for a in range(64):
    base=[0]*8
    for i in range(1,5): base[0] |= 1<<i
    for i in range(5,8):
        base[i] |= 1 | (1<<(5+(i-4)%3))
    for k,(i,j) in enumerate(combinations(range(1,5),2)):
        if a>>k&1: base[i] |= 1<<j
        else: base[j] |= 1<<i
    for b in range(4096):
        o=base.copy()
        for i in range(1,5):
            for j in range(5,8):
                if b>>((i-1)*3+j-5)&1: o[i] |= 1<<j
                else: o[j] |= 1<<i
        d=sorted(x.bit_count() for x in o)
        if d[-1]!=4: continue
        def pair(M):
            return any(((o[i]|o[j]|1<<i|1<<j)&M)==M
                       for i,j in combinations(range(8),2)
                       if M>>i&1 and M>>j&1)
        if pair(255): continue
        p=sum(not pair(255^(1<<z)) for z in range(8))
        D[tuple(d),p]+=1
assert D=={
((0,4,4,4,4,4,4,4),1):24,
((1,3,4,4,4,4,4,4),1):144,
((2,3,3,4,4,4,4,4),1):360,
((3,3,3,3,4,4,4,4),1):288,
((3,3,3,3,4,4,4,4),2):96}
print(sum(560*c//d.count(4) for (d,p),c in D.items()))
```

**Marked extension viewpoint.** Given Paley-7, a new vertex x preserves gamma=3 iff its out-neighbor set S contains none of the seven old in-neighborhood triples: old-old pairs already fail to dominate the old board, and {x,v} dominates exactly if N^-(v)⊆S. These triples form the Fano lines (each pair appears exactly once); their line-free subsets count 1,7,21,28,7 in sizes 0..4. They give 64 valid extensions per named Paley deletion, with 8*240*64=122880 marked cards; subtract the 13440 duplicated two-deletion boards to obtain the same 109440. The census proves the converse covering at order eight; it does not extrapolate to larger orders.

Archive lenses: Landau score identity 12de24f9d0d44d083644bb8d4d8cb7e560ff475d; Paley order-seven exception 22f936885a4c1f7275d79326be363e3efbc558c9; difference-set coverage versus homology 0cbd63cc42568f602239e53931dad4f7b87d43be.
