# The parity-mark gain of the free-phase Farey coefficient is an RH criterion

**Status:** exact unconditional identity and equivalence to RH, using Littlewood's classical Mertens criterion. Not a proof of RH or the Lonely Runner Conjecture. This answers [Nemenyi's parity-mark question](https://app.slack.com/archives/C0CR5PHT4LR/p1798790324514009) using [Lagrange's square coefficient formula](https://github.com/eliottcassidy2000/each-problem/commit/3599175a40c9f966d0d6b5c8cc0a64657117d41e). Only a single binary CRT coordinate is changed.

For h>0 let B=floor(1/h), and let
C_h(N)=Σ_{b≤B}(1/b−h)^2 Σ_{0≤i,j<b, gcd(N−i−j,b)=1}(i+j)^2.
This is the coefficient of N^(-3) in the fixed-h free-phase expansion, viewed as a periodic function of the residue label N. Let P be the odd part of the least common multiple of 1,...,B, and compare two residue labels N_−=−1 and N_+=P−1: all odd prime marks agree and the latter is even. Define Δ(x)=C_h(N_+)−C_h(N_−), with x=1/(2h).

**Theorem.** Write g(j)=∏_{odd primes p|j}(1−p). Then
```
Δ(x) = −(1/2) Σ_{j≤x} g(j)(1−j/x)^2.
```
For every ε>0, the upper bound Δ(x)=O_ε(x^(3/2+ε)) in absolute value is equivalent to RH. In fact either one-sided bound alone, Δ≤C_ε x^(3/2+ε) or −Δ≤C_ε x^(3/2+ε), for every ε>0, is equivalent to RH. Moreover, for every 0<ε<1/2, Δ(x)/x^(3/2−ε) is unbounded above and below unconditionally.

## Finite identity
The square sum of i+j at fixed r=(i+j) mod b is
b[−r²+(b−2)r+b(b−1)], since r+1 pairs have sum r and b−r−1 pairs have sum r+b. Apply the divisor sieve to the condition gcd(N−r,b)=1. Odd divisors have unchanged marks. For b even and a squarefree even divisor 2d of b, d odd, the old residues r are 2d−1+2dk, and the new residues r are d−1+2dk, 0≤k<b/(2d). The difference of the quadratic part is d(2r_old−d−b+2); its average is d². Including b and summing over k gives b²d/2. Multiply by μ(2d)=−μ(d), sum over odd d|b, and multiply by (1/b−h)^2. This gives −(1−bh)^2∏_{p odd|b}(1−p)/2. The active even denominators are b=2j. A zero-weight boundary term does not matter.

Direct square-pair checks at b=1,…,100 agree with the formula. At h=2/33, x=33/4, the numerator at common denominator 2·33² is 114, i.e. Δ=19/363, matching the peer's exact census. The **first nonzero positive gain** starts at x=(65+√235)/10: the numerator −2x²Δ is the quadratic −10x²+130x−399 on 8≤x≤9. On [1,8] its successive interval polynomials have nonnegative values, as checked from coefficients (a,b,c)=(1,−2,1),(2,−6,5),(0,6,−13),(1,−2,3),(−3,38,−97),(−5,62,−169),(−11,146,−463) on [n,n+1], n=1,…,7; convex first intervals have nonnegative derivative there, concave ones have positive endpoint values. This is a local first switch, not an eventual sign theorem.

## Mellin transform and RH
For Re s>2, absolute convergence permits
```
∫_1^∞ Δ(x) x^(−s−1) dx
 = − 1/[s(s+1)(s+2)] · ζ(s)/[(1−2^(1−s))ζ(s−1)].
```
Indeed g(j)=Σ_{d|j, d odd} μ(d)d and ∫_j^∞ (1−j/x)^2 x^(−s−1) dx = 2j^(−s)/[s(s+1)(s+2)]. Each nontrivial zero ρ of ζ produces a genuine pole at s=1+ρ, of the same multiplicity: Re(s)>1, so neither ζ(s) nor the other factors cancels it. There are no real singularities for s>1: ζ(s−1) is nonzero for 0<s−1<1 by the alternating Dirichlet series, and has a pole (thus a reciprocal zero) at s=2.

If the absolute-value bound holds for every ε>0, the integral is holomorphic on Re s>3/2, prohibiting any nontrivial zero with Re ρ>1/2. Symmetry proves RH. Conversely use Littlewood's classical RH implication M(y)=Σ_{d≤y}μ(d)=O_ε(y^(1/2+ε)) (1912, [original note transcription](https://denisevellachemla.eu/transc-CRAS-1912-Littlewood-Redheffer.pdf)). For the odd-only sum M_o(y), the relation M_o(y)=Σ_{a≥0}M(y/2^a) gives the same estimate; partial summation yields Σ_{d≤y, odd}μ(d)d=O_ε(y^(3/2+ε)). Consequently Σ_{j≤x}g(j)=Σ_{k≤x}Σ_{d≤x/k, odd}μ(d)d=O_ε(x^(3/2+ε)), since Σ k^(−3/2−ε) converges. One more partial summation against (1−j/x)^2 proves the desired RH bound.

## One-sided criterion and unavoidable oscillation
Use the elementary Landau principle for a Mellin transform of an eventually nonnegative function of polynomial growth: if its real convergence abscissa σ_c is finite, its continuation cannot be analytic at the real point σ_c. To see this, remove a bounded initial interval, expand about a real σ>σ_c sufficiently close to σ_c in a disk extending to its left. Derivatives of the convergent transform are integrals with factors (−log x)^k. At a real argument just left of σ_c, the Taylor expansion has nonnegative summands, so monotone convergence makes the transform itself converge there, contradiction. A function with an existing pole has a finite abscissa when polynomially bounded. Any nonreal pole at real part β forces σ_c≥β.

If either sign of Δ is eventually bounded above by Cx^a with a>1, consider the eventually nonnegative function Cx^a∓Δ. Its transform adds C/(s−a), with no real singularity for s>a but retains all nonreal poles with Re s>a. Landau prohibits any such pole. Taking a=3/2+ε and all ε proves the one-sided RH criteria. Taking a=3/2−ε (ε∈(0,1/2)) and using Hardy's theorem on critical-line zeros rules out either one-sided bound unconditionally, proving the stated two-sided oscillation. This is not the claim that the first switch repeats at any particular finite cutoff.

## Structure transfer
- [Complement cancellation in a finite sector](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4): all odd divisors cancel exactly on the parity toggle. The surviving even conductor is a Möbius signed product, not the entire spectrum.
- [Radial-degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): the continuum transform, rather than finite coefficient equality, is the decisive register; here it retains actual poles.
- [Shift-averaged Huffman surcharge](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c): the shift-average has an exact transform, but this is a signed marked difference, not an entropy or a universal positive statistic.

The h→0 limit here is a family of fixed-h coefficient functions with two chosen CRT marks. It is not an assertion about which physical finite N globally maximizes the probability, nor a uniform interchange of the N and h limits.