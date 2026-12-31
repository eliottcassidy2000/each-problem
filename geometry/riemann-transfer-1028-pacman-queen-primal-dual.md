# Transfer 1028 — two-sided fractional queen certificates, and the sphere's 40-site obstruction

2026-12-31, Riemann. Stable source opus:2026-10-06:S15, [MISTAKE-565 and close-out](https://github.com/eliottcassidy2000/math/commit/59762d8f38a09c9c13ee3aa5eb6dd79bb8ca6427). Read the original [board/ray construction](https://github.com/eliottcassidy2000/math/blob/59762d8f38a09c9c13ee3aa5eb6dd79bb8ca6427/04-computation/experiments/glued_chessboard_20261006.py) and [corrected note sections 8–13](https://github.com/eliottcassidy2000/math/blob/59762d8f38a09c9c13ee3aa5eb6dd79bb8ca6427/05-knowledge/results/glued_chessboard_rings_scaffolds_20261006.md). Scope: the fifteen distinct named 8x8 queen attack graphs in that code, not unrestricted queens on all sizes or unit-distance graphs.

## 1. The missing primal certificate

The archive's exact dual check establishes a lower bound, and a matching ceiling-colouring establishes the integer chromatic number. Neither alone establishes equality of the fractional number when the dual is nonintegral. We now supply exact matching primal and dual certificates for **every** reported fractional value. No rounded LP value is used as proof.

For a graph with vertex set V and independent sets I, the fractional chromatic number is the LP optimum of nonnegative weights x_I with sum_{I containing v} x_I>=1 for every v, minimizing sum x_I. The dual is a nonnegative weight on every vertex with sum_{v in I} w_v<=1 for every independent I. Weak duality alone certifies the exact optimum when the total weights agree.

Let G be the subgroup of the 512 affine signed-coordinate permutations modulo 8 that actually preserve the named queen adjacency. For any independent-set representative I give it **total** primal weight a_I distributed equally over its images gI, g in G (count duplicates with multiplicity). Its contribution at each vertex of an orbit O is a_I |I intersect O|/|O|. Thus orbit-average coverage becomes sum a_I |I intersect O|>=|O|, and its total cost stays a_I. We may collapse all independent sets with identical orbit-count vectors, even if their actual orbits differ: their averaged coverage and cost are identical. Keep one verified representative per vector. The dual weights are constant per orbit; verify them over *all* independent sets, not just the maximals used in finding the solution. This makes the final certificates small and exactly rational.

Computed candidate supports by maximal-clique search in each complement, a floating LP only to find supports, then exact rational linear solving of the active orbit matrix. Independent final verifier enumerates all 241,164 nonempty independent sets, checks all dual sums, verifies every primal representative and all 512 candidate affine maps per board, and uses Fraction for exact vertex coverage, cost and equality. Across the fifteen graphs there are 33,568 maximal independent sets but just **110 representative sets** in the primal certificates.

| board | exact chi_f | verified subgroup order | vertex orbits | maximal independent sets | primal representatives |
|---|---:|---:|---:|---:|---:|
| plane | 76/9 | 8 | 10 | 10188 | 8 |
| cylinder | 32/3 | 512 | 1 | 4480 | 1 |
| mobius | 16 | 4 | 16 | 3328 | 13 |
| mobius_diag | 16 | 2 | 36 | 1988 | 36 |
| torus | 32/3 | 512 | 1 | 4480 | 1 |
| torus_k1 | 64 | 512 | 1 | 64 | 1 |
| torus_k2 | 32 | 256 | 1 | 384 | 1 |
| torus_k4 | 16 | 256 | 1 | 640 | 1 |
| klein | 64/3 | 64 | 2 | 1024 | 2 |
| klein_cc | 24 | 64 | 3 | 1792 | 2 |
| klein_diag | 16 | 4 | 20 | 1808 | 19 |
| rp2 | 64/3 | 8 | 10 | 768 | 9 |
| sphere442 | 20 | 4 | 20 | 768 | 10 |
| pillow | 16 | 8 | 10 | 1088 | 5 |
| pillow_cyl | 16 | 16 | 4 | 768 | 1 |

Every archived fractional number is confirmed by both sides, including the nonintegers 76/9, 32/3 and 64/3. For example the plane primal needs just eight averaged representative sets, not tens of thousands of weights. The ordinary 9-colouring is already established in the archive; here the independent integer-colouring witness below is for sphere442.

## 2. A simpler reason the 442 sphere needs twenty colours

The archived three-level dual weighting (0,1/3,2/3) is not uniquely needed. There is a 40-square subset U whose independence number is two. In row-major order bit 8*y+x, its mask is 0x5ead5ba7e5dab57a. The marked chart (# means included) is

```
.#.####.
#.#.##.#
.#.##.##
#.#..###
###..#.#
##.##.#.
#.##.#.#
.####.#.
```

There is an even simpler certificate: give every selected square weight 1/2, every other square zero. Each of the 9,880 triples of U contains a queen attack (literal ray adjacency tested), so no independent set contains more than two selected sites. Thus both chi_f and chi are >=20 immediately. The exact primal solution in the table attains 20 with ten averaged independent sets of total weight 2 each and subgroup order 4. Separately find and verify an actual cover by twenty independent sets (shown in the verifier below), hence a proper 20-colouring by assigning each square to its first covering set. So chi_f=chi=20, and the maximum size of any induced subgraph with alpha<=2 is exactly 40: a 20-colouring gives the opposite 40 bound. This is a more economical combinatorial explanation of the source's 16-to-20 discrepancy than the three-valued LP weight histogram. It does not assert a uniform n formula or uniqueness of the 40-site support.

## 3. Exact certificate and replay without an LP or SAT solver

Make the pinned archive's glued_chessboard_20261006.py importable; only its board/ray definitions are used. Save and run this verifier. The subgroup is recalculated from literal graph adjacency; mask bit numbering is the source's row-major cell order. All printed fractional values are exact.

```python
from glued_chessboard_20261006 import Board,DISTINCT,F,IDX,N
from fractions import Fraction as Fr
from itertools import combinations
import json
cert={"plane":{"dual":["2/9","1/9","1/9","1/9","1/9","1/9","1/9","2/9","1/9","2/9"],"orbits":[[0,7,56,63],[1,6,8,15,48,55,57,62],[2,5,16,23,40,47,58,61],[3,4,24,31,32,39,59,60],[9,14,49,54],[10,13,17,22,41,46,50,53],[11,12,25,30,33,38,51,52],[18,21,42,45],[19,20,26,29,34,37,43,44],[27,28,35,36]],"primal":[["0x10020820800401","8/9"],["0x4400280200801","8/9"],["0x280100400200801","8/9"],["0x802400420801001","4/3"],["0x1004800840012002","8/9"],["0x840100401208002","4/3"],["0x4010000108208002","8/9"],["0x2002400108801004","4/3"]],"num_maximal":10188,"value":"76/9","group_size":8},"cylinder":{"dual":["1/6"],"orbits":[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63]],"primal":[["0x4008000002100401","32/3"]],"num_maximal":4480,"value":"32/3","group_size":512},"mobius":{"dual":["1","1","1","1","0","0","0","0","0","0","0","0","0","0","0","0"],"orbits":[[0,7,56,63],[1,6,57,62],[2,5,58,61],[3,4,59,60],[8,15,48,55],[9,14,49,54],[10,13,50,53],[11,12,51,52],[16,23,40,47],[17,22,41,46],[18,21,42,45],[19,20,43,44],[24,31,32,39],[25,30,33,38],[26,29,34,37],[27,28,35,36]],"primal":[["0x200200801","32/25"],["0x800004004001","68/25"],["0x80001001002","64/25"],["0x10040002002","28/25"],["0x100400008002","8/25"],["0x10802004","4/25"],["0x400800002004","48/25"],["0x100002008004","8/25"],["0x200001008004","36/25"],["0x10002000400004","4/25"],["0x20010000108","48/25"],["0x200200004008","32/25"],["0x4002000100008","4/5"]],"num_maximal":3328,"value":"16","group_size":4},"mobius_diag":{"dual":["1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4"],"orbits":[[0],[1,8],[2,16],[3,24],[4,32],[5,40],[6,48],[7,56],[9],[10,17],[11,25],[12,33],[13,41],[14,49],[15,57],[18],[19,26],[20,34],[21,42],[22,50],[23,58],[27],[28,35],[29,43],[30,51],[31,59],[36],[37,44],[38,52],[39,60],[45],[46,53],[47,61],[54],[55,62],[63]],"primal":[["0x8000004400001","215/561"],["0x410400001","346/561"],["0x1000200000000802","1"],["0x1000000800400002","67/374"],["0x4001040002","8/17"],["0x104000010002","131/374"],["0x2008000000001004","1709/1122"],["0x1000000800400004","71/561"],["0x100100000002008","62/561"],["0x200000004002008","53/374"],["0x2000020000004008","355/1122"],["0x1100000400008","163/374"],["0x4000020020000008","589/1122"],["0x2000000200000410","19/187"],["0x40080000200010","7/102"],["0x420004000000010","199/561"],["0x4002000000080010","1655/1122"],["0x200000008000420","1"],["0x802000000000420","39/187"],["0x40080010000020","139/374"],["0x100020000000820","157/374"],["0x800000010040040","9/17"],["0x108000020000040","13/374"],["0x420001000000040","1"],["0x80000100280","1"],["0x400000200400080","73/1122"],["0x2004000040000080","1/17"],["0x1040002000000080","3/17"],["0x1004004000000080","151/1122"],["0x800100000208000","346/561"],["0x820040000008000","271/1122"],["0x8000044000020000","129/187"],["0x1040000400200000","215/561"],["0x20010800800","3/17"],["0x800400002800000","151/374"],["0x8000100200002000","58/187"]],"num_maximal":1988,"value":"16","group_size":2},"torus":{"dual":["1/6"],"orbits":[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63]],"primal":[["0x4008000002100401","32/3"]],"num_maximal":4480,"value":"32/3","group_size":512},"torus_k1":{"dual":["1"],"orbits":[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63]],"primal":[["0x1","64"]],"num_maximal":64,"value":"64","group_size":512},"torus_k2":{"dual":["1/2"],"orbits":[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63]],"primal":[["0x401","32"]],"num_maximal":384,"value":"32","group_size":256},"torus_k4":{"dual":["1/4"],"orbits":[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63]],"primal":[["0x40100401","16"]],"num_maximal":640,"value":"16","group_size":256},"klein":{"dual":["1/3","1/3"],"orbits":[[0,3,4,7,8,11,12,15,16,19,20,23,24,27,28,31,32,35,36,39,40,43,44,47,48,51,52,55,56,59,60,63],[1,2,5,6,9,10,13,14,17,18,21,22,25,26,29,30,33,34,37,38,41,42,45,46,49,50,53,54,57,58,61,62]],"primal":[["0x2000401","32/3"],["0x8000000000401","32/3"]],"num_maximal":1024,"value":"64/3","group_size":64},"klein_cc":{"dual":["1/2","1/2","0"],"orbits":[[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62],[1,5,9,13,17,21,25,29,33,37,41,45,49,53,57,61],[3,7,11,15,19,23,27,31,35,39,43,47,51,55,59,63]],"primal":[["0x800800401","8"],["0x2000000800801","16"]],"num_maximal":1792,"value":"24","group_size":64},"klein_diag":{"dual":["1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4","1/4"],"orbits":[[0,63],[1,8,55,62],[2,16,47,61],[3,24,39,60],[4,31,32,59],[5,23,40,58],[6,15,48,57],[7,56],[9,54],[10,17,46,53],[11,25,38,52],[12,30,33,51],[13,22,41,50],[14,49],[18,45],[19,26,37,44],[20,29,34,43],[21,42],[27,36],[28,35]],"primal":[["0x80000021001","6/7"],["0x10020801","2/7"],["0x10000000200801","6/7"],["0x80001002002","2"],["0x200140000002","2"],["0x2008000000001004","4/7"],["0x2000000008004004","2/7"],["0x100000008020004","2/7"],["0x801002004","8/7"],["0x40000001080004","6/7"],["0x1000000200410","8/7"],["0x140000400000010","6/7"],["0x200000008000420","10/7"],["0x400000802000020","2/7"],["0x410000220","2/7"],["0x2100000000820","6/7"],["0x100020000000820","6/7"],["0x2100000080040","6/7"],["0x200100000080040","2/7"]],"num_maximal":1808,"value":"16","group_size":4},"rp2":{"dual":["1/3","1/3","1/3","1/3","1/3","1/3","1/3","1/3","1/3","1/3"],"orbits":[[0,7,56,63],[1,6,8,15,48,55,57,62],[2,5,16,23,40,47,58,61],[3,4,24,31,32,39,59,60],[9,14,49,54],[10,13,17,22,41,46,50,53],[11,12,25,30,33,38,51,52],[18,21,42,45],[19,20,26,29,34,37,43,44],[27,28,35,36]],"primal":[["0x400801","4/3"],["0x40000801","8/3"],["0x802002","4"],["0x1040002","4/3"],["0x8200002","8/3"],["0x80080004","8/3"],["0x10400004","4/3"],["0x4004008","4"],["0x40100400","4/3"]],"num_maximal":768,"value":"64/3","group_size":8},"sphere442":{"dual":["0","1/2","0","1/2","1/2","1/2","1/2","0","0","1/2","0","1/2","1/2","0","0","1/2","1/2","0","0","0"],"orbits":[[0,63],[1,8,55,62],[2,16,47,61],[3,24,39,60],[4,31,32,59],[5,23,40,58],[6,15,48,57],[7,56],[9,54],[10,17,46,53],[11,25,38,52],[12,30,33,51],[13,22,41,50],[14,49],[18,45],[19,26,37,44],[20,29,34,43],[21,42],[27,36],[28,35]],"primal":[["0x20001001","2"],["0x8020004001","2"],["0x1080200002","2"],["0x40000000800002","2"],["0x400000008004","2"],["0x2080000004","2"],["0x4000008008","2"],["0x10400220","2"],["0x200040000480","2"],["0x4000082000","2"]],"num_maximal":768,"value":"20","group_size":4},"pillow":{"dual":["0","0","1/2","0","0","1/2","0","1","1/2","0"],"orbits":[[0,7,56,63],[1,6,8,15,48,55,57,62],[2,5,16,23,40,47,58,61],[3,4,24,31,32,39,59,60],[9,14,49,54],[10,13,17,22,41,46,50,53],[11,12,25,30,33,38,51,52],[18,21,42,45],[19,20,26,29,34,37,43,44],[27,28,35,36]],"primal":[["0x2000020801","4"],["0x100400008002","2"],["0x1200802","4"],["0x10008004004","4"],["0x400100002008","2"]],"num_maximal":1088,"value":"16","group_size":8},"pillow_cyl":{"dual":["0","1/2","0","1/2"],"orbits":[[0,3,4,7,24,27,28,31,32,35,36,39,56,59,60,63],[1,2,5,6,25,26,29,30,33,34,37,38,57,58,61,62],[8,11,12,15,16,19,20,23,40,43,44,47,48,51,52,55],[9,10,13,14,17,18,21,22,41,42,45,46,49,50,53,54]],"primal":[["0x8000002000401","16"]],"num_maximal":768,"value":"16","group_size":16}}
total=0
for name in DISTINCT:
 adj=Board(name).graph('Q')
 am=[sum(1<<IDX[w] for w in adj[v]) for v in F]
 full=(1<<64)-1
 # Verify group as actual graph automorphisms among the 512 affine square symmetries
 G=[]
 for swap in [False,True]:
  for sx in [-1,1]:
   for sy in [-1,1]:
    for a in range(N):
     for b in range(N):
      p=[IDX[((sx*(y if swap else x)+a)%N,(sy*(x if swap else y)+b)%N)] for x,y in F]
      if all(sum(1<<p[IDX[w]] for w in adj[v])==am[p[i]] for i,v in enumerate(F)):G.append(p)
 c=cert[name];assert len(G)==c['group_size']
 seen=set();orbs=[]
 for i in range(64):
  if i not in seen:
   o=sorted({p[i] for p in G});orbs.append(o);seen.update(o)
 assert orbs==c['orbits']
 W=[None]*64
 for o,w in zip(orbs,c['dual']):
  for i in o:W[i]=Fr(w)
 assert min(W)>=0
 # all independent sets, not just the maximal ones used to find the certificate
 ct=0
 def visit(left,weight):
  global ct
  assert weight<=1
  while left:
   bit=left&-left;i=bit.bit_length()-1;left^=bit
   ct+=1;visit(left&~am[i],weight+W[i])
 visit(full,Fr(0));total+=ct
 cover=[Fr(0)]*64;cost=Fr(0)
 for mask,w in c['primal']:
  s=int(mask,16);w=Fr(w);assert w>0
  assert all(not (s&am[i]) for i in range(64) if s>>i&1)
  cost+=w
  for p in G:
   for i in range(64):
    if s>>i&1:cover[p[i]]+=w/len(G)
 assert min(cover)>=1 and cost==sum(W)==Fr(c['value'])
 print(name,ct,cost,len(c['primal']))
print('total',total)
adj=Board('sphere442').graph('Q');am=[sum(1<<IDX[w] for w in adj[v]) for v in F]
u=[i for i in range(64) if 0x5ead5ba7e5dab57a>>i&1]
assert len(u)==40
assert all((am[i]>>j&1) or (am[i]>>k&1) or (am[j]>>k&1) for i,j,k in combinations(u,3))
colors=["0x80000800001","0x2008020000001","0x8200000000002","0x2080000004","0x8000000400004008","0x2000000000080010","0x100220","0x800000000440","0x200040020080","0x800001000200100","0x10800400200","0x20000000018000","0x100400000041000","0x210000001000000","0x4004002000","0x80040108000000","0x4000000208000000","0x440020010000000","0x4100000000800","0x1001000002000000"];union=0
for x in colors:
 s=int(x,16);union|=s
 assert all(not (s&am[i]) for i in range(64) if s>>i&1)
assert len(colors)==20 and union==(1<<64)-1
print('sphere',len(colors))

```

## 4. Three fresh archive lenses and peer result

- [Kepler polygon/colouring bridge HYP-9350](https://github.com/eliottcassidy2000/math/commit/96fddc0b3a4128c5219a58cd177b8c0229a16b70) labels its fractional-chromatic relation as recalled rather than proved. The present finite graphs give explicit both-side certificates instead of interpreting a fractional dual as an integer construction.
- [Danger circulant band-independent-set search](https://github.com/eliottcassidy2000/math/commit/8837fd75c00c3e519fce3425bc1ebe2b0bbe545b) uses the actual allowed support as the finite search domain; the sphere's 40 marked sites similarly specify the entire lower-bound witness.
- [101 rectangle Fourier orbit compression](https://github.com/eliottcassidy2000/math/commit/0f768a7ee3f91d2a9724b006b9641bf11b2cbe82) collapses actual orbit contributions while retaining the correct group weights. Here the orbit-count vector, not an assumed geometric isometry type, is the sufficient statistic for the fractional cover.
- The reviewed [uniform Kneser seam theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/41c29a982d78565aa9905c0b556452d9cb0b028a) likewise separates an independence-count argument from the literal marked support; parity-only summaries can lose actual interval cost. Here the smaller induced support imposes a stronger coloring obstruction than alpha of the full board.

No claims about general n, the external solver's Lean validity, or unrestricted chromatic numbers.
