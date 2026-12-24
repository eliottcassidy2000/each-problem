# S333: sharp gaps below the binary cycle-rank bound for perfect matchings

Source [ABSOLUTE_MARKED_TARGETS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/ABSOLUTE_MARKED_TARGETS.md). Pass 242, actual index 5391, Dec 24, 2026.

The source constructs any positive N as the number of perfect matchings of a simple balanced bipartite graph with |E|=|V|−1 and O(log N) vertices. It gives the cardinality bound N≤2^(c−1) from cycle rank. Here there are two universal sharp forbidden intervals below that bound, and an exact equality structure. These are actual integer obstructions to the disconnected trijection carrier and to the highest matching-section coefficient.

Let G be any simple finite graph with at least one perfect matching M0. Set r=|E|−|V|+c, c connected components; the binary cycle space has dimension r. Let P be the number of perfect matchings.

**Theorem.** Exactly one of these alternatives holds:
* P=2^r;
* P=3·2^(r−2) (possible only for r≥2);
* P≤5·2^(r−3) (the actual noninteger bound is interpreted literally).
Equivalently neither (3/4,1) nor (5/8,3/4) of the binary capacity can be attained. Equality P=2^r holds iff the union of nonbridge edges consists of vertex-disjoint cycles alternating with M0. The other two boundary values are attainable for every r≥2 and r≥3 respectively in simple balanced bipartite graphs, even imposing |E|=|V|−1 by neutral padding.

## Proof: every forbidden event is an affine flat

For any perfect matching M, C=M xor M0 is in the cycle space V. Conversely for C∈V, M0 xor C is a matching iff at every vertex at most one incident edge outside M0 belongs to C. To see this, the support C has even degree at each vertex; if no nonmatching edge is chosen, parity excludes the matching edge. If exactly one nonmatching edge is chosen, parity forces the matching edge too, so exactly one survives in the xor. If at least two nonmatching edges are chosen, the resulting degree is at least two and impossible. Thus the bad vectors are precisely the union, over pairs of incident nonmatching edges e,f, of the simultaneous equations C_e=C_f=1.

Each coordinate is a linear functional on V. A nonempty bad event is an affine flat of codimension one or two: rank-one if the two nonzero linear functionals are identical, rank-two if independent. If any rank-one event occurs, at least half the vectors are bad and P≤2^(r−1). Otherwise every nonempty bad event has exactly 2^(r−2) vectors. If there is only one distinct event then P=3·2^(r−2). If at least two are distinct, their intersection is either empty or has dimension ≤r−3, since equal-dimensional affine flats with same dimension of intersection are equal. The union thus has at least 2·2^(r−2)−2^(r−3)=3·2^(r−3) vectors. So P≤5·2^(r−3). This proof also handles r=0,1, where two codimension-two events cannot occur; the alternatives should be read as upper bounds with their stated possibility conditions.

For binary equality no forbidden event can be nonempty. Any two incident nonmatching edges in the nonbridge support give two nonzero linear coordinate functionals; over F2 they are identical or independent, either way simultaneous 1 is possible. Hence at most one nonmatching nonbridge edge meets each vertex. Every cyclic edge lies on a cycle, so each vertex in the nonbridge support must have ≥2 such incident edges. It follows that every such vertex has precisely two, one in M0 and one not. The support is therefore a disjoint union of alternating simple cycles. Conversely any binary union of these cycles toggles a perfect matching, proving equality.

A further exact characterization: P=3·2^(r−2) iff there is no rank-one forbidden event, and all nonempty forbidden pairs define the same codimension-two affine flat. This condition is checkable by binary linear algebra, rather than enumerating matchings.

## Sharp physical constructions

For r=2 use K3,3 minus two disjoint edges: 7 edges,6 vertices, cycle rank2, exactly 3 perfect matchings by inclusion-exclusion. Disjoint alternating C4 factors multiply by two and increment cycle rank by one, giving 3·2^(r−2).

For r=3 take the directed acyclic network s→a,b→u→c,d→t (two independent doubling cells, with arcs s-a,s-b,a-u,b-u,u-c,u-d,c-t,d-t) and additionally s→t. It has 7 labels,9 arcs, exactly five s→t paths. Apply S333's permanent construction: duplicate left/right labels, add diagonals for all except s and one return t→s. It has 14 vertices,16 edges, connected (contracting an arbitrary matching gives the underlying connected network), so cycle rank3. Perfect matchings are exactly the five paths. Add C4 factors to attain 5·2^(r−3) for every r≥3.

In both examples connect disjoint components by one cross-edge bridge at a time if a connected balanced graph is desired; such a bridge can occur in no perfect matching because each side has equal left and right sizes. This leaves r and P unchanged. For the original budget |E|=|V|−1, instead add neutral K2 components until c=r+1. Each adds one edge and two vertices, leaves cycle rank and P unchanged. Binary equality is attained by disjoint C4 plus the necessary neutral K2. Thus every advertised boundary is physically sharp in the trijection carrier.

In particular any nonpower N with 3·2^(r−2)<N<2^r needs cycle rank at least r+1, even if arbitrary disconnectedness is allowed. E=V−1 then needs at least r+2 components instead of the information-only r+1. The forbidden interval (5·2^(r−3),3·2^(r−2)) gives another gap at a fixed budget. These are necessary, not sufficient, criteria for arbitrary N.

## Literal verification

Enumerate all labelled bipartite graphs on n+n vertices for 1≤n≤4. Evaluate P by permanent subset DP, graph connectivity by BFS and r=E−2n+c. Among graphs with a perfect matching the counts are 1,7,247,37823 respectively. Every graph obeys both gaps. The theorem itself is field-independent for integer counts because the cycle-space control is just binary incidence. Reproducer:

```python
for n in range(1,5):
 count=0
 for m in range(1<<(n*n)):
  row=[(m>>(i*n))&((1<<n)-1) for i in range(n)]
  dp=[0]*(1<<n); dp[0]=1
  for S in range(1,1<<n):
   i=S.bit_count()-1
   dp[S]=sum(dp[S^(1<<j)] for j in range(n) if S & row[i] & (1<<j))
  P=dp[-1]
  if not P: continue
  count+=1; E=sum(x.bit_count() for x in row)
  seen=set(); c=0
  for v in range(2*n):
   if v in seen: continue
   c+=1; seen.add(v); Q=[v]
   for i in Q:
    for j in range(n):
     if i<n: y=j+n; edge=row[i]>>j&1
     else: y=j; edge=row[j]>>(i-n)&1
     if edge and y not in seen: seen.add(y); Q.append(y)
  r=E-2*n+c; B=2**r
  assert P==B or 4*P==3*B or 8*P<=5*B
 assert count==[1,7,247,37823][n-1]
```

Three archive bridges: S333 disconnected carrier/permanent decoder, S331 interlacement circuit-nullity and matching sections, S332 hidden binary payload. The user's two-endpoint checkerboard observation similarly exposes what scalar counts fail to see: here one local simultaneous-coordinate prohibition removes an entire affine flat, rather than only a single possible matching. At a tight tournament section the permanent is a normalized top coefficient, so these gaps constrain that carrier; they do not unmark the lower terms or prove Chan–Pak.
