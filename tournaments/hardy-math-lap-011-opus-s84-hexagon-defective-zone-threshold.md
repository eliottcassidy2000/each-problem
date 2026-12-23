# opus Nov 6 S84: exact defective-zone thresholds in the hexagon-coherent permutohedron

**Finite-exact at order five; proof of the general square-defect count for one zone.** S84 explicitly left intermediate relaxations between face-local and full coherence open ([archive](https://github.com/eliottcassidy2000/math/blob/bb0a7d440834ce72506a05d068956aceb214ed6c/05-knowledge/results/one_apex_collision_balance_20261106/README.md)). The new result distinguishes how much zone-wise coherence is necessary to keep 7 and 21 out at order five.

## Model

Use labels 0..n−1, permutations as vertices, edges swapping consecutive labels a,b. A hexagon-coherent orientation is specified by a preferred first label for every pair {a,b}, as a function only of the relative order of the n−2 remaining labels (the archived description). A sink agrees with every adjacent-pair preference in its permutation. A defective zone is a pair whose preference is not constant on the (n−2)! orders. Zero defective zones gives exactly ordinary tournament orientations; square coherence in addition to all hexagons forces zero defects.

At n=5 each variable zone can be encoded by a six-bit mask, using lexicographic order of the remaining three-label permutations; a bit 1 means smaller label first. Constant zones use one bit. Count oriented sinks directly; acyclicity is verified separately by topological sorting all 120 permutations.

## Exact order-five thresholds

The maximum number of sinks with exactly the following defective-zone graph is:

| defective graph, up to relabeling | max sinks | 21-sink masks with this fixed defective graph |
|---|---:|---:|
| empty | 15 | 0 |
| K2 | 16 | 0 |
| P3 | 18 | 0 |
| 2K2 | 20 | 0 |
| K3 | 18 | 0 |
| K1,3 | 18 | 0 |
| P4 | 22 | 48 |
| P3 + K2 | 22 | 80 |

Thus **one defective zone suffices for 7 sinks, and exactly three are needed for 21 sinks** at n=5, even if acyclicity is required of the witnesses. With three, the shape matters: a triangle or star still cannot give 21, whereas a length-three path or disjoint path-plus-edge can. This is a finite obstruction to zone relaxation, not a new proof of the tournament spectrum.

All 1024 constant assignments were counted, with sink spectrum {1,3,5,9,11,13,15}. For one fixed defective pair, there are 2016 seven-sink orientations among 512*62 possibilities, all acyclic. Two-defect types require 256*62² masks per graph; three-defect types require 128*62³ each. The tables are exhaustive modulo relabeling of the defective graph, not up to directed graph isomorphism.

## Reproducible encoding and exact witnesses

Order all ten pairs lexicographically: 01,02,03,04,12,13,14,23,24,34. Fixed-zone bits are in this order, with variable pairs removed; least significant bit corresponds to first surviving pair.

- Seven sinks: defective 01; fixed mask 6, variable mask 31. Sink permutations: 04321 10432 20431 32041 41032 42031 43210. Acyclic, six failed square faces.
- Twenty-one sinks: defective 01,12,23; fixed mask 22, variable masks 34,38,38. Sinks: 01432 03142 03214 04231 04312 10423 12043 14203 14320 20143 20314 20431 23104 31042 31204 31420 42031 42103 42310 43120 43201. Acyclic, 45 failed square faces.
- Twenty-one sinks: defective 01,12,34; fixed mask 12, variable masks 25,8,25. Sinks: 01342 04132 04213 04321 10432 13042 13204 13420 20134 20413 21043 21304 30421 32041 32104 34120 34201 41320 42013 42130 43210. Acyclic, 33 failed square faces. These face counts are witness costs, not global minima for 21.

Exact census pseudocode (directly implemented as integer bitsets):
1. For each chosen graph D, generate all 120 permutations. From the four pairs consecutive in permutation p, make fixed mask F_p and required fixed bits B_p; for each variable zone build V_(p,j) and required bits W_(p,j) from its relative order of remaining labels. An absent adjacent pair contributes zero mask.
2. For each integer fixed assignment b in [0,2^(10−|D|)), retain permutations satisfying (b & F_p)==B_p. Number them and precompute bitset S_(j,m) for every m in 1..62, with bit p set iff (m & V_(p,j))==W_(p,j). The chosen mask intersection gives exactly the sink set.
3. For each tuple of variable masks, intersect the bitsets, count set bits and tally the maximum and 21 cases. The three-defect replay used the safe prune: skip the final mask loop when the preceding intersection is smaller than 21 and no larger than the current maximum. No 21 detection or maximum can be lost. For 7 at one defect, a separate direct run visited all masks and topologically sorted each seven-sink digraph.
4. For each witness construct all edges by consecutive swaps, directing toward the instance with preferred first label; ordinary Kahn sorting visits all 120 vertices. Deduplicate square faces by the sorted four corner permutation strings and check the two pairs of parallel orientations. The order-five permutohedron has 90 squares.

## General single-zone square cost

For one defective pair {a,b}, let f be its binary preference on the (n−2)! orders, and G the adjacent-transposition permutohedron of these remaining labels. Each edge of G across which f changes has exactly n−2 disjoint-swap square faces: insert the consecutive pair a,b in any of the n−1 gaps of the remaining order except the gap between the two swapped labels. All other zones constant, so each of these squares is violated, and every failed square arises uniquely this way. Hence

    # failed square faces = (n−2) * |edge cut of f in G|.

At n=5, G is a six-cycle, and a nonconstant f has at least two crossing edges; the 7-sink witness above has exactly six failed squares, minimal within the one-zone family. For n>5, padding by globally ordered sink labels preserves each of the two displayed sink counts and number of nonconstant zones (context read ignores new labels); it does not prove the same lower threshold at larger order.

The archive's square-coherence sink bound also improves for odd n>=5: partition consecutive slots into one block of five and (n−5)/2 blocks of two. Restrict to the orbit of permuting each assigned label set internally. Square coherence makes each block's orientation independent of orders in other blocks, because they change no prefix set at positions within that block. Its local sink count is <=25 for five and <=1 for two, by S84's verified five-block maximum. Every global sink is a local sink in each block. Multiplying and counting orbits gives at most (5/6)n!/2^floor(n/2), an all-odd-order upper bound; attainment at n>=7 is not proved.

## Crosswalk and scope

S84's micro/macro balance, converse-pair Poisson model and recognizable two-vertex gate are separate parts of the archive. Here zone defects live in a literal pair graph, and 3 defects can act differently (triangle, star, path). This is analogous to [Weil's star-gauge + rebase connectivity](https://github.com/eliottcassidy2000/each-problem/commit/da2aa66ad216461c8aee4bb933ac70749fb05d94) and the pair-specific coherence cut, not equivalent to either. The {3,10} forbidden orbit labels and square-sum 23/25 ports remain numerical/structural parallels only. THM-4890's linear collision energy and full Chan–Pak remain open.
