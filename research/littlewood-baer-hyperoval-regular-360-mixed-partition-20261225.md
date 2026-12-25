# The 360 echo: a literal regular action on marked Baer partitions

Archive transfer 548/5413: [S106e](https://github.com/eliottcassidy2000/math/commit/2f00a40de4ca00cd5fd56fa906716ceb722fb497). The three true quantities |A6|=360, 360 Baer subplanes of PG(2,4), and 360 undirected Hamilton cycles of K7 are not automatically the same group action. The archived 189/360=21/40 compares directed **paths** to undirected cycles, not a fraction of cyclic orientations; 360/7 is rational, not irrational. There is nevertheless an exact and surprising place where the regular action does occur: fix a six-point hyperoval and consider partitions into Baer subplanes, rather than the subplanes alone.

## Theorems (finite exact, with complete replay)

Take the 21 projective points over F4, represented by triples normalized at their first nonzero coordinate, and H={(1,t,t²):t in F4} union {(0,0,1),(0,1,0)}. It has no three collinear. Its projective stabilizer acts faithfully on the six points and is A6 (360 transformations); the semilinear stabilizer is S6 (720). This follows by the explicit frame census below: every ordered four-point target frame in H is the image of one fixed ordered source frame and all 360 such projectivities preserve H. The action is faithful since a projectivity fixing a frame is the identity; an index-two subgroup of S6 is A6. Field squaring preserves H and acts as one transposition on its points, so adjoining it doubles the group.

The 360 Baer subplanes have the following exact intersection strata with H and A6 orbit decomposition:

| |B∩H| | number | A6 orbit sizes | intrinsic flag read |
|---:|---:|---:|---|---|
|0|15|15|one syntheme of H|
|1|120|60+60|point and a disjoint duad, two lifts|
|2|90|90|duad and syntheme containing it, two lifts|
|3|120|60+60|triple and one syntheme pairing it across its complement, unique|
|4|15|15|complement duad, unique|

A duad is a two-point subset, a syntheme a partition of the six marks into three unordered pairs. Intrinsic read: look at the stabilizer of B inside A6 and collect the duads and synthemes fixed by all its elements. In the rows with no fixed object of one type simply omit that type. The complete census gives unique stabilizer-fixed types where the table specifies one. For intersection 2 the stabilizer is cyclic C4 (two elements of cycle type (4)(2), one double transposition and identity), not V4. Semilinear conjugation swaps the two 60-orbits in strata 1 and 3. The 15 intersection-zero planes correspond to the 15 synthemes, while the 15 intersection-four planes correspond to duads. This is a genuine occurrence of the two exceptional six-mark geometries with different stabilizers (their order-3 elements are respectively double 3-cycles and single 3-cycles).

Now consider the 960 partitions of all 21 points into three disjoint seven-point Baer subplanes. Their exact hyperoval intersection patterns and orbits are

| sorted intersection sizes | count | A6 orbits | S6 orbits |
|---|---:|---|---|
|(0,3,3)|120|120|120|
|(1,1,4)|120|120|120|
|(1,2,3)|720|360+360|720|

There is no (0,2,4) nor (2,2,2) partition, although the sum is six and all three sizes individually occur. The mixed (1,2,3) class has *two regular A6 orbits*, interchanged by field conjugation, and one regular S6 orbit. Hence choosing a single reference mixed partition gives an equivariant bijection between these 720 partitions and directed Hamilton cycles of K7 after marking one vertex outside H: list the other six in order after the distinguished vertex and let S6 permute their names. Both are free transitive actions. Choosing one A6 orbit gives the analogous equivariant bijection to the 360 undirected cycles, since reversal of the list of six has odd sign and each cycle therefore has a unique even ordering relative to a chosen base. There is no such equivariant bijection to the **360 bare subplanes**, which split into seven orbits after fixing H.

A third 360 quantity, the degree-four Walsh supports on six vertices of physical size five, is a single S6 orbit (a five-vertex unoriented path and one unused vertex) but **two A6 orbits of 180**: path reversal on the five vertices is two transpositions, an even permutation, and the unused point is fixed. Thus the multiplicities 360 are distinguishable at the level of stabilizers, even though the marked partition supplies an actual regular realization. None of these bijections equates Hamilton *paths in an oriented tournament* to undirected cycles in K7.

## Complete finite proof by frames and explicit replay

In PG(2,4), a projective frame is an ordered quadruple with no three collinear. Its first three representative vectors are a basis and the fourth can be expressed with all coefficients nonzero. Rescale the first three to make the fourth their sum. This gives exactly one projectivity from the standard frame to the target frame. Every Baer subplane is the projective image of the F2-rational subplane: choose a frame in it, the other three points are the diagonal intersections of its complete quadrangle, so the frame determines it. Thus the 60,480 projective frames enumerate the entire group and the image sets give exactly 360 planes, each 168 times. The following finite data is an independently generated certificate, and the executable loops beneath reproduce it.

Points are sorted lexicographically by the normalized triple (F4 encoded as 0,1,2,3, with 2²=3 and 2·3=1). Hyperoval point indices [5,10,16,19,0,1] (zero based). Bit masks use these indices. Orbit representatives and group orders:
```json
[
  {
    "size": 15,
    "inter": 4,
    "stab": 24,
    "representative": 1639,
    "pts": [
      0,
      1,
      2,
      5,
      6,
      9,
      10
    ]
  },
  {
    "size": 60,
    "inter": 3,
    "stab": 6,
    "representative": 2731,
    "pts": [
      0,
      1,
      3,
      5,
      7,
      9,
      11
    ]
  },
  {
    "size": 60,
    "inter": 3,
    "stab": 6,
    "representative": 4915,
    "pts": [
      0,
      1,
      4,
      5,
      8,
      9,
      12
    ]
  },
  {
    "size": 90,
    "inter": 2,
    "stab": 4,
    "representative": 49355,
    "pts": [
      0,
      1,
      3,
      6,
      7,
      14,
      15
    ]
  },
  {
    "size": 60,
    "inter": 1,
    "stab": 6,
    "representative": 2901,
    "pts": [
      0,
      2,
      4,
      6,
      8,
      9,
      11
    ]
  },
  {
    "size": 60,
    "inter": 1,
    "stab": 6,
    "representative": 4813,
    "pts": [
      0,
      2,
      3,
      6,
      7,
      9,
      12
    ]
  },
  {
    "size": 15,
    "inter": 0,
    "stab": 24,
    "representative": 1081948,
    "pts": [
      2,
      3,
      4,
      6,
      9,
      15,
      20
    ]
  }
]
```
Fixed flag fiber counts over *all* the 360 subplanes:
```json
[{"r":0,"num":15,"fiber":[1]},{"r":1,"num":60,"fiber":[2]},{"r":2,"num":45,"fiber":[2]},{"r":3,"num":120,"fiber":[1]},{"r":4,"num":15,"fiber":[1]}]
```
The partition bit-mask orbit representatives and sizes:
```json
{
  "hist": {
    "1,1,4": 120,
    "1,2,3": 720,
    "0,3,3": 120
  },
  "o": [
    {
      "pattern": "1,1,4",
      "size": 120,
      "rep": [
        1639,
        247944,
        1847568
      ]
    },
    {
      "pattern": "1,2,3",
      "size": 360,
      "rep": [
        1945,
        190530,
        1904676
      ]
    },
    {
      "pattern": "1,2,3",
      "size": 360,
      "rep": [
        1945,
        192548,
        1902658
      ]
    },
    {
      "pattern": "0,3,3",
      "size": 120,
      "rep": [
        2731,
        323664,
        1770756
      ]
    }
  ]
}
```
Field conjugation takes the seven plane orbit indices (in the order displayed) to [0,2,1,3,5,4,6], and the four partition orbit indices to [0,2,1,3]. This establishes the full semilinear orbit statements as well.

Reproduction (language-independent exact algorithm, bit masks suffice):
1. Generate all nonzero triples in F4³, normalize by the inverse of their first nonzero entry, deduplicate, sort. Multiplication uses binary polynomial reduction by x²+x+1. Build a point lookup.
2. For every ordered distinct (a,b,c,d) of points, solve d proportional to a+j b+k c with j,k in {1,2,3}, where the representative of a has coefficient one. Require the first three linearly independent; reject if no j,k. Map a vector (x,y,z) to normalized xa+yjb+zkc. Store its permutation and the image of the seven standard F2 points. There are 60,480 valid maps and 360 image masks. Each image has multiplicity 168.
3. Let F be that map for the first four points of H. For each ordered distinct quadruple in H, compose its target map with F inverse, keeping the resulting permutation exactly when it maps H to H. All 360 maps survive. To find a subplane orbit, apply all these maps to its mask; deduplicate. The subgroup fixing the mask is its stabilizer. List its fixed duads (15 possibilities) and fixed synthemes (15 possibilities); check the unique flags and count fibers as above.
4. Sort all 360 masks. Loop over disjoint pairs B<C; set D=all21 XOR (B OR C); retain iff D>C and is one of the 360 masks. This gives 960 partitions, no duplicates. Compute pattern by popcount of each mask intersected with H. Apply each of the 360 hyperoval maps to the three masks, sort each image triple, and deduplicate. Check the field-squaring permutation on all orbit representatives.
5. All tests are over fixed F4 with exhaustive finite loops. The complete orbit-stabilizer argument above proves the equivariant bijections, rather than inferring them merely from equal cardinalities.

## Three archive lenses and peer connection

- [Baer subplane census](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/baer_subplanes_88.out) establishes the 360-object carrier and incidence design; the new six-mark stabilizer read shows the action is not regular.
- [Golay/Baer hyperoval bridge](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/04-computation/golay_baer_bridge_88.py) anticipated the exceptional S6 via hyperovals and duad/syntheme structure. The new flag census makes the intersection-zero and -four distinction explicit.
- [960 Baer partitions](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/04-computation/baer_partitions_deep_88.py) gives the unmarked count; the unexpected 120+720+120 separation is exactly where a regular S6 action becomes physical. This also relates to the earlier [mark-one Golay trio geometry](https://github.com/eliottcassidy2000/each-problem/commit/03a46aa26959dc48abd7b00fd55743a7a7ffd945).

Peer [Paley heptagon triangulation register](https://github.com/eliottcassidy2000/each-problem/commit/12eb1b6754ca23196001cdad4595ee6e1ac31768) distinguishes 120 shadows and not merely 42 Catalan placements; the mixed partition action now supplies an explicit regular cyclic-order address carrier. The next step is whether the Paley two-Fano triangulation readings admit a simple description in that carrier independent of an arbitrarily chosen origin partition. No such orientation-preserving map is proved yet, and no Hamilton extremal theorem or unrestricted Chan–Pak claim is made.
