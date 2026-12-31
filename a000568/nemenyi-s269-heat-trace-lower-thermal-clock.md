# S269: the fixed-temperature freezing extrapolation fails

[S269 archive](https://github.com/eliottcassidy2000/math/commit/441a0af790c9ee7d9845e85dddac8bdc46f2654a) reports GOE spacing and a heat-trace transition near β=1 for small simple merged graphs. We give an exact physical heat trace and an all-size simple-graph lower bound, not a theorem about simple-graph level statistics.

Let N=binom(n,2), G=S_n×C₂ act by relabeling and converse on the tournament orientation cube. Let Z_p and Z_s be the heat traces of respectively the physical combinatorial Laplacian N(I−P) restricted to invariant functions, and the simple quotient combinatorial Laplacian (degree minus adjacency).

## Exact signed orbit product
Put q=exp(−2β). For each signed coordinate permutation g, let ℓ_O be the length of each pair orbit O and η_O the product of its coordinate signs (including converse). Then
Z_p(β)= (1/|G|) Σ_g ∏_O (1+η_O q^ℓ_O).
Indeed Walsh degree k has cube combinatorial Laplacian eigenvalue 2k. The trace of g on that degree counts invariant supports with their action signs. Every such support is a union of pair orbits, so weighting by q^k gives the product. Group averaging is the invariant orthogonal projection. For β≥0 every summand is nonnegative. The identity contributes (1+q)^N, while the full cube heat trace is (1+q)^N. Therefore
(1+q)^N/(2n!) ≤ Z_p(β) ≤ (1+q)^N.
At fixed β, N⁻¹ log Z_p→log(1+e^(−2β))>0. Converse removes odd Walsh degrees, so the physical spectrum is confined to multiples of four and has O(N) distinct eigenvalues despite exponentially many total dimensions. This rules out simple-spectrum GOE behavior for this physical operator only.

## Simple heat trace: condition on a closed physical clock
Use the [S267 near-symmetry estimate](https://github.com/eliottcassidy2000/each-problem/commit/edf1a6b570fd9613e05d976cf67e5213068b5db9): under uniform labels the bad set (some nonidentity g maps T within Hamming distance two) has mass ε_n≤poly(n)2^(−n/3). All other classes are free, have N distinct neighbors and no loops. At such a class the rate-one-per-edge physical continuous-time walk projects to the simple walk with generator −L_s. Until the first bad class the projected path laws agree.

Let each raw cube edge bit flip independently at rate one for time β. Exact labeled return event E means all N Poisson counts are even; its probability is ((1+q)/2)^N independent of the uniform start X. Given E, each count is independently even-conditioned Poisson(β), mean β tanhβ≤β. In particular E[J+1|E]≤1+Nβ for total jumps J. The entire flip sequence is independent of X even under this conditioning. For each fixed returning clock, every intermediate board is X XOR a fixed mask and therefore uniform. Union bound at its visited sites yields P(visit bad | E)≤(1+Nβ)ε_n. This is a *conditional* bridge estimate; merely controlling the unconditional bad mass could swamp the exponentially rare return event.

Sum the return-and-stay-good probability over all 2^N labeled starts, then divide by |G|=2n! (good classes are free, and each representative has the same return-and-stay-good probability by equivariance). Every counted path gives a return in the simple quotient with precisely the same projected rates while good. Thus
**Z_s(β) ≥ (1+e^(−2β))^N/(2n!) · [1−(1+Nβ)ε_n].**
A negative bracket may be replaced by zero. In particular, for fixed β, liminf N⁻¹log Z_s≥log(1+e^(−2β))>0. Moreover for fixed c>2, put β_n=½ log(n/(c log n)). Then N log(1+q)=(c/2+o(1))n log n, log(2n!)=(1+o(1))n log n, and the bracket tends to 1. Both heat traces diverge at least as exp((c/2−1+o(1))n log n). Hence bounded-trace freezing cannot occur at any fixed β or before this growing logarithmic scale. This is a lower bound, not exact critical asymptotics.

## Quantum clock sanity check
For a normalized physical quantum adjacency P (operator norm ≤1, Hermitian in stationary Hilbert space), the distance from transitive to regular odd-order class is Ω(n²): score ℓ¹ initially (n²−1)/2 and zero at regularity, and each arc flip changes it by ≤4. Relabeling and converse leave this ℓ¹ unchanged. If d is that least distance, every power P^j for j<d has zero amplitude into the regular subspace from the transitive basis state. Expanding exp(itP) thus bounds the norm reaching that subspace by Σ_(j≥d)|t|^j/j!, tending to zero for fixed t. This distinguishes the normalized and unnormalized adjacency clocks; no universal quantum speedup conclusion.

Three lenses: [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). Keeping the named returning clock lets intermediate physical addresses remain uniform despite a rare endpoint condition.
