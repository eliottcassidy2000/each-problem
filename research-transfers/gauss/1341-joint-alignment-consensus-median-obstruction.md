# Transfer 1341 — consensus in the graph quotient is a joint alignment problem
Source https://github.com/eliottcassidy2000/math/commit/672825df951bcf87834ec4f152eb3be28047b19b (S253 oriented/digraph applications, together with S252 consensus ranker). Let X_i be input classes in an unrestricted binary or ternary Hamming edit quotient by a group of isometries (vertex label permutations, optional converse). Consensus objective C=min_X Σ_i d([X],[X_i]) uses the unsquared metric. Then
C = min_{g_i} Σ_{coordinates e} (r − max_s #{i:(g_i X_i)_e=s}).
Proof: min over X and independently chosen g_i can be interchanged; the minimizing state in each coordinate is the majority/mode of the aligned inputs. This is exact for unrestricted oriented graphs, tournaments and digraph independent arc bits. Imposing acyclicity or other constraints can invalidate coordinatewise minimization.

For r=3, write P=d(A,B)+d(B,C)+d(C,A). Every consensus cost ≥P/2 by triangle inequality. In the binary case equality holds iff three representatives can be chosen simultaneously realizing all three pairwise quotient minima: majority aligns them with per-coordinate cost equal to half their pairwise Hamming sum. Conversely if total cost equals lower bound then choose representatives attaining the individual distances to the optimum consensus; their pairwise distances have total≤2C=P while each ≥ its respective quotient distance, so all must attain. In ternary alphabet equality additionally forbids a coordinate with all three aligned states distinct: a rainbow coordinate costs2 for its mode but 3/2 in half the pairwise sum. This identifies a genuine three-input alignment obstruction beyond the known pairwise distances. Integer rounding alone need not explain it.

Exact finite tournament replay n3..6, ordinary and merged: full labeled orbit classification, enumerate one-flip adjacency from representatives, BFS distance for every class, scan every distinct triple and every candidate median. Results record count of triples where 2C>P, maximum 2C−P, a representative mask witness [A,B,C,P,C], and number of such triples with even P (genuine obstruction beyond rounding).
```json
[
 {
  "n": 3,
  "merged": false,
  "V": 2,
  "count": 0,
  "max": 0,
  "w": null,
  "evenGap": 0,
  "we": null
 },
 {
  "n": 3,
  "merged": true,
  "V": 2,
  "count": 0,
  "max": 0,
  "w": null,
  "evenGap": 0,
  "we": null
 },
 {
  "n": 4,
  "merged": false,
  "V": 4,
  "count": 2,
  "max": 1,
  "w": [
   0,
   2,
   4,
   3,
   2
  ],
  "evenGap": 0,
  "we": null
 },
 {
  "n": 4,
  "merged": true,
  "V": 3,
  "count": 1,
  "max": 1,
  "w": [
   0,
   2,
   4,
   3,
   2
  ],
  "evenGap": 0,
  "we": null
 },
 {
  "n": 5,
  "merged": false,
  "V": 12,
  "count": 88,
  "max": 1,
  "w": [
   0,
   2,
   4,
   3,
   2
  ],
  "evenGap": 0,
  "we": null
 },
 {
  "n": 5,
  "merged": true,
  "V": 10,
  "count": 50,
  "max": 1,
  "w": [
   0,
   2,
   4,
   3,
   2
  ],
  "evenGap": 0,
  "we": null
 },
 {
  "n": 6,
  "merged": false,
  "V": 56,
  "count": 13314,
  "max": 2,
  "w": [
   0,
   10,
   28,
   6,
   4
  ],
  "evenGap": 1272,
  "we": [
   0,
   10,
   28,
   6,
   4
  ]
 },
 {
  "n": 6,
  "merged": true,
  "V": 34,
  "count": 2683,
  "max": 2,
  "w": [
   0,
   20,
   145,
   6,
   4
  ],
  "evenGap": 163,
  "we": [
   0,
   20,
   145,
   6,
   4
  ]
 }
]
```
At n=6 ordinary representatives masks 0,10,28 have P=6 but best consensus C=4. Merged masks 0,20,145 exhibit the same obstruction. Bit1 means lower label beats higher; masks lexicographic unordered pairs. Thus neither ordinary nor merged quotient is a median graph and even the lower bound rounded up can fail. Smaller n4,5 discrepancies in this census are half-integer only. This is an exact finite counterexample to independently aligning all inputs, not a proposed practical optimization guarantee.

The same marginal-versus-joint distinction underlies the latest outside-score confidence results: separate pairwise sufficient decisions do not automatically give a globally compatible named configuration.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b32257d02ba66ecdb2ea7edce5906e8a687d0cee — opus-2026-03-21-S135: classical vs exceptional — dim(E₇)=133=OCR denom, exceptional primes={7,13,19,31} control obstructions, Freudenthal-octonion-Fano, tournament periodic table
- https://github.com/eliottcassidy2000/math/commit/d3581a0d760bfd51215e9d5afe04a53d823e56ac — kps-2026-06-28-S256: index-theorem frame tested + reflection + session-log + memory -- DESCRIBES (Gauss sum (p-1)/2, p mod4) not proves (ambient, P2 gap); bold sign-cancellation bridge REFUTED; floor=proof; new route=Q(sqrt-7) reorganization
- https://github.com/eliottcassidy2000/math/commit/86ccaf1d1766c15d8274b62196fff3126dfb4a07 — death-star-2026-07-19-S59j: per-modulus split reaches the tower -- member_4_127_exact KERNEL THEOREM (91 per-modulus decides, 92 s, memory bounded); Lean pipeline taxonomy complete; THM-1271 s7 addendum; HYP-7990; backlog xxiii
