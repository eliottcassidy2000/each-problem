# Regular-tournament orientation code: exact two-error decoder risk

Source [S256 coding analogy](https://github.com/eliottcassidy2000/math/commit/cdfab432e9b5d9f2e036e9d0f5b7ed2dd30dcc33). For M=binom(n,2) binary orientations, the ordinary isomorphism-class quotient rate log2(V_n)/M tends to **1**, not 1/2, already since 2^M/n! <= V_n <= 2^M. This quotient is not a linear code. The regular-tournament subset at odd n>=3 is nevertheless a real binary code with fixed scoring syndrome and minimum Hamming distance three, but not a constant-weight code in an arbitrary lexicographic orientation chart. A regular tournament's converse is its bitwise complement. For instance order five contains both mask 76 of weight three and its complement of weight seven. Neither Hamilton count nor self-converse class count is a Hamming weight enumerator.

## The actual code law

Fix a labeled regular n-tournament T, n=2m+1, with codebook all labeled regular tournaments. Distances are numbers of arc flips. For an arc e=a→c write lambda_e=#{b:c→b→a}, the cyclic-triangle incidence. For two uniformly random distinct erroneous arc positions, use nearest-codeword decoding with uniform tie breaking. Then the exact failure probability is

`[3c3(T) + c4(T) + sum_e (lambda_e-1)lambda_e/(lambda_e+1)] / binom(M,2)`.

Here c3 and c4 count directed simple cycles modulo cyclic start, not induced cards. The radius-one decoder (always correct for at most one error) miscorrects a two-error tape with exact probability 3c3(T)/binom(M,2)=(n+1)/(2(M-1)); this is the probability of finding a wrong regular board at distance one, not the total failure probability of a nearest-codeword decoder.

### Proof

The difference edge set of two regular boards is balanced as a directed subgraph in the first board (at every vertex flipped outgoing arcs equal flipped incoming arcs). Such a nonempty directed subgraph contains a directed cycle, so distance >=3 and equality consists precisely of a cyclic triangle reversal. Every regular tournament has c3=n(n²-1)/24>0 by subtracting transitive triples counted at their source. Hence the minimum distance is exactly three.

Let E be a pair of errors from T, and U the received board at distance two. A closer candidate at distance one has symmetric difference of size <=3 from T, necessarily a directed triangle containing E. Such E are exactly the three two-edge paths within each cyclic triangle, none duplicated across triangles. The original T is not nearest and failure equals one.

Absent a closer candidate, any other nearest codeword is at distance two from U and at distance <=4 from T. The symmetric difference is nonzero and even; thus its size is four, with no shared errors between the two paths of length two. A balanced four-arc simple directed subgraph must be a directed four-cycle. Conversely every directed four-cycle through E gives one other distance-two codeword.

There are three cases.
* Disjoint errors: a→b and c→d can be opposite edges of at most one directed 4-cycle, namely a→b→c→d→a. Thus the 2c4 opposite pairs each have one wrong tied candidate and risk 1/2. Their total weight is c4.
* Adjacent errors with a common tail or common head lie on no directed cycle, so are uniquely decoded.
* Consecutive path a→b→c: if c→a, already counted as a nearer candidate. Otherwise a→c, and the number of possible fourth vertices completing a 4-cycle is lambda_e (none equals b). Hence the list size is 1+lambda_e and the risk is lambda_e/(lambda_e+1). The number of two-path intermediates b for arc e is lambda_e-1: outdegree equality at a,c gives #a→b→c = #c→b→a -1. Sum over arcs.

This exhausts the two-error patterns, proving the formula.

## Extremum from actual pair marks

Every four-cycle has two opposite endpoint pairs. For an arc e=a→c, the number of four-cycles with a,c opposite is lambda_e(lambda_e-1), choosing the forward and backward path intermediate vertices independently (their sets are disjoint). Therefore c4=(1/2)sum_e lambda_e(lambda_e-1). Also sum_e lambda_e=3c3 so the average lambda=(n+1)/4. The full failure numerator is a constant 3c3 plus sum_e f(lambda_e), where
`f(x)=x(x-1)/2 + x(x-1)/(x+1)`.
For x>=1, f''(x)=1+4/(x+1)^3>0 because x(x-1)/(x+1)=x-2+2/(x+1). Thus among integer incidence lists of fixed total, the balanced list minimizes this quantity. At n≡3 mod4 a doubly regular tournament (if it exists) attains the lower bound, and equality requires every pair incidence equal, equivalent to doubly regularity among regular boards. At n≡1 mod4 equality in the integer lower bound requires all incidences floor/ceil((n+1)/4) with equal counts; no general existence claim. This is a concrete code-risk comparison, not an extremal Hamilton theorem.

Direct orientation/syndrome enumeration of all distinct two-flip error patterns and all one- and two-flip repairs for cyclic interval regular tournaments at n=3,5,7 yielded exact total failure numerators 3,70/3,511/6 respectively, in agreement with the formula. Radius-one miscorrection counts 3,15,42. Reproduce by scanning the M possible single-bit repairs and binom(M,2) possible double-bit repairs of each received board, testing outdegree m everywhere. The attained risk at n5 is 14/27.

## Archive and peer lenses

* [Measure-zero survivor grid](https://github.com/eliottcassidy2000/math/commit/5cd008af5da432c227053dffe861ca8b624980e1): asymptotically rare failure need not be absent, so keep the exact two-error tape count rather than saying the channel is noiseless.
* [Deterministic wraparound gap](https://github.com/eliottcassidy2000/math/commit/894d125d61b0ffa02ff385f882181b13a6a963f7): the literal endpoint test distinguishes a guaranteed local correction from a global average.
* [Radial/toral residual transfer](https://github.com/eliottcassidy2000/math/commit/3bee7223b9a5b229f8588b155848f10b03ee791a): removing the leading obstruction leaves an explicitly marked secondary residual here, namely four-cycle tie multiplicities.
* [Nemenyi's design variance](https://github.com/eliottcassidy2000/proven-conjectures/commit/624ad6eeee74d88950ae8c7500e37ec26985b3cf) prices squared triangle incidence. Our decoding risk adds a strictly convex rational correction because the physical list length, not merely overlap energy, determines tie success. Atlas local-update-global-read and exact-vs-noisy-traces distinguish those two observables.

No assertion of perfect codes, H-spectrum coverage, or Chan–Pak/Gilbreath proof.
