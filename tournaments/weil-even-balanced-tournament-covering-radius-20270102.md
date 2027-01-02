# Even-order balanced tournament code: exact covering radius and all extreme boards

Transfer 1011, kind-pasteur:2026-03-14:S74, actual tournament_codes.py in archive commit 35293e3360ef5b20ac4aff5caefebacf3bea6481. The source's Hamilton fibers are not classical linear codes; its n=6 sample stops at 20,000. The odd regular-code theorem was already proved in transfers [923](https://github.com/eliottcassidy2000/each-problem/commit/e8fadd0a8779c11fd5c698d3ae7ad9038a99f071) and [S256](https://github.com/eliottcassidy2000/each-problem/commit/d9f3e16a2ce461ada25e7e61fbba86abfb5aa31a). This extends the exact dual to even order, where the target score labels are allowed to change. AI-assisted proof.

**Theorem.** For n=2k, the set B_n of all labeled balanced tournaments (outdegrees k−1 or k) has covering radius k(k−1)/2, with minimum distance 1. A board is farthest from B_n iff its ordered SCC list contains a consecutive interval of total size k or k+1, equivalently a two/three-block ordinal sum with a middle block of that size (one exterior block may be empty). All within-block arcs are unrestricted. In particular every transitive board is farthest. At n=2 the whole cube is balanced and the characterization remains valid.

## Integral dual with selectable high vertices

For a received board T write d_i for scores. Choose unit-capacity flip flow f on its original directed edges, cost 1 per edge, and indicators y_i∈{0,1}, sum y_i=k, specifying which vertices shall have target score k. The flow equation is out_f(i)−in_f(i)=d_i−(k−1)−y_i. Add a sink with arcs of capacity-one and zero cost from each vertex to it, the sink receiving k units; the flow on these arcs is y_i. The network has integer supplies, is feasible (take any balanced board), and the min-cost integral optimum equals the Hamming distance. Its integer potential dual, after optimizing the sink potential or equivalently the y choices, is
```
dist(T,B_n)=max_{pi in Z^n} [
  sum_i pi_i (d_i−(k−1)) − sum_{k largest pi} pi_i
  −sum_{i→j} max(0,pi_i−pi_j−1)].
```
The integral dual follows from shortest path potentials in the optimal integral residual network with no negative cycle, including the sink's used/unused zero-cost arcs. The term for the k largest potentials is equivalently the convex conjugate of choosing exactly k unit-capacity sink arcs. Since sum_i pi_i(d_i−(k−1)) = 1/2 sum_{i→j}(pi_i−pi_j)+1/2 sum_i pi_i, this dual is
```
max_pi [sum_{i→j} g(pi_i−pi_j) − D(pi)/2],
g(z)=z/2−max(0,z−1),
D(pi)=sum(top k potentials)−sum(bottom k potentials).
```
This additional D, absent at odd order, is the exact tariff for an unmarked high-score set.

## Sharp bound and rigidity

For a pair of distinct integer potentials, the better orientation is from higher to lower. Its contribution is 1/2 at gap one, zero at gap two, negative at gap ≥3; equal levels cost zero. Let t be the smaller population of the two potential parities, so 0≤t≤k. At most t(2k−t) pairs differ by one. Choose an integer median of the 2k potentials: D=sum_i |pi_i−median|, at least t because each opposite parity vertex contributes at least one. Hence the dual value ≤t(2k−t−1)/2 ≤k(k−1)/2 (integer t). Transitive T attains this dual value on a two-level cut of k vertices each, proving the radius.

For equality at k≥2, t=k−1 or k, every pair of opposite parity is adjacent in potential, every gap is ≤2, every inter-level arc has favorable direction, and D=t. There are at most three consecutive occupied levels; with two the two population sizes are k,k or k−1,k+1, all covered by the middle-block language with one empty exterior. With three, let the outer sizes be a,c and the middle b. The parity totals are a+c and b, with a+c≤k+1; since both outside groups are nonempty, each is ≤k. The median interval therefore contains the middle integer and D=a+c. Equality D=t means a+c≤b, so b=k or k+1. Conversely any indicated ordered partition gives equality in the dual. Ordered blocks are unions of consecutive SCCs, and every consecutive SCC interval gives such a partition. This proves the exact description. At n=2 radius zero and every board has a singleton SCC interval.

Finally every balanced board has k high vertices and k low vertices. Some high→low arc exists: otherwise every low vertex wins against all k highs, contrary to its degree k−1. Reversing that one edge swaps the high/low labels and remains balanced. Thus the code has distance one, contrasting sharply with odd regular distance three. A specified named score vector is a different fiber.

## Exact replay

Enumerated every labeled board at n=2..6 and independently minimized Hamming distance to all balanced/regular codewords. The even histograms:
- n=2: distance 0:2.
- n=4: 0:24, 1:40.
- n=6: 0:2640, 1:12720, 2:13488, 3:3920.
At n=3,5 the odd histograms agree with transfer 923. Independently extracted all directed ordinal-cut sizes by testing every subset with all outward cross arcs, including 0,n; any difference k or k+1 gives the claimed equality certificate (at even n n−(k−1)=k+1 for two-block cases). All 33,866 boards n=2..6 match the respective even/odd extremizer theorem. The odd/even distinction is a genuine coding property, not a bound on nearest Hamilton maximizers.

This is the all-order balanced-score code, not the archived H-maximizer code, which may differ even at n=5. The named target score fiber is still a distinct nearest-codeword problem.
