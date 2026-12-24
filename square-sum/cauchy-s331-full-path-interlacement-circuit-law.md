# S331 extension: full circuit-count laws for path interlacement, not merely viability

Source [S331 square switch surfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/SQUARE_SWITCH_SURFACES.md) proves physical Cohn–Lempel specialization b(S)=1+nullity(A[S]) and the viable-selection generating functions for path interlacement with either all-zero or all-one diagonal. Here retain the entire boundary-count distribution.

For a path palette of k proposed disjoint switches, *conditional on the actual path interlacement structure*, let
```
P_k(x)=∑_{S⊆[k]} x^nullity(A[S]).
```
The literal circuit generating polynomial is x P_k(x). This convention means P_0(x)=1. For orientation-preserving directed successor swaps the zero-diagonal case is the applicable one. We do not assert that square-sum graphs realize every path palette size.

## Full rational generating functions
For all-zero diagonal,
```
∑_{k≥0} P_k(x) z^k = (1+xz)/(1−z−(1+x)z²).
```
For all-one diagonal,
```
∑_{k≥0} P_k(x) z^k = (1+z+xz²)/(1−z−z²−(1+x)z³).
```
Proof: every selected consecutive run forms a tridiagonal block. For the zero diagonal its determinant satisfies d_j=d_(j−2), d_0=1,d_1=0; nullity is zero for even length and one for odd length. For diagonal one, d_j=d_(j−1)+d_(j−2) in F₂, d_0=d_1=1; zero exactly when j≡2 mod3. In either case the kernel dimension is at most one because the tridiagonal recurrence determines all entries from the first one. Nullities of separate runs add.

The positive-run weight series is therefore R_0=(xz+z²)/(1−z²) or R_1=(z+xz²+z³)/(1−z³). Binary words decompose as arbitrary zero prefix/suffix, positive selected runs separated by at least one zero. The total series is 1/(1−z)+R/(1−z)² · 1/(1−zR/(1−z)) = (1+R)/(1−z−zR). Simplifying gives the two formulas. At x=0 they reduce to the archived viability laws; at x=1 both reduce to 1/(1−2z), counting all 2^k subsets. This gives all circuit histogram coefficients by integer recurrence, not only the Hamiltonian count.

## Random-switch limit, all subsets equally likely
Let B_k=1+nullity(A[S]) be the number of literal circuits for a uniform random subset. In the zero-diagonal case,
```
E B_k = k/6+O(1), Var B_k = (11/108) k+O(1).
```
In diagonal one,
```
E B_k = k/14+O(1), Var B_k = (71/1372) k+O(1).
```
In each case (B_k−E B_k)/sqrt(Var B_k) tends to standard normal.

Proof: for x in a complex neighborhood of 1, each denominator has a unique simple closest pole 1/λ(x) (the other roots at x=1 are outside modulus 1/2). Analytic implicit continuation gives the simple pole coefficient, nonzero at x=1, and a uniformly exponentially smaller remainder by choosing an intermediate coefficient-extraction circle. Thus P_k(x)=C(x)λ(x)^k(1+O(ρ^k)) for some ρ<1 near x=1. The normalized generating function at x=e^t has log k log(λ(e^t)/2)+O(1), analytically with derivative controls; Taylor expansion at t=0 gives the usual Gaussian characteristic-function limit after rescaling.

For zero diagonal λ²−λ−(1+x)=0; at x=1, λ=2, λ'=1/3, λ''=−2/27. For diagonal one λ³−λ²−λ−(1+x)=0; at x=1, λ=2, λ'=1/7, λ''=−10/343. Differentiating log λ(e^t) once and twice gives respectively λ'/λ and λ'/λ+λ''/λ−(λ'/λ)², yielding the four exact constants. The added one for circuit count has no variance effect.

This precisely separates the **orientation-preserving directed path switch** (zero trace diagonal) from the all-twisted case: the average excess circuit densities differ by more than a factor two, 1/6 versus 1/14. Neither is a statement about random complete square-sum graphs, Chan–Pak counts, or all possible physical switch palettes.

## Reproducible finite control
Enumerate all 2^k binary strings through k=15. For each maximal positive run of length l add 1 to nullity if l is odd (zero diagonal) or l≡2 mod3 (diagonal one). Compare histograms to coefficient recurrence from the above rational generating functions. No numeric approximation is needed.

Three archive roots: S331 disk-and-band interlacement, S314 two-scale paired-blue fluctuations, S272 Fano Wilson syndrome. Fermat's all-order linear-forest mixed-flip energy and Abel's all-order cube recurrence show complementary situations where the **full** distribution rather than viability alone captures exact independence. The 25-fold direct-sum square-sum palettes in S331 are different physical carriers; the current path-palette law should be applied only after actual interlacement is verified.

Exact finite replay: 131070 subset records over both diagonal types and sizes 0–15, all histograms agree.
