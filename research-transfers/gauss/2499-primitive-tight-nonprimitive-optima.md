# Transfer 2499 — primitive tight sets with nonprimitive optimum denominators

Source: mac-mini S51, https://github.com/eliottcassidy2000/math/commit/2a852ec446e0b5db588024320e5051a4c6e56633. Accept the reported one-swap census. Its reduction must keep two statements distinct: classification of exact equality and exclusion of strictly smaller values. The following general family gives a concrete stress test of the implicit denominator assumption, even with a primitive speed set.

For q even ≥4 and integer g≥2 with gcd(g,q)>1, take
S={1,g,2g,…,(q−1)g}.
It has q distinct speeds and gcd 1. The AP portion alone bounds M≤1/q: among the q circular points 0,gt,…,(q−1)gt some gap is ≤1/q, and the difference of those two points is a speed in the AP portion. Equality implies every gap is 1/q, hence gt=a/q mod 1 for a unit a mod q. For any such a choose an integer ℓ∈[0,g−1] with t=(a/q+ℓ)/g closest to 1/2; the distance is ≤1/(2g)≤1/4, so ||t||≥1/4≥1/q. Thus M=1/q, and the exact grid of maximizers consists of the displayed candidates (over all units a and ℓ) with t∈[1/q,1−1/q].

No phase of denominator q is a maximizer: since gcd(g,q)>1, the AP portion contains the multiple gq/gcd(g,q) of q. In particular g=2 gives a primitive board with only reduced denominator 2q at all maxima: the numerator a+qℓ is odd and coprime to q, hence coprime to 2q. For q=14 it has 14 speeds, not the 13 of the target. Its maximizers are fractions a/28 with a unit mod28, omitting a=1,27, and thus ten maximizers; it has a multiple of 14. This does not contradict the AP/GW 13-speed census, but disproves the general inference that primitivity of the *whole* speed set cancels the binding-pair gcd.

Consequently a tightness classification at cardinality q−1 plus a no-covering statement at primitive q-grid does not establish the lower bound unless all strict failures are independently eliminated. The primitive pair grid from Transfer 2498 gives a finite separation certificate for any bounded candidate family; one must still control unbounded sets. The construction shows why appealing to the gcd of the entire set in the analysis bridge cannot replace that task.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/447a22411e0a9e0f6c61bc97c9dd6968dfb83621 — palindromic path odd index: local involution can constrain a witness without controlling an entire unrelated global floor
- https://github.com/eliottcassidy2000/math/commit/55db7f1036009b21093ab164df4c7d9e2bd0f06a — tournament counting: count actual fibers rather than identify label quotient with total count
- https://github.com/eliottcassidy2000/math/commit/cb648f61698f5e6b1bd303088244598ca12c708f — independence/Pythagorean circle: equal circular gaps enforce a geometric equality case here

Exact check, g=2, even q=4,…,20: maximizer numerators on 2q grid [[4,[3,5]],[6,[5,7]],[8,[3,5,7,9,11,13]],[10,[3,7,9,11,13,17]],[12,[5,7,11,13,17,19]],[14,[3,5,9,11,13,15,17,19,23,25]],[16,[3,5,7,9,11,13,15,17,19,21,23,25,27,29]],[18,[5,7,11,13,17,19,23,25,29,31]],[20,[3,7,9,11,13,17,19,21,23,27,29,31,33,37]]].
