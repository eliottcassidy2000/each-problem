# 6082 — exact bounded thickness budget for polarized marked Tate truncations

Source: [all-coefficient-prime finite blindness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_tate_all_prime_finite_blindness_20261210/README.md), which builds the invisible family and proves full integral recovery. Nearby sources: [polarized boundary test](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_shtuka_integral_research_20261209/README.md) and [marked integer simple groups](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_shtuka_marked_integer_simple_groups_20261209/README.md). Here the exact lost register can be classified, not merely witnessed by one family.

Fix the local base Q_p and restrict to Tate parameters q=p^m, m positive integral. At each coefficient prime ℓ read the finite polarized Kummer extension at depth k_ℓ≥1, **with its cyclotomic submodule marked as a submodule, but not its generator or a choice of quotient frame**. All statements in this note are for that version of the observer. They need not hold for arbitrary unmarked finite modules, nor for arbitrary unit parts of q.

## Exact equivalence theorem
Two thicknesses m,m' give isomorphic such marked polarized profiles at every coefficient prime iff:
- their positive rational ratio m'/m is a square; and
- for every ℓ, min(v_ℓ(m),k_ℓ)=min(v_ℓ(m'),k_ℓ).

Thus the complete infinite profile identifies the squarefree part and every nonsaturated valuation. At each saturated prime it retains the parity of the exponent but loses the remaining exponent in steps of two. In particular a given m is uniquely determined by the entire profile exactly when no valuation saturates. If one saturates, multiplying by arbitrarily high even powers of that prime gives identical profiles.

### Proof
The marked Tate extension has class [p]^m in Kummer cohomology, with valuation m modulo ℓ^k. Any extension-preserving polarized isomorphism scales the line and quotient by reciprocal units, so the extension class scales by a unit square. Conversely a unit square rescaling is an isomorphism of the extension, compatible with the alternating pairing (the off-diagonal choice of lift does not affect it). In this pure-valuation chart equality up to such rescaling is therefore exactly m'≡u²m mod ℓ^k for a unit u. It implies truncated valuation equality.

For any odd prime ℓ not dividing mm', the depth-one condition implies the Legendre symbol of m'/m is +1. If the squarefree part d of mm' is not 1, its quadratic Dirichlet character (discriminant d if d≡1 mod4, otherwise 4d) is nonprincipal. There exists a unit residue a with character −1; lift it by CRT to be coprime also to the primes of mm' omitted from the discriminant. Choose a positive such a no larger than the lcm of the discriminant and rad(mm'), at most 4 rad(mm'). Multiplicativity gives a prime divisor ℓ of a with character −1. This prime is coprime to mm' and contradicts the depth-one condition (if ℓ=2 and its character is −1, take the CRT lift odd as well, using modulus at most 8 rad(mm') instead). This proves that the ratio is a square. Conversely if m'/m=s² with s rational, then at any nonsaturated prime equal valuations imply s is an ℓ-adic unit, giving the necessary square rescaling; at a saturated prime both classes vanish. This proves both directions.

## Sharp depth profile for a bounded family
For 1≤m≤X, X integral ≥1, the entire all-prime profile is injective iff
[
k_ℓ\ge \max(1,\lfloor\log_ℓ X\rfloor-1)
]
for every coefficient prime. Necessity: if k_ℓ≤floor(log_ℓ X)−2, both ℓ^(k_ℓ) and ℓ^(k_ℓ+2) are in range, share squareclass and truncated valuations at every prime, and are distinct. Sufficiency: if any two equivalent thicknesses differ in valuation, that exponent difference is a nonzero even integer and the smaller valuation is at least k_ℓ, so the larger is at least k_ℓ+2>floor(log_ℓ X); impossible.

For an actual finite observer at this bounded precision, querying all primes ≤8X² at depths specified by the bound suffices: they include all prime factors of m or m' and the CRT nonresidue witness above. This is a sufficient prime cutoff, not optimal. In particular squarefree classes may be read at depth one; the problematic prime power exponent costs only floor(log_ℓ X)−1 in the uniform bounded problem, rather than the full marked valuation depth floor(log_ℓ X)+1. Correct use of the squareclass bank saves two digits at deep primes. Without the a priori height bound the saturated ambiguity is unbounded.

## Scope
The proof is local and concerns the marked finite Tate extension; no statement about a global isogeny category, all unmarked finite ℓ-adic representations, or an effective abc bound follows. The archive's no-finite-transcript obstruction remains: the theorem can identify a given exact thickness from *all* coefficient primes even if no finite transcript certifies it. The exact missing integer is the extra even valuation at an already saturated prime, not an abstract failure of positivity. This is a concrete reconstruction test for an arithmetic tensor category.
