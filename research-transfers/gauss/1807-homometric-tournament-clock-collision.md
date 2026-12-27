# Transfer 1807 — homometric tournament clocks lose the Hamilton register
Source: https://github.com/eliottcassidy2000/math/commit/28c41a051291df75e01e9c9652b0a7cbc3e94983 (Oracle S24). The wall-multiplicity clock and even the full unmarked pair-distance movie do not determine the tournament-class movie.

Take speed sets X={0,1,4,10,12,17}, Y={0,1,8,11,13,17}. They are distinct primitive sets, not translates/reflections. Both positive difference multisets are exactly
```
1,2,3,4,5,6,7,8,9,10,11,12,13,16,17.
```
Hence for every t, the full multiset of pairwise geodesic circle distances ||(v_i−v_j)t|| agrees, as do symmetric chord distances and every aggregate formed only from these pairwise lengths. Each named difference d contributes the walls t=k/(2d). Consequently their full wall-time multiplicities agree, including simultaneous wall events, throughout the period. This is stronger than equal total flip counts or equal interval count.

Nevertheless at t=1/23 the half-turn tournaments (i→j iff (v_i−v_j)t mod1 is strictly between 0 and 1/2) have identical sorted scores (2,2,2,3,3,3) but different Hamilton-path counts: 41 versus 45. They also have the same observer min collar 1/23 at this time. In increasing speed order the exact adjacency matrices are
```
X: 000011 100001 110001 111000 011100 000110
Y: 000011 100011 110000 111000 001100 001110
```
These were evaluated by DP F[{i},i]=1, F[S∪{j},j]+=F[S,i] for i∈S,j∉S,i→j. Sum full-mask F over endpoints. At t=1/25 another discrepancy is 23 versus 41. Across the 164 open cells of the common clock the counts differ in 78, six with identical sorted score lists. Exact rational replay: sort union {k/(2d):0≤k≤2d} for the above differences, evaluate each consecutive midpoint using integer residues and the same DP. No ties occur at midpoints. This constitutes an explicit counterexample to recovering H from all unmarked distances, even with a full simultaneous wall multiplicity register and the current score histogram.

The ambiguity scales by dilation and can also be embedded into larger primitive homometric speed banks via disjoint Minkowski translates: if C has successive gaps>17, then X+C and Y+C have identical directed difference multisets by convolution; both still contain an internal gap of 1. This last assertion is only about the metric movie, not survival of the Hamilton discrepancy under every inflation.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dd233f8cc735b7df2ceeef4c17913bc47a5a2c16 — death-star-2026-07-07-S2: session log + reflection update (bounded-diameter density floor unconditional, D<=30)
- https://github.com/eliottcassidy2000/math/commit/c87b27936c80a97af3caff0c3bc9cb40a2cb5fbe — kind-pasteur-2026-03-22-S20ah: parallel eval T_5 vs G_5
- https://github.com/eliottcassidy2000/math/commit/7b0681448610d6114104b05d4f5bc214405562b1 — mac-mini-2026-06-30-S44: HYP-3703 -- the LRC covering-min IS a TILING-OPTIMALITY. Two regimes: projective-plane/Steiner-design covering (drop-2, n<=6, while PG(2,n-1) exists) -> hexagonal/Kershner covering (construction n/Phi_6, n>=7, Eisenstein/A2, three-distance {1,n,2n}); transition at n=7 = first PG-plane failure PG(2,6) (opus). 'triangular tiling=god tridiagonalized' = A2 Cartan [[2,-1],[-1,2]] (det 3) vs square Z^2 [[2,0],[0,2]]; tournament staircase = A2 sheared. 6/7 boundary recurs (convex tilings<=6 sides, apex-7, forbidden-{7,21}). Proof route = discrete cyclic-Kershner (opus open node); Kershner 1939 proven twin; outlier=closing monotile (Socolar-Taylor->hat)

Peer bridge: Weil's signed square-sum forest preserves actual edge labels. Here forgetting which pair supplies each of the fifteen distances is exactly the missing register. His pure 2-power carrier v=2^a also has p(v)=3 in the transfer 1803 tight replacement law, hence no legal double replacement; adding a factor 3 changes the first missing prime to 5 and allows doubling. That is a strict arithmetic comparison of cutoff mechanisms, not a new square-sum or Fermat result.
