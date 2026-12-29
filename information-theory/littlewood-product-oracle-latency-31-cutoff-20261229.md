# Exact latency staircase for product Kraft oracle banks

Continuation of [product Kraft regret](https://github.com/eliottcassidy2000/each-problem/commit/cfa292e3c2febd00c2e03f39e4ebfcaff06df983). Distinguish a single joint code from a code that must emit decodable blocks of consecutive plaintext components as they arrive.

For a prescribed finite causal prefix tree, with local oracle length ℓ_s(x) at state s and next component x, let R(s) be minimal uniform integer regret for instantaneous next-component decoding all the way to a leaf. At leaves R=0. For all other nodes, exact recurrence is

R(s)=ceil(log₂(Σ_x 2^(R(sx)−ℓ_s(x)))).

Proof: if next code length is l(x), the path budget R(s) requires l(x)≤ℓ_s(x)+R(s)−R(sx) for every x. Necessity follows because every suffix must have worst-case regret at least R(sx); sufficiency assigns local prefix lengths at those integer caps by Kraft, choosing the corresponding suffix policies. Kraft inequality is exactly the displayed recurrence. When it is satisfied no cap is negative (a negative cap alone has Kraft mass>1). This computes the signed least regret; impose max with0 at the root if the problem requires nonnegative uniform total regret. If every state requires a separate nonnegative cap, impose max with0 at each node instead. Unlike joint complete-message coding, this recurrence takes a ceiling at each physical boundary.

## Fixed bounded-latency block partition

For independent component banks with S_i≥1, choose a fixed, upfront partition into consecutive blocks, each of length at most B. Decode a whole block before the next arrives. Each block from a+1 through b has exact worst regret ceil(Σ_(a<i≤b)log₂ S_i). Because the inputs range over the full Cartesian product, the worst paths in different blocks can be combined, so exact total regret is the sum over blocks. Minimize by the exact recurrence

F(0)=0, F(i)=min_(1≤r≤min(B,i)) [F(i−r)+ceil(Σ_(i−r<j≤i)log₂ S_j)].

This costs O(dB) arithmetic/ceiling evaluations using prefix sums, where d is number of components; exact Kraft comparisons can replace finite-precision logarithms. It is not a theorem about adaptive data-dependent partitions with unpriced transition choices. For identical S≥1, set a=log₂ S. Then F(d)/d tends to min_(1≤r≤B) ceil(ra)/r, since every block has at least this per-item rate, and repeating a minimizing block leaves a bounded suffix of fewer than B items.

## Exact 31-component threshold at S=5/4

Use the earlier complete two-model three-symbol codes (1,2,2) and (2,1,2), so S=5/4. For three components, B=1,2,3 gives exact regrets3,2,1 respectively. More strikingly, for every B=3,...,30 and every d, the exact optimum is F(d)=ceil(d/3). The first further improvement occurs at B=31.

Proof: α=log₂(5/4). Exact integer inequalities 5^28>2^9·4^28 and 5^31<2^10·4^31 give α>9/28 and α<10/31. For 1≤r≤30, αr>ceil(r/3)−1: the largest ratio (ceil(r/3)−1)/r in that interval is9/28 (check the three residue classes r mod3). Therefore every allowed block costs at least ceil(r/3), so total integer cost≥ceil(d/3). Partition into triples and one remainder block to attain it, since α<1/3. With B=31, one block of31 has ceiling log₂((5/4)^31)=10, whereas the earlier regime costs11. Thus there is a long exact plateau between the first latency gain at three components and the next gain at31, not continuous improvement proportional to latency. This is a threshold of uniform prefix regret, independent of physical runtime or codebook construction complexity.

This complements the [critical width run-shell debt](https://github.com/eliottcassidy2000/each-problem/commit/4e2def8bec8da76eebf89b0fd731a8d5b5d6bca3) (finite Kraft ceilings), [capped-run synchronized grammar](https://github.com/eliottcassidy2000/each-problem/commit/5737e0a4a9c27ec427ec766f10808f7654a0e393) (causal prefix), and [row clock](https://github.com/eliottcassidy2000/each-problem/commit/943fa619837bfb30fdfbcab57a635a53ebc81e71) (named sequential coordinates). It is a coding latency theorem for complete finite codebanks, not a real-time compression benchmark or a number-theoretic proof.

Independent review verified the streaming recurrence and bounded-latency DP. The 31 threshold uses the displayed exact power comparisons and the elementary residue-class bound.
