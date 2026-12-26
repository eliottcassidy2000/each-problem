# Transfer 1372 — converse flow symmetry is exact, but flatness fails at six

Source https://github.com/eliottcassidy2000/math/commit/950405800c2c5e2b5ab8d065555085f752271253. True converse (not raw strict-chart complement) is an automorphism of the full cube. In the strict chart use converse plus reverse base labels, which permutes tile positions. Thus total weights W(A,B)=W(A^c,B^c) and W(A,B^c)=W(A^c,B) hold exactly in both models when summing all tiles (fixed individual strict positions are reflected, not necessarily equal).

On the two sheets of NS merged classes A,B write the unmerged subflow as matrix [[p,q],[q,p]]. The symmetric vector has eigenvalue p+q and antisymmetric vector p-q. Changing the sheet name at one endpoint negates the second; the ratio (p-q)/(p+q) is the exact retained signed contrast. If p=q>0 the antisymmetric channel vanishes completely in one step; if both positive but unequal it is attenuated. When exactly one is positive, the retained sign can still have nontrivial holonomy around a closed merged walk. Flatness would require all such products +1 after choosing sheets, not merely lack of within-edge mixing. At SC-NS edges the two weights coincide by symmetry.

Exact full-cube fixed-position cross-flow census n<=7:
```json
[
 {
  "n": 3,
  "V": 2,
  "NS": 0,
  "mixCount": 0,
  "mix": [],
  "single": 0,
  "self": [],
  "comps": 0,
  "bad": 0,
  "negative": null
 },
 {
  "n": 4,
  "V": 4,
  "NS": 1,
  "mixCount": 0,
  "mix": [],
  "single": 0,
  "self": [],
  "comps": 1,
  "bad": 0,
  "negative": null
 },
 {
  "n": 5,
  "V": 12,
  "NS": 2,
  "mixCount": 0,
  "mix": [],
  "single": 1,
  "self": [],
  "comps": 1,
  "bad": 0,
  "negative": null
 },
 {
  "n": 6,
  "V": 56,
  "NS": 22,
  "mixCount": 6,
  "mix": [
   [
    18,
    20,
    48,
    48
   ],
   [
    20,
    24,
    48,
    48
   ],
   [
    81,
    146,
    48,
    48
   ]
  ],
  "single": 79,
  "self": [
   [
    18,
    22,
    48
   ],
   [
    24,
    28,
    48
   ],
   [
    89,
    150,
    48
   ],
   [
    177,
    181,
    96
   ],
   [
    344,
    345,
    192
   ]
  ],
  "comps": 1,
  "bad": 1,
  "negative": {
   "masks": [
    4,
    2,
    18
   ],
   "signs": [
    0,
    0,
    1
   ]
  }
 },
 {
  "n": 7,
  "V": 456,
  "NS": 184,
  "mixCount": 7,
  "mix": [
   [
    169,
    684,
    240,
    240
   ],
   [
    684,
    4724,
    240,
    240
   ],
   [
    4642,
    4643,
    240,
    240
   ]
  ],
  "single": 1392,
  "self": [],
  "comps": 1,
  "bad": 1,
  "negative": {
   "masks": [
    4,
    2,
    167
   ],
   "signs": [
    0,
    0,
    1
   ]
  }
 }
]
```
Masks are lex-pair canonical minimum representatives with bit1 reversing increasing orientation. On n6, non-self-converse pairs represented by masks 18 and20 have p=q=48 for the fixed-position directional weight. There are six fully mixed NS-NS pairs, 79 pure pairs, and five internal cross-sheet edges within NS merged nodes. Pure signed edges already contain a triangle on merged representative masks 4,2,18 with signs 0,0,1 (sign1 means cross sheet). This negative product cannot be removed by swapping names. At n7 there are seven mixed NS-NS pairs and 1392 pure, with another negative triangle 4,2,167. Thus the archive's n6 all-pure claim and the inferred flatness both fail. The strict chart has exactly the same unmerged support on distinct ordinary classes by the common-path theorem (Transfer 1362), so these support counterexamples also hold there; numerical weights of those chart flows differ from the full cube.

Reproduction: flood all orientation masks by adjacent vertex transpositions, assign canonical class IDs; compute converse by all-bit reversal. Scan all masks whose bit01 is zero and flip it, accumulating each unordered pair of distinct classes once per witness (equivalent to the one-direction fixed-position weight). For each pair of distinct merged NS representatives read their two possible flow weights and separate both-positive from exactly-one-positive. For the pure signed graph run BFS assigning a sign coordinate at each vertex, propagating xor of crossing labels; whenever a visited assignment disagrees, the two parent paths and offending edge give an unbalanced cycle. The displayed triangle is such a witness. This answers the actual geometric flatness question without asserting that every connected component has arbitrary sheet weights.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2b3bb28c1f3f2c85df6e6f70fc8564c6675082c5 — oracle-2026-06-06-S683b: airtight -- AG_4 = cuboctahedron by graph isomorphism (built from unit-distance coords)
- https://github.com/eliottcassidy2000/math/commit/98a9e4b0284735257cf55578ee784cc6e3287e9e — opus-2026-10-14-S31: close-out - audit applied (MISTAKE-604: trivial cycle = word (1,2) not the pole at 0, no Hooley from a half-plane, e has mu = 2, fourteen notes; ids ceded by mac-mini, concurrent THM-4633/4634/HYP-9263 cited; OpenAI preprint read: infinitude c x/(log x)^2), note section 8, letter
- https://github.com/eliottcassidy2000/math/commit/6a7127dd428b8576f198eeecf417fd924df23e8c — kind-pasteur-2026-07-18-S128c79: THM-1151 standoff conjecture REFUTED (0.00486 at (211,367,593)); true mechanism is equidistribution vs resonance — generic -> |B|, (1,2,3) at 28.28x scale-invariantly, partial resonance (5,9,14) at 6.33x; relation-compatibility rule stated + HYP-7605 + session log
The cuboctahedral isomorphism, scope audit and relation-compatible standoff illustrate why matching local symmetry does not establish global gluing. Lagrange's exact long spatial period in a two-coset perturbation (https://github.com/eliottcassidy2000/each-problem/blob/a3e81aa2e24cc4a14fca358c6bb91ff2e33cebde/tournaments/two-coset-ternary-packing-spatial-period.md) is another form of actual holonomy not read by an individual edge.
