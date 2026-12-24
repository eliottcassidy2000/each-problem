# S6100 — exact injective fixed fork bank census and one-trial inverse

**Proved for the archived five-block ordinal bank.** Let D=5^a 19^b 217^c 223^d 599^f, Q=2^e, e≥5a+8b+12c+12d+13f, with nonnegative exponents and nonempty recipe. The four actual heights
parent 7D+280Q, exits/center 19D+840Q, 21D+840Q, 23D+840Q
are pairwise disjoint across all recipes and all four types, except for permutations of copies already forgotten in the recipe definition. Consequently the union has exact asymptotic count through X
4(log₂ X)^6 / (6!·74880) + O((log X)^5).
Each one of the four types has one quarter of this leading coefficient. This sharpens the existing O(log^6 X) inverse-bank bound to actual scalar occupancy and reduces exponent search to one trial per type. It remains a sparse physical bank, not a general coverage result.

Source [November 23 fork curvature, enlarged bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_fork_curvature_20261123/README.md), §3. Here Q counts ordered two-slot covers, D ordinary paths.

## Carry-free separation

Every generator has D≤Q (also follows from the archive's splitting bound Q≥(|V|+1)D). Thus the parent lies in [280,287]·2^e, and any child or center lies in [840,863]·2^e. Distinct e within each family give disjoint bands. A parent band cannot intersect any child band: relative to 2^e of the child, nearest parents are at e+1 (≤574) and e+2 (≥1120). Within a child band equality across two types requires equality of (21+2k)D for k=-1,0,1. These coefficients are 19,21,23 and the multiplicative D bank contains neither prime3 nor prime23. The 3 valuation distinguishes type 21, and 23 distinguishes type 23, from the other types. Therefore k must agree. Then D agrees, and each multiplicity is fixed by the pairwise coprime bases 5,19,217,223,599. Finally e fixes the padding. This proves all claimed disjointness, without estimating collision probabilities.

For a specified parent height z, e=floor(log₂(z/280)); for a specified child or center use floor(log₂(z/840)). Test just that e with integer arithmetic and the archive's greedy base division. No exponent search is needed. For a specified cofactor D+40Q the same one-trial method uses 40. Membership in the union requires at most four type trials; this does not invert an arbitrary tournament.

## Counting the full bank

Let B(E) count nonempty integer recipes with e≤E. Weighted simplex counting gives B(E)=E^6/(6!∏w_i)+O(E^5), w=(5,8,12,12,13), ∏w=74880. In fact the cumulative generating function is exactly
Σ_(E≥0)B(E)z^E = 1/[(1−z)^2 ∏_(i=1)^5(1−z^(w_i))] −1/(1−z).
The two (1−z) factors stand for singleton slack and cumulative e. The correction removes the empty recipe. Expanding at z=1 gives
B(E)=[binom(E+6,6)+(45/2)binom(E+5,5)]/74880 + O(E^4).
All other poles are roots of unity of order at most five in this rational function, hence contribute O(E^4); expansion at 1 follows from (1−z^w)^−1=(w(1−z))^−1[1+(w−1)(1−z)/2+O((1−z)^2)]. The count is an exact quasi-polynomial with periods dividing lcm(5,8,12,13)=1560. The complete exponent layers within either band differ from the X cutoff by only O(1) layers; those layers contain O((log X)^5) recipes. By injection and disjointness, the four-type count has the stated asymptotic.

## Replay

Enumerated every recipe with e≤90: 42,922 nonempty recipes, all 171,688 parent/exit/center heights distinct, no collision. Reproduce by recursively choosing each multiplicity under the weighted width bound, then iterating e from the weighted sum to 90 and evaluating all four heights with exact integers.

Three source hooks: common conformal Lorentz quadratic DQ, native residue-plane versus modular swap, and the prime-cofactor 164063. [Kaczynski's exact fixed-bank 7-clock onset](https://github.com/eliottcassidy2000/each-problem/commit/c439e6d29087d570cbe576d613e36f196b55c801) likewise prices the actual small generators instead of taking a free modular closure; here dyadic bands and two private prime marks make the entire fixed bank collision-free. The five-generator semigroup is still extremely sparse; arbitrary fillers, genuinely renewable unit forks and Chan–Pak remain open.
