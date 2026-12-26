# Petersen three-port inflation: exact flow-resistance shells

Transfer 824/5413, index560, [Opus March 16 S90cl](https://github.com/eliottcassidy2000/math/commit/fb733f8a9895165481b3f06dc2cf14ea24f2e0cb). The archive contrasts primes and snarks. The analogy is not a complexity reduction: the group of all cubic F2²-flows exists, while the nowhere-zero constraint is nonlinear. P vs NP does not follow from the existence of a formal group. The cubic Kneser classification is elementary: for k≥1, binom(n−k,k)=3 forces (n−k,k)=(3,1) or (3,2), giving K4 as KG(4,1) and Petersen as KG(5,2). Thus the old uniqueness claim must restrict to k≥2. We use no archived snark density table.

## Weighted boundary profile

A flow is a value in F2² on each undirected edge, with XOR of incident values zero at every vertex. The resistance used here is the minimum number of zero edges, as in the [flow-resistance literature](https://upcommons.upc.edu/bitstreams/1d867930-9038-4ffd-bf6e-5332b79c227d/download#page=20), not the minimum uncolored edges of a partial proper Tait coloring. The three nonzero values at a cubic vertex must all differ if all are nonzero.

Let P be Petersen, with edges (i,i+1),(i+5,(i+2 mod5)+5),(i,i+5), i in Z/5, first endpoints modulo5. Remove vertex0, retaining its three ports. Give each internal zero edge weight z, each nonzero edge weight1, and leave port edges unweighted. Every possible boundary word obeying XOR zero belongs to one of precisely three types A=(1,2,3), B=(0,a,a) with a≠0, C=(0,0,0). Ordered port placements and colors are literal; the following polynomial is per specific word, not summed over its orbit.

```
coefficient indexed by exponent 0..12:
A = [0,36,54,94,36,24,6,6,0,0,0,0,0]
B = [6,24,86,52,52,18,14,0,2,2,0,0,0]
C = [12,36,72,42,63,0,12,18,0,0,0,0,1]
```

These are exact finite integers. Each sums to256: the number of inner extensions of a feasible boundary is 4^4. Proof of the table by exhaustive cycle-space enumeration is below. A(0)=0 is the ordinary noncolorable three-pole, but B(0)=6 and C(0)=12 are not ordinary Tait colorings: some ports carry zero. This distinction is the entire mechanism.

## All-order substitution and exact first two coefficients

For a finite connected simple cubic macrograph G on n vertices, replace every vertex by this nine-vertex pole, connecting its three ports according to the old incident edges. Call the graph J(G). It has 9n vertices. For a macro flow f let a,b,c count vertices of types A,B,C, respectively. The external zero edges number (b+3c)/2. Any internal extension has generating polynomial

```
z^((b+3c)/2) A(z)^a B(z)^b C(z)^c .
```

Summing over *all* macro flows gives the exact entire zero-edge histogram of J(G). This follows because summing the vertex constraints within a pole gives the macro XOR constraint, and conditional on the literal ports all inner edges of distinct poles are disjoint.

The first possible nonzero exponent for a term is
```
(b+3c)/2 + a = n/2 + a/2 + c .
```
Here a is always even by the handshaking lemma on the nonzero-edge subgraph. Hence every J(G) has flow resistance at least n/2. Equality requires a=c=0, so the zero external edges form a perfect matching M. Conversely any perfect matching has a valid macro flow: label each cycle of G−M by any constant nonzero value, independently, and zeros on M. Its boundary words all have B(0)=6 extensions. In particular when G is bridgeless (or just has a perfect matching), equality is attained; the existence of a perfect matching for bridgeless cubic graphs is Petersen's theorem (also cited in the [normal coloring paper, p7](https://arxiv.org/pdf/1804.09449)). Since n/2>0, J(G) is not 3-edge-colorable. If G is bridgeless, J(G) stays bridgeless: inner edges of the pole are on cycles inside P−0 (directly checked; one can also route across the exterior), and every external edge has an outer macro cycle that lifts through connected poles. No cyclic-four-connectivity claimed; the substitution introduces 3-edge cuts.

Write R for the coefficient at exponent n/2. Then
```
R = 6^n sum_{M perfect matching} 3^cycles(G−M).
```
This is a weighted perfect-matching partition function rather than an unweighted matching count. Each macro 2-factor gets three independent labels per component, six inner solutions per vertex. The minimum is exactly |V(J(G))|/18. For any iterated substitution beginning from a bridgeless cubic graph, the same ratio persists at every positive depth.

**First excess coefficient.** Let Q count flows at exponent n/2+1. Define T to be the edge-support spanning subgraphs with exactly two degree-three vertices, others degree two, such that the two branch vertices lie in the same theta component (three internally disjoint paths between them); all other components are cycles. Let D be the spanning subgraphs with exactly one isolated vertex and every other vertex of degree2. Denote by r(H) the number of isolated cycle components in T or the number of nontrivial cycles in D. Then
```
Q = 4n R
  + 36²·6^(n−2) · 6 sum_{H in T} 3^r(H)
  + 12·6^(n−1) · sum_{H in D} 3^r(H).
```
Proof: a/2+c≤1 for any contributing macro flow. If both zero, choose exactly one B inner extension with one zero rather than none, changing multiplicity from6 to24: 4n R. If a=2,c=0, the nonzero support is two degree-three branches and degree-two chains. It may have two loops joined by a path instead of a theta; such a dumbbell is impossible because the repeated nonzero label along either closed chain would give equal colors to two edges at its degree-three base. On theta, assign all three distinct labels in 6 ways; on each other cycle, 3. Each A contributes exactly one internal zero, with 36 choices. If a=0,c=1, the isolated vertex is C and all remaining vertices have degree two; each component gets any constant nonzero label, the C pole has12 zero-free inner extensions. These exhaust all possibilities. The extra shelf is jointly determined by named support types, not by perfect matching counts alone.

## Exact replay

Enumerate the 2^15 masks of the fifteen Petersen edges, retaining those whose incident parity is zero at every vertex (64 masks). For each ordered pair (u,v) of these masks, edge labels are the two bits of membership. This gives exactly 4096 unrestricted F2² flows. Group by the three labels at vertex0, in any fixed order, and by number of zero inner edges. Every word has 256 assignments, and the three profiles above follow. Summed over the boundary with zero-port exponents included, the exact entire Petersen histogram is
```
[0,270,540,1350,720,684,240,225,0,30,36,0,0,0,0,1].
```
There are 18 flows with just one zero on each nominated edge. This proves noncolorability and the local one-defect counts without an appeal to a heuristic.

For macro replay, enumerate in the same manner on K4, triangular prism, cube, Petersen; for each macro flow, multiply profiles using only their first two nonzero coefficients, add external zero count. The executed results are:
| macro | macro flow states | R | Q | A=2,C=0 macro words | A=0,C=1 macro words |
|---|---:|---:|---:|---:|---:|
| K4 | 64 | 11664 | 1897344 | 36 | 12 |
| triangular prism | 256 | 839808 | 173000448 | 90 | 18 |
| cube | 1024 | 75582720 | 14028152832 | 192 | 0 |
| Petersen | 4096 | 3265173504 | 921504522240 | 360 | 60 |

Independently enumerated every macro edge-support subset and checked the two degree-three chain ends explicitly. The weighted sums (matching, T, D) were (9,6,12), (18,15,18), (45,32,0), (54,60,60), respectively. Substitution in the formula reproduces every R,Q above. Also checked connectivity of P−0 after each of its 12 individual inner-edge deletions. Reproduction pseudocode for local and macro enumeration:
```
cycle_masks = [s in [0,2^m): XOR of endpoint unit masks over selected edges = 0]
for u in cycle_masks:
  for v in cycle_masks:
    value[e] = bit(u,e) + 2*bit(v,e)
    if local:
      boundary = ordered incident values at removed vertex
      histogram[boundary][count inner zero edges] += 1
    else:
      profile=product of vertex-type polynomials
      profile shifted by number of zero macro edges
      add profile to total
```
Macro replay uses 5440 flows, plus 4096 local flows. Cube vertices binary triples and edges differ in one coordinate; prism is two triangles with same-index spokes. No large inflated graph enumeration is needed.

## Three archive bridges and next target
- [Cubic vertex repair and ordered seven-port support](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/defect_transitions_20261020/petersen.md) shows that P−v is hostile to the nonzero three-pole tensor. Here all three boundary types are priced, not just that zero support.
- [Fifteen Petersen mirrors and nine-fourths chart](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/micro_macro_descent_atlas_20261205/FIFTEEN-PETERSEN-MIRRORS-AND-THE-NINE-FOURTHS-CHART.md) preserves actual quadratic labels instead of a total incidence. Here the exact macro perfect matching carries actual loop labels.
- [Paley/snarks Collatz label map](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/collatz_label_map_paley_snarks_20261001.md) computes 7-nonzero-color F2³ flows; the present F2² register retains zeros as defects rather than switching groups.
- [Previous marked Steiner cubic matching tensor](https://github.com/eliottcassidy2000/each-problem/commit/53584c11158e7d6dead3869b3faf67236ef9f1fe) similarly assigns values per named physical matching, not independent marginal counts. The theta/dumbbell distinction is a literal consequence of conservation, not a transferred analogy. It parallels the archived [three core shapes for Hamilton correction](https://github.com/eliottcassidy2000/each-problem/commit/e9bc0cf4c62a61bc44194bc677b478e51f03109c): unlike there, here a dumbbell contributes zero.

Next: can a cyclically four- or five-edge-connected donor/attachment scheme retain exact linear resistance and an equally small marked shell tensor without relying on 3-edge cuts? No proof about all snarks, prime generation, Chan–Pak or Collatz.
