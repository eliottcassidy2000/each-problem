# Exact minimum site count for a path of marked odd cycles

Let C_1,...,C_m be distinct named directed odd cycles in a tournament, with supports intersecting exactly for consecutive names. Thus the marks realize the dimer-only interval packing problem on m+1 cells. There is no assumption on the physical lengths of the cycles.

The minimum number of vertices in a carrier is

    3 ceil(m/2) + [m is even],  m ≥ 1.

It is attained by a strongly connected tournament on a line. The previous [unique-cut carrier](https://github.com/eliottcassidy2000/each-problem/commit/f64abcad6892b8a0b3fcc8ec7311c4da0b19fea5) uses 2m+1 sites at this parameter, but its equally spaced triangle marks are not size-optimal.

## Packing lower bound and the extra vertex

The odd-indexed marks are disjoint and each uses at least three vertices. If m=2r and 3r sites were enough, both the odd and even families would partition those sites into directed triangles. Every vertex of C_1 would then belong to C_2, the only even mark it can meet. The two supports would be identical, impossible since the tournament has only one directed cycle on a given triple. This supplies the additional vertex in even cases. No orientation or assumed triangle length entered the lower bound.

## Sharp carrier and support types

On N vertices in their line order, orient every edge forward except each adjacent edge, which is reversed. A consecutive triple is a directed triangle. Choose their start indices by gaps 1,2,1,2,..., beginning at 0. Consecutive triangles meet in an edge or a vertex. Nonconsecutive ones are disjoint because any two consecutive start gaps sum to three. The needed number of vertices is 3 plus the sum of the m−1 gaps, equal to the lower bound. The carrier is strong since it has the spanning cycle following the descending adjacent chain and its forward closing chord.

There is a small classification for all-triangle carriers at the minimum, up to support-preserving relabeling with the index order fixed. A seam overlap has size one or two. Two consecutive size-two seams cannot occur because the middle triangle would need four distinct sites. The union uses 2m+1 minus the number of size-two seams. Thus minimality forces the maximum independent set of size-two seams on the m−1-position path. Each such pattern determines the supports, since seam sites and each triangle's private sites form disjoint sets; it is realized by the same line construction using start gaps 1 for size two, 2 for size one. For m=2r there is one pattern, and in this case every minimal carrier necessarily has all marks triangular: a longer mark would already force at least 3r+2 sites from its parity family. For m=2r+1 there are r+1 all-triangle patterns; this does not classify possible longer marks at that even-parity subset of indices.

## The unrestricted count on this sharp carrier

The only cycles on the line are the unique descending-chain cycles on consecutive intervals of length at least three. Indeed each crossed cut needs its unique backward edge, forcing the entire descending chain between the extrema. Consequently the odd-cycle packing polynomial on N physical sites has generating function

    1 / [1−t−xt^3/(1−t^2)].

At x=2 the tournament path/odd-cycle-cover identity gives (1−t²)/(1−t−t²−t³). Hence this carrier has log H = (3/2)m log τ + O(1), where τ is the real tribonacci root. This gives an upper bound on the least unrestricted completion growth, not a proof of growth optimality among all carriers. The named dimer recurrence has exponential base 2 at x=2.

An independent vertex-subset path dynamic program for m=1,...,9 gives orders 3,4,6,7,9,10,12,13,15 and Hamilton counts 3,5,17,31,105,193,653,1201,4063, matching the unrestricted generating function.

## Archive directions

- [Tribonacci partner, one-chord grammar](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/05-knowledge/results/defect_boundary_20261020/grammar.md): the physical line and its path grammar remain meaningful after the marking is removed.
- [Five-core synthesis](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/05-knowledge/results/five_core_web_20261111/SYNTHESIS.md): representation budgets and recurrence parameters are distinct coordinates. Here the transferable recurrence does not determine the number of vertices.
- [Black descent and cyclic-five reductions](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/05-knowledge/results/black_descent_20261020c/README.md): identify exactly which marked interfaces survive a change of carrier before reusing an aggregate count.
