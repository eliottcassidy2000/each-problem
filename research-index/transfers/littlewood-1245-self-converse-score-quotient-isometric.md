# Archive pass 1245: the self-converse score quotient is connected and isometric at every order

The pinned manifest's S198 commit ref c8c6fb0765d84311a82f0828514a8e98b837d68a returns 422 (no commit found). Its actual session source is preserved in the [pinned n8_transition_deep_s198.py](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/n8_transition_deep_s198.py), read in full. This source hypothesizes that the seven self-converse backbone components at n=8 arise from disconnected palindromic score types or missing score adjacencies. We settle both proposed mechanisms negatively at all orders.

## Theorem
Let Q_n be the simple graph obtained from the self-converse backbone (adjacency by a single arc flip preserving self-converse isomorphism types) by identifying **all** vertices of the same sorted score sequence and discarding loops. Write n=2m+δ, δ∈{0,1}. The nonnegative half-score deviations a=(a_1≥...≥a_m≥0) describe the higher half scores m+a_i, their complementary lower half, and at odd n the central score m. Its vertices are precisely the integer partitions in the downward-closed set
    Σ_{i≤k} a_i ≤ k(2m−k−1+2δ)/2,  1≤k≤m.
These inequalities are the Landau upper bounds; using the [fixed-reversal token construction](https://github.com/eliottcassidy2000/each-problem/commit/7f208d1bb0cbed97255b703976a56e371491a973) proves existence on every such vector. Two distinct vertices are adjacent **iff** their L1 distance as half-score vectors is one. Consequently the quotient is connected, bipartite, and isometric in its natural L1 embedding. In particular all adjacent legal score pairs are physically realizable by a single edge flip between two self-converse boards, even of one fixed reversal.

### Proof of physical edges
Necessity: a single flip changes exactly two scores by +1 and −1; sorting cannot increase L1 distance. Complementary symmetry implies the full score-sequence L1 distance is twice the half-score distance. A distinct pair therefore must differ by one unit in exactly one half-score coordinate.

Sufficiency: label the higher half-scores, fixing the reversing involution which pairs each high site with its complementary site. Let a' raise a_i by one (permutation of high labels if needed to obtain sorted order). Use the Hall token allocation for a', so the assigned incident token count c_j is at least ℓ_j, where ℓ_j=a'_j for even n and max(0,a'_j−1) for odd n. All token weights below are in units of 2 signed score.

For even n, signed half-score target at the changed coordinate is 2a_i+1 then 2a_i+3. Assign its external signed token sum a_i+1, choosing the antipodal internal edge first −1 then +1. We can ensure the required parity of c_i: c_i≥a_i+1; if parity is wrong, then c_i≥a_i+2, so reassign any one of its tokens to the other endpoint. This lowers c_i by one, preserves its quota, increases the other endpoint's count, and fixes parity. Choose signs to give external sum a_i+1. All unchanged sites realize their scores independently by their quota and internal ±1, just as in the token construction.

For odd n the two internal signs, antipodal and central, yield -1,0,1 after scaling by 2. We need target deviations a_i then a_i+1. The new quota is c_i≥a_i. If c_i has parity a_i choose the external sum a_i and central mark +1; flipping the antipodal −1 to +1 changes net internal contribution 0 to 1. If c_i has the other parity, c_i≥a_i+1; choose external sum a_i+1 and central mark −1, so the internal contribution changes −1 to 0. Again every unchanged site is independently feasible. The single antipodal comparison is fixed setwise by reversal, so both resulting labelled boards are self-converse with the very same witness. This proves that every legal adjacent score pair is an actual edge of Q_n.

### Isometric metric
The coordinatewise minimum of two nonincreasing legal vectors is nonincreasing and legal, by the downward inequalities. From a to min(a,b), repeatedly decrease the last entry of a plateau with excess above the target. Such an entry exists because the target is nonincreasing. Each step respects the order and downward inequalities. Reverse the same path from b. The total length is exactly Σ|a_i−b_i|; every edge changes that quantity by at most one so this is minimal. Parity of Σa_i is the bipartition. This is a quotient on all score fibres, NOT the actual self-converse backbone, nor the graph obtained by collapsing only connected components of each score fibre. Thus a disconnected physical backbone can and does project to a connected isometric score graph.

## Exact small-order correction
Enumeration of the downward legal partitions yields:
| n | formal palindromic tuples | legal score sequences | edges in Q_n |
|---:|---:|---:|---:|
|3|2|2|1|
|4|3|2|1|
|5|6|5|5|
|6|10|6|6|
|7|20|15|22|
|8|35|19|29|
|9|70|48|94|
|10|126|64|131|
|11|252|161|395|
|12|462|223|572|
|13|924|557|1644|

For n=3,…,8 independently enumerated every labelled orientation fixed by one reversing involution and every antipodal arc flip: the distinct (score vertex, score edge) counts agree with the first six rows. In particular the source's 35 formal palindromic tuples include 16 impossible score sequences, but the 19 legal types are connected and all 29 adjacent pairs physically lift. The seven actual components are therefore not separate score regions, but reflect finer information lost on taking this quotient. No simple percolation threshold is implied. The earlier [n=8/n=9 SC backbone audit](https://github.com/eliottcassidy2000/each-problem/commit/debba22808849a320d3e39cf6fdfadc6d890fc74) already refutes the odd-order reconnection prediction in S198.

Connections: [Eplett token coefficient and Hall quotas](https://github.com/eliottcassidy2000/each-problem/commit/7f208d1bb0cbed97255b703976a56e371491a973) enable the physical lifting step; [transitive apex prefix edit law](https://github.com/eliottcassidy2000/each-problem/commit/df93d11119445eab9e3701b2d6cf556b79fb5bab) separates coordinate edit counts from Hamilton count; [full flip witness formula](https://github.com/eliottcassidy2000/each-problem/commit/abc9837abec394fcdcd75547db273d0caa6f1946) separates a named witness from an unlabeled graph edge. This is an exact quotient metric, not a complete component classification or a Chan–Pak theorem.
