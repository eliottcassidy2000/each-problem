# S227 — Fibonacci cube geodesic and gated Moser read laws

Source [HYP-3063/S227](https://github.com/eliottcassidy2000/math/commit/bdd99dd2cb739d699fc630c6083ebf5f1c6e8200) asks whether the Moser even-coordinate subcube is genuinely gated and which bit-position sidecar survives native doubling. We give explicit path counts, exact fiber polynomial, and information loss.

## Median geometry and exact gate

Let F_n be the graph of binary length-n words with no adjacent ones, edges changing one bit. Identify them with independent sets of the n-path. Graph distance is Hamming distance: delete A\B then add B\A; both are legal and use exactly |A△B| flips. Majority of three independent sets is independent, since adjacent coordinates each present in ≥2 of 3 sets would have to coexist in one. Majority is the unique Hamming median, hence F_n is median. Its coordinate cuts are exactly the usual cube halfspaces restricted to F_n, giving n named Theta classes.

For any independent set of coordinates J (the even positions for Moser, or the odd positions), the subcube of all subsets of J is gated. The unique gate is g_J(A)=A∩J and for every B⊆J,
    d(A,B)=d(A,g_J(A))+d(g_J(A),B).
This is literal Hamming coordinate separation. Fixing only the even gate loses odd bits, but the even gate of the native x→2x shift, in the extended window, records precisely the old odd bits (unless one truncates the boundary bit). The two gates therefore reconstruct the FULL word exactly. Any sequence of even shifts alone repeats the same even gate after alignment and is permanently blind to the complementary bits. The x→4x transition preserves Moser phase; x→2x switches it. This is a precise coordinate carry guard, not a scalar sequence analogy.

## Euler zigzag geodesic law, every n

For A,B let D=|A△B|. Break the symmetric difference into maximal consecutive runs in the underlying n-path, lengths l1,...,lt. Each run alternates removals and additions, since each endpoint set is independent. A shortest path uses every differing flip exactly once; its only ordering constraints are that a removed coordinate must be cleared before adding either adjacent coordinate. Conversely those constraints suffice, so the schedules are the linear extensions of a disjoint union of height-two zigzag posets, one per run. A zigzag of length l has Euler alternating permutation number E_l (either phase gives the same count). Therefore
    #geodesics(A,B)=D!∏ E_li/li!.
For the interval vertex count, each run can independently take any independent set on its coordinates, because its outside neighbors shared by both endpoints are absent if adjacent to a differing cell. Consequently
    |I(A,B)|=∏ F_(li+2),
where F0=0,F1=1. This is simultaneously an independent-set geometry and an alternating-permutation tournament schedule, connecting the Moser/Fibonacci and old fixed-path observer themes.

At fixed D>0, the sharp lower bounds are E_D geodesics and F_(D+2) interval vertices, equality iff the symmetric difference is a single run. Proof: each run's zigzag poset may be dualized by switching its starting parity; then concatenate as one alternating path. Adding a cross-run precedence relation strictly removes some linear extensions and some ideals, while preserving each internal poset. Ideals count interval vertices (the set of already completed flips). The upper bounds D! and 2^D hold, with equality iff every run is singleton (attainability requires enough coordinate spacing). Thus the entire rank of an interval does not determine its path count, even on this median graph.

## Exact hidden gate fiber polynomial

For n=2m−1 or 2m, write the even mask as a∈{0,1}^m. Each odd interior position is independently available iff both adjacent even bits are zero. In the even-length case there is also a final odd bit available iff a_m=0. Thus every fiber is a Boolean cube of dimension
    L(a)=Σ_(i=1)^(m−1)(1−a_i)(1−a_(i+1)) + ε(1−a_m),
where ε=1 for n=2m, 0 for n=2m−1. Its size is 2^{L(a)}. The whole fiber-count enumerator is
    P_(m,ε)(z) = [1,1] T(z)^(m−1) [z^ε,1]^T,
    T(z) = [[z,1],[1,1]].
This follows immediately by multiplying the weight z for each consecutive pair00 and for the optional terminal zero. P(1)=2^m counts the gate masks; P(2)=F_(n+2) counts all fibbinary words; P(4) counts ordered pairs with the same even gate. The Perron eigenvalue for z>0 is λ(z)=(z+1+√((z−1)²+4))/2. In particular the probability that independent uniform fibbinary words have identical even gates is P(4)/P(2)²=Θ((λ(4)/λ(2)²)^m), with λ4=(5+√13)/2, λ2=(3+√5)/2. The asymptotic log conditional fiber entropy in bits, equivalently E[L(a)] when sampling a uniform fibbinary word, is
    2 P'(2)/P(2) = m·(1+1/√5)/λ(2)+O(1)
because gate probabilities are size-biased by 2^L and the conditional law is uniform inside each fiber. (~0.552786 m hidden bits, about .276393 per original position.) This follows from the explicit two eigenvalues; both boundary vectors have positive leading projection. A gated projection can thus forget an extensive information register rather than a small fringe; gate geometry alone cannot certify the original arithmetic predicate. The second shifted gate recovers it exactly without guessing.

## Exact replay
Every ordered pair of F_n through n10: compute distance, count shortest flip paths by independent recursion, count interval vertices by Hamming equality, and compare to the two run-product formulas. For every even gate and every endpoint check exact gating. E_l from the alternating permutation recurrence (maximal element splits even-left runs).
```json
{
  "E": [
    "1",
    "1",
    "1",
    "2",
    "5",
    "16",
    "61",
    "272",
    "1385",
    "7936",
    "50521",
    "353792",
    "2702765"
  ],
  "results": [
    {
      "n": 1,
      "vertices": 2,
      "pair": 4,
      "gate": 4,
      "maxGeo": "1"
    },
    {
      "n": 2,
      "vertices": 3,
      "pair": 9,
      "gate": 6,
      "maxGeo": "1"
    },
    {
      "n": 3,
      "vertices": 5,
      "pair": 25,
      "gate": 20,
      "maxGeo": "2"
    },
    {
      "n": 4,
      "vertices": 8,
      "pair": 64,
      "gate": 32,
      "maxGeo": "5"
    },
    {
      "n": 5,
      "vertices": 13,
      "pair": 169,
      "gate": 104,
      "maxGeo": "16"
    },
    {
      "n": 6,
      "vertices": 21,
      "pair": 441,
      "gate": 168,
      "maxGeo": "61"
    },
    {
      "n": 7,
      "vertices": 34,
      "pair": 1156,
      "gate": 544,
      "maxGeo": "272"
    },
    {
      "n": 8,
      "vertices": 55,
      "pair": 3025,
      "gate": 880,
      "maxGeo": "1385"
    },
    {
      "n": 9,
      "vertices": 89,
      "pair": 7921,
      "gate": 2848,
      "maxGeo": "7936"
    },
    {
      "n": 10,
      "vertices": 144,
      "pair": 20736,
      "gate": 4608,
      "maxGeo": "50521"
    }
  ]
}
```

Historical roots S215 fixed-path seam graph, S38 rooted cut-cycle sections, S220 pair-observer joint orbit and the archive's Zeckendorf-Ferrers staircase. Abel's named-J Hamilton run expansion and Noether's dyadic receiver padding both motivate retaining the actual runs and boundary positions. These are exact language/cube theorems, not a proof that the LRC endpoint-owner predicate factors through the gates or an unrestricted LRC/Collatz proof.
