# S324: fixed-count witness limit law, marked symmetry and the largest neutral gap

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/FIXED_COUNT_FIBER.md) gives the exact ordinary, self-converse and merged generating functions for fixed attainable Hamilton count h. Here we retain the probability law of the neutral singleton coordinates, including its difference under class sampling versus labeled sampling and its converse folding.

Fix attainable h>1. The finite ordered strong skeletons S have k(S) nontrivial SCCs of total order s(S) and product count h. Denote g(S)=∏|Aut(C_i)|, d=max_S k(S), and let D be the collection of skeletons with k=d. Adding singleton SCCs does not change g(S): every automorphism preserves the ordered SCC list, so fixes all singleton vertices and acts independently on the other SCCs.

## 1. Ordinary fixed-count fibers

The exact number of ordinary classes at order n from S is binom(n−s+k,k) when n≥s, by the k+1 ordered singleton gap sizes with total n−s. The exact number of labeled tournaments from this skeleton is n!/g(S) times that binomial. This gives the refined generating function for labeled count divided by n!:
Σ_S z^s / (g(S)(1−z)^(k+1)).
The same expression with a monomial u^(g(S)) or separate variables for the core symmetries records the marked group-order distribution.

At fixed h as n→∞:
- Under uniform ordinary-class sampling the skeleton tends to the uniform law on D.
- Under uniform labeled sampling it tends instead to the law on D with masses proportional to 1/g(S).
- Conditional on a skeleton, the normalized gap vector (G_0,…,G_k)/n converges to Dirichlet(1,…,1) on the k-dimensional simplex, under either sampling rule.

The first two assertions follow from binomial leading coefficients n^k/k!, and the third by the grid-point Riemann sums on weak compositions of n−s, each composition equally likely conditional on the skeleton. Singleton gap allocations do not affect the automorphism count, so the limiting continuous gap distribution is independent of the discrete top-length skeleton (with the appropriate law). This is a probability statement on a fixed h fiber, not the random tournament distribution.

For the maximum singleton gap M_n, in either ordinary model
Pr(M_n/n≤x) → B_(d+1)(x)=Σ_(j=0)^(d+1)(−1)^j binom(d+1,j)(1−jx)_+^d.
This is inclusion-exclusion for the volume of the simplex after requiring every coordinate ≤x: translating j coordinates by x scales the remaining volume by (1−jx)^d. In particular the exact asymptotic mean max gap fraction is H_(d+1)/(d+1), by integrating this finite formula (H harmonic). The largest neutral reservoir is typically macroscopic, despite fixed Hamilton count.

## 2. The reflected fiber, parity and exact limiting gap geometry

Fix a parity ε of n. A self-converse skeleton is S=S*, the reversed-converse skeleton. Its gap vector must be palindromic. Let l=floor(k/2).
- For k=2l+1, there are l+1 paired gaps and no central gap. This skeleton contributes only if n≡s mod2. Their common sizes sum to (n−s)/2.
- For k=2l, there are l paired gaps and one central gap. Put e=(n−s) mod2, express the central gap as e+2g_0, and the common paired gap sizes as g_1,…,g_l. The sum of these l+1 nonnegative integers is (n−s−e)/2.

In either permissible case the exact class multiplicity is binom(floor((n−s)/2)+l,l), with the even/odd eligibility rule above. Every permissible skeleton therefore has leading coefficient 1/(2^l l!) at order parity ε. Define d_ε as the maximum l over eligible reflected skeletons, if any, and D_ε their maximizing collection. Then (if D_ε exists)
B_h(n)/A_h(n) ~ (|D_ε| d!)/(2^d_ε d_ε! |D|) · n^(d_ε−d)
along n≡ε mod2, where the notation 2^d_ε means 2^(d_ε).
If no eligible skeleton, B_h(n)=0 on that parity. For labeled sampling the counts are weighted by 1/g(S): replace |D_ε| and |D| in this ratio by the respective sums of reciprocal automorphism orders. In particular every attained h>1 has d≥1 and d_ε≤floor(d/2), so the self-converse relative fraction goes to zero at least polynomially (or identically zero). This remains true even if all available nontrivial strong cores of count h are themselves self-converse: the neutral placements are typically asymmetric.

Conditional on a reflected skeleton, its l+1 effective gap coordinates converge to an equal-parameter Dirichlet vector. Normalize by total n including both copies of each paired gap. If k odd, each actual singleton gap is half its corresponding Dirichlet coordinate, duplicated. The limiting maximum CDF is therefore B_(l+1)(2x). If k even, the central gap is a full Dirichlet coordinate while each paired gap is half a coordinate; inclusion-exclusion gives
Pr(M_n/n≤x) →
Σ_(j=0)^l (−1)^j binom(l,j)[(1−2jx)_+^l−(1−(2j+1)x)_+^l].
For l≥1 this follows by imposing central cap x and each other effective-coordinate cap 2x; when l=0 the sole central gap has limiting fraction 1. If k=1 (l=0 odd k), the largest gap has limiting fraction 1/2. In general the reflected fixed-count limiting law is the mixture over D_ε of these two types, weighted uniformly in ordinary class sampling or by reciprocal g in labeled sampling. This is not obtained by postulating independence of mirror gaps.

The result recovers the fixed-count generating-function degree as a geometric dimension and pins the difference between class counts, labeled samples, and converse conditioning. It gives neither new existence of exact h nor a reusable physical root in its skeleton.

## Cross-index
- [S111 scale connections and bank recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S111.md): finite core data and unbounded padding occupy different scales.
- [S188 arbitrary ambient cyclic theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S188.md): preserve which named blocks may reverse rather than identifying all placements.
- [S240 prime-symmetry carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S240.md): labeled multiplicity is weighted by actual stabilizers, not just class count.
- [Kaczynski's weak-composition variance carrier](https://github.com/eliottcassidy2000/each-problem/commit/59eccb6c4e9ede71e8171098aa6372cfce737c02) uses the same finite allocation measure in a different source-fence problem. Here the exact uniform composition is physically supplied by the ordered SCC skeleton; no Collatz inference.
