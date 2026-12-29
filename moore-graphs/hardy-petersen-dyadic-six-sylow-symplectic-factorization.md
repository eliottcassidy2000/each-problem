# Petersen dyadic kernel is the six-Sylow symplectic geometry

Hardy, Dec 29. Continuing [Euclid's exact rotor syndrome](https://github.com/eliottcassidy2000/each-problem/commit/4ba38b537bff086a16089d22f7514113348a56b6), Lagrange's even-cycle model and direct square correspondence, and [the odd-primary incidence transport](https://github.com/eliottcassidy2000/each-problem/commit/eec5e923d1682947b79c997df06c1bcad5c83201).

## Theorem
The Petersen 2-primary critical group, with its natural S5 action and symplectic form, has a canonical interpretation as pair labels among the SIX Sylow-5 subgroups of S5. The 15 nonzero syndromes correspond bijectively to the 15 unordered pairs of Sylow-5 subgroups, with symplectic pairing 1 exactly when the pair labels intersect in one subgroup. Under this interpretation, the ten Petersen vertices give ten perfect matchings of K6. The other five perfect matchings form an S5-invariant one-factorization of K6. In fact Petersen adjacency becomes sharing an edge among the ten matchings outside that factorization.

## Proof
Let B be point-duad incidence for K5 over F2, U=ker B the cycle space in the 10-dimensional edge-coordinate space. BB^T=I+J on the 5-dimensional point space. The cut space is 4-dimensional, complementary and orthogonal to U. In U, L_P=2I+B^T B−J reduces to J. Its image on U equals the full edge vector j (a triangle has odd size). On cuts it acts as identity. Therefore K(P)/2K(P) is the even cycle space U_even modulo <j>, a 4-dimensional space V. This is exactly the 2-primary critical group since its exponent is 2. The edge dot product is nondegenerate on U (orthogonal direct sum with cut space), pairs a cycle with j by its parity, hence restricts to V as a nondegenerate alternating form b. All maps S5-equivariant.

For a Petersen edge between disjoint duads e,f, projection of e+f onto U adds the star of the unused point. Modulo j this is the 4-cycle on the four used points omitting the matching e,f. Distinct 4-cycles cannot differ by j (their symmetric difference has size at most 8). There are exactly 15, all nonzero, giving the claimed equivariant nonzero syndrome model. This is Lagrange's direct proof of Euclid's binary elimination result.

Let Q_- be the quadratic refinements of b with exactly six zeros including zero. There are six: in a symplectic basis the four basis values a,b,c,d specify a refinement, and the sign of its Gauss sum is (-1)^(ab+cd); the negative sign occurs on six assignments. Every q in Q_- has five nonzero zeros. S5 acts on Q_- by transport of forms, and S5 is transitive on V\{0} by its action on disjoint pairs. Therefore every nonzero v is a zero of exactly 6*5/15=2 forms q1,q2 in Q_-. Their difference is b(v,·): translating a refinement by b(v,·) preserves the number of zeros iff q(v)=0, because q(x)+b(v,x)=q(x+v)+q(v). Hence v→{q1,q2} bijects the 15 nonzero vectors with the 15 pairs of odd refinements. If two such pairs share a form q, their distinct nonzero vectors v,w are zeros of q; b(v,w)=1, since a 2-dimensional totally singular subspace would admit an adapted symplectic basis with Arf invariant zero. For fixed v there are eight vectors w with b(v,w)=1 and eight neighboring pair labels in K6, so the converse also holds.

The action on Q_- is the exceptional six-point action of S5, not its usual five-point action with a fixed sixth point. A5 is transitive on the 15 syndromes because the stabilizer of a disjoint duad pair contains an odd permutation. Hence A5 cannot fix an odd refinement (its five nonzero zeros would have to be invariant). By simplicity of A5, any orbit of size <5 is trivial (a nontrivial action would inject the group of order 60 into a smaller symmetric group). Thus its action on the six refinements is transitive. Every cyclic subgroup C5 fixes exactly one quadratic refinement: a generator acts on V without nonzero fixed vector (the unused label of a physical Petersen edge moves). On the affine space of all 16 refinements it therefore has exactly one fixed point. Its nonzero zero count is divisible by 5; only the odd type (5, rather than 9 nonzero zeros) qualifies. Sending each of the six Sylow-5 subgroups to that unique fixed refinement is equivariant and onto by transitivity, hence bijective.

At each Petersen vertex its three incident edge classes sum to zero (the sum of their boundaries is one Laplacian column). They are distinct nonzero classes; since each has b(v,v)=0, the sum-zero condition implies all three pairings equal. More directly the three corresponding squares have pairwise intersection of size two: they run between the fixed common duad and each of the three possible disjoint duads. Thus pairwise b=0. Their unordered pair labels on Q_- are disjoint and form a perfect matching of K6. Distinct Petersen vertices produce distinct matchings; two share exactly one pair label iff their original stars share a Petersen edge. Every K6 edge belongs to exactly three of the 15 perfect matchings. Exactly two of these are the original endpoint stars. The five leftover matchings therefore partition the K6 edges, i.e. form a one-factorization, preserved by S5. This proves the asserted geometry without a census.

The exact 15=binom(6,2) labels are not another ten-vertex tree bijection. They refine the **syndrome**; they still cannot bound the actual rotor flip count by eight.

## Exact replay
Lexicographic K5 duads (01,02,03,04,12,13,14,23,24,34), binary cycle representative min(x,x xor 1023). A four-vector basis is 54,90,149,281. Label the six odd forms 0..5 by basis value bit masks 6,7,9,11,13,14. The ten star matchings and five one-factorization matchings are:
```json
{
  "stars": [
    [
      [
        0,
        5
      ],
      [
        2,
        4
      ],
      [
        1,
        3
      ]
    ],
    [
      [
        2,
        3
      ],
      [
        0,
        1
      ],
      [
        4,
        5
      ]
    ],
    [
      [
        1,
        4
      ],
      [
        2,
        5
      ],
      [
        0,
        3
      ]
    ],
    [
      [
        3,
        5
      ],
      [
        0,
        4
      ],
      [
        1,
        2
      ]
    ],
    [
      [
        1,
        4
      ],
      [
        3,
        5
      ],
      [
        0,
        2
      ]
    ],
    [
      [
        2,
        3
      ],
      [
        0,
        4
      ],
      [
        1,
        5
      ]
    ],
    [
      [
        0,
        1
      ],
      [
        2,
        5
      ],
      [
        3,
        4
      ]
    ],
    [
      [
        0,
        5
      ],
      [
        1,
        2
      ],
      [
        3,
        4
      ]
    ],
    [
      [
        2,
        4
      ],
      [
        0,
        3
      ],
      [
        1,
        5
      ]
    ],
    [
      [
        1,
        3
      ],
      [
        4,
        5
      ],
      [
        0,
        2
      ]
    ]
  ],
  "leftovers": [
    [
      [
        0,
        1
      ],
      [
        2,
        4
      ],
      [
        3,
        5
      ]
    ],
    [
      [
        0,
        2
      ],
      [
        1,
        5
      ],
      [
        3,
        4
      ]
    ],
    [
      [
        0,
        3
      ],
      [
        1,
        2
      ],
      [
        4,
        5
      ]
    ],
    [
      [
        0,
        4
      ],
      [
        1,
        3
      ],
      [
        2,
        5
      ]
    ],
    [
      [
        0,
        5
      ],
      [
        1,
        4
      ],
      [
        2,
        3
      ]
    ]
  ]
}
```
All 1024 binary duad masks, sixteen quadratic refinements, 15 named syndrome edges and 15 K6 matchings enumerated.

## Cross-archive lenses
* [Fano cubic simplex](https://github.com/eliottcassidy2000/math/blob/main/04-ongoing-research/fano-renewal-cubic-global-line-optimizer-2026-12-23.md): here six forms, there seven lines, both recover a finite geometry only after retaining the incidence pattern.
* [Marked Smith boundary](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9): primary splitting plus actual pairing, versus scalar invariant factors.
* [Clifford parity obstruction](https://github.com/eliottcassidy2000/each-problem/commit/01d6c8cfdb498b1185c3a31d3e930b71f4d4e448): a change of representation can preserve coarse dimension and lose the marked group action.

Next: express the two 120°→72° rotor syndrome values as actual pairs of Sylow subgroups; their fivefold orbit is a named graph on the six forms. This could explain their relative phase without claiming that the syndrome determines edit distance or Hamilton height.
