# The full logarithmic spectrum of prime-loop multiplicity

This continues the [multiple-loop proof](multiple-loop-sharp-logarithmic-exponent.md), with its notation and [weighted upper estimate (1)](loop-pair-concentration-and-distinct-target-exponents.md). For N≡3 modulo 8 count positive a and prime p with N=a²+2p² and p>√N/2; L(N) is their number. Put b=log X, U=log b, w=X^(1/U²), ν(N)=#{prime factors ≤w, counted without multiplicity}. All exponents below are for **fixed** parameters. These are results about composite residuals, not about the existence of a prime residual.

For every fixed s>0, with α=(1+s)/log 2,

    #{N≤X : L(N)≥b^s} = X b^[α−1−α log(2α)+o(1)].                     (A)

For every fixed integer threshold k≥2 the same holds at s=0 (use L≥k, not L≥1). For every fixed integer r≥2 and z≥2^(1−r)/log 2,

    Σ_{N≤X} binom(L(N),r) z^ν(N) = X b^[2^(r−1)z − r − 1 + o(1)].      (B)

In particular Σ binom(L,r) has exponent 2^(r−1)−r−1, e.g. −1,0,3 for r=2,3,4. The abscissa r is not allowed to grow.

## 1. The weighted pair estimate continues to all positive tilts

In the preceding proof the matching pair lower bound was given for 0<z≤1. For z>1 use the identical dyadic box, congruences and weight split but make these changes.

For the A,B box first restrict to odd coordinates as before. At odd ℓ≤w write B_ℓ for ℓ dividing S=A²+2B² and D_ℓ for ℓ dividing both coordinates. Expand ∏(1+(z−1)1_{B_ℓ}) **positively** through degree J, where J is the first odd integer ≥U^(3/2). Multiply by lower Bonferroni through degree J for ∏(1−1_{D_ℓ}). This is pointwise a lower bound for the weight with no common small prime: the first factor is nonnegative and a lower bound, the second is ≤0 on forbidden points and 1 otherwise. Products use moduli ≤w^(2J), coefficients and number of terms X^o(1). Completing both independent-residue expansions costs less than any inverse log power by the same union-support factorial estimate as in (1). The local mean is 1+2(z−1)/ℓ+O_z(1/ℓ²) at split primes and 1−1/ℓ² at inert ones. Thus the sum is ≥H² b^(z−1+o(1)).

To remove common prime divisors >w, apply Cauchy–Schwarz to their O(H²/w) points. The sum over the box of z^(2ν(S)) is O_z(H² log^C H): group by S≤O(H²), use ≤2τ(S) representations by unique factorization, and bound τ(S) z^(2ω(S)) by a fixed divisor function of large enough order (for example τ(S)^(1+ceil(log₂(z²))) ≤ τ_{2^(1+ceil(log₂(z²)))}(S)). This error is negligible. By the same reasoning discard ν(S)>J at cost O_z(2^(−J) H² log^C H) using tilt 2z. We now have z^ν(S) ≤ z^J, which alone would be too expensive in the BV discrepancy. **Instead discard ν(S)>C₀ U** using the same bound with 2^(−C₀ U) and C₀ large depending on z. Then z^ν(S)≤b^O_z(1).

In the prime q count expand the T-factor over primes ℓ≤w not dividing S by the same positive truncation. The local means are 1+2(z−1)/(ℓ−1) at split ℓ not dividing 2ABS. Those dividing AB contribute factors between 1 and 1+2(z−1)/ℓ by the lifted-modulus calculation. The product is b^(z−1+o(1)). In the error, each coefficient besides the S-weight is (z−1)^ω(d), bounded by τ(d)^C for fixed C. The extra polynomial log cost and fixed divisor powers are absorbed by Bombieri–Vinogradov with larger savings, exactly as in the preceding proof. No uniform asymptotic for growing systems of prime forms is used. We obtain **for every fixed z>0**

    F₂(z) = X b^(2z−3+o(1)).

## 2. Joint location of factor count and multiplicity

For any α>0, let I be the band |ν/U−α|≤ε. As in the preceding tilt argument, now without the former α≤2 restriction, the pair mass in I is at least X b^(E₂−O_α(ε)+o(1)). The r-th binomial sum there is at most X b^(E_r+O_{r,α}(ε)+o(1)), where

    E_r=α−r−1−α log(α/2^(r−1))=E₀+rσ,     σ=α log 2−1.

For α>c, fix 0<η<σ and take ε sufficiently small. The part of the pair mass with L<b^(σ−η) is at most b^(σ−η) times the first moment in I. The part with L>b^(σ+η) is at most O(b^(−σ−η)) times the third binomial moment there. Both lose an exponent η−O_α(ε). Consequently there are at least

    X b^(E₀−2η−O_α(ε)+o(1))

distinct targets in I with b^(σ−η)≤L≤b^(σ+η). This uses the trivial upper bound on pairs per retained target, not a hypothesis of independent sign labels.

## 3. Optimize

For (A), take the α specified there. On ν≥αU the r=1 upper estimate at z=α>1, divided by b^s α^(αU), gives exponent E₁−s=E₀. Below this cut take any fixed r≥2 with z=α/2^(r−1)<1; divide the r-th bound by a constant times b^(rs) z^(αU). This gives E_r−rs=E₀ as well. At fixed k≥2, s=0 use r=2 in the low part. For the lower bound take a slightly **larger** α′ so σ′>s and let η,ε tend to zero before α′ decreases to α. This also covers every fixed k.

For (B), use section 2 at α=2^(r−1)z>c and give each retained target weight at least b^(α log z−ε|log z|) times a constant multiple of b^(r(σ−η)). Send η,ε to zero to attain the upper exponent. At the threshold use α′ decreasing to c from above. In particular unweighted sampling by r-tuples, r≥2, sees log L/U→2^(r−1) log 2−1 in probability: the r-weighted tilt concentrates ν/U at 2^(r−1) by the same exponential bounds, and the two neighbor moments cut off the two tails of L.

The proof concerns logarithmic exponents only. It does not predict independence of simultaneous prime values, a Poisson law, or the leading constants.
