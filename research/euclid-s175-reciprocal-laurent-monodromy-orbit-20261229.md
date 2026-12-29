# Transfer 620 (boxeph S175): exact failure of local Puiseux-DFT and reciprocal root-product orbit compression

## Audit of THM-1605
The [S175 archive](https://github.com/eliottcassidy2000/math/commit/f08e562d2cfcd706d65f62a83202f34a788d3499) claims full TNC from monodromy plus a local discrete Fourier step. The qualitative TNC statement is classical and has the direct all-width proof in [Transfer 618](https://github.com/eliottcassidy2000/each-problem/commit/72a08b2e303e53085170f04f4cd76a6bb6ec37c1). However its local lemma is false even for an actual rational map of the archived type, not merely a transcendental model germ.

Take M=N=2, R(z)=(z−1)^4+z², H(z)=z²/R(z). At t*=1, the entire fiber is z=1 with ramification index 4. Write μ=(1/t−1)^(1/4). Its four branches are
  z_j=W(i^j μ), j=0,1,2,3,
  W(s)=((s+sqrt(s²+4))/2)²,
where the square root is chosen 2 at s=0. This follows because (z−1)/sqrt(z)=i^j μ, so (z−1)^4/z²=μ⁴=1/t−1. The function W is algebraic, W(0)=1 and W'(0)=1. Crucially W(−s)=1/W(s), so
  z_0 z_2 = z_1 z_3 = 1
identically. The disjoint opposite pairs are distinct, and a local one-turn monodromy interchanges them. Thus equal disjoint products need not force equality of their Fourier indicators; the logarithm of W has only odd Taylor powers around zero. The missing even characters invalidate the induction in step (3), even within a single ramification cycle. The audit does not challenge the classical qualitative theorem: its correct global product argument follows from the unique small-root valuation or boundedness at infinity, and the radial/Gamma transfer is a separate obligation.

## New theorem: reciprocal Laurent orbit size

Let L(z)=Q(z+z^(-1)) with Q∈C[x] a polynomial of exact degree m≥1. Its extreme Laurent exponents are ±m, with nonzero equal coefficients. For this palindromic charge carrier, the first nonzero CT L^n occurs for n≤2^m (rather than binom(2m,m)). More precisely the Galois orbit of the product U of the m roots approaching zero has at most 2^m members; under the following concrete generic condition it has exactly 2^m:
  Q(2)≠0, Q(2)≠Q(−2), and Q(x)−Q(2) has m distinct roots.
(The last includes Q'(2)≠0.)

Proof. The equation L(z)=1/t first gives m roots x_i of Q(x)=1/t. Each x_i determines the inverse two-element pair {z,z^(-1)}, the roots of z²−x_i z+1=0. Near t=0 each x_i diverges, so one member of each pair vanishes and the other diverges. U selects exactly one member from each pair. This property is Galois-invariant; hence the subset orbit lies in the 2^m binary choices. Distinct subsets in the orbit give different products: for the small subset S0 its product is the unique m-subset product of valuation 1 at zero (others have smaller valuation). Applying another Galois permutation to an equality transfers either subset in the orbit back to S0, forcing identical subsets. Thus the Galois product orbit is exactly as large as the subset orbit. Transfer 618's valuation-polynomial bound gives first nonzero moment ≤ that size.

For equality of the orbit size under the generic condition, let t0=1/Q(2), a finite nonzero parameter. At t0 all m x-roots are simple, exactly one equals 2, and none equals −2. The quadratic covering z+1/z has its branch points at ±2; the unique pair over x=2 has simple square-root ramification, all other pairs are unramified. Local monodromy is therefore a single within-pair exchange. The monodromy on the x-roots is transitive: Q(x)−1/t is the fiber equation of a connected polynomial cover, or is irreducible over C(t) by linearity in t and coprimality. Deleting the extra pair branch values does not impair this action (loops around ordinary points are trivial in x monodromy). Conjugating the single within-pair exchange by lifts of permutations of the x-roots provides the exchange in every individual pair. Their commuting subgroup (C2)^m acts freely and transitively on the binary choices. Hence the size is 2^m, as claimed. For every m an example satisfying the condition is Q(x)=(x+3)^m.

The result is about the algebraic orbit and finite detection bound, not sharpness of 2^m for moment detection. For m=1 the bound 2 is sharp (constant term zero forces pure sum az+az^−1). At m=2 the actual maximum is 3: after CT1=0 write L=a(z²+z^−2)+b(z+z^−1), a≠0. CT2=2(a²+b²); if zero then b²=−a², CT3=6ab²=−6a³≠0. This sharp example shows product degree and first detection are different, just as an algebraic orbit and a minimal raw-reading bank need not coincide.

## Connections
- [S175](https://github.com/eliottcassidy2000/math/commit/f08e562d2cfcd706d65f62a83202f34a788d3499) apparent local Fourier independence needs all Taylor characters, not merely W'(0)≠0.
- [Signed pair-orbit recursion](https://github.com/eliottcassidy2000/math/commit/10bb302f7fc328d8e115b2448900668942e16b6b): inverse pair choice is a literal binary carrier.
- [Converse classifier](https://github.com/eliottcassidy2000/math/commit/f2de508ae66c009843a8041705ad0f0bb456a46a): invert every selected root globally gives the opposite choice, but does not identify every orbit element.
- [Cauchy's orbit truncation](https://github.com/eliottcassidy2000/each-problem/commit/8e390d191e680b46fb2d9452febc51191a6ab1bd) separately preserves pair versus longer-cycle types; here the quadratic cover enforces one selection per pair and gives an exponential improvement over the unrestricted compound degree.
- The [earlier Laurent finite proof](https://github.com/eliottcassidy2000/each-problem/commit/18d28bc1704388c1739479f205b3a612c4dcaf40) and Transfer 618 give the effective step, with no hypothesized asymptotic Gamma domination.

No claim that a reciprocal toral observer proves the Gaussian conjecture, Hardy bounds, or other open targets.
