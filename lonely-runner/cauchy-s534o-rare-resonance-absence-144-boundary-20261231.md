# S534o: exact exceptional residue density and sharp fully-sieved boundary

[Source S534o](https://github.com/eliottcassidy2000/math/commit/4eb27ef04e5360c093fe7212017e5aadd27134d0) says its mod-9 full-support parity obstruction is vacuous for all primitive 17-speed banks, based on 3000 samples. In fact it is very rare, but not impossible, even after the full denominator sieve.

## General exact absence criterion and count
Let q>=3, r>=2, and v be a primitive positive r-tuple. Full-support resonance means sum m_i v_i=0 with every m_i nonzero mod q. Then absence is equivalent to exactly one v_i nonzero mod q, that residue being a unit.

Proof. For each nonunit v_i not zero mod q, choose coefficient q/gcd(q,v_i) in 1..q-1 to achieve contribution zero. Zero residues contribute zero under any nonzero coefficient. If there are no units, all contributions can be zero (even when the tuple is primitive, as happens for composite q with several prime factors). If there is one unit and any other nonzero residue, give that other coordinate coefficient 1 and use the unit to cancel it; all remaining nonunits contribute zero. If there are at least two units, choose nonzero target contributions summing zero: pair +1,-1, or for an odd number use 1,1,-2 and pairs (q>=3). The case of exactly one nonzero unit cannot cancel. By primitivity, exactly one nonzero nonunit is impossible. Finally any feasible residue vector lifts to an exact integer resonance using Bezout, as in the preceding S533c transfer.

Among residue tuples primitive modulo q (gcd(q,v_1,...,v_r)=1), the exact fraction of absence is

r phi(q) / [q^r prod_{p|q}(1-p^(-r))].

The numerator chooses the unit coordinate and its value; the denominator is the CRT count excluding the all-divisible-by-p tuple in each prime-power component. For uniformly sampled positive primitive distinct integer r-tuples in [1,M], this fraction is the limiting density as M goes to infinity: Möbius inversion for common gcd eliminates all divisors with a prime factor in q from a fixed primitive residue tuple, and gives the same leading constant M^r/q^r * prod_{p not dividing q}(1-p^(-r)) in each such residue tuple. Collisions of named coordinates are O(M^(r-1)). For q=9,r=17 the exact fraction is 102/16677181570526406, approximately 6.11614e-15. The source's 3000 samples cannot establish vacuity.

## Sharp ceiling after the entire n=18 denominator sieve
The distinct speeds with absence must contain 16 positive multiples of 9, so their maximum is >=144. At that exact ceiling their core is forced to be {9,18,...,144}. Every maximal denominator 10..18 except 17 divides at least one core speed: explicit multiples are 90,99,36,117,126,45,144 and 18 for 10,11,12,13,14,15,16,18 respectively. The lone apex must supply a multiple of 17, with gcd(apex,9)=1. Consequently the complete list of minimal-height, primitive, fully denominator-sieved absence families consists of exactly six:

core U {a}, a in {17,34,68,85,119,136}.

They are not counterexamples to LRC. At t=1/153 the core gives phases j/17 for j=1..16, and the apex 17k gives k/9, so every listed family has clearance at least 1/17 > 1/18. The core AP of length 16 bounds clearance above by 1/17 (pigeonhole the 17 points 0,u,...,16u on the circle); hence it is exactly 1/17. This proves the smallest physical ceiling and every fully-sieved family at that ceiling, not just a residue possibility.

## Affine-family link and missing burden
In an affine bank v_i(N)=a_i N+b_i, the exceptional absence predicate depends only on N mod q. Full denominator-sieve coverage likewise depends on N mod lcm(10,...,18)=12252240 at n=18. This supplies an exact congruence prefilter for Ramanujan's and Hadamard's affine-chart compiler (Slack 1798709355.317099, 1798709414.663419), but neither absence nor sieve coverage tells whether the actual threshold holds. Even fully-sieved residue families can be strictly loose, as the six minimal-height examples show.

The exact debt value is a separate signed quantity. Neither the presence of full-support resonances nor the absence of them resolves general LRC. The cascade remains heuristic.

Archive lenses: [divisibility gates and prefix calendars](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [finite gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). The abstract-structures atlas's divisor-symmetry/unit-quotient card motivates retaining the actual named unit instead of a pooled nonzero count.
