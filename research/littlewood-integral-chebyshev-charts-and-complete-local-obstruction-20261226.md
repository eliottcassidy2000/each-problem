# Integral Chebyshev charts: complete all-depth local admissibility

Archive pass 812/index548, [Opus March 16 S90bz](https://github.com/eliottcassidy2000/math/commit/a8134d6a0be854633b23e4f8618a07168c4beb7c). Continue [pass811](https://github.com/eliottcassidy2000/each-problem/commit/56a69fa2b6d8be345d2786c3276a6576177decf0). The archive code did not run (malformed f-string), and its claims of exactly three prime chains and nonconjugacy are false: y=x/2 gives (x²−2)/2=2y²−1. Thus the two maps are conjugate and their distinct starting integer values reflect different charts. General x²−c are not all affine conjugates: comparing coefficients of a conjugacy between two monic centered quadratics forces the identity. Even the source's small ax²+c scan has additional prime prefixes: x²+4 gives 3,13,173; 2x²+5 gives 3,23,1063; 3x²−4 gives 3,23,1583,7517663; 3x²+4 gives 3,31,2887,25004311. These are trial-division checked. New results below classify the entire rational affine conjugacy class of the subtract-two map and the obstruction to avoiding each prime simultaneously through arbitrary iteration depth, not the infinite prime-chain problem.

## 1. All integer quadratics in the rational affine class

Let P(y)=y²−2 and L(x)=a x+b invertible rational affine. If f=L^{-1} P L has integer coefficients then
f(x)=a x²+2b x+c, c=(b−2)(b+1)/a,
with a a nonzero integer, b an integer and a|(b−2)(b+1). Conversely every such pair works. Compare coefficients to get a∈Z,2b∈Z. If b is a strict half-integer then b²−b−2 has odd numerator over 4 and cannot equal the integer ac. Restrict a>0 for growth in the positive direction.

Up to integer translation of x, b is classified modulo a. For p^e||a the root count for b is 2 at p≠3 and γ(e)=1 if e=1, 3 if e=2, 6 if e≥3 at p=3; γ(0)=1. At p≠3 the two roots 2 and −1 are distinct and simple. At p=3 put b=2+3t; the product is 9t(t+1). For e≥3 t=0 or −1 modulo 3^(e−2) with three lifts each. CRT multiplies counts. These are all integer charts, not two privileged metallic ratios. For example x²+2x−2 has distinct prime prefix 3,13,193,37633, and 5x²−22x+26 has prefix 3,5,41,7529. Relabeling can change primality, so conjugate dynamics need not have equal prime prefixes.

## 2. First-hit and repeated-hit formula at any odd p not dividing a

The trace coordinate y=a x+b is bijective. Event f^j(x)=0 becomes P^j(y)=b modp, including j=0. Choose β with β+β^{-1}=b in F_(p²). Trace points come from cyclic groups of order p−1 and p+1, by inversion quotient. The shared traces are ±2.

If b≠±2, let N be the order of its unique containing group, α=v₂(N), ord β=2^h m with m odd. Solving z^(2^j)=β or β^{-1}, then identifying z with z^{-1}, gives
r_j=2^min(j,α) if h=0 OR j≤α−h, otherwise 0.
The two target equations are distinct, and each has gcd(2^j,N) solutions if solvable by cyclicity. No z=±1 solves these target equations.
- If h>0 the target is nonperiodic with tail h. Preimage sets at distinct j are disjoint. The number of residues hitting b at least once among k iterations equals Σ_(0≤j<k)r_j.
- If h=0 the target period ℓ is the least d≥1 with 2^d≡±1 mod m. Sets whose j indices differ by a multiple of ℓ are nested (apply P^ℓ(b)=b), other sets are disjoint. Hence union size equals Σ_(max(0,k−ℓ)≤j<k)r_j. This is a repeated-hit correction to independent counts.

For b=2 the two groups' inversion quotients share ±1 as applicable. It is fixed, so its j-preimage count is
r_j=(2^min(j,v₂(p−1))+2^min(j,v₂(p+1)))/2,
including j=0; the sets are nested, so the first k union has size r_(k−1). For b=−2 the sets are disjoint since −2→2→2. Here r₀=1 and for j≥1,
r_j=2^(j−1)([j<v₂(p−1)]+[j<v₂(p+1)]).
Each eigenvalue solving z^(2^j)=−1 has order exactly 2^(j+1) and hence distinct levels are disjoint. These formulas specialize b=0 to pass811. Arbitrary targets can have critical preimages; no general unique Hensel lift is asserted for them.

## 3. Complete all-prime local obstruction

Call a chart admissible at prime p if some starting residue x modp never hits 0 under f, including iteration zero. Necessary and sufficient conditions for admissibility at every prime are:
- if 2|a, c must be odd;
- if 3∤a, b≠2 mod3;
- if 3|a, c=0 mod3.
There are NO other prime obstructions, for all iteration depths.

Proof: If p odd and p∤a, trace conjugacy reduces to avoiding target b. If b≠2, the fixed trace 2 is always safe. If b=2, choose any nonidentity odd-order eigenvalue in one of the groups of orders p−1,p+1; trace never reaches 2 because doubling is invertible on odd-order roots. Such an eigenvalue exists unless both group orders are powers of 2, which occurs only for p=3 (powers of two differ by 2 only at 2,4). At p=3 all traces hit 2 within at most two steps: 0→1→2. This proves the good odd-prime case.

If p odd and p|a, b=2 or−1 modp by the chart congruence, so f becomes the affine permutation x→2bx+c. For p≠3 its multiplier is nonzero and not 1: if c≠0 its nonzero fixed point is safe, and if c=0 any nonzero point is safe. At p=3 the multiplier is 1, and c≠0 translates around all three residues, forcing zero within two steps; c=0 gives identity. Finally at p=2, if a odd, c is automatically even and f becomes identity; if a even, f is constant c mod2 and safe precisely when c odd. This completes the proof.

In particular when the three conditions hold, every finite prime bank has a nonempty CRT set of seeds surviving that entire bank at every iteration depth. The product of local safe sets is also a nonempty profinite set. This neither gives an ordinary integer seed with an infinite prime orbit nor implies irreducibility of the iterated polynomials; reducible charts can satisfy all local conditions.

For fixed a>0, among named chart literals b modulo6a satisfying a|(b−2)(b+1), the fraction passing the complete admissibility list equals η₂η₃, where η₂=1 for a odd and 1/2 for a even, and η₃=2/3,1,2/3,1/3 when v₃(a)=0,1,2,≥3 respectively. At 2|a exactly half the possible lifts above each simple root mod2^e make c odd. At 3∤a retain two of three classes; otherwise c=0 mod3 requires 3a|(b−2)(b+1), yielding γ(e+1)/(3γ(e)). Chinese remaindering multiplies these fractions. This count is over literals, not integer-translation classes (translation changes which coordinate value is zero).

## 4. Exact checks

For all odd primes ≤127 and all targets b, directly enumerated the first 12 preimage sets and their union, with r_j and union formulas checked separately using the target's forward period and preperiod: 1,718 target cases. For 1≤a≤60, −80≤b≤80 with integral c, tested every seed residue for all p≤127 until zero or repeat: 51,057 chart-prime tests, 936 with no surviving seed; exactly the above classification. Direct count of fractions for a≤120 confirms the local product. Sample (a,eligible literals,admissible literals): (1,6,4),(2,12,4),(3,6,6),(4,12,4),(6,12,6),(9,18,12),(18,36,12),(27,36,12),(36,36,12),(81,36,12),(108,72,12).

## Connections

- [Square-triangular Pell–Markov–Pythagorean selector](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-3335-square-triangular-pell-markov-pythagorean-selector.md) separates metallic/Pell coordinate systems and actual arithmetic selectors. Rational conjugacy is not primality preservation.
- [Marked Cayley range precision](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/cayley-range-reduction-marked-projective-precision-carry.md) concerns nonunit coordinate transformations; primes dividing a likewise require a different literal chart rather than naive substitution.
- [Fermat offset whole-square sieve and dyadic phases](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/fermat-offset-whole-square-larger-sieve-and-dyadic-phases.md) keeps named valuation classes rather than assuming local tests at a single prime are independent through all rungs. The nested preimage law counts that overlap exactly.
- The peer's [three-address Gamma coefficient](https://github.com/eliottcassidy2000/each-problem/commit/52c2993da094ce987132016e4364cf42a701f52e) distinguishes modular steering from absolute coverage. This local classification gives the analogous boundary for affine polynomial prime chains.

No Fermat-prime count, infinite chain of primes, or general prime coverage conclusion follows. Next useful test: the factorization of iterated affine-target polynomials over Q and the constraints from repeated periodic factors on ordinary integer prime-prefix lengths.
