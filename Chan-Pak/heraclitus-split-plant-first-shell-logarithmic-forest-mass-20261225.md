# At the first mismatched planting shell the forests outweigh the full cycle by a logarithm

Builds directly on [Lagrange's exact edge-threshold and testing exponent](https://github.com/eliottcassidy2000/math/blob/1ed8caceaaba60edfad72443ff113ab00c6572d7/research/lagrange-balanced-path-cycle-testing-exponent-20261225.md), verified source, and our [split-plant theorem](https://github.com/eliottcassidy2000/each-problem/commit/5b73e684861e56f8916ad99cc1d7be7e9b3d7eda). Let n=L+m, L≥m even m≥4. The first differing degree is m. This gives its **entire exact squared Walsh mass**, including the path forests missed by a full-cycle-only witness. In balanced size their aggregate is logarithmically larger, despite each individual coefficient being small.

## Exact signed first-shell coefficients

Use Lagrange's notation for named intervals (edge lengths k_i, total k=m, j components, squarefree markers w_i):
 A(z)=z+Σ_i w_i z^(k_i+1);
 1−A(z)=(1−z/ρ)U(z),
 U(z)=ρ[1+Σ_i w_i Σ_{a=0}^{k_i} z^a ρ^(k_i−a)].
The marker subset J coefficient of each of 1/U or log U has degree at most Σ k_i. The path coefficient identity from the pole therefore holds at p=k as well as p>k, since the whole numerator polynomial is included in the truncated convolution. For the circle series zA'/(1−A)=z/(ρ−z)−zU'/U, the additional correction first occurs at length m=k in the *full marker coefficient*. The top coefficient of z^k ∏w_i in log U is (−1)^(j−1)(j−1)!: to reach top degree every marker must come from its own maximal term w_i z^(k_i), no marker can be spent on ρ. Expand log(1+Σ w_i z^ki), use squarefree markers. Thus the circle's first correction to its pole coefficient is (−1)^j m(j−1)!. Multiplication by the path factor does not change this correction, since it already contains all markers. The product of pole terms equals the full n-path factor. Consequently for a named path forest at m edges all of whose runs have even lengths, its normalized Walsh coefficient difference (split−full) is
   common traversal sign · (−1)^j m(j−1)! 2^j/(n)_(m+j).
Odd runs cancel, as before. Full m-cycle supports occur only in the split plant with absolute coefficient 2m/(n)_m. Any other support has coefficient zero (not a subgraph of either oriented skeleton).

## Exact first-shell square norm
Let f=s−h. For j even-edge path components at total length m, the number of distinct named undirected supports is
 (n)_(m+j) binom(m/2−1,j−1)/(2^j j!).
Count ordered compositions of m/2 into j positive parts, allocate ordered distinct vertices along paths, then forget orientation and component order. Full cycle supports count (n)_m/(2m). Orthogonality therefore gives
 ||f_m||²₂ = [2m/(n)_m] (1 + Σ_{j=1}^{m/2} R_j)
 where
    R_j = [m/(Lj)] ∏_{a=1}^{j−1} (m−2a)/(L−a).
The product is empty at j=1. Indeed the forest mass relative to the pure cycle mass is m 2^(j−1)(m/2−1)_(j−1)/[j (L)_j], which simplifies to the displayed R_j.

For L=m+O(1), the sum is ½ log m+O(1). Upper bound each product by exp(−j(j−1)/(2L)) using 1−x≤e^−x; split at √m and compare the tail to ∫ exp(−c x²)/x. For the matching lower bound, for j≤√m, the difference of product from1 is O(j²/m+j(L−m)/m); summing the resulting errors after division by j costs O(1). Thus
 **||f_m||²₂ = (2m/(n)_m)(½ log m+O(1)).**
In particular the ratio of total first-shell mass to full-cycle-only mass is asymptotic to ½ log m. At m=4,L=4, the relative weights R_1=1, R_2=1/3, so the full first shell is 7/3 times the cycle-only mass. This preserves Lagrange's −(n/4) log n+O(n) TV exponent, while specifying the entire first distinguishing shell. It does not claim that this shell dominates all later shells or yields the sharp O(n) term in TV.

## Finite replay of the signed correction
Independently verified all 124 compositions. The direct placement theorem counts the pure path forest as named directed intervals; use this to independently check the difference for all even-run compositions at even m=4,6,8,10,12 and L=m,m+1. For j≥4 use a placement DP on occupied masks. Signed coefficient correction is tested before the signed normalization, so no big factorial numerical instability.

The next obstacle to the sharp L¹ likelihood test is the distribution of all these degree-m forest monomials, not only cycle count. For Collatz, the same formal-pole calculation distinguishes edge-depth from total covered sites (as with prior erased-digit clocks); no Collatz statement follows from the tournament theorem.
