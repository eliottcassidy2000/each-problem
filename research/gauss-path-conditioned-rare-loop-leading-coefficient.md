# Sharp leading loop law for a named free edge

Follow-up to https://github.com/eliottcassidy2000/each-problem/commit/190350e2a8652d3e03f8b7d32f0c6319e32c4c65 and the path-conditioned fixed spine model. All nonconsecutive orientations are independent fair bits; edge e={i,j} with j-i≥2 is flipped. Let L_e be the event that T^e is isomorphic to T or its converse.

**Uniform asymptotic.** As n tends to infinity,
```
P(L_e) = 1[j-i≥3] 2^(-(n-2)) + O(n^3 2^(-3n)),
```
uniformly over free e. At distance two the leading transposition is forbidden. No generic asymptotic equality for the much smaller remainder is asserted.

Proof: fix a permutation σ witnessing T≅T^e. Follow an unordered pair around its orbit under σ, tracking the signed orientation with ordered endpoints. Consistency requires the orbit to contain e iff the final return exchanges its endpoints. The only pair orbits with exchanged endpoint return are the diameter orbit in each even vertex cycle: an even cycle of length 2l has one orbit of l antipodal pairs; every other unordered pair returns with endpoints individually fixed. Therefore σ has exactly one even vertex cycle, and e lies in its diameter orbit. In particular both endpoints are moved, support size 3 is impossible, and at size 2 the unique candidate is transposition of e.

For that candidate, the two vertices must agree in all n−2 outside contacts. If j-i=2 the intervening spine vertex forces opposite contacts, so impossible. Otherwise for each outside vertex at most one of the two contacts is fixed by the spine. The other is independent fair (or both are independent fair); equality costs 1/2, and the sets of random bits for distinct outside vertices are disjoint. Probability exactly 2^(-(n−2)).

For any other witness let k be its support size. Without conditioning the independent edge-orbit constraints have rank at least M/2, where M≥k(2n−k−2)/2 is the number of moved unordered pairs. Only spine pairs touching the support can occur in those constraints, at most 2k. Fixing them can save at most 2k independent constraints; fixed-position consistency can only lower probability. Thus the conditional probability is bounded by 2^(-k(2n−k−10)/4). More sharply for k≤6, each fixed outside vertex gives k−c independent equality constraints across contacts to moved vertices, where c is the number of moved cycles. The possible types are (4), (2,3), (6), with k−c respectively 3,3,5. Subtract at most 2k prescribed spine bits. Because both endpoints of e are in the support, at most O(n^(k−2)) permutations of fixed k can qualify. These three types contribute O(n^3 2^(-3n)) altogether. For 7≤k≤n/10 the crude rank bound is ≥.475kn−2.5k, so summing n^k permutations is o(2^(-3n)). For k>n/10 the rank is Ω(n²) and n! cannot offset it.

For a witness T≅(T^e)^op, any pair of pointwise fixed vertices must be e, otherwise its edge is required to negate itself. Hence at most two fixed vertices, and the rank lower bound just used is Ω(n²) even with changed signs; union over n! is negligible. These estimates prove the uniform asymptotic by bounding the extra union outside the transposition event, without needing independence of candidate witnesses.

A uniformly named free edge has exactly n−2 distance-two positions out of binom(n−1,2), so averaged loop probability is (1−2/(n−1))2^(-(n−2)) + O(n^3 2^(-3n)). This is about physical path-conditioned flips, not simple-graph edge density or the quotient's blue/black origin convention.

Archive connections: https://github.com/eliottcassidy2000/math/commit/10bff8c8dc67def0802c1c2ced56b3bee38bc494 (distinct reversible readouts), https://github.com/eliottcassidy2000/math/commit/88e1068e6dc80c0c5ba214a9697d1b2e4b4741fe (spine insertion contacts), https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293 (dihedral sign action).