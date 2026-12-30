# Exact gap capacity of a half-turn tournament chart (Oracle S26)

Source: [Oracle S26](https://github.com/eliottcassidy2000/math/commit/941832a281a5fa23be5cf3a3cf67bb86e88ac06c), HYP-1968. The source's mean-monotonicity claim is contradicted by its own H=41/45 and 123/137 rows. Here is an exact replacement, independent of sampling.

## The marked overlap graph

Take n≥2 distinct circle points with no antipodal coincidence, and include their antipodes. In cyclic order the 2n events satisfy x_{i+n}=x_i+1/2; let h_i>0 (i mod n) be the elementary spacings, sum h_i=1/2. Mark each event P or A, with complementary marks across n slots. The mark word fixes every half-turn arc. Let the n original-point gaps be vertices of a multigraph D. For each i mod n put an edge between the gaps containing the two copies of h_i (a loop if both copies are in the same gap). Then each actual gap is the sum of the incident h_i, with loops counted twice.

Consequently the sharp infimum of the largest gap in a marked chart is **1/(2ν_f(D))**, where ν_f is the fractional matching optimum: maximize sum w_e with w_e≥0 and degree loads ≤1. Indeed for max gap M, w=h/M is feasible with sum 1/(2M). Conversely scale an optimum to sum 1/2; approximate zero spacings by positive ones. No geometry is discarded by this LP.

The graph has n vertices and n edges and is connected: consecutive antipodal interval pairs share a gap because exactly one endpoint crosses an original point at a time, and every gap appears. It is not bipartite: in a hypothetical bipartition, crossing any original point would have to preserve the color of the gap (the opposite gap is unchanged). All consecutive gaps would have the same color. Hence it has a unique odd cycle, including the possible loop. More precisely, a gap holding no antipodal event is a leaf; a gap holding k≥1 antipodal events has k−1 pendant edges to these leaves and two cycle half-edges. This follows by following its opposite arc between consecutive antipodal images: interior original-point gaps are complete and contain no A; the two boundary pieces meet the next core gaps. Thus D is an odd cycle with leaves attached.

If there are no leaves, ν_f=n/2 by the half-weight cycle. Otherwise let S be the cycle vertices bearing at least one leaf, and let L_j be the sizes of the path components of the cycle minus S. Then
ν_f = |S| + Σ floor(L_j/2).
Proof: match one leaf to each S, then take a maximum matching of each remaining path. For the matching upper bound choose S plus minimum vertex covers on the remaining paths. This is an integral cover of the same size. The loop case has S nonempty for n≥2 and ν_f=1. At an optimum with all edge weights positive, every edge must meet the dual cover exactly once; the odd cycle makes this impossible whenever S is nonempty (a loop counts twice). Therefore nonalternating charts only approach their infimum; the alternating chart attains 1/n at equal spacing.

Upper endpoint: if transitive, the points occupy an open semicircle, and the largest gap can approach 1 but not reach it. Otherwise no gap contains both antipodal copies of an interval, so every gap has load ≤sum h=1/2; each proper gap can approach 1/2 by concentrating mass on an incident edge. It cannot attain 1/2 without antipodal coincidence. The strict simplex is connected and max-gap continuous, so these are exact intervals: transitive (1/2,1), alternating odd chart [1/n,1/2), all other charts (1/(2ν_f),1/2). For the source's half-turn tournament, directed triangle iff the three cyclic gaps are each <1/2. Thus H=1 iff no triangle iff all points fit in an open semicircle (a tournament is transitive iff acyclic; nontransitive has multiple Hamilton paths by extending paths of a directed triangle). The triangle identity is C(n,3)−Σ C(outdeg_i,2). These statements exclude ties and coincidences.

## Named counterexample to monotone capacity

At n=9, specify point slots among 18 evenly ordered P/A events (spacings may vary, antipodal pairs i and i+9). Slots 0,1,4,5,7,8,11,12,15 give H=2715, ν_f=4, inf M=1/8. Slots 0,1,2,6,7,8,12,13,14 give H=2721, ν_f=3, inf M=1/6. Larger Hamilton count therefore forces a *worse* best possible max gap here. Both approach 1/2 above. One can reproduce counts by standard subset/last-vertex DP. Their overlap edge lists, respectively:
(0,5),(1,5),(1,6),(1,7),(2,7),(3,7),(3,8),(4,8),(5,8)
and (0,5),(1,5),(2,5),(2,6),(2,7),(2,8),(3,8),(4,8),(5,8).
At 5 the H=1,9,11,15 capacities are 1/2,1/4,1/4,1/5; at 6 the H=1,17,23,41,45 capacities are 1/2,1/4,1/4,1/6,1/6. Exact replay enumerated all 508 antipodal words at orders 3–9 with slot 0 marked P (2^(n−1) words), computing H and the smallest half-integral vertex-cover objective by enumeration. The graph formula agrees with the resulting chart capacity groups. This is a marked geometry result, not an unrestricted LRC proof, nor an assertion that H determines the full gap profile.

## Cross-links
- [Fano pair-field Hermite decoder](https://github.com/eliottcassidy2000/each-problem/commit/ebb37f8d7903351d89b7ae2c468868576a1b74ae): keep the endpoints and compress repeated constraints into a small exact linear program.
- [Rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a): named overlap rather than only a scalar score.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): actual seam states.
- [Variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): cycle labels versus invariant counts.
- [Nine-clock matching law](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81): named disjoint pairs, which here price the sharp geometric capacity.
