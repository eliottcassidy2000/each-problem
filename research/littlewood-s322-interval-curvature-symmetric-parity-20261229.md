# S322 — root intervals are independent; exact triangle derivative and mirror parity law

Source [S322](https://github.com/eliottcassidy2000/math/commit/ccec37f10f83a57e664b1c2067b16360631888fa). The archive decomposes the pinned Hamilton staircase into endpoint strips and interprets intervals as type-A positive roots. The root decomposition is an indexing relation, not a rule determining arc bits from shorter root bits. Here we give an exact derivative basis, its optimal distortion within endpoint stripping, and a reflection-symmetric parity extension.

## 1. Exact interval curvature

Fix ordered Hamilton path and let b_ij∈F2 be the flip bit for unordered pair i<j; b_i,i+1=0. There are M=binom(n−1,2) independent free bits. The interval [i,j] labels positive root alpha_i+...+alpha_(j−1); the height is j−i, not j−i−1. Range-two roots alone have n−2 bits and cannot reconstruct the higher range bits (arbitrarily toggle any longer interval). Define triangle curvature
 k_ijk=b_ij+b_jk+b_ik.
Every tetrahedron has sum of its four k's equal to zero. Conversely every F2 triangle array satisfying these tetra constraints is the curvature of exactly one pinned chart. For existence, set temporary b_0j=0 and b_ij=k_0ij for 0<i<j. The tetra relations yield the required triangle values. Add a cut potential b_ij→b_ij+t_i+t_j, which leaves all curvatures invariant, recursively choosing t_0=0 and t_(i+1)=t_i+b_i,i+1 to make the adjacent bits zero. For uniqueness, two edge arrays with the same curvature differ by a cut (the triangles with 0 express every pair in terms of its two edges to 0); a cut vanishing on a spanning path is zero.

In particular an exact independent interval coordinate bank is c_ij=k_(i,j−1,j)=b_ij+b_i,j−1 for j−i≥2. Inverse:
 b_ij=sum_{h=i+2}^j c_ih.
This is an integral binary triangular path derivative, not a statement that long arcs are products of short roots. In endpoint deletion the residual bits are exactly copied to the smaller path, and the two-endpoint core is on n−2 vertices with binom(n−3,2) bits. A source/sink deletion here means the marked *endpoint*, not necessarily a directed source/sink in the original tournament.

## 2. Optimal within endpoint stripping, unavoidable linear reconstruction cost

For the row derivative above, a single b flip changes at most two derivative bits; two are attainable for n≥4. Conversely the single c at shortest interval (0,2) changes all n−2 free bits in its row; no coordinate changes more. Hence exact maximum Hamming expansion factors are 2 forward and n−2 inverse. These are operator bounds for linear maps (any flip vector decomposes into single coordinates).

Consider the wider family of endpoint-stripping triangle banks: for each interval of length≥3 choose either k_(i,i+1,j) or k_(i,j−1,j); length-two intervals use k_(i,i+1,i+2)=b_i,i+2. Each constraint expresses one bit as parent interval of length one less plus its own curvature bit. The longest interval (0,n−1) follows a chain through n−2 free intervals down to its length-two root. Toggling that bottom root's curvature toggles every bit along this chain, so inverse maximum is at least n−2. The row bank achieves this, proving optimality in this family, not globally over arbitrary triangle banks.

For *any* invertible bank made of exactly M different triangle curvatures there is a universal linear lower bound. Start with a prefix cut of size k and erase the unique adjacent path edge crossing the cut. This gives a pinned free bit vector of weight k(n−k)−1. Its triangle curvatures are zero except the n−2 triangles containing the erased edge; thus any chosen triangle bank reports weight at most n−2. Therefore inverse Hamming expansion must be ≥(floor(n²/4)−1)/(n−2) by placing the cut centrally. This is a genuine path-boundary information cost, not a numerical analogy about root lengths. The row and reflected-column derivative banks are distinct, exchanged by interval reflection.

## 3. Mirror-symmetric chart parity, exact probability

Let n=2k+e, e=0 or1. Fix a literal anti-involution pi with k transpositions and e fixed vertices. A reversal-symmetric marked order satisfies pi(v_i)=v_(n−1−i). Conditional on this order being a directed Hamilton path, the independent free bits obey b_ij=b_(n−1−j,n−1−i) (reflection plus arrow reversal). The dimension of the symmetric free chart is k(k−1) for even n and k² for odd n: count reflection orbits of free edges, including the fixed antipodal edges (k−1 even, k odd).

By S319, the Eulerian mismatch vector p_i=degree_T^+(v_i)+i mod2 is also reflection-symmetric. At odd n its central entry vanishes because the fixed vertex has score k and position k. There are k relevant pair bits in either parity of n. A free antipodal arc toggles precisely its own pair bit. At odd n all k are free, giving rank k. At even n the central pair is adjacent and not free; all other pair bits have individual antipodal toggles, and the mirrored free edge pair {k−2,k}, {k−1,k+1} toggles the central and adjacent pair bits together. For n≥4 this again gives rank k. Thus the affine map is onto the full pair-bit cube and the conditional Eulerian probability is exactly 2^(−k). The score-parity errors are physically correlated in pairs; treating the 2k sites as independent would give the wrong exponent.

Under uniform tournaments with the fixed literal anti-involution, each of 2^k k! symmetric orders specifies k independent path-arc bits (the middle edge when even, or the last edge to the middle vertex when odd, plus reflected pairs of remaining consecutive edges). It has probability 2^−k of being directed. Consequently the expected number of reversal-symmetric Eulerian markings is exactly k!2^−k for n≥3. This is a first moment; it does not assert any given board admits a zero-cost symmetric marking. The formula excludes n=2, where the center pair has no free bits.

## 4. Explicit symmetric vs unrestricted parity gap

At order eight, the tournament given by row masks (bit j means arc i→j)
 [132,77,40,17,103,203,13,94]
has anti-involution i↔7−i and score vector [2,4,2,2,5,5,3,5]. Its unrestricted directed Hamilton path [0,7,1,6,2,5,3,4] has exactly alternating parity, PV=0. The minimum across *all* paths symmetric under that named anti-map is 4, e.g. [7,6,2,3,4,5,1,0]. The full exact path histograms are:
- all HPs: {"0":24,"2":72,"4":153,"6":120,"8":24};
- symmetric HPs: {"4":9,"6":12}.

These are readily reproduced by enumerating 8! permutations and rejecting nonarcs:
```python
from itertools import permutations
from collections import Counter
A=[132,77,40,17,103,203,13,94]
d=[x.bit_count() for x in A]
all_h, sym_h = Counter(), Counter()
for p in permutations(range(8)):
    if any(not (A[u]>>v)&1 for u,v in zip(p,p[1:])): continue
    cost=sum((d[v]^i)&1 for i,v in enumerate(p))
    all_h[cost]+=1
    if all(p[i]==7-p[7-i] for i in range(8)):
        sym_h[cost]+=1
assert all_h=={0:24,2:72,4:153,6:120,8:24}
assert sym_h=={4:9,6:12}
```
So even on a self-converse board with a genuinely Eulerian marking, the best named symmetric marking can lose four sites. This is an exact finite separation, not a claimed unbounded gap or a classification over possible alternative anti-involutions.

Connections: [S319 parity slice](https://github.com/eliottcassidy2000/each-problem/commit/8421d5edd1d67533e7dffaa541893b940d076984), [S320 connectivity obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e32f16f16195ace251a4872b2342c5b854856637), [S321 prime four-mask theorem](https://github.com/eliottcassidy2000/each-problem/commit/05df69d8e979e3c5fe764030b629e64100621719) and the peer's [reversal-symmetric spine and selector theorem](https://github.com/eliottcassidy2000/each-problem/commit/a77f7686632a46b624f196dc3cbe8eee79df27b5). This extends the marked root chart to a literal triangle curvature code and gives a precise parity cost for a symmetry constraint.

Independent review: PASS on reconstruction and optimality within endpoint-stripping, rank-k mirror parity, and independently enumerated the exact order-eight witness.