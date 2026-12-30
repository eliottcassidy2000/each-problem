# S82: score-monotone and endpoint observers, exact finite thresholds

Read [archived S82](https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd) (three-part synthesis, scripts, output, broadcast). Its score-interleaving statistic counts paths whose score sequence is neither increasing nor decreasing. The archived n=5 aggregate at H=15 mixes different types: a regular tournament itself has constant score sequence and therefore every path is monotone. Similarly triangle-pair packings cannot explain all interleaving: on five sites there are no vertex-disjoint pairs of triangles but there can be many nonmonotone paths.

Exact formula: partition vertices into equal-score blocks B_1,...,B_k in increasing order. Let M_i be the matrix whose (a,b) entry counts Hamilton paths of the induced block starting at a and ending at b (singleton matrix [1]); let C_ij be the directed cross-adjacency block. The increasing count is 1^T M_1 C_12 M_2 ... C_(k−1)k M_k 1. The decreasing count uses the reversed block order with its own C matrices. For k≥2 these counts are disjoint because no path can be simultaneously increasing and decreasing; for k=1 use H only once. This is an exact named transfer, not a function of the degree multiset alone.

New isomorphism observer: multiset of triples (outdegree, # Hamilton paths starting here, # Hamilton paths ending here). Exhaustive permutation-orbit enumeration gives:

| n | classes | (H,score) | (H,score,monotone H) | endpoint triple multiset |
|---|---:|---:|---:|---:|
|5|12|11|12|12|
|6|56|40|40|56|
|7|456|242|313|455|

Use the bit convention bit k=1 iff i→j for lexicographically ordered pairs i<j. At n=5 bits 8 and 10 have H=9, score multiset (1,1,2,3,3), c3=3,c5=1 but monotone counts 1 and 2. Endpoint signatures distinguish them. At n=6 adding a universal source makes both monotone counts 1, so the distinction is not stable under padding. At n=7 the only endpoint-observer collision is bit rows 17 and 21, with score (0,2,2,3,4,4,6), H=9, monotone count 1, and only one nonzero endpoint entry (source to sink, equal to 9). Deleting those source/sink vertices leaves the nonisomorphic five-site cores. Therefore even the entire endpoint matrix plus degrees up to simultaneous relabeling fails at every n≥7: append any number of transitive universal sources before the core and a sink afterward. All full Hamilton paths pass the source chain in fixed order, then a core Hamilton path, then the sink; all interior endpoints are zero, score shifts preserve the multiset, and nonisomorphism persists because the unique strong core remains. These witnesses are not strongly connected, and the strong case remains open beyond the finite check. Among all strong classes through n=7 the endpoint signature is injective.

Replay pseudocode (executed with exact JavaScript integers; all counts here fit safely).
For n=5,6,7:
  E=lex pairs(i,j) with i<j; P=permutations(0,...,n-1); seen=bitset(2^|E|)
  for b=0,...,2^|E|-1 where unseen:
    construct A with A[i,j]=bit(b,k), A[j,i]=1−A[i,j]
    for p in P: seen[ Σ_k A[p[i],p[j]]2^k ]=1
    s=row sums; H=M=0; start=end=zero vectors; endpoint=zero matrix
    for p in P:
      if each A[p[i],p[i+1]]=1:
        H++; start[p[0]]++; end[p[n−1]]++; endpoint[p[0],p[n−1]]++
        if score sequence nondecreasing or nonincreasing: M++
    record sorted s, H, M, sorted triples (s_i,start_i,end_i)
  count distinct records in each of the three specified projections.

Archive transfer connection: the [S81 cyclic lex run formula](https://github.com/eliottcassidy2000/each-problem/commit/f346f1ff68853aa7546180ff61edb41429ce9a64) retains named run capacities for general Hamilton paths, whereas score monotonicity forces contiguous runs. The [source-padding correction](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) is also load-bearing: padding can preserve a scalar count and erase marked endpoint structure. A useful parallel to the [finite translation orbit cutoff](https://github.com/eliottcassidy2000/each-problem/commit/5e34ef8a8b51ae12fda06997293afc0773c6977d) is that a named source chart conveys information lost by a quotient, but its finite read must still be tested against all allowed extensions. No complete Hamilton count or Chan–Pak solution is implied.
