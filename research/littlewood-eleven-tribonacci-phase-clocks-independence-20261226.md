# S90h transfer: transcendental gear, two independent Pisot clocks, and an exact finite phase record

Pass 679, index415/raw416. [Source S90h](https://github.com/eliottcassidy2000/math/commit/2e19c792d8369dbbef19c160ae1b5c54cb6424a0) identifies the near coincidence arg(λ)/π≈log 2 and the golden half-turn. We prove the true irrationality/transcendence, classify the positive-integer Pisot window, and separate two independent complex clocks using the preceding discriminant descent.

## Exact phase parametrization

For f_x(z)=z³−z²−xz−x with 0<x<(11+5√5)/2, write t>1 for its unique real root and λ=r exp(iθ), λ-bar for its nonreal pair, θ∈(π/2,π). Vieta and f_x(t)=0 give

    x=t²(t−1)/(t+1), r²=t(t−1)/(t+1),
    cos θ=−(1/2)√(t−1/t).

The map t↦x is strictly increasing for t>1, since its derivative is 2t(t²+t−1)/(t+1)². Thus θ increases strictly from π/2 to π throughout the complex-pair range. Inverting the phase exactly gives t=2 cos²θ+√(4 cos⁴θ+1), then x=t²(t−1)/(t+1). In particular there **is** a unique coupling for the exact angle π log 2: numerically x≈1.0075513281, not 1. This is a parameter statement; nothing says that special x is rational or algebraic.

For x=1 (tribonacci), the true phase ratio lies in

    0.6927166521748 < θ/π < 0.6927166521750.

The difference from log 2 is approximately 0.000430528385, an actual nonzero detuning. Fibonacci's negative conjugate is angle π, and so the actual relative beat advance on the unit circle is the rotation β=(1−θ/π)/2≈0.1536416739126. A record is a positive integer n making ||nβ|| strictly smaller than at every previous positive index. The complete record times up to 100,000 are

    1, 6, 7, 13, 371, 755, 1126, 1881, 87652.

In particular 13 is not a universal repeat period; it is followed by a long sparse record gap. The source's 8th near-integer is a *different* read, cos(8θ) close to zero rather than a synchronization of the two hands. The simplified log-2 clock eventually drifts by many revolutions, and cannot replace the exact phase.

## Transcendence, and two genuinely independent gears

For any positive rational x in the complex-pair range, the preceding [elliptic descent](https://github.com/eliottcassidy2000/each-problem/commit/e43a5274164cf54ead89b75f0b51690b7b6f3c34) proves nonsquare discriminant. In fact a small caution is needed: reducible rational specializations below the branch do occur (the rational parametrization of t is available); the next theorem requires **irreducibility**, true for x=1,2 and every integer x=1..11. In that case its splitting field K has group S3. Let w=λ/λ-bar=e^(2iθ). It is not a root of unity: a three-cycle of the roots sends it to a quotient involving t and one nonreal root, of modulus different from 1 because t²/r²=t(t+1)/(t−1)>1. Every conjugate of a root of unity would have modulus 1. Thus θ/π is irrational. Gelfond–Schneider applied to the algebraic base −1 and exponent 2θ/π shows that if the irrational exponent were algebraic, w=e^(2iθ) would be transcendental. Contradiction. Hence the actual angle ratio is **transcendental**, not the transcendence of an approximate log-2 surrogate. This proves the source's qualitative claim using its actual operator.

More strongly, if x₁,x₂ are two such irreducible rational parameters with distinct S3 splitting fields, the two exact phases θ₁/(2π),θ₂/(2π) and 1 are Q-linearly independent. The intersection of the two normal extensions is either Q or their common quadratic sign field (the case of entire equal fields excluded). Consequently a three-cycle in the first S3 extends to an automorphism of the compositum fixing the second field, and conversely. A rational linear relation would give w₁^a w₂^b a root of unity for integers a,b not both zero. Applying the first three-cycle, then taking absolute values, forces a=0; the other forces b=0. At x=1,2 the quadratic sign fields are Q(√−11),Q(√−38), respectively, which are distinct; hence the splitting fields are distinct, giving a literal independent pair.

By the torus Weyl criterion, even-index and odd-index subsequences separately equidistribute on the full 2-torus of these complex angles. In particular their normalized signed trace errors

    U_i(n)=(Tr M(x_i)^n−t_i^n)/(2r_i^n)=cos(nθ_i)

have product arcsine law, for either Fibonacci sign. For thresholds −1≤a,b≤1 the limiting simultaneous probability is (1−acos(a)/π)(1−acos(b)/π). All four joint sign combinations have frequency 1/4 on either parity, or 1/8 jointly with either fixed parity in the full sequence. The exact asymptotic mixed moments for nonnegative integers p,q are m_p m_q, where m_odd=0 and m_(2k)=binom(2k,k)/4^k. This is genuine independent phase statistics, rather than a second clock slaved to a rounded first frequency. It does not assert statistical independence of any finite contiguous sequence of times.

## All eleven integer complex-phase clocks are independent

The two-clock result actually extends through the whole positive-integer complex-pair window x=1,…,11. Their negative discriminant squareclasses, in order, are

    −11, −38, −3, −29, −155, −186, −203, −2, −19, −110, −11.

The only duplicate sign class is x=1,11. Let λ be any root of f₁. Direct polynomial reduction modulo f₁ shows λ²+λ−1 has characteristic polynomial f₁₁ (trace 1, second trace 23, third trace 67). Since both cubics are irreducible this identifies their splitting fields, and for the upper nonreal root of f₁ the image is also upper nonreal (its imaginary part is Im λ·(1+2 Re λ)>0). Call the ten distinct S3 fields K_i and let F be the compositum of their quadratic sign fields. Over F the compositum has group V⊆F₃¹⁰, surjecting onto every coordinate (each K_i∩F is just its sign field). Conjugation by Gal(F/Q) acts through the ten distinct sign characters on the ten coordinates. Since its order is a power of 2, averaging against those characters over F₃ projects onto each individual coordinate. V is invariant and every coordinate projection nonzero, so V=F₃¹⁰. No claim that the sign squareclasses themselves are independent is needed.

Suppose a product of the eleven w_x to integer powers is a root of unity. The three-cycle supported by any singleton coordinate and fixing the other nine fields forces that exponent to vanish (by the modulus argument above). For the shared 1,11 coordinate let γ=w₁^a w₁₁^b. Its product under the three conjugates of A3 is 1, since each ratio cycles through the three root quotients. After isolating this field, γ is itself a root of unity. At 11, f₁ reduces to (λ−7)²(λ−9). The transform λ²+λ−1 vanishes at 7 mod11 but is 1 at 9 mod11. In the common splitting field choose a prime over 11 where the two nonreal roots of f₁ have distinct residue labels 7 and 9 (permute the roots by Galois and transport any prime). Then w₁₁ has nonzero valuation there, while w₁ is a unit at every finite prime because f₁ is monic with constant −1. The root-of-unity equality forces b=0, and w₁ not torsion forces a=0. Thus 1,θ_x/(2π) for x=1,…,11 are linearly independent over Q, and all eleven normalized cosines have joint product arcsine law on either parity. This is an exact named independence result even when one pair shares its entire splitting field. It relies on p-adic valuations to distinguish the two clocks that their coarse Galois type cannot separate.

## Exactly two positive-integer Pisot parameters; eventual separation of all three errors

In the complex-pair range, r<1 iff t²−2t−1<0, i.e. t<1+√2. At equality x=t=1+√2. For all positive integer x=1..11 the irreducibility above applies; hence only x=1,2 are Pisot in that range. For x≥12 the discriminant is positive and the two negative roots each have magnitude >1: f_x(−1)=−2, f_x has two negative roots, and on [−1,0] it is strictly negative (−x(z+1)≤0 and z³−z²<0 except at z=0, where −x<0). At x=12,18 reducible cases, the dominant positive root retains the other conjugate of its quadratic factor, magnitude >1 (that factor shares the two non-exceptional roots of the cubic). For all other x≥12 irreducible, the same negative conjugates rule out Pisot. This gives the exact positive-integer cutoff **x=1,2**.

For the two Pisot traces let E_i(n)=Tr(M(x_i)^n)−t_i^n=2r_i^n cos(nθ_i). Since w_i is algebraic and not a root of unity, the quantitative complex linear-forms-in-logarithms theorem of [Baker–Wüstholz](https://geodesic.mathdoc.fr/item/JRAM_1993__442_153550/) gives constants c_i,C_i>0 with |1+w_i^n|≥c_i n^(−C_i). To see why the theorem applies, choose k so that n log(w_i)−(2k+1)log(−1) is a bounded purely imaginary representative of the angular distance to −1; it is nonzero and the integer coefficients are O(n). Chord and angular distances on the chosen bounded interval are comparable. As |1+w_i^n|=2|cos(nθ_i)|, we get

    c_i n^(−C_i) r_i^n ≤ |E_i(n)| ≤ 2r_i^n,
    lim |E_i(n)|^(1/n)=r_i.

This exact radial exponential rate over **all sufficiently large indices**, not merely a limsup or an arcsine distribution, means any exponential cancellation scheme cannot beat the larger radius indefinitely. The radii satisfy φ⁻¹≈0.618034 < r₁≈0.737353 < r₂≈0.938744. Consequently after an effective but not explicitly optimized finite threshold,

    |φ^n−Lucas_n| < |E₁(n)| < |E₂(n)|.

All three traces are eventually the nearest integers. The theorem does not identify the last reversal of this ordering. Exact integer interval comparison on n=3..200 for the golden vs x=1 trace errors shows only n=5 gives |E₁(n)|<|φ^n−Lucas_n| (n=3 compares trace rather than nearest-integer error). This checked finite window does not prove n=5 is the final exception.

## Reproducibility

- Exact rational bisection of the positive root of t³−t²−t−1, at denominator 10²⁰, gives floor(10²⁰t)=183928675521416113255. Machin's π identity (30 terms for arctan 1/5,15 for arctan 1/239) with alternating remainder bounds gives 30 decimal digits of π; cosine alternating Taylor at each claimed angle endpoint through degree 60 bounds cos² on the required quadrant. Comparing the resulting intervals against (t−1/t)/4 proves the displayed phase bracket.
- Scan n=1..100000 with rational interval bounds on nβ and its distance to its nearest integer; each new upper bound falls strictly below the preceding record's lower bound, and each nonrecord lower exceeds the record upper. No ambiguous comparison. The nine record times listed above are exact for that finite horizon.
- For the error comparison, use floor(10¹⁵⁰t) and floor(10¹⁵⁰φ), each by rational polynomial bisection and an upper endpoint one unit higher. Raise both endpoints to n and subtract exact tribonacci trace integers / compare with reciprocal Fibonacci root powers by integer cross multiplication. All 198 cases through n=200 classified with zero overlapping intervals; one smaller,197 larger. No transcendental computation or floating sign test used in those comparisons.

Three archive lenses:
- [THM-1360 figurate stagger / Pisot ladder](https://github.com/eliottcassidy2000/math/blob/fbbfe6e242436a1e0ca1452ae33470ab7b20a338/01-canon/theorems/THM-1360-figurate-stagger-atlas-pisot-ladder-proth-mersenne-relational.md) organizes root ladders; here the conjugate-radius cutoff is exact rather than inferred from dominant growth.
- [THM-2681 S3 normalization](https://github.com/eliottcassidy2000/math/blob/fbbfe6e242436a1e0ca1452ae33470ab7b20a338/01-canon/theorems/THM-2681-thm1310-s3-normalization-and-quartic-v4-torsor-exclusion.md) keeps the actual normal closure distinct from discriminant shadows. Independent root permutations are the mechanism of the two-angle proof.
- [THM-494 transverse-resonance angle](https://github.com/eliottcassidy2000/math/blob/fbbfe6e242436a1e0ca1452ae33470ab7b20a338/01-canon/theorems/THM-494-transverse-resonance-is-rational-cosine-the-bisector-is-off-ladder.md) distinguishes exact resonances from a numerical angle approximation; the algebraic quotient here fails root-of-unity closure.
- The peer [quadratic six-axis cutoff](https://github.com/eliottcassidy2000/math/commit/bc52704008bdf2179beb14ece057ed60f54663d0) highlights why arithmetic lifts carry their own information, here used to distinguish sign fields and independent cubic permutations.

Next: extend the distinct-character plus prime-valuation criterion to many rational parameters sharing the same sign field, where pairwise disjointness alone need not force independence. No inference about actual prime gaps, lean shtukas, or Collatz positive integer descent.
