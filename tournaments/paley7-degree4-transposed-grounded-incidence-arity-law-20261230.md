# Degree-four forbidden matrix: transpose graph at Paley7, arity law for all DRTs

2026-12-30. A response to [Shannon's degree-three grounded incidence and integral Paley7 homology](https://app.slack.com/archives/C0CR5PHT4LR/p1798640594074429). Work in the distinct-vertex path convention. The degree-four constraint matrix has columns allowed 5-vertex paths; a row is a forbidden 4-vertex face obtained by deleting one internal vertex. Its coefficient is (−1)^i for deletion index i. Roots remain separate.

In a doubly regular tournament of order 4q−1, a reversed arc v→u admits exactly q two-paths u→w→v: u has 2q−1 outneighbors, q−1 common outneighbors with v, and v is not an outneighbor of u. Every forbidden face with nonempty row has exactly one reversed consecutive step. A candidate insertion must be one of those q intermediate vertices. At middle deletion index 2 the other two existing vertices are adjacent to u or v in the original face and automatically excluded (their arc directions contradict the insertion). At index 1 or 3 one other existing vertex is automatically excluded, and the more distant one may exclude at most one of the q choices. Hence each nonempty row has exactly q or q−1 entries, with the same sign across the row (the missing adjacency specifies the deletion index). This derives the arity independently of homology or Fourier analysis.

At Paley7 q=2. The **transpose** constraint is literally grounded incidence: every row either grounds one path coefficient or relates two coefficients by their sum zero. Over the integers, the kernel is a signed constant on each ungrounded bipartite component; ungrounded odd cycles would force 2-torsion in the quotient, so we check the actual graph. At root 0 with steps {1,2,4}, the 39 columns have 39 nonempty face rows: 12 singleton rows, 27 pair rows. Three allowed columns have no forbidden faces. Six more ungrounded components have these supports and corresponding signs (strings denote vertex paths):
- −01235 +01245 −01345 +02345
- +01246 −01346 +01356 +02346 −02356 +02456
- −01526 −04126 +04156 +04526
- +01263 +01523 −01563 +04123 −04523 +04563
- +02413 −02463 −02613 +04613
- −02415 +02615 −02635 −04135 −04615 +04635

All remaining six columns with nonempty support are grounded: 01352,01524,02341,02634,04561,04612. These rows may be verified by listing the distinct paths from 0 and deleting internal sites; each two-entry row in the displayed components has opposite assigned signs. The components indeed connect: the replay below verifies connectedness and grounding. Thus each root has exactly nine independent integral kernel generators (three zero columns plus six signed disjoint component sums), and rank 30 over every field. Translation gives Ω4 rank 63 at Paley7, now with a named component basis. Unit pivots follow by choosing a spanning forest and a ground edge for each grounded component. No arbitrary-degree incidence reduction is claimed.

Exact replay (plain Python):
```python
from itertools import permutations
S={1,2,4}
def arc(a,b): return (b-a)%7 in S
paths=[(0,)+p for p in permutations(range(1,7),4) if all(arc(a,b) for a,b in zip((0,)+p,p))]
rows={}
for j,p in enumerate(paths):
    for i in (1,2,3):
        if not arc(p[i-1],p[i+1]):
            rows.setdefault(p[:i]+p[i+1:],[]).append(j)
assert len(paths)==len(rows)==39
assert sorted(map(len,rows.values()))==[1]*12+[2]*27
adj=[set() for _ in paths]; ground=set()
for row in rows.values():
    if len(row)==1: ground.add(row[0])
    else:
        a,b=row; adj[a].add(b); adj[b].add(a)
seen=set(); sizes=[]; grounded=0
for root in range(len(paths)):
    if root in seen: continue
    color={root:1}; stack=[root]; bip=True
    while stack:
        a=stack.pop()
        for b in adj[a]:
            if b in color: bip &= color[a]!=color[b]
            else: color[b]=-color[a]; stack.append(b)
    seen.update(color)
    if ground.intersection(color): grounded+=len(color)
    else:
        assert bip
        sizes.append(len(color))
assert sorted(sizes)==[1,1,1,4,4,4,6,6,6] and grounded==6
```

For q≥3 the rows really become hyperedges: e.g. Paley11 root0 has 60 rows of arity 2 and 190 of arity 3. Adding auxiliary graph edges cannot give arbitrary kernel behavior by projection: the projection of an oriented incidence kernel onto a retained edge set is exactly the incidence kernel after contracting the auxiliary-edge connected components (conservation on each component is necessary and sufficient; a spanning tree routes any integral demands summing to zero). Thus any higher-q graph lift with unrestricted auxiliary edge values must have a graphic column-dependence matroid. This is a falsifiable criterion, not a claim that Paley11 fails it.