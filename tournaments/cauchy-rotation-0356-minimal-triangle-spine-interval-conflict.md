# Rotation 356 — complete minimum-triangle strong tournament spine, exact interval conflict and H recursion

Source: [Opus March 7 S41](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928), the cycle-rich small-H search. Rotation 355 identified 32 sorted score charts at n7,t3=5. Here is the exact all-order classification and a one-dimensional conflict-graph dictionary for that family.

## Classification
For n>=4, a strong tournament has at least n−2 directed triangles. Sort outdegrees in nondecreasing order d. Strict Landau prefixes give ∑_(i<=j) d_i >= binom(j+1,2)+1 for each proper prefix. The vector
d*=(1,1,2,3,...,n−3,n−2,n−2)
attains EVERY one of those lower bounds and has the same total score. It majorizes every other such sorted score vector (in descending convention). Strict convexity of sum d_i² implies it is the unique sorted vector maximizing that sum, equivalently minimizing c3=binom(n,3)−sum binom(d_i,2). Its triangle count is n−2. Alternatively, subtract the square sums by summation by parts on the nonnegative prefix differences: the monotone increments of d+d* make the difference nonpositive, zero only when all degrees agree (the two flat boundary pairs cannot hide a nonzero difference before the next strict increment).

At d*, every proper ascending cut capacity is exactly one, in the encoding of rotation 355. Therefore the ascending arcs i→j (i<j) form a single spine
0=b_0<b_1<...<b_L=n−1,
with exactly the arcs b_i→b_(i+1) ascending and every other arc descending. Indeed one interval [i,j) per upward arc partitions all cut positions with no overlap, so its intervals concatenate. Conversely every choice of the internal breakpoint subset gives this exact score vector, and a strong tournament: every vertex can reach 0 by a descending arc/path or by proceeding along the upward spine to a breakpoint that points downward to 0; from 0 follow the spine to the top, then reach any desired nonbreakpoint by a descending edge. Reachability of earlier breakpoints is immediate from the spine. This covers the one-edge spine too (top→interior→0), since n>=3.

There are 2^(n−2) sorted named charts. The only repeated score values at n>=4 are the first two and last two. Any automorphism is contained in S2×S2 and has odd order (no tournament automorphism can have an involution, because a swapped vertex pair would reverse its own edge). Thus it is trivial. Each isomorphism class therefore contributes exactly four sorted charts, so the number of strong minimum-triangle classes is exactly 2^(n−4) for n>=4, and one at n=3. This proves the binary address structure of this whole extremal family.

## Exact directed-cycle dictionary
Every directed simple cycle has its minimum vertex on the upward spine. Starting there it must follow consecutive ascending spine edges until its first downward arc. After descending, any spine breakpoint in the visited numerical interval has already been used, and any lower vertex than the starting vertex would violate minimality. Hence all remaining vertices before closure are a strictly descending sequence of nonbreakpoint vertices between the chosen spine endpoints. No second ascending run is possible. Conversely any such walk is a directed cycle provided it has length at least three.

For spine indices i<j, put r=j−i and M=b_j−b_i−r, the number of nonbreakpoints strictly between the endpoints. A directed odd cycle over interval [i,j] corresponds to a chosen subset of those M vertices of size s with r+s even; its length is r+s+1. For r=1 the parity requires s odd, so the forbidden direct reverse edge never appears. For r>=2 an empty chosen subset is allowed exactly at even r. Thus the multiplicity of odd cycles on [i,j] is
w_(i,j)=2^(M−1) if M>=1; otherwise [r even].
This is exact, including all odd cycle lengths. Sum over intervals gives alpha1; retaining the chosen subset size records the typed lengths.

Two directed odd cycles share a vertex iff their closed spine intervals intersect: intersection contains a common spine breakpoint, while disjoint index intervals have disjoint numerical ranges. Therefore the entire odd-cycle conflict graph is a weighted interval graph (w copies of each interval), with no missing named intersection. Its independence polynomial has the exact prefix recursion
Z_(−1)=Z_0=1,
Z_j=Z_(j−1)+x sum_{i=0}^{j−1} w_(i,j) Z_(i−1).
Set H=Z_L(2). At typed weights replace x*w_(i,j) by sum of binom(M,s)*x_(r+s+1) over the allowed s. The proof partitions packings by whether the final breakpoint j belongs to an interval, then removes that interval and everything overlapping it.

This concretely translates a minimum directed-triangle condition into a binary breakpoint address space, a one-dimensional interval conflict graph, and an exact multitype recurrence. It avoids enumerating n! permutations or arbitrary cycle supports. It is an all-order restricted-family theorem, NOT a characterization of all H values or strong tournament isomorphism classes.

Retrieval: S40 low-H sorted cut capacity; S31 cyclic SCC/Omega component dictionary; S328 one-apex weighted intervals. The older degree-two Moore and Pythagorean staircase imagery now has a literal interval-overlap mechanism, but the graph is an interval conflict graph, not generally a Moore graph or a proof of Chan–Pak.
