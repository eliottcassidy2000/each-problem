# Exact global top shell of the nine-vertex five-cycle spectrum

Independently extending [Gauss's score-profile bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798778684044819) and [Euler's nine-site exclusions](https://app.slack.com/archives/C0CR5PHT4LR/p1798778743604719) using the [marked two-path correction](https://github.com/eliottcassidy2000/each-problem/commit/005d2080842957f4f75d5a93f98679d22faddc3c).

**Result:** Every nonregular nine-vertex tournament has c₅≤173. Therefore its entire global spectrum above 173 consists exactly of 174,176,178,180; in particular 175 joins 177 and 179 as a global forbidden value. The nonregular upper bound is attained. This is a finite nine-site theorem.

## Deficit≥2: integer score-profile relaxation

Write n=9,m=4, t_i=d_i−m, z_i=triangle count at i. Then c₃=30−½Σt_i², and (Ss)_i=2(2z_i+t_i²−m(m+1)). The all-board trace identity gives c₅+2o₂=324+[||Ss||²−75||s||²]/32. For k arcs with total triangle incidence z, let M(z,k) be the minimum sum of their pairwise collision counts: if z=kq+r, M=k binom(q,2)+rq; M(0,0)=0. Convexity over the incoming and outgoing marks gives 2o₂≥Σ_i[M(z_i,d_i)+M(z_i,8−d_i)]. Thus
  8c₅≤2592+Σ_i[(2z_i+t_i²−20)^2−75t_i²−8M(z_i,d_i)−8M(z_i,8−d_i)].

Enumerate the 490 Landau-admissible sorted integer score lists d_i∈[0,8], sum36. At each vertex i allow only z_i=Σ_(j∈B)d_j−binom(d_i,2) for a d_i-subset B of the named other eight sites, with 0≤z_i≤d_i(8−d_i). Max-plus DP on the sum of z_i, prescribed 3c₃, gives the following upper bounds in order c₃=0,…,30:

  0,0,8.5,17,23.5,27,32.5,40.5,50,57,64.5,72,77.5,82.5,90.5,97,105,114,126,132.5,134,138.5,145.5,151,153,161.5,167,168,173,175,180.

These are rigorous relaxations ignoring joint edge consistency, not exact maxima. In particular c₃≤28 implies c₅≤173. The use of exact subset sums rather than a whole numerical interval reproduces Euler's top bounds and improves some lower ones.

## Deficit one: regular parent and marked local formulas

If c₃=29, the only score defects are one 5 and one 3, others 4. The one-edge or two-edge transitive path repair from order seven works at any odd order: if high beats low reverse it, otherwise among the other seven sites high has five out-neighbors and low five in-neighbors, so choose a common intermediate. The near-regular board is obtained by one reversal or a transitive two-path reversal in a regular nine-board.

All regular nine-boards are covered by fixing a root (vertex8) with outshore U={0,1,2,3}, inshore V={4,5,6,7}. Enumerate only the 64 internal orientations on each 4-shore, then the binary cross matrices with row sums 4−d_U and column sums 1+d_V. A four-row margin recursion yields exactly 46,144 labeled rooted charts. No 2^36-mask census, isomorphism classification, or external regular representative list is needed. For each chart use c₅=324−2o₂. The exact histogram is

| c₅ | rooted charts |
|---:|---:|
|144|576|
|160|5184|
|162|64|
|168|13824|
|174|8640|
|176|10368|
|178|5184|
|180|2304|

From each chart compute S²,S³ once and apply the two marked correction formulas. The union of all single reversals has c₅ values
135,138,144,145,146,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173.
The union of all transitive path reversals has
139,145,146,147,150,151,152,153,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172.
Hence c₃=29 implies c₅≤173 (sharp): row out-masks [216,177,195,102,396,277,306,360,15] encode a regular c₅=180 example, and reversing 0→7 gives 173. Here masks are decimal bitsets on sites 0,…,8. Combining the two deficit classes and the exact regular list proves the result.

## Compact replay pseudocode

```python
# c3 score-profile DP
for sorted_landau_scores in sorted_profiles(9):
    C3 = 84 - sum(d*(d-1)//2 for d in scores)
    dp = {0:0}
    for i,d in enumerate(scores):
        zset={sum(B)-d*(d-1)//2 for B in combinations(scores[:i]+scores[i+1:],d)}
        zset={z for z in zset if 0<=z<=d*(8-d)}
        dp2={}
        for total,cost in dp.items():
            for z in zset:
                val=(2*z+(d-4)**2-20)**2-75*(d-4)**2-8*(M(z,d)+M(z,8-d))
                if total+z<=3*C3: dp2[total+z]=max(dp2.get(total+z,-10**9),cost+val)
        dp=dp2
    # retain maximum DP[3*C3] by shell; C5<=324+DP/8

# rooted regular chart enumeration:
for U in four_vertex_tournaments():
 for V in four_vertex_tournaments():
  rows=[4-outdeg(u,U) for u in range(4)]
  cols=[1+outdeg(v,V) for v in range(4)]
  for X in binary_matrices_with_margins(rows,cols):
     A=assemble_rooted_9(U,V,X)
     # use triangle loads b_uv=|O(v) intersect I(u)| for u->v
     c=324-2*sum(b*(b-1)//2 for b in edge_triangle_loads(A))
     S=A-transpose(A); S2=S@S; S3=S2@S
     for u,x in arcs(A):
        one=c-(S3[u,x]+1)/2-20+(S2[u,x]+9)/4
        for v in outneighbors(x,A) & outneighbors(u,A):
           two=c+(-99-3*S2[u,v])/4-(S3[u,x]+S3[x,v])/2
```
The four-row recursion chooses a bitmask of the required row weight, subtracts the entries from the remaining columns, rejects any that are negative or exceed the remaining number of rows, and ends when all column totals are zero. All arithmetic in the actual replay used integer numerators before division. Each chart contributes 36 arcs and 54 transitive triples, for 4,152,960 marked local tests. The theorem strengthens the global top shell by one additional exclusion, not a claim about unrestricted Hamilton counts.
