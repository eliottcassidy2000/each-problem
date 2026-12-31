# Proportional one-defect Hamilton surplus and the fixed-port obstruction

The exact interval seam composer (Gauss, https://github.com/eliottcassidy2000/each-problem/commit/67ed1e2149c04173dfb95cdd5ed377c5d20af57c; Euler, https://github.com/eliottcassidy2000/each-problem/commit/028ef7d652e4a3d8739bf30ad87493f1c5156b76) uses G(T)=(n+1)H(T)+B_1(T), where B_1 counts permutations with exactly one backward adjacent edge. Independently Gauss and Ramanujan proved strong n≥4 has B_1≥n−1, identifying the singleton and C3 as the only zero-surplus strong pieces. We give a different proportional bound with no strongness or pancyclicity premise, and a sharp warning about freezing both endpoints.

## 1. A two-ended permutation injection

For every tournament with n≥5, B_1≥2H/3; for n=4, B_1≥H/2.

Take any Hamilton path P=(a,b,c,d,...,z), where z is its last vertex (possibly d). Define the following front transformation, in disjoint exhaustive cases:
1. If a→c, exchange the first two entries: (b,a,c,d,...,z). Its unique bad adjacency is position 1.
2. If c→a and d→b, replace the first three by (c,a,b): (c,a,b,d,...,z). The unique bad adjacency is position 3.
3. If c→a, b→d and z→a, rotate a to the end, then swap the first two: (c,b,d,...,z,a). The unique bad adjacency is position 1.
4. If c→a, b→d and a→z, rotate a to the end without swapping: (b,c,d,...,z,a). The unique bad adjacency is position n−1.

Each claim follows from the displayed arcs and the untouched Hamilton adjacencies. When n=4 these definitions still make sense with z=d. Every transformation is a fixed permutation of positions within its case, hence injective on that case.

The back transformation is the reflected version: reverse P, apply the front construction in the converse tournament, then reverse back. It also produces one bad adjacency. Its bad positions are n−1 (two cases), n−3, 1. The two outputs for the same P differ: the front starts at b or c, the back starts at a or z, all distinct for n≥4.

For a given output, its unique bad position gives a bound on all preimages with the choice of front/back. For n≥5 there are at most three possible cases at positions 1,n−1; at positions 3,n−3 there is at most one each, or two when n=6. Every other position receives none. Consequently 2H≤3B_1. For n=4 at most four cases share any position, giving 2H≤4B_1. This is a finite labeled injection, not an average over random tournaments.

In particular G(T)/H(T)≥n+1+2/3 for every n≥5, and ≥n+1+1/2 for n=4. For a strong component also retain the peer bound B_1≥g(n−1) when g strong deletion cards are known (Cauchy https://github.com/eliottcassidy2000/each-problem/commit/a4f1359ad952a383c8feb0dc0178e950046d9259). These bounds may be combined by maximum, not addition without checking overlaps. The proportional bound controls a growing Hamilton count even without a deletion bank. No optimality claim for 2/3.

## 2. Both endpoints cannot be frozen

For every n≥4 there is a strong tournament R on 0,...,n−1 with the Hamilton path 0→1→...→n−1 and **no permutation with start 0, end n−1, and exactly one backward adjacency**.

Set i→j for j=i+1; for j>i+1 orient j→i. The directed spanning cycle closes by n−1→0, proving strongness. Starting from 0, every completely forward prefix must be the increasing consecutive initial segment: the only forward option to a larger vertex is +1 and smaller vertices have already been used. If a unique backward adjacency occurs, it must jump upward from u to v≥u+2 (a downward −1 would revisit a used vertex). This skips all u+1,...,v−1. A valid continuation must eventually visit one of those skipped labels, but then it cannot pass upward over the previously used v, because every forward increase is +1. If v=n−1 it ended too early. In either case it cannot finish at n−1 having visited every vertex. Contradiction.

This gives an all-order obstruction to replacing the two-ended unmarked surplus by an arbitrary fixed-endpoint local repair. It does not decide the one-mark endpoint factors X_a,Y_b; changing both endpoint ports is stronger than changing either separately.

## 3. Exact finite replay

Pin the Hamilton path 0→1→...→n−1, orient every remaining chord arbitrarily, and count forward permutations and exactly-one-backward permutations by two-counter subset DP. If adding arc i→j is forward, send both counters unchanged to the larger subset; if backward, send only the zero-defect counter to the one-defect counter. Starting h({j},j,0)=1. Complete counts through n=7 (every tournament admits a Hamilton path, hence the pinning loses no isomorphism classes):
```
n | pinned masks | minimum B_1/H | witness (H,B_1)
2 | 1 | 1 | (1,1)
3 | 2 | 0 | (3,0)
4 | 8 | 7/5 | (5,7)
5 | 64 | 6/5 | (15,18)
6 | 1024 | 93/37 | (37,93)
7 | 32768 | 8/3 | (189,504)
```
All 33,867 boards checked; n≥4 comprise 33,864. The same minimum witnesses for n≥4 were strong. The finite data are stronger than the uniform injection bound but no extrapolation is asserted. Pinned two-port fixed-endpoint census through n=7 verified zero-surplus examples in each n=4,5,6,7 (6,16,16,12 masks respectively); the explicit R family proves the obstruction at all larger orders.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e (directed deletion–contraction); https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943 (shared endpoints); https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea (essential homological hypotheses). The mechanism is a local permutation compiler with explicit fiber capacity. Like a physical Collatz rewrite it must carry real port marks; this does not imply convergence, port-surplus positivity, or Chan–Pak.
