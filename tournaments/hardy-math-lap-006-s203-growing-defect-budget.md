# S203: a growing physical-defect budget still cannot fill the staggered spectrum

Status: proved counting consequence of the archived structural lemmas; independently replayed small inputs. No eventual-spectrum claim. Rotation 6, original anchor S198.

## Uniform theorem

Write B=H(E(U))=h+L-s and D=B(ZU)-2B for a nontrivial rooted positive-start source. Let N_K(X) count distinct B≤X from D≤K. Put g=floor(3 log_3 K), L=floor(log_2 X), K≥1, X≥1.

Then
[
N_K(X)\le 1+2(g+1)(K+1)(K+g+1)^g 2^{g(g-1)/2+2g}(L+K+g+5)^{K+g+1}.
]

Consequently, for every fixed epsilon in (0,1), with K=floor((1-epsilon)log_2 X/log_2 log_2 X), N_K(X)≤X^{1-epsilon+o(1)}. In a fixed-width staggered construction, almost every odd base up to X therefore requires defect exceeding this growing budget (or has no witness).

For the root-outdegree-one subfamily, replace K wherever it counts marked singleton vertices by M=floor((1+sqrt(1+8(K-1)))/2); retain g computed from K. Hence even K=floor((1-epsilon)^2 (log_2 X/log_2 log_2 X)^2/2) gives N_{K,k=1}(X)≤X^{1-epsilon+o(1)}.

## Proof

The [bounded-defect source lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/bounded-defect-sparsity/PROOF.md) removes one or two special vertices from U to leave T with H(T)≤K; for k≥2 the number of marked exceptional vertices is ≤K; for k=1 it is at most M by D≥H(T)+binom(|I|,2). Reserve the rooted edge separately (B=1). The marked vertices specify precisely which edges to the removed special vertex are exceptional.

The [divisor-sensitive archive bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/rooted-profile-divisor-bound/PROOF.md) gives the minimum Hamilton count for any tournament without singleton SCCs, at least 3^{order/3}. Since SCC Hamilton counts multiply, the total number a of nonsingleton SCC vertices in T is ≤g. This logarithmic bound, rather than the earlier linear K, is decisive.

Let m≤K count the retained marked singleton components. Label the nonsingleton retained vertices in SCC order. Overcount their internal orientations by 2^{a(a-1)/2}, the SCC break patterns by 2^a, the subset of exceptional nonsingleton marks by 2^a, and the interleaving of marked singletons among them by binom(a+m,a)≤(K+g+1)^g. The two root-removal cases give the factor two. Sum over a=0..g and m=0..K. Unmarked singletons occupy at most a+m+1 ordered transitive runs; after the physical edge extension the retained core contains at most a+m+3 vertices. All edges between these pieces are determined by their order and the marked root-exception rule.

The archive's positive skeleton formula sums products of onto-map counts. For a run length n, an active skeleton using q≥2 segments contributes at least 2^{n-q}, with q≤c+1 where c is core order. If B≤X and n>L+c+1, only q=1 can be active; reducing n to L+c+1 does not change feasibility of any skeleton or count of any active skeleton. Thus each run has ≤L+K+g+5 possible normalized lengths. Multiplying proves the finite bound, including zero runs. No preservation of D after normalization is required.

For k=1 the same count uses m≤M and gives the second bound. The prefactor has log_2 O(log² K) when K is polylogarithmic in X (also for M≤K+1). In both displayed choices of K the exponent from run lengths is ≤(1-epsilon+o(1))log_2 X. A fixed number of bounded staggered shifts multiplies the count by a constant, so the density conclusion survives. The conclusion is about the profile witness's cost, not about nonexistence of an odd Hamilton count.

## Exact controls and archive connections

Independently enumerated every labeled tournament of orders 2..5, root zero, using subset dynamic programming for forward and reversed Hamilton paths and literal complementary subset covers. 771 positive-start inputs, 770 non-edge tests of the two removal bounds, zero failures (maximum observed D=59). This checks the ingredients, not the asymptotic proof.

Three source hooks: the sharp [defect equality normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/sharp-defect-normal-form/README.md) is the boundary D=s; the [15-register start-budget interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/finite-profile-interface/README.md) is a different finite resource (s≤26, not D≤26); the [divisor-sensitive core bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/rooted-profile-divisor-bound/PROOF.md) gives logarithmic core size. Combining them turns a fixed-K exclusion into a quantitative growing-budget obstruction. The positive onto-map counting resembles the independent H=1 matching exchange of [Littlewood S138](https://github.com/eliottcassidy2000/each-problem/commit/a787eb8ca7d8c30214386ec9efdb93a83d3eba45): both keep exact structural resources instead of counting the relaxed scalar. The analogues are not equivalent.

Remaining target: physically realize enough growing-defect profiles for F(8,137), or show a target survives every admissible start. The original finite 32-bit coverage and exclusions are unaffected.
