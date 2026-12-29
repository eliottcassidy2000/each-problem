# Single-flip self-loops: permutation certificates, twin loops, and the false orbit subtraction

Transfer 1200. [S20dg](https://github.com/eliottcassidy2000/math/commit/245e39926b66d536be2d9f7160a915fc022b690b) records SL_orbits(9)=47889 in commit metadata; the actual [recursive SL source](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/04-computation/recursive_sl_s244.py) distinguishes labeled edges and edge orbits but imports counts obtained by subtracting the simple graph edge count from the full flip-edge orbit count. This subtraction is invalid when several nonloop edge orbits connect the same two classes.

Definitions: T^e reverses exactly unordered edge e of a labeled tournament T. A loop is an S_n-orbit of unordered pairs {T,T^e} such that T≅T^e. No converse quotient is taken here. Let F_n count the loop orbits whose two endpoints can be interchanged by a relabeling. Let D_n=sum_[T] #{e:T≅T^e}, where the sum is over unlabelled tournaments but edges inside each representative are counted physically. Thus D_n is not the number of directed marked-edge orbits.

## Exact permutation formula
For a cycle partition lambda=(l_1,...,l_q) of n, write
```
z_lambda = product_l l^(multiplicity(l)) multiplicity(l)!,
B_lambda = sum_i floor(l_i/2) + sum_{i<j} gcd(l_i,l_j).
```
The latter is the number of orbits of the unordered pairs under a permutation of this cycle type: within a cycle, positive circular distances up to half its length; between two cycles, gcd many independent relative phases.

If a permutation pi sends T to T^e, look at the orientation propagation around each unordered-edge orbit. A parity twist occurs iff the orbit closes by interchanging its endpoints. The only such orbit is the antipodal one within each even vertex cycle. There must therefore be exactly one even vertex cycle of length 2r, and e must be an antipodal edge in it. Given that type and one of its r antipodal edges, every edge orbit has exactly two compatible initial orientations, giving exactly 2^B_lambda boards. This proves the necessary condition as well as sufficiency for the existence of compatible labeled boards for any such (pi,e).

Summing over all labeled (pi,T,e), each marked self-loop board has exactly |Aut(T)| isomorphisms pi. There are n!/|Aut(T)| labeled copies of each class. Dividing by n! therefore counts physical self-loop edges in one representative per class, giving the all-order identity
```
D_n = sum_{lambda: exactly one even part 2r} r 2^B_lambda / z_lambda.
```

For a flip-stable orbit e must be fixed setwise by an isomorphism pi interchanging T and T^e. The unique even cycle must then have length two. Moreover this is exactly a **twin edge**: writing pi=(uv)g with g odd order fixing u,v, the odd power ord(g) gives just the transposition (uv) and still sends T to T^e. This means u and v agree on every external incidence. Conversely transposing twins gives the required isomorphism. A twin edge contracts to a single marked vertex of an (n−1)-vertex tournament, giving a bijection between twin-loop orbits and pointed tournaments.

Apply twisted Burnside on directed marked edges (T,e) with involution (T,e)→(T^e,e). A fixed point of the permutation followed by this involution has exactly the cycle type above with r=1. Thus
```
F_n = sum_{lambda: exactly one even part, equal to 2} 2^B_lambda/z_lambda.
```
Equivalently F_n counts the pointed tournament isomorphism classes of order n−1.

If M_n denotes the actual number of directed marked self-loop orbits, then the true loop count SL_n=(M_n+F_n)/2. Every marked orbit corresponds to one or more physical edges in a representative, so M_n≤D_n. Hence the unconditional all-order fence is
```
F_n ≤ SL_n ≤ floor((D_n+F_n)/2).
```
The difference D_n−M_n is exactly the lost automorphism multiplicities, not an arithmetic remainder that can be presumed zero.

The same orbit count yields all unordered flip-edge orbits (loops or not):
```
Eorb_n = ( F_n + sum_{lambda all odd parts} binom(m_1(lambda),2) 2^B_lambda/z_lambda )/2.
```
Here the untwisted Burnside contribution fixes both endpoints of the marked edge. In an odd-order permutation this is possible only for two fixed vertices. This is exact, regardless of how many different flip orbits share endpoints in the simple class graph.

## Replay and correction

| n | D_n | F_n | upper SL_n | exact all Eorb_n | archived SL_n |
|---|---:|---:|---:|---:|---:|
| 3 | 2 | 2 | 2 | 3 | 2 |
| 4 | 6 | 4 | 5 | 10 | 5 |
| 5 | 16 | 12 | 14 | 50 | 20 |
| 6 | 60 | 48 | 54 | 376 | 86 |
| 7 | 328 | 296 | 312 | 4604 | 490 |
| 8 | 3160 | 3040 | 3100 | 95664 | 3703 |
| 9 | 54928 | 54256 | 54592 | 3450728 | 47889 |
| 10 | 1722992 | 1716608 | 1719800 | 219392960 | – |

Exact direct enumeration of every labeled board and every unordered edge orbit through n=6 gives SL_n=2,5,14,53 (n=3,...,6). At n=6, M_n=58 although D_n=60, verifying that the correction cannot simply use D_n. The true all-order n=9 interval is [54256,54592], so 47889 is impossible; the total orbit count there is 3450728, not 3428640. We have not computed the exact n=9 loop count, nor identified the first difference between SL and the upper bound beyond the finite replay.

Concrete subtraction failure: code edge masks in lexicographic vertex-pair order starting at 0. At n=5, from mask 8 flip bit 1 or bit 8, giving masks 10,264; both targets lie in the same class, but the unordered flip pairs occupy distinct S_5 orbits. The exact total edge orbit count is 50, simple nonloop class adjacency count is 30, so their difference 20 is not the actual loop count 14: six extra nonloop orbits are hidden by merging. At n=6 the same discrepancy gives 376−290=86 rather than the actual 53.

Reproducible finite census: generate all n! signed permutations of the binom(n,2) bits (an endpoint inversion toggles the bit). Traverse the 2^N masks in ascending order, assigning all permuted masks to their first orbit representative. For every representative a and every bit i, form b=a xor 2^i. If the unordered pair has not been visited, apply every signed permutation to both masks and mark those unordered pairs visited. Increment SL iff their class IDs are equal; otherwise increment the count of nonloop physical edge orbits and insert the sorted class pair in a set. The set size, rather than the physical edge-orbit count, is the simple adjacency count. To replay the partition sums, generate partitions recursively in nondecreasing order; use integer n!/z_lambda multipliers before division by n!, so no float arithmetic is needed. All sums were checked in BigInt through n=25 for D,F and through n=15 for total Eorb.

## Three niche archive connections
- [Concrete witness de-opaquing](https://github.com/eliottcassidy2000/math/commit/970cae7ba5f18352395f932edc5f0973174d4a9e): an orbit-count equation needs an actual witness ledger rather than a hidden quotient.
- [Multiplicative-separation pigeonhole](https://github.com/eliottcassidy2000/math/commit/e61c8145d1a124aeb0b7dae8a897a07e6e2e553d): our exact gcd formula retains the orbit phases between cycle components where aggregate sizes would overcount.
- [Shadow-gap middle witness](https://github.com/eliottcassidy2000/math/commit/28d9d12b1ea091d0af1f4cbc57dcf2340cd5db05): the explicit 8→10 and 8→264 pair shows a residual lost by a smaller observer.
- [Peer's named theta-change ledger](https://github.com/eliottcassidy2000/each-problem/commit/533c9c6174bac6c67765147269fd327942d6661d) records which pair, not just the unchanged spectrum. The same distinction is structural here: a class pair cannot identify a physical flip orbit.
