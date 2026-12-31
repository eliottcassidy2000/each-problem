# S278: three distinct graph carriers and exact tiling fiber counts

[Actual S278](https://github.com/eliottcassidy2000/math/commit/929b74f9de3a555f8e68d55a787ededdd4244383) reports 91 “even graph” classes on the order-six spine chart and asks for the precise tiling multiplicity. The number 91 is correct for the *raw chord support graph*, not the actual Eulerian lift. We give an exact dictionary and diagnose an extra even-order switching obstruction.

## Tiling multiplicity
A fixed directed Hamilton spine labels all vertices in sequence. Each directed Hamilton path of an abstract tournament T yields a unique labeled chart by this order. Two such paths give the same chart exactly when related by Aut(T), which acts freely on ordered paths (fix each site and hence identity). Thus the ordinary class has H(T)/|Aut(T)| distinct fixed-spine tilings. In a converse-merged class this is unchanged for self-converse T, and otherwise doubled because T and its converse have equal path and automorphism counts. This gives exact factors, not just H or 2H. Transitive T has H=1 and one chart.

## Three distinct bit maps
Write C:=cycle space = ker ∂ of the undirected complete graph over F₂, B:=cut space = im δ (δ=∂^T), and W:=raw chord space consisting of edge masks zero on the chosen path P_n. K=binom(n−1,2).

(i) Raw graph x∈W is supported only on nonconsecutive pairs; its degrees need not be even. Retaining only its unmarked iso class is not the Eulerian graph count.

(ii) Fundamental-cycle lift E_P(x)=x+y, where y is the unique path-supported correction with ∂(x+y)=0 (prefix cut XOR). This is an isomorphism W→C at every n. Since each labeled Eulerian graph occurs exactly once, its unmarked class count is exactly the ordinary Eulerian graph sequence without any “base-path symmetry” factor. The forgotten path still matters for correlations with the tournament class.

(iii) Switching acts by adding arbitrary cut masks B to the orientation difference from a fixed labeled reference tournament. W is a direct complement of B at EVERY n: every cut meeting no path edges is zero (path connected), and dim W+dim B=N. Therefore W represents each labeled switching class exactly once. This is a different map from fundamental-cycle correction.

For odd n, the cut and cycle spaces are complementary: ∂δ=nI+J over F₂, so on vertex vectors of total parity zero its action is identity (odd n); its kernel on the full vertex space consists of constants. Thus every switching class has a unique Eulerian representative S(x), the cut projection, computed by adding δ(∂x). It equals E_P(x) iff the path correction y is also a cut. A cut supported only on path edges is zero for n≥4, since the complement of the path is connected. So equality iff x is already Eulerian. The chord incidence rank n−1 gives fraction exactly 2^(−(n−1)) of all charts at odd n≥5. The two Eulerian lifts are generally different, even though each is separately bijective.

For even n, ∂δ=J. Switching changes the degree-parity vector by either 0 or the all-ones vector, so a class can contain an Eulerian representative iff the original degree parity is either 0 or all ones. Uniform chord masks have uniform parity among the 2^(n−1) even-total vectors (same connected chord incidence), so exactly fraction 2^(−(n−2)) of labeled switching classes admit ANY Eulerian representative. If one exists, there are exactly 2^(n−2) such representatives: the cut subspace with total vertex-label parity zero has that dimension, since all constant labels lie in the kernel. These precise counts recover the bicycle intersection dim n−2; they do not invalidate the spanning-tree fundamental-cycle lift.

## Direct correction of the archived census
Enumerate every fixed-spine chord mask and label the ordinary undirected graphs by adjacent transposition orbit BFS, merged tournament charts by signed adjacent transpositions and global converse. For each raw chord x use tournament all-forward XOR x and corrected graph x+y. Exact counts:
| n | charts | merged tournament classes | raw unmarked chord graph classes | corrected unmarked Eulerian classes | nonempty joint pairs (merged, corrected) |
|--:|--:|--:|--:|--:|--:|
|3|2|2|2|2|2|
|4|8|3|5|3|4|
|5|64|10|18|7|28|
|6|1024|34|91|16|214|
The 91 read from S278 is thus reproduced by the raw chord carrier only; the corrected Eulerian lift yields 16. This confirms neither tournament iso nor Eulerian graph iso generally determines the other, while disproving that the corrected Eulerian classification is universally finer. The n=3 rank exception is due to the complement path having an isolated site; all general dimension counts above assume n≥4.

Three source lenses: [binary cut/cycle parity](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [marked matrix halves](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). Royle sign-even graphs are yet another carrier (not degree-even). The fixed path is an actual gauge section for cut switching, but its fundamental-cycle correction is not that switching move.
