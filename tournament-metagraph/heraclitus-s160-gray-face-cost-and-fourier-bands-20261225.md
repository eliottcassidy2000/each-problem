# S160: the exact Gray face-cost and two-adic spectral-band transport

Source actual inspected [opus S160](https://github.com/eliottcassidy2000/math/commit/71d6ef86bb8a3e8fdaf135c4d1a8e6b2952faf88), code, output and broadcast. It confuses the cost of one Gray path with an invariant of the cube and counts DC as evidence of low-frequency concentration. The claimed contraction bound by H_max(n−1) already fails in its own output; contraction need not be a tournament. We give all-order laws for the genuine marked Gray object, plus exact finite audits. No unrestricted optimal Gray path or Hamilton extremality claimed.

Let V=F₂^m, F:V→R arbitrary, g(t)=t XOR floor(t/2) for integer t=0,...,2^m−1. Choose a permutation p of coordinates and translation a. The reflected path is a+pg(t).

## Exact edge faces and cost
Edge direction p_i occurs at each t→t+1 with v₂(t+1)=i (zero-based i). In the original Gray coordinates the lower i bits on this edge are all zero except bit i−1 is one when i>0. Higher bits run freely and the bit being flipped is unrestricted up to edge orientation. This follows by substituting the trailing i ones of t into g(t); the remaining upper input ranges freely. Therefore the direction-p_i edges of the path are exactly the edges in the face with lower ordered bits equal to a_j+(j=i−1), j<i. In particular there are 2^{m−i−1} such edges.

For D_i(x)=|F(x+e_i)−F(x)|, the path TV is
 Σ_{i=0}^{m−1} 2^{m−i−1} E[D_{p_i}(X) | X_{p_j}=a_{p_j}+[j=i−1], j<i],
where X uniform. This is an exact prefix-conditioned face sum, not the total edge sum over the whole cube. As a function of anchor a it has a sparse Walsh representation: expand each D_{p_i} in Walsh characters and keep only supports among {p_0,...,p_{i−1}}. In particular any coefficient involving the last p_{m−1} vanishes for the translated TV; reversing the path is consistent with that invariance. For uniformly random anchor and permutation, each path edge is uniformly distributed over cube edges, so the expected TV equals (2^m−1) times their mean cost. The same expectation holds for a uniformly random translation and coordinate permutation of ANY fixed Hamilton path, by edge transitivity.

## Fourier transport by exact frequency bands
Let F=Σ_S c_S χ_S be its Walsh expansion. Since Gray map is an F₂-linear bijection on binary representations of time, χ_S(g(t)) is the binary Walsh character with index b=S XOR (S<<1), truncated to m bits. If b≠0 and j is its most significant set bit, its period divides 2^{j+1}, and translation by 2^j negates it. Thus the ordinary cyclic DFT is supported EXACTLY in the band of frequencies v₂(f)=m−j−1 (support may have individual zeros). The bands are disjoint. Orthogonality of Walsh characters within a band gives total squared normalized DFT energy there as Σ |c_S|² over those S having the indicated j. Translation contributes only Walsh signs and changes no band energy. This is a full order formula, with DC kept separate, explaining why average locality is not an ordinary low-frequency theorem.

For random coordinate permutation, conditional on Walsh size r, the probability of band j≥1 is
 [(r)_(m−j)(m−r)+(m−r)_(m−j)r]/(m)_(m−j+1)
with falling factorials. The condition is that the binary S suffix of length m−j is all ones or all zeros and its preceding bit is opposite. Band j=0 occurs only for the all-ones nonzero Walsh support. This transports the entire Walsh degree-energy histogram into the expected temporal two-adic band histogram without fitting Fourier data.

## Exact finite replays for tournament F=H
Order 4: enumerate all 64 anchors and 6! coordinate permutations (46,080 reflected paths, some reversals equivalent). Check the directional face formula for every path. Cost minimum 86, maximum 108, mean 94.5. Min is anchor 3, ordinary arc order (0,1,2,3,4,5); max anchor 6, order (0,5,1,2,3,4). Bit 1 means smaller vertex beats larger. Histogram:
```text
86:2688 88:3456 90:7680 92:8448 94:5376 96:4224
98:3072 100:4608 102:2688 104:1920 106:1536 108:384
```
Thus cost is not invariant even within reflected Gray paths. These are sharp only within translated/reordered reflected codes. The full cube edge cost is 288 and the original standard path costs 88, reproducing the archived ordered ΔH histogram. On all labeled boards n=3,4,5,6 the maximum absolute single-arc changes are respectively 2,4,12,32. Order-5/6 exhaustive HP subset DP avoids the sample inference. The correct elementary contraction bound is at most (n−1)! on arbitrary contracted digraphs; an upper bound by H_max of tournaments needs an additional proof and is false as stated. The deletion–contraction difference itself remains valid.

Unnormalized squared Walsh band sums (ordinary lexicographic arc order, j increasing):
n=3: 0,16,32; DC=144.
n=4: 0,0,1024,2048,3072,6144; DC=36864.
n=5: 0,0,589824,1179648,1769472,1179648,1802240,2424832,3244032,6488064; DC=58982400.
n=6: 0,0,2415919104,4831838208,7247757312,9663676416,4831838208,7381975040,9932111872,12482248704,10334765056,13119782912,15904800768,19629342720,39258685440; DC=543581798400.
Divide by 2^(2m) to obtain normalized band energy. At n=4 exactly half of the non-DC energy is in odd temporal frequencies, not all in the first few frequencies.

The Q_4 cube's requested ordered Hamilton path count is 91,392, independently computed by subset-endpoint DP on 16 vertices (masks of length 16 and next vertex xor one of four single bits). This counts both directions and all starts, consistent with Q_3=144. It is unrelated to the H-landscape of tournaments on four vertices, whose cube is Q_6.

Replay: compute H on labeled masks by subset DP; Walsh transform by recursively replacing (u,v) with (u+v,u−v); for S≥1 add W[S]^2 to highest_set_bit(S XOR ((S<<1)&(N−1))). Enumerate all 4-site reflected paths as a XOR permute(t XOR (t>>1)), and compare edge-TV against the specified prefix-conditioned sums. For cube paths use the same subset-endpoint recurrence, adjacency xor one coordinate. All displayed integer computations exact.
