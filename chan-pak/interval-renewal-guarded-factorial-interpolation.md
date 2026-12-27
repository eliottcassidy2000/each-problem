# One reverse arc per seam interpolates the unmarked factorial scale

Combine the [two-rail carrier](https://github.com/eliottcassidy2000/each-problem/commit/a187cb2110e1b2a5db247d5ed154181d1ecb424b) with the [unique-cut interval marking](https://github.com/eliottcassidy2000/each-problem/commit/f64abcad6892b8a0b3fcc8ec7311c4da0b19fea5). Take B rail blocks of m anchors and m−1 reverse-rail sites in alternating order. Between each pair insert three successive guard sites. Across different rail blocks or guard sites orient forward except that consecutive sites are oriented backward. Each rail block starts at an even global index (zero based), since its 2m−1 sites plus the three guards make an even advance. Total size is N=B(2m+2)−3.

All adjacent arcs point backward, and every pair of distinct even sites points forward, including inside a rail block where both even sites are anchors. Hence for each macro interval of j≥2 sites, the descending path from its last even site to its first, closed by the forward arc, gives one specified odd cycle of length 2j−1. Mark the cycles for 2≤j≤k for any chosen cutoff k. Their vertex sets are consecutive intervals, so exact conflict geometry and the marked renewal are unchanged. The board is strong: descend to the first site, use its forward arc to the last site, then descend anywhere.

## Guarded lower bound and seam upper bound

Any independently chosen Hamilton paths of the rail blocks concatenate using, in each guard triple, the descending path from its third site to its first. Entering and leaving this guard path uses only forward nonadjacent arcs, regardless of the chosen rail endpoints. Thus H is at least the product of the rail counts. The cited two-rail proof gives H_m≥m!.

For the upper bound, regard all rails and each guard site as consecutive coarse blocks, B'=4B−3 blocks in total. Each coarse cut is crossed backward at most once, since it has a single possible reverse arc; hence forward at most twice by net flow. Expand each transition of the coarse block word into signed unit crossings. There are at most 3(B'−1) crossings total; the starting block, signs, and transition delimiters specify the word. This gives exp(O(B)) words. Each block has at most four visits (at most two entries across its left cut, one from its right cut, plus a possible initial visit). For a fixed word, a local vertex order and at most three break positions specify its portions over the visits. Thus
```
H ≤ exp(O(B)) [(2m−1)! (2m+1)^3]^B .
```
In particular H=exp(Θ(N)) for fixed m≥2, and log H=Θ(N log m) uniformly for m≥2.

## Sharp leading coefficient when m grows

The full single-rail count has log H_m=2m log m−O(m log log m). For the lower bound take R=floor(m/log m) for large m. Partition the anchor order into R ascending runs. Prescribe one of the R smallest and one of the R largest anchors to each run, using each extreme anchor exactly once in fixed named assignments. Assign every other anchor freely to a run. The run boundaries are descents, so these assignments give exactly R^(m−2R) distinct anchor permutations. The smaller endpoint of each descent is a prescribed small anchor, and its corresponding reverse-rail vertex can be reserved for that gap, as in the cited proof.

For r with R<r<m−R, the site b_r is not reserved. Every one of the R−1 descent gaps is an eligible gap for b_r because the last anchor of the previous run lies above r and the next run's first anchor lies below r. Assign each such site to any of these gaps. Remaining unreserved sites have at least one eligible gap by the two-rail formula. Sorting the sites in each gap in decreasing order gives a distinct genuine Hamilton path for every assignment, independently of the middle-anchor choices. The lower bound R^(m−2R)(R−1)^(m−2R−1) proves the stated logarithmic estimate; the factorial upper bound is immediate.

Combining seams and guards gives log H ∼ N log m as m→∞, uniformly in B. Choosing m of order log N along a sequence gives log H∼N log log N; choosing m=N^(θ+o(1)) gives log H∼θ N log N for 0<θ≤1. Every one of these boards has exactly the same marked companion at any fixed k. This is a controlled family, not a minimization theorem among all completions of the interval support bank.
