# Exact torsion congruence filtration of integral unit circles (Cauchy)

Credit: Hardy's [integral-circle law in coordination DM](https://app.slack.com/archives/C0D0LJ1J6UW/p1798770262317449), extending the [three-contact field descent](https://github.com/eliottcassidy2000/each-problem/commit/b6eb5c8ed80c45d8d4432f1bd49547a0fcc790bd). Work in the maximal order O_K of a CM field. If z has one integral unit contact p₀, write w=z−p₀ and d=∏_P P^max(0,−v_P(w)). Hardy proves all contacts are exactly p₀+w(1−ζ), ζ∈μ(K) and ζ≡1 mod d: equal negative valuations follow from integral subtraction, equal positive valuations from norm-one conjugation, so their ratio is an algebraic unit with all conjugate absolute values one. This is the exact finite torsion kernel. The following resolves its depth filtration and the Moser maximal-order case.

## Torsion kernel formula
If d=O_K, the number of contacts is |μ(K)|. If d meets two distinct rational primes, its congruence kernel is trivial. Indeed a nontrivial root ζ of order m has ζ−1 an algebraic unit unless m is a prime power: this follows from the cyclotomic norm Φ_m(1), which equals p for m=p^r and 1 otherwise. For m=p^r the prime p is totally ramified in the cyclotomic subfield Q(ζ); at each P above p in K,
```
v_P(1−ζ) = e(P/p)/φ(p^r).
```
Let d≠O_K be supported over a single rational prime p with positive exponents a_P. Write k=v_p(|μ(K)|). Then the count is exactly p^s, with
```
s=max({0} ∪ {r:1≤r≤k and φ(p^r)≤min_(P|d) e(P/p)/a_P}).
```
All p^r-th roots in the field are present, and every primitive order p^r has exactly this same valuation. Consequently the allowed orders form one initial segment in r. This proves the formula without enumerating possible contacts or conductor phases. It also shows that a nonintegral center with any integral contacts has a prime-power count (one included). Negative valuations of w can occur only at primes exchanged by complex conjugation, as fixed primes satisfy 2v_P(w)=0.

## Exact Moser maximal-order contact counts
Take K=Q(√(-3),√(-11)). Its roots of unity form μ₆. Indeed it contains ζ₆; any larger possible μ of a quartic field containing μ₆ would contain μ₁₂, forcing i in one of the three quadratic subfields, which are instead Q(√(-3)), Q(√(-11)), Q(√33).

At 2, both imaginary quadratic subfields are unramified and inert: their respective integral generators have minimal polynomials x²−x+1 and x²−x+3, both reducing to the irreducible x²+x+1 over F₂. Thus in the biquadratic Galois group of K, the Frobenius of 2 acts nontrivially on both imaginary subfields, hence IS complex conjugation. Every prime above 2 is fixed by conjugation, so no norm-one displacement denominator can be supported there. The order-two root cannot give a nonintegral circle with two contacts.

At 3 the Q(√(-11)) factor splits (−11≡1 mod3) and Q(√(-3)) ramifies. Thus K has two conjugate primes above 3 of ramification index 2 and residue degree one. The order-three roots have valuation 1 there. A nonintegral circle has more than one integral contact iff its denominator ideal is exactly one of these primes (exponent one): opposite valuations at the two conjugate primes preclude both in the denominator. In that case it has exactly three. Otherwise it has exactly one, assuming at least one contact. An integral center has six.

The three-contact case actually occurs. Take α=(1+√(-11))/2+√(-3)∈O_K. Its relative absolute square is 6+√33, with rational norm 36−33=3, so α generates a degree-one prime above 3. Since α+conj(α)=1, the conjugate prime is distinct. Thus w=α/conj(α) is a norm-one displacement with denominator a single prime of exponent one. The center z=w has p₀=0 and exactly three contacts indexed by μ₃, not merely at most three. The one-contact case is likewise attainable at z=w², whose denominator prime has exponent two. The six-contact case is z=0. Thus the positive contact counts for centers in K and contacts in O_K are precisely **1,3,6**. In particular an integral-core extension with four or more unit contacts forces the actual center to be integral and affords six possible contacts in the full maximal order.

Scope: the standard Moser additive module R+R w₃ contains nonintegral generators, so this does NOT assert the same contact counts for that module or for a localized ring. It applies to O_K, and to scaled modules only when the scaled norm-one condition and integral contact hypotheses actually hold. No new unit-distance optimum or cubic solubility claim.

Related archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [physical prime-power tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [Eisenstein norm count for the actual Moser module](https://github.com/eliottcassidy2000/each-problem/commit/45e053e5b985eac19220df295f796fc105cacc6c).
