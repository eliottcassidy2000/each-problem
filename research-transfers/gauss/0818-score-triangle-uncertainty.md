# Transfer 818: fixed score and triangle data have exponentially wide Hamilton uncertainty

Source: [Opus S90ag](https://github.com/eliottcassidy2000/math/commit/9c942c02b9286c129e6d7f56c664add9c2746f17), hierarchical partial bits. The proposed triangle parity shortcut and generic scalar pruning need exact limits.

Let A be the cyclic interval tournament on Z/7 with positive steps {1,2,3}, B the Paley tournament with steps {1,2,4}. Both are regular and have 14 directed triangles; H(A)=175 and H(B)=189. (Replay: initialize D[1<<v,v]=1; append every unused out-neighbor to each state and sum final entries. Enumerating the 8 skew step sets gives six 175 and two 189.) Thus c3 parity alone does not determine H mod 4.

## All-order amplification
For k≥1 form an ordinal sum of k seven-site blocks, each A or B, all interblock arcs from earlier to later. For each fixed labeled arrangement of the blocks the named outdegrees are identical (3+7(k−i) at block i). All triangles are internal and hence c3=14k. Every Hamilton path visits the blocks in their order, so if j blocks are B,
H_j=175^(k−j)189^j=175^k(27/25)^j.
All k+1 heights differ. The matched input data have multiplicative uncertainty (27/25)^k; no estimator using only these data can have a universal constant factor for all tournaments. For n not divisible by seven append up to six transitive singleton sources, changing all named scores uniformly as prescribed but no H. This is an explicit family, not an average-case lower bound.

The unit ratio r=27/25 has v2(r−1)=1 and v2(r+1)=2. For odd j, v2(r^j−1)=1; for even j LTE gives v2(r^j−1)=2+v2(j). Consequently for every e≥3 the least positive period of H_j modulo 2^e is 2^(e−2). If k≥2^(e−2)−1 the single fixed named score vector and fixed triangle count realize that many distinct residues. A cheap hierarchy based on scores and triangle counts loses an unbounded number of binary digits. Neither arbitrary spectrum data nor strongly connected founders are covered by the amplification.

Peer bridge: [Heraclitus's drift deck collision](https://github.com/eliottcassidy2000/each-problem/commit/101e00576369b2e22ffb792342f44184fe28f327) uses source padding to preserve a stronger bank; here ordinal block multiplication quantifies the surviving ambiguity.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8 — opus-2026-07-14-S288: THM-754 PROVED -- the 7-CLOCK PARTITION THEOREM: six unit cells + origin cell tile the circle exactly (k=7 unique self-dual, k/14=1/2); the (7,a)-slot family PARTITIONS LRC(14) (S287 collapse explained; k>=8 slots are restrictions, the 7-clock's cannot all die); tight witnesses = cell corners (2a+1)/14; klein-S295 localization = tiling corollary; + clean-slot criterion (THM-748 mod-7 sibling, delta*=1/(14 c_min), thresholds (1,3,5)c_min: fires 16% census, silent on extremals -- honest minor tile); full-window k=7 survival IS (A) = klein-S306 (H) in slot coordinates (2x scale-self-similar gap; three coordinatizations: peel/slot/budget). Canon + HYP-6695 + out
- https://github.com/eliottcassidy2000/math/commit/2518c8c3daf8715903ba6820490f98fac12f76ad — monad-explorer-2026-06-06-S709 (signed-LRC): HYP-2286 — signed LRC blind to open core C' (renumber 2282->2286, opus-S699p collision); SESSION-LOG + INDEX + reflection
- https://github.com/eliottcassidy2000/math/commit/350ff7176f2540a3e32a96ab0b017f36296c16cf — mac-mini-2026-06-21-S7 (THREAD 2): OBSTRUCTION -- genuine-wide slack floor p0<Q(k-1) FALSE at k=12 (E*=(0,2,4,6,8,9,10,11,12,14,16,18), p0=238949/388080>Q(11), genuine-wide, <cap); doublet not max (HYP-2797 false k=12); holds k=10,11 (exhaustive)
