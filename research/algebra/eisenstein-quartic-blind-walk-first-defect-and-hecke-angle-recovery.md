# When quartic-blind walks split, and how to see the split at Eisenstein primes

The [named torus example](https://github.com/eliottcassidy2000/each-problem/commit/e66723ad533a56f30cb49c7fdf9910049b47f221) has three different clocks: the sixth moment, the first unequal *return*, and how many primes one needs to tell the return counts apart. The first two results below are elementary; the quantitative prime test at the end uses the Hecke-zero statement of [Family 389, II, Hecke zeros](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/II/paper.tex#L219-L242) as a premise. This is not a verification of that series.

## The shell is forced

Take primitive integer triples 0<a<b<c. Let P_d=a^d+b^d+c^d. Precisely the triples with 2P₄=P₂² satisfy c=a+b. Indeed P₂²−2P₄ equals the Heron product (a+b+c)(−a+b+c)(a−b+c)(a+b−c). For these triples put m=a²+ab+b². Then

    P₂=2m,   P₄=2m²,   P₆=2m³+3(abc)².

The first two reads agree throughout a shell. The sixth separates *every* pair, in increasing order of c, since ab=c²−m and c(c²−m) strictly increases for c>√m. Distinct triples on the shell have distinct c by sum and product.

For r≥1 distinct split primes p_i ≡1 mod 3 and m=∏p_i there are exactly 2^(r−1) such triples. Use the [Eisenstein sector count](https://github.com/eliottcassidy2000/math/commit/cf9ab0743fb6ca7671e976adcdd865ca2ba6ccda): each p_i chooses one of two conjugate factors in the norm m, the six units put one associate in the positive 60° chamber, and swapping a,b halves the count. The axes are excluded since m is nonsquare; equality a=b would force 3|m, and squarefreeness gives primitivity. Thus the collision multiplicity is unbounded, not peculiar to 133=7·19.

## A universal planar walk and the exact first extra return

Let R_k be the number of ordered length-k zero sums on {0,±a,±b,±c}. Let U_k count returns of the planar walk on {0,±e₁,±e₂,±(e₁+e₂)}. Projection by (a,b) gives the scalar walk, with seven labelled moves. Every extra return has planar displacement (bt,−at) for a nonzero integer t. If z is the net signed number of diagonal steps, its cost is at least

    |bt−z|+|−at−z|+|z| ≥ |t|(a+b),

with equality in the second inequality only at the median z=0. Therefore

    R_k=U_k (k<c),       R_c=U_c+2 binom(c,a).

At the first defect there is neither waiting nor cancellation: take b positive first-coordinate steps and a negative second-coordinate steps, or the reverse. On any fixed shell, the triple with smaller sixth moment has the *larger* exact return count at first separation. Between any two distinct triples that time is exactly the smaller c. At m=133 the two triples are (1,11,12) and (4,9,13); the first gap is 2·12=24, explaining 358198393 versus 358198369. At m=7·13·19·31 the eight first extra clocks are 233,243,250,255,262,263,265,267.

## A quantitative test using ordinary split primes

For p≡1 mod 3 choose any Eisenstein integer π of norm p and put z_p=(π/|π|)^6. Units do not affect z_p and conjugation just inverts it. Write

    B(z)=(1+z^a+z^(−a)+z^b+z^(−b)+z^c+z^(−c))/7.

Let M_k(X) be the weighted average of B(z_p)^k over these primes p≤X with weights (log p)(1−p/X). For k≥1, uniformly in the triple, **conditional on the Hecke-zero premise**,

    |M_k(X)−R_k/7^k| ≪ log(2+kc)/√X                                    (1)

for all sufficiently large X. In particular the integer return counts are recovered by nearest-integer rounding if √X exceeds a sufficiently large absolute constant times 7^k log(2+kc). For two triples with c₁<c₂ on one shell, the actual sign at k=c₁ needs only

    √X > C · 7^k log(2+kc₂) / binom(k,a₁).

Here C is a sufficiently large constant, not a numerical cutoff. Equality before k means equality of the limiting moments, not identity of the finite prime samples.

**Details of the transfer.** On the Eisenstein field the unitary character χ((α))=(α/|α|)^6 is well-defined on ideals since the ring is principal with six units. For nonzero integer j the Hecke L-function of χ^j has no pole; its completed function is entire of order one, with gamma factor Γ(s+3|j|) times a fixed-base exponential in s up to a constant. This is the usual complex-place Hecke functional equation (finite conductor one). Its coefficients are real by conjugation of ideals; the completed function satisfies reflection about 1/2 up to sign.

Here are details keeping track of the frequency cost. Under the cited zero premise write the zeros as 1/2+iγ, with multiplicity. The Hadamard product in the centered variable pairs opposite ordinates, leaving no linear exponential by reflection. Evaluating its logarithmic derivative at 2 gives

    Σ_γ (3/2)/((3/2)²+γ²) ≪ log(2+|j|),

by absolute convergence of the Euler logarithmic derivative there and the digamma estimate. In particular the sum of 1/|ρ(ρ+1)| over zeros ρ is of this order or smaller. The same paired product at 0 gives L'/L(0)=O(log(2+|j|)) after removing the gamma factor.

Apply Mellin inversion with kernel X^s/[s(s+1)] to −L'/L on Re s=2. Shift to −1/2: the crossed poles are the zeros just counted and the kernel pole at 0, with no trivial zero in the strip. On the new line the functional equation and absolute convergence at 3/2 bound the logarithmic derivative by O(log(2+|j|+|Im s|)), so the new integral is O(X^(−1/2) log(2+|j|)). To justify horizontal limits, for each fixed j the real part of the completed logarithmic derivative at 2+iT bounds the number of zeros within unit distance in ordinate by O(log(2+|j|+|T|)). Choose heights in [T,T+1] separated from these and neighboring zeros by ≫1/log(2+|j|+T). Subtracting the logarithmic derivative at real part 2 at the chosen height, the nearby terms cost O(log²(2+|j|+T)), the others converge with the inverse square of ordinate distance by the same count. The kernel then kills both horizontal integrals.

Thus the smoothed von Mangoldt sum on ideals twisted by χ^j is O(√X log(2+|j|)). Discard prime powers of exponent ≥2, degree-two primes and the ramified prime at cost O(√X): Chebyshev's bound gives O(Σ_{2≤v≤log₂X} X^(1/v)) for powers, and inert primes lie over p≤√X. Each remaining p contributes z_p^j+z_p^(−j). The total weight on split rational primes is asymptotic to X/4 by the ordinary prime number theorem in progression 1 mod 3 and partial summation. Consequently the weighted mean of Re(z_p^j) is O(log(2+|j|)/√X).

Finally B^k has nonnegative, symmetric Laurent coefficients summing to one, supported on |j|≤kc. Its constant coefficient is R_k/7^k. Averaging the nonconstant modes incurs the maximal error, **not** the number of modes times that error. This proves (1); the first-return identity gives the sign test.

This is a concrete prime-angle specialization, not an assertion that every named torus or every automorphic model has these phases.
