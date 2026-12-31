# S6 transfer: exact asymptotic FKN-defect of the planted-path Hamilton count

[Archive S6](https://github.com/eliottcassidy2000/math/commit/20ab07f3609750172fb72e08fd04f08bdc016d66), [THM-511](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-511-converse-parity-fourier-levels.md) and HYP-2533 reported the Hamilton-count high-degree variance fraction on the tiling cube as .25, .51, .68 at n=4,5,6. The archived analogy to FKN is not literally the Boolean FKN theorem: H is integer-valued, and a low-degree score function need not be a dictator. The following proves the actual asymptotic with a sharp constant by bounding ALL omitted Walsh levels under the fixed-path conditioning.

Fix the ascending directed Hamilton path P=(1→2→...→n) and let all other arc signs be independent fair bits. Set Y=H/(n!/2^(n−1)), normalized by its unconditional mean. Let L_j be the squared Walsh mass at free degree j under this conditioning. The FKN-defect statistic is (Σ_{j≥2}L_j)/(Σ_{j≥1}L_j), invariant under scaling Y.

**Theorem**
```
L_1 = 8/n³ + O(n^-4),
L_2 ∼ 2/n,
Var_P(Y) ∼ 2/n,
FKN-defect = 1 − 4/n² + o(n^-2).
```
This is not a proof of finite-n monotonicity.

## 1. Earlier full-cube identity

The [exact even-path-forest Walsh formula](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/kaczynski_hamilton_path_even_forest_walsh_spectrum_20261212.md) gives magnitude 2^b/(n)_m for an m-edge linear forest with b components each of even edge length; all other nonempty marks have zero coefficient. It follows by expanding the directed Hamilton permutation indicators, contracting every marked path to a block, and summing over both traversals; any odd block cancels. Sign is the reference edge product along a traversal, well-defined for even blocks. Write Y_{2k} for the full-cube homogeneous level 2k, and restrict P to +1. This is different from [fixed arc reads of the conditional mean](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/random_tournament_hamilton_path_optimal_fixed_arc_reads_20261213.md), which average the free arcs rather than fixing the pin signs and reading the remaining polynomial.

## 2. Linear energy: only the two endpoints survive at leading order

For each free e={i,j}, i<j, the restricted singleton coefficient is a sum of full coefficients with support e∪F, F⊂P. In a path of even edge length the partition into adjacent consecutive pairs is unique (independent of traversal direction). For a 2k-edge surviving forest, the pair containing e uses at most four possible incident pinned edges. All k−1 other pairs are consecutive pinned path pairs; choose their starts from n−2 possible positions. The resulting pair set determines the entire forest. Hence the number of potential supports is at most 4 binom(n−2,k−1). Abbreviate T_k=2^k binom(n−2,k−1)/(n)_(2k). For successive admissible k, with u=n−2k≥3,

T_(k+1)/T_k = 2/[u(u−1)]+2/(ku).

For n≥6 this is ≤2/3 and at k=1 it is O(1/n). Thus the total contribution from k≥2 is O(n^-3), uniformly in e.

The k=1 coefficient is the sum over pinned wedges containing e. At either interior endpoint one pin enters and one leaves, their signs cancel. At i=1 or j=n a cancellation partner is missing. Therefore
```
hat Y_P(e) = - 2/[n(n−1)] (1[i=1]+1[j=n]) + O(n^-3).
```
There are 2(n−3) one-endpoint free edges and one two-endpoint free edge. The squared leading sum is 8/[n²(n−1)]. Cross terms over the O(n) endpoint edges and squared errors over O(n²) free edges are O(n^-4). This proves L_1.

For an adjacent free pair e,f, the same argument controls the restricted coefficient. The pair partition either pairs e and f directly (≤binom(n−2,k−1) choices), or pairs each with one pinned neighbor (≤16 binom(n−2,k−2)); the second binomial is at most the first in this range. Hence its coefficient is ±2/(n)_2+O(n^-3). There are ∑_v binom(d_free(v),2)=(n−2)²(n−3)/2 free wedges. They already contribute (2+o(1))/n to L_2.

## 3. Uniform ALL-degree tail after planting a path

Define the positive-coefficient polynomial A(x)=Σ_{unordered distinct adjacent arc pairs {e,f}} x_e x_f on the full Boolean cube; reserve signs for the actual Y. In A^k every 2k-edge even forest contributes at least k! ordered products of adjacent pairs, from its unique pair partition. Different forests correspond to disjoint ordered tuples, even if they later collapse to the same free mark. After setting all pins to +1 and reducing x_e²=1 all coefficients of A_P^k remain nonnegative. Thus the absolute coefficients of the restricted full level Y_{2k}|P are bounded componentwise by those of 2^k A_P^k/[k!(n)_(2k)], since b≤k.

By Parseval,
```
||Y_{2k}|P||_2 ≤ 2^k ||A_P||_(2k)^k / [k!(n)_(2k)].
```
The polynomial A_P has degree ≤2, constant n−2, ≤4 linear coefficient per free edge, and unit quadratic coefficients on free wedges. Its L² norm is O(n^1.5). The standard [Bonami hypercontractive inequality](https://arxiv.org/abs/1205.0314) for a degree-2 Boolean polynomial gives ||A_P||_(2k)≤(2k−1)||A_P||_2=O(k n^1.5). Also (n)_m≥(n/e)^m for m≤n (the mean log of the first m descending factors exceeds the mean log of n!), and k!≥(k/e)^k. Consequently, uniformly for EVERY admissible k,

||Y_{2k}|P||_2 ≤ (C/√n)^k

with an absolute C. Summing k≥2 yields O(1/n) in L², including the highest levels, rather than merely a fixed-degree estimate. Centering cannot increase the norm. The centered k=1 term has squared norm ∼2/n, coming almost entirely from free wedges. Therefore the entire centered restricted Y has Var_P(Y)∼2/n and L_2∼2/n by triangle inequality and orthogonal projection. Combined with section 2 this yields the exact asymptotic defect.

As a separate check, E_P Y=E Y² exactly by permutation symmetry of named Hamilton paths: sum E[H·1_P] over all n! paths equals E H² and every summand is equal. The full even-forest variance law yields E_P Y=1+2/n+O(n^-3) using the corrected variance expansion. This is size bias of an invariant, not an assertion of independent pinned signs.

## 4. Triangle counts: exact formula, even on arbitrary pinned subcubes

Let b be the centered signed score (out-minus-in) contributed by the fixed arcs; let G be the free graph with oriented incidence matrix D, and x its signs. Then
```
c3(T)=(n³−n)/24 − ||b+Dx||²/8.
```
This follows by counting transitive triples by their unique source. Expansion gives constant (n³−n)/24−(||b||²+2|E(G)|)/8, linear energy bᵀ L_G b/16 and quadratic energy Σ_v binom(d_G(v),2)/16. The linear term vanishes iff b is constant on every connected component of G. Thus a balanced fixed orientation may break converse symmetry without injecting any linear triangle signal. The best linear score predictor captures the full linear term, but c3 is itself EXACTLY determined by the complete scores despite its overwhelmingly quadratic energy; high Walsh degree is not in general evidence against nonlinear score determination.

For a directed pinned path b is the endpoint difference, giving L1(c3)=(n−1)/8, L2(c3)=(n−2)²(n−3)/32, so its defect is
(n−2)²(n−3)/[(n−2)²(n−3)+4(n−1)] = 1−4/n²+O(n^-3).
For arbitrary path orientation s_i=±1, let r count changes of consecutive s_i, B be the number of switch indices at the first and last positions (count the sole switch twice at n=3), and A count adjacent switch pairs. Then
16 L1(c3)=2(n−1)+4(n−2)r−4B−8A.
Indeed b=(s1,s2−s1,...,−s_(n−1)), ||b||²=2+4r and the pinned-path contribution to bᵀL_complete b is 2+8r+4B+8A. At n≥6 the minimum is the directed value 2(n−1); the maximum is 2(n−1)+4(n−2)(n−4), attained by alternating orientations. For n≥7 these extrema are unique switch masks; adding a switch gains 4(n−2)−4·endpoint−8·occupied-neighbors, strictly positive. n=6 allows ties for maximum. Small orders n=3,4,5 have energy numerator ranges [0,4],[6,10],[8,24] respectively.

## Replay

An independent literal fixed-path census (subset DP for H then Walsh-Hadamard) across 33,864 boards gives:
| n | boards | defect |
|---:|---:|---:|
|4|8|0.250000000|
|5|64|0.509113001|
|6|1024|0.676329946|
|7|32768|0.785442991|

The old .25,.51,.68 values were accurate. The new all-degree tail explains their asymptotic direction, not a finite monotonicity proof. Independent mathematical audit checked the signs, pair counts, hypercontractive domination, all-degree estimate, and the triangle formulas.
