# Even-path cut weights, reverse-flow circulation, and exact low-weight core compiler

Rotation 33/5413, S124. [Historical canonical weighted-cut law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session124_tournament_cut_response_20261031/README.md). Let b_uv=(W_uv+W_vu)/2 denote the original positive integer edge weights. This note combines that law with its cited classical odd-cycle collection formula, proves a sharp finite core bound for transitive pair complements, and classifies +4 one-vertex increments. The archived [THM-4876 checkpoint](https://github.com/eliottcassidy2000/math/commit/1abbd516bee088e795ad55b1b735d0a8fc286f40) already proves the +2 restriction H∈{1,3}; credited. No global Chan–Pak claim.

## 1. Exact even-path factorization and reverse circulation

For ordered distinct u,v define c_uv as the sum over all directed vertex-simple paths P from u to v with an EVEN number of vertices, of H(T−V(P)). Empty tournament count is1.

In an extension x with out-neighbor set S, the odd-cycle collection formula separates collections omitting x (contribution H(T)) and those using a distinguished odd cycle through x. Such a cycle is exactly x→u→...→v→x, u∈S,v∉S, with an even-order P; the remaining cycles contribute H(T−P). Thus

    F_T(S)−H(T) = 2 sum_(u∈S,v∉S) c_uv.

Compare this with the canonical cut on original arcs u→v of weight b_uv. Their mixed Boolean second differences give the identity

    b_uv=c_uv+c_vu.

For each original arc u→v put reverse weight R_uv=c_vu on that original arc. Equality of the two cut functions now says sum of R crossing out of any S equals sum crossing in. In particular **R is an integral nonnegative circulation on T**, hence decomposes into directed cycle flows. This is not a collection of unrelated pair errors.

R_uv>0 iff the original arc lies on some even directed cycle of length≥4: prepend the arc u→v to an even-order path v→...→u. Remaining path count is positive. Hence R is identically zero iff all SCCs are singleton or directed triangles. Proof of the latter: every nontrivial strong tournament has a triangle. In a strong component of size≥4, an exterior vertex mixed toward a triangle can be inserted into its directed cycle (one of the cyclic edges has endpoints with opposite relations to that vertex), making a 4-cycle. If all exterior vertices are uniform, strong connectivity supplies an edge from a vertex dominated by the triangle to one dominating it. With two adjacent triangle vertices that edge makes a directed 4-cycle. Conversely directed cycles never cross SCCs. This is an exact obstruction to replacing the even-path flow with merely forward endpoint arcs before taking cuts.

## 2. Exact four-symbol core under transitive pair complement

Suppose T−{u,v} is transitive in order y_1,...,y_m. Write A_i=[u→y_i], B_i=[v→y_i], encode symbol A_i+2B_i. All paths counted by c_uv or c_vu through an even number of interior vertices have increasing interiors. Fix first and last interior positions i<j. The even subset of intervening positions is arbitrary, giving exactly w(j−i)=1 if gap is1 or2, and 2^(gap−2) otherwise. Every complement is transitive, including the empty case. The one direct pair edge contributes1. Therefore

    b_uv=1+ sum_(i<j) w(j−i)*(A_i(1−B_j)+B_i(1−A_j)).

Remove leading zero symbols and trailing three symbols: those vertices are respectively sources and sinks in the complete tournament. Neither the pair weight nor H changes, since all terms involving them vanish and the remaining gap distances are unchanged. Call the residual length m.

**Sharp minimum as a function of residual length.** For m=0,1,2 minimum b=1; m=3 minimum2. For m≥4 even it is 1+2^(m/2−1); for m≥5 odd it is 1+3*2^((m−5)/2).

Proof. First symbol nonzero, last not3. If their pair gives a nonzero contribution, it alone costs at least w(m−1), which is ≥ the sum below (direct geometric sum). If zero, endpoints must be opposite mixed symbols, say1 and2. For every interior index i, its contribution from the first endpoint to itself plus from itself to the last endpoint has one unit: 1−B_i+B_i=1. Its weighted contribution is at least min(w(i−1),w(m−i)). Summing bounds b−1 below by the sum over i=2..m−1. Equality is attained by symbol1, followed by zeros on the side nearer the first endpoint and threes nearer the last endpoint, followed by symbol2. Tie choose either. No extra inter-interior terms occur since zeros precede threes. The distance sum evaluates to the displayed formula. Thus a transitive-complement pair of weight at most K has an exact core of size at most O(log K) plus arbitrary transitive flanks. No arbitrary-n enumeration needed for this marked low-weight class.

In particular b=1 permits precisely empty word,1,2,12,21; H is then 1,3,5. At b=2 the 16 named trimmed words are 10,102,11,112,121,122,132,20,201,211,212,22,221,231,31,32. This yields a finite structural classifier rather than enumerating all tournaments of a given order.

## 3. +4 gain classification (and reproduction of +2)

The cut law gives gain2k with at least one crossing original arc; if k≤2 then each such pair has weight ≤2 and the complement is transitive by S124's pair-deletion bound. If there is one crossing u→v from S to its complement, the transitive complement order places every outside vertex before every inside vertex because all those cross arcs point outside→inside. Outside vertices have symbols0 or2 (all beat u); inside have2 or3 (all lose to v). Thus a trimmed word contains no1. For b1 only empty or2 survives, giving H=1 or3 and reproducing THM-4876. For b2 only 20,22,32 survive, each gives a strong four-vertex core of count5 (direct enumeration of four vertices or the known classification).

For gain4 with two crossing arcs each weight1, selecting either pair shows H∈{1,3,5}; H=3 is impossible since the archive proves H=7 globally forbidden. Therefore **H can grow by exactly four under one-vertex addition only from parent 1 or5**; both occur (explicit small-order census below). This is an all-order necessary and sufficient count-level statement, not that all parents of those counts admit every extension. For gain2 only 1 or3 as already known.

## 4. Exact finite compiler and audit

Generate all trimmed words beginning nonzero (or empty), ending non3, by the formula above, pruning when accumulated b−1 exceeds K−1. The proven residual minimum bounds length; for K=12 length≤8. For each word reconstruct both choices of u→v, count H by subset DP. Direct independent endpoint-cover DP verifies b on every retained word; 1,172 distinct marked words checked. The output below is exact for all graph orders under the transitive deletion condition, as arbitrary trimmed flanks do not change either count.

| b | named words | greatest residual length | greatest H over both pair orientations |
|---:|---:|---:|---:|
|1|5|2|5|
|2|16|3|13|
|3|31|4|29|
|4|44|5|39|
|5|64|6|61|
|6|84|6|81|
|7|102|7|107|
|8|118|7|141|
|9|143|8|181|
|10|162|8|217|
|11|187|8|259|
|12|216|8|307|

Independent literal augmentation audit over all labeled parent tournaments of sizes2..5 and every cut (33,864 extensions): H before gains2 and4 respectively always {1,3} and {1,5}, with both possible by order4. The finite audit does not prove the all-order classification; sections1–3 do.

Replay pseudocode:
```
DFS(word,cost):
  if empty or last != 3: record weight=1+cost; reconstruct pair tournament
  if length < analytic_bound(K):
    append z=0..3, excluding leading0
    add sum_i w(length-i)*(A_i(1-B_z)+B_i(1-A_z))
    recurse if cost < K
```
Build transitive y order, orient u and v to each y by symbol bits, and choose either u-v direction. H via end-vertex DP; W_uv by summing end(u) on a subset times start(v) on its complement.

## 5. Archive splices

- [Historical deletion/flip increment theorem](https://github.com/eliottcassidy2000/math/commit/1abbd516bee088e795ad55b1b735d0a8fc286f40) provides the previous +2 milestone and two-path convolution.
- [S69 two matching connected parity seam](https://github.com/eliottcassidy2000/each-problem/commit/e10810ea2013dd0b6071d1ee789dbba152b46410) distinguishes actual path from disconnected bank; here the circulation is a hidden path register invisible to cuts.
- [S104 projective K4 radical splits](https://github.com/eliottcassidy2000/each-problem/commit/6e0dcf0a2fa7d596752ed7558558bb43ff52b3b2) likewise treats opposite sign directions jointly; here the opposing mixed symbols attain the entire sharp lower bound.
- Peer [S17 ordered two-path covers](https://github.com/eliottcassidy2000/each-problem/commit/e148a811ccbae1e76ddd59a3e58d2639cf9b0183), [S187 named clone spectrum](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-reconstruction/s187-one-column-clone-spectrum-tomography.md): the actual transitive shore order is the receiver (not just cardinality), and its gap weights count precisely the lost middle selections.

Open: extending the low-weight core compression when pair complement has H>1, and the unrestricted Chan–Pak spectrum. The article uses the classical odd-cycle formula credited and inspected in S124, not a newly asserted identity.
