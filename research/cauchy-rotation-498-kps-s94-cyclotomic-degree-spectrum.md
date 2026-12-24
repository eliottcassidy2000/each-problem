# Transfer 498 — the cubic wall is false; exact prime-circulant algebraic-degree law

Source: [S94 broadcast](https://github.com/eliottcassidy2000/math/commit/1dfa66a0533baa5ee21e750c55d035e2e9dfaca9), [actual atlas script](https://github.com/eliottcassidy2000/math/commit/2b1b6194169d2282617f74077368dec9c003ce40). The number-type taxonomy is useful, but the proposed absence of algebraic degrees above three is false even for strongly connected regular tournaments.

## Exact fields of every interval-tournament mode

For odd n=2m+1 let A be the adjacency matrix of the cyclic interval tournament (steps 1,...,m). It is strong since step 1 is present. For a nontrivial nth root z of order d, set w=z^((d+1)/2), so w²=z and w is primitive of order d. As n/d is odd, m=(d−1)/2 modulo d. On the character with step eigenvalue z,

    λ = Σ_{j=1}^m z^j = (z−w)/(1−z) = −w/(1+w),
    w = −λ/(1+λ).

Consequently Q(λ)=Q(ζ_d), and the degree is φ(d), not bounded by three. For the magnitude, |λ|²=(2+w+w⁻¹)⁻¹, so Q(|λ|²) is the maximal real subfield Q(w+w⁻¹). If v²=w with v a primitive dth root, |λ|=1/|v+v⁻¹|; its value lies in that same field (the real sign is ±1), hence its degree too is φ(d)/2. Each d>1 dividing n gives precisely φ(d) distinct adjacency modes; the squared moduli have exactly φ(d)/2 distinct values in the packet. Distinct divisors give disjoint eigenvalue sets by the inverse fractional linear map.

At n=5 a nonprincipal adjacency eigenvalue has degree four, and at n=11 a magnitude itself has degree five. At n=17 the degrees are sixteen and eight. This complements the [peer's exact Morgan–Voyce Green-matrix spectrum](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb), which works with the squared real moduli rather than their fields.

The characteristic polynomial has a compact rational form:

    χ_A(X) = (X−m) ((X+1)^n+X^n)/(2X+1).

Indeed the inverse map of the nontrivial eigenvalues must satisfy w^n=1; the deleted w=1 mode would be X=−1/2. Equivalently the factor for d>1 is (1+X)^φ(d) Φ_d(−X/(1+X)), irreducible over Q, monic because Φ_d(−1)=1 for odd d>1 (evaluate the divisor product for X^d−1 at −1 and induct on d). Its constant coefficient is 1. Thus every nonprincipal interval eigenvalue is an algebraic unit. The polynomial decomposition preserves the exact cyclotomic field, not just the real magnitude.

## Every possible algebraic degree on a prime-order circulant

Let p be an odd prime, m=(p−1)/2, and S⊂F_p^× contain one from each pair {x,−x}. Let K={a∈F_p^×:aS=S}, k=|K|. It is an odd-order subgroup because −1 is absent. Every nonprincipal Fourier eigenvalue is conjugate to λ=Σ_{s∈S}ζ_p^s.

For a,b≠0, equality of the two sums implies equality of the step sets aS=bS: the difference polynomial has degree ≤p−1, constant coefficient zero, and is divisible by Φ_p(X)=1+X+...+X^(p−1), so it is zero. Thus the Galois stabilizer is exactly the multiplicative stabilizer of the chosen orientation, and

    [Q(λ):Q]=(p−1)/k.
    [Q(|λ|²):Q]=(p−1)/(2k).

For the second formula, λ+conj(λ)=−1 since S and −S partition the nonzero residues. Equal squared magnitudes are equivalent to equal unordered pairs {λ,conj(λ)}, so their stabilizer is exactly ±K. This formula is for the squared magnitude: the magnitude itself can require one extra quadratic extension (e.g. Paley p=7 has magnitude √2).

All odd k|m occur exactly. In the cyclic quotient F_p^×/K of even order 2m/k, choose the consecutive half of the quotient classes in a fixed generator order. The antipodal element is its half-turn, and the chosen contiguous proper interval has trivial translation stabilizer (there is exactly one change from absent to present around its boundary). Its pullback therefore has stabilizer precisely K. In particular the least nonprincipal degree is the largest power of two dividing p−1. Every prime p=1 mod 4 has degree at least four; for p=17 all circulant tournaments have degree sixteen. This needs no existence conjecture about Fermat primes, and every such prime-order board is strong because each nonzero step generates its additive group.

The exact number of labeled skew step sets having stabilizer containing the unique subgroup of odd order k|m is 2^(m/k), since the quotient has m/k antipodal pairs. Hence by divisor Möbius inversion, the number with stabilizer of exactly order k is

    N_p(k)=Σ_{k|h|m, h odd} μ(h/k) 2^(m/h).

In particular the fraction of step sets with degree less than p−1 is ≤Σ_{q|m, q odd prime} 2^(−m(1−1/q)). The degree distribution is concentrated at the full cyclotomic degree exponentially quickly. This is a physical orientation count, not an arbitrary field construction.

## Exact replay and links

All 52,078 step sets for primes 3, 5, 7, 11, 13, 17, 19, 23, 29, 31 checked by enumerating one element per antipodal pair, multiplying each set by every nonzero residue, and tallying stabilizer sizes. For each odd divisor k of m, the sum of the tallies over multiples of k equals 2^(m/k). Exact tallies (stabilizer order: count):
- p=3: 1: 2
- p=5: 1: 4
- p=7: 1: 6, 3: 2
- p=11: 1: 30, 5: 2
- p=13: 1: 60, 3: 4
- p=17: 1: 256
- p=19: 1: 504, 3: 6, 9: 2
- p=23: 1: 2046, 11: 2
- p=29: 1: 16380, 7: 4
- p=31: 1: 32730, 3: 30, 5: 6, 15: 2

Archive lenses:
- [Divisor-character packets in the tournament cycle-index](https://github.com/eliottcassidy2000/math/commit/758afe1be93851f8731900b2a759d3ca99424e99): here the cyclotomic packet is recovered from an actual adjacency eigenvalue by an inverse rational map.
- [Paley Hessian coefficient analysis and Galois denominators](https://github.com/eliottcassidy2000/math/commit/c02b9a994c0e4718b03c6cc34415a46771d14e35): the field degree depends on the actual multiplier stabilizer, not on the number of distinct rational spectral sums.
- [Colored reciprocity tournament's cyclotomic-free rank](https://github.com/eliottcassidy2000/math/commit/84f1b4ed3ee0742494267e02701549c67e4a34f7): separates quadratic auxiliary fields from the cyclotomic contribution, whereas here the latter can be the entire adjacency field.
- [Divisor symmetry unit quotient concept](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/divisor-symmetry-unit-quotient): the step-set stabilizer is retained before compressing the field degree.

The atlas's proposed universal cubic wall should be removed, not merely relabeled as an open conjecture. The prime spectrum degree law does not characterize Hamilton counts, the global maximizer, or prove Gilbreath. A natural next question is what replaces the stabilizer criterion for general composite n, where rational root-of-unity dependencies can produce spectral equalities between different step sets.
