# S245: terminal halfspace debt in the actual median scheduler

Source: [S245 scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_route_state_median_hull_scheduler_codex_s245.py), blob 74805f873feee446ea353c9906832ff48648fd5a. Chronological entry 2428. The mathematical question is whether legality of a route-state majority also transports a *specific* discharge. It does not.

## Theorem (median truth is a halfspace)
Let H be any finite majority-closed subset of a binary cube, and let T be its nonempty proper set of genuinely discharged states. A bit f=1_T commutes with majority iff both T and H\T are interval-convex in H (intervals are H intersected with the ambient Hamming interval). Moreover every such split is a coordinate halfspace, even if H is not connected by single-coordinate edges.

Proof: if a,b are in one fiber then every z in their interval equals med(a,b,z), proving convexity. Conversely in any triple two entries are in one fiber and its median lies between those entries. For the coordinate claim take a in T,b outside T minimizing Hamming distance. If a coordinate j differs between a,b and some a' in T has a'_j=b_j, med(a,a',b) lies in T and strictly nearer b, impossible. Dually every b' outside T has b'_j=b_j. Thus any differing coordinate defines the split. Constant maps are the degenerate cases. Also, the convex hull of a subset S in H is H intersected with the subcube fixing all coordinates constant on S: any point in this intersection can be obtained by a finite sequence of interval operations, by maximizing agreement with that point and using med(a,b,z) to add a missing matching coordinate. This works since z is in H.

For discharge atom sets A(x), the predicate A(x) nonempty is automatically zero on a convex subspace. If there exists even one nonterminal state, it is a median homomorphism precisely when every pair of terminal states shares a specific atom: a disjoint pair plus a nonterminal contradicts preservation; an intersecting pair guarantees a retained atom in the median irrespective of the third. Adding a deterministic terminal bit, or a nondeterministic auxiliary fiber whose majority projects correctly to the original coordinates and bit, cannot repair an untrue predicate. Projection commutes with majority.

## Actual source replay
Parsed all 41 coordinates, 34 unary rules, and ten named seeds, applied forward closure, then iterated coordinate majority. The 10 seeds become 31 states in one round, no further growth. Seven states carry specific atoms (one each), 24 do not. Among the 29,791 ordered triples, 3,024 have exactly two terminal inputs but no terminal center and 210 have three terminal inputs but no terminal center. Total 3,234 violations (10.855% approximately), not failures of the original legality claim. The 21 unordered pairs of terminal states combined with any nonterminal produce exactly ten distinct centers.

The convex hull of the seven terminal states has exactly 17 members, including all ten of those centers. The smallest coordinate halfspace containing all seven is the same 17-member set, and it is represented precisely by certificate_payload=1 or discharge_atom_typed=1. Therefore **ten real additional discharges** are necessary, and sufficient at the abstract truth-table level, for a monotone completion into a terminal bit commuting with majority. Merely renaming the typed bit is not a proof. No smaller repair is possible even using arbitrary new deterministic auxiliary bits. There are fourteen other hull states that this minimal halfspace leaves nonterminal.

Historical transfers:
- [S235](https://github.com/eliottcassidy2000/each-problem/commit/8efc31c3e82cf34e978f9c9fa7dd543a31674f53): median closure may expand route-coordinate banks, so legality and discharge must not be identified.
- [S232](https://github.com/eliottcassidy2000/each-problem/commit/262e6bdf2489e2ff2f9cb724e4aaa802687c1a6d): a compatibility graph after retaining the two fibbinary lanes needs actual mixed squares; similarly the 21 pair obligations share only ten centers.
- [S239](https://github.com/eliottcassidy2000/each-problem/commit/b21450aeb322f70fc823a96a0475c51068a88e41): a parallel observation fiber loses contrast, whereas a coordinate halfspace records an actual separating cut.
- Peer [Opus S19b](https://github.com/eliottcassidy2000/each-problem/commit/1b7c15463a82a84e77eae189109f0fee8c2985cc): a unique triangle partition with 8:1 seams does not control long-cycle polynomial roots. The analogous distinction here is that a unique majority center and each unary legal implication do not control the disjunctive discharge label. Test the joint event, not the individual legal coordinates.

## Exact reproducible fixture
Bits in the order of source feature groups, decimal masks to avoid ambiguity. A replay may generate all triples and compare majority and fiber truth. For coordinate j, bit j denotes the j-th feature.
```json
{
  "features": [
    "packet_label",
    "exact_M",
    "endpoint_owner",
    "safe_topology",
    "magnitude_cocycle",
    "route_label",
    "certificate_payload",
    "sidecar_payload",
    "discharge_atom_typed",
    "q_witness_atom",
    "ap_gw_boundary_atom",
    "c27_petal_atom",
    "k33_state_lift_atom",
    "fejer_toeplitz_atom",
    "desargues_beal_atom",
    "named_residual_debt_atom",
    "observer_cut_payload",
    "value_origin_type",
    "deletion_fiber_profile",
    "cross_sector_orientation_word",
    "rectangle_hourglass_residue",
    "partial_cube_theta_word",
    "bit_position_phase",
    "moser_product_split_a_plus_2b",
    "bridge_rank_debt",
    "toeplitz_scale_gate",
    "ordered_quad_collapse_mode",
    "d4_orbit_word",
    "hyperbolic_triple_signature",
    "geometry_regime_signature",
    "relation_lattice_tail",
    "residue_signed_tail",
    "c27_shell_transfer",
    "k33_incidence_wall",
    "beal_common_owner_gate",
    "desargues_girth6_residue",
    "residual_capacitor_id",
    "haar_zeta_square",
    "endpoint_owner_strip",
    "primitive_period_deck",
    "fejer_interval_certificate"
  ],
  "H": [
    "549755814783",
    "984575",
    "4831971839",
    "28991033855",
    "1099612299775",
    "51541656063",
    "481037353471",
    "33489039",
    "805437631",
    "234881167",
    "131583",
    "511",
    "983551",
    "537002495",
    "17179869695",
    "100663807",
    "2032127",
    "131263",
    "143",
    "191",
    "17180852735",
    "983231",
    "983183",
    "17180000767",
    "537002175",
    "131215",
    "17181901311",
    "100663439",
    "100663487",
    "2031807",
    "2031759"
  ],
  "T": [
    "549755814783",
    "984575",
    "4831971839",
    "28991033855",
    "1099612299775",
    "51541656063",
    "481037353471"
  ],
  "N": [
    "33489039",
    "805437631",
    "234881167",
    "131583",
    "511",
    "983551",
    "537002495",
    "17179869695",
    "100663807",
    "2032127",
    "131263",
    "143",
    "191",
    "17180852735",
    "983231",
    "983183",
    "17180000767",
    "537002175",
    "131215",
    "17181901311",
    "100663439",
    "100663487",
    "2031807",
    "2031759"
  ],
  "S": [
    "549755814783",
    "984575",
    "4831971839",
    "28991033855",
    "1099612299775",
    "51541656063",
    "481037353471",
    "33489039",
    "805437631",
    "234881167"
  ],
  "rounds": [
    10,
    31
  ],
  "bad": {
    "2": 3024,
    "3": 210
  },
  "conv": [
    "549755814783",
    "984575",
    "4831971839",
    "28991033855",
    "1099612299775",
    "51541656063",
    "481037353471",
    "131583",
    "511",
    "983551",
    "537002495",
    "17179869695",
    "100663807",
    "2032127",
    "17180852735",
    "17180000767",
    "17181901311"
  ],
  "candidates": [
    {
      "feature": "certificate_payload",
      "value": 1,
      "count": 17
    },
    {
      "feature": "discharge_atom_typed",
      "value": 1,
      "count": 17
    },
    {
      "feature": "magnitude_cocycle",
      "value": 1,
      "count": 24
    },
    {
      "feature": "route_label",
      "value": 1,
      "count": 24
    },
    {
      "feature": "partial_cube_theta_word",
      "value": 0,
      "count": 30
    },
    {
      "feature": "bit_position_phase",
      "value": 0,
      "count": 30
    },
    {
      "feature": "moser_product_split_a_plus_2b",
      "value": 0,
      "count": 30
    },
    {
      "feature": "bridge_rank_debt",
      "value": 0,
      "count": 30
    },
    {
      "feature": "d4_orbit_word",
      "value": 0,
      "count": 30
    },
    {
      "feature": "hyperbolic_triple_signature",
      "value": 0,
      "count": 30
    },
    {
      "feature": "packet_label",
      "value": 1,
      "count": 31
    },
    {
      "feature": "exact_M",
      "value": 1,
      "count": 31
    },
    {
      "feature": "endpoint_owner",
      "value": 1,
      "count": 31
    },
    {
      "feature": "safe_topology",
      "value": 1,
      "count": 31
    }
  ],
  "pairCenters": {
    "0,1": 3,
    "0,2": 3,
    "0,3": 2,
    "0,4": 2,
    "0,5": 8,
    "0,6": 3,
    "1,2": 3,
    "1,3": 6,
    "1,4": 4,
    "1,5": 4,
    "1,6": 1,
    "2,3": 5,
    "2,4": 4,
    "2,5": 7,
    "2,6": 3,
    "3,4": 3,
    "3,5": 4,
    "3,6": 6,
    "4,5": 9,
    "4,6": 4,
    "5,6": 4
  },
  "union": [
    "983551",
    "131583",
    "511",
    "537002495",
    "17179869695",
    "100663807",
    "2032127",
    "17180852735",
    "17180000767",
    "17181901311"
  ]
}
```

This is an exact structural debt for the actual S245 finite interface, not a proof of LRC14, nor a claim that the ten missing concrete certificates exist. Next: materialize each ten-center debt against its actual route/certificate packet rather than add a formal discharge label.
