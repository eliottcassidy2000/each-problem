# A mixed-energy bound on released holes in actual AP-free extrema

This answers the cross-deletion overlap question in the [owner ladder](https://github.com/eliottcassidy2000/each-problem/commit/cb2bcc740d66ebbc076f93980675bdffee8da8ca), following the [near-maximum patch obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5cd42e267d60709e9e3cb70c767829d4fb16c859). Let A⊂[1,N] be 3-AP-free, R=|A|, and E=E(A)=#{a+b=c+d in A}. For each x∈A let Y_x be every hole legal after deleting x but not before, and use s_x=|Y_x|. Let e_x be the number of conflicting unordered pairs in Y_x: a pair y,z conflicts if adding both after deleting x makes a progression.

Then

    Σ_{x∈A} e_x ≤ 27 E,       e_x ≤ 27 sqrt(R E) for every x.

For actual maximum A, e_x=binom(s_x,2), hence

    max_x s_x ≤ 1+sqrt(54) (R E)^(1/4),
    (R^−1 Σ_x s_x²)^(1/2) ≤ 1+sqrt(54 E/R).

With η=E/R³ these scales are O(1+η^(1/4)R) uniformly and O(1+η^(1/2)R) in quadratic mean. In particular both are o(R) by the [uniform AP-free energy lemma](https://github.com/eliottcassidy2000/each-problem/commit/2ccf83d2861492584f93acf4d5405aea5edf018d). No lower bound on release abundance and no signed-mean estimate is implied.

## Proof: no cancellation of the deleted coordinate

For a conflict pair set y<z and choose old companions b,c such that x,b,y and x,c,z are progressions. Such companions exist by the definition of release. Each relation takes the form y=αx+(1−α)b and z=βx+(1−β)c, with α,β in {−1,1/2,2}. There is also a retained owner a∈A\{x} forming a progression with y,z, because each is individually legal after deletion. It has the form a=γy+(1−γ)z with γ in the same three-element set. For a fixed triple of types the map back from (x,a,b,c) to (x,y,z) is single-valued. Consequently we may sum over solutions of the corresponding 27 homogeneous rational linear equations.

The coefficients at a,b,c are nonzero, and the deleted x coefficient is nonzero too. The only possibilities up to nonzero factors are α+β, 2α−β and 2β−α. Two of the three allowed values never sum to zero and none is double another. This is the part that is lost if one only counts possible neighbors in a separate ladder for each x. Clear denominators. For four nonzero integer coefficients, character orthogonality and Hölder bound the count on A⁴ by the product of the four L⁴ norms of the Fourier sums, namely E (multiplication by a nonzero integer preserves Haar). With x pinned the remaining three L³ norms give ∫|hat(1_A)|³≤sqrt(R E) by Cauchy–Schwarz between the L² and L⁴ moments. This proves both bounds, even if actual witnesses repeat. For an exact maximum every pair conflicts by the improving two-for-one exchange, and solving the resulting quadratic bounds gives the displays.

## Additive deficit version

If |A|≥r₃(N)−δ, set k=δ+1. Choose one companion relation per hole and split Y_x into its three affine types. Each class is AP-free since it is an affine image of a subset of A. Within a class the conflict graph has independence number at most k: k+1 mutually compatible holes can all be inserted after removing x, contradicting the deficit. Turán's bound gives at least s_i²/(2k)−s_i/2 edges inside a class of size s_i. Summing the three bounds gives e_x≥s_x²/(6k)−s_x/2. Combining with the energy bounds yields

    max_x s_x ≤ 3k+sqrt(162k) (RE)^(1/4),
    (R^−1 Σ_x s_x²)^(1/2) ≤ 3k+sqrt(162k E/R).

Thus the additive size deficit, unlike relative near-optimality alone, gives an explicit tradeoff. The good-shell second moment machinery may improve these quantities for windows where localized energy is smaller; it is not necessary for the stated global estimates.

## Archive lenses

- [S161 source matching](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S161.md): several positions agree only after recording the actual witness map; here the reconstructed pair needs all three affine types.
- [S223 root changes and local factors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S223.md): a jointly active root must be retained in the coefficient test; no type lets x vanish.
- [S237 pair-energy bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S237.md): an actual contact count is bounded by the mixed integral, not by a product of marginal owner counts.
