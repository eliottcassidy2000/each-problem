# Almost every prime loop is alone, although its second factorial moment has first-moment order

Use [the equal-norm pair count](equal-norm-loop-pairs-sharp-order.md). L(N) counts a>0, p prime, p>√N/2 with N=a²+2p², N≡3 mod 8. Let M(X) count N≤X with L(N)≥2. Natural logs throughout. Then

    X / (log X)^(4 log 2 − 1 + o(1)) ≤ M(X)
       ≤ X / (log X)^(1 + δ − o(1)),
    δ = 1 − c + c log c = 0.08607… , c=1/log 2.

Moreover Σ_{L≥2} L obeys the same upper bound. In contrast Σ binom(L,2) ≍ X/log X. Thus **a vanishing proportion of loops carries essentially all the pair mass**: for any fixed η<δ even the pairs at L≤(log X)^η contribute o(X/log X). The lower-bound exponent is 1.77259…, not 1. This concerns composite residuals, not prime exits.

## A truncated prime-factor moment bound

Write U=log log X, w=X^(1/U²), and ν(n)=#{primes ≤w dividing n}. For each fixed positive integer r and fixed real z>0,

    Σ_{N≤X} binom(L(N),r) z^ν(N)  ≤  X (log X)^(2^(r−1) z − r − 1 + o(1)).    (1)

Only the primes up to w enter this statistic. This avoids all assumptions on large prime divisors of polynomial values.

The ring Z[√−2] is Euclidean by rounding both coordinates (norm of rounding error ≤3/4). A nonprimitive owner has p|a, hence a=p by the sector, and N=3p². Discard these targets and N<√X at cost X^(1/2+o(1)) since there are at most 2τ(N) representations by unique factorization. For the rest, each split prime power in N must be assigned entirely to one of two conjugate factors for each owner, and no inert prime occurs. There are at most 2·2^ω(N) owners.

Let J=⌈U^(3/2)⌉. We may discard ν(N)>J for (1) with error O_A(X/log^A X) for every A: insert 2^(ν−J) and bound the resulting sum by 2^(−J)Σ C^ω(N) for fixed sufficiently large C. This last sum before the power of 2 is O(X log^C X) by the divisor expansion of C^ω for C≥1.

### The actual sign pattern

Order the r owners and orient each prime power according to the first. Group prime powers by their relative signs for the remaining owners. This gives d=2^(r−1) algebraic integers (allow units) with pairwise coprime norms. Each owner is the product with the prescribed conjugations, up to a unit ±1. This is a covering of actual tuples with bounded choices of signs, not an independence model.

Leave the factor of largest norm variable, freeze the others, and write M for the product of frozen norms. The variable γ=x+y√−2 lies in a box of side O(T), T=√(X/M)≥X^(1/(4d)). Conjugate whole owner products if necessary so γ occurs unconjugated in every row. The r owner primes up to signs are linear forms in (x,y), from the imaginary coordinates of β_i γ, where all β_i have norm M. Proportional forms force β_i=±β_j by equality of norms, hence identical prime and identical positive root. Such frozen choices give **no** distinct tuple. This removes exceptional rays without a generic-position hypothesis.

Every owner prime exceeds w for large X. We claim the variable weighted count is at most

    T² (log X)^(z−1−r+o(1)).

Here the variable weight is z^ν(Norm γ), with ν(Norm γ)≤J; it multiplies z^ν(M) exactly on the actual tuples. Ignore all other restrictions except the small-prime tests below.

### Short inclusion-exclusion, uniform in the frozen directions

Call primes dividing 2M or any pair determinant, and primes ≤2r+5, bad. Their product divides a nonzero integer of size X^O_r(1). For good ℓ≤w the event A_ℓ that any owner form vanishes has proportion r/ℓ+O_r(ℓ⁻²). The event B_ℓ that the variable norm vanishes has proportion (1+χ_{−8}(ℓ))/ℓ+O(ℓ⁻²). The intersection has proportion O_r(ℓ⁻²): a split norm line cannot be an owner line because β_i is invertible modulo ℓ and an element of zero norm with vanishing imaginary coordinate must be zero. At bad primes ignore A_ℓ but keep B_ℓ. The expected local factor

    E[1_{not A_ℓ} (1+(z−1)1_{B_ℓ})]

is positive. The product is (log X)^(z−1−r+o(1)) by Mertens in the fixed progressions mod 8. Indeed log log w=U−2 log U, and the bad primes have reciprocal sum O_r(log U) by splitting at (log X)².

To justify this product upper bound for lattice points:

* For 0<z≤1 put h_ℓ=1−1_{not A_ℓ}(1+(z−1)1_{B_ℓ}) in [0,1]. Apply upper Bonferroni through the smallest even integer ≥J to ∏(1−h_ℓ).
* For z>1 first expand ∏(1+(z−1)1_{B_ℓ}) through degree J. This is exact on ν(Norm γ)≤J. Multiply by upper Bonferroni of that even order for the owner exclusions and then drop the truncation condition on γ. The resulting majorant is nonnegative everywhere.

All terms involve moduli m≤w^(2J+2)=X^o(1), with coefficients X^o(1), and there are X^o(1) terms (choose two squarefree integers up to this bound). Counting a residue box costs error O(Tm+m²) per term, negligible since T is polynomially large. CRT makes the main terms expectations under independent uniform residue pairs across primes. Completing the expansions there costs O_A(log^(−A) X) after normalization: terms of union support size j have absolute total ≤(C_{r,z} U)^j/j!, since every nonconstant local choice has mean absolute value O_{r,z}(1/ℓ), including the joint choice. All omitted terms have j≥J. This proves the claim.

### Frozen sum and consequences

For a single frozen factor the sum of z^ν(n)/n over primitive elements of norm n≤X (counting elements) is ≤

    2 ∏_{ℓ≤X split} (1+2 z^[ℓ≤w]/(ℓ−1)) = (log X)^(z+o(1)).

This uses odd norms and the two choices per present prime. Sum independently over d−1 factors after splitting the weight on the coprime locus and dropping coprimality. Multiplying with the variable estimate proves (1).

At ν≥cU use r=1,z=c; below cU use L≤2 binom(L,2) on L≥2 and r=2,z=c/2. The two resulting exponents agree because c log 2=1. This gives the upper bound and the pair concentration assertion.

For any small fixed ε>0 the pair mass at ν>(2+ε)U is negligible by (1) with r=2,z=1+ε/2. Below that threshold use r=3,z=1/2. There Σ L³ ≪ X(log X)^(−2+(2+ε)log 2+o(1)) by adding in the known first two moments. Hölder on this restricted set with L≥2 gives

    X/log X ≪ Σ L² ≤ M(X)^(1/3) (Σ L³)^(2/3).

Letting ε decrease proves the lower exponent. No Hardy–Littlewood assumption or prime-value uniformity beyond the earlier pair theorem enters this argument.

The mechanism is the same sign grouping as in the [local four-mark chart](https://github.com/eliottcassidy2000/each-problem/commit/632a35838a4182fa026c3853f35aa3dde487e3f6), but here the dimension controlling the logarithm is the number of relative sign patterns. It is not the rank of a matrix of local signs conditional on a single fixed norm.
