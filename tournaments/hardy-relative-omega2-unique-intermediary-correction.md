# Relative Ω2: the unique-intermediary correction

Source [Opus S44](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375) and its [failed through-v subtraction test](https://github.com/eliottcassidy2000/math/blob/17c632fd33fac3c69e9b65933c7ddad211799375/05-knowledge/results/beta2_relative_kernel.out). Let T have n≥3 sites and root v. Define t_v as the number of cyclic triples containing v; s_v as the number of incident edges lying in at least one cyclic triple; u_v as the number of cyclic triples through v whose opposite arc belongs to exactly one cyclic triple in T. Then

    dim Ω2(T)/Ω2(T-v) = choose(n−1,2)+2 t_v−s_v−u_v.

This holds integrally as a free rank and over every field.

Indeed an unordered triple contributes exactly one allowed 2-path if transitive and three if cyclic. Therefore the number of new allowed paths containing v is choose(n−1,2)+2t_v. Each forbidden endpoint pair imposes one independent coefficient-sum constraint. A row is present iff the opposite arc participates in a cyclic triple. A deleted vertex removes s_v such rows with v as one endpoint, plus exactly u_v old-endpoint rows whose only intermediary was v. All remaining forbidden rows already appear in the deletion card. This proves the formula and identifies the missing term in the archive's naive count of through-v bad faces.

Combining the [relative H1 formula](https://github.com/eliottcassidy2000/each-problem/commit/72f5aa4d3a5b3887892667b3887169b67b47374c), let ε_v be 1 exactly when the root is a cyclic apex and 0 otherwise. The free rank of the relative degree-two kernel is

    choose(n−1,2)+2t_v−s_v−u_v−(n−2)+ε_v.

The next rank is **not** a formal dimension count. The actual relative H2 is this kernel modulo the image of the projected Ω3 boundary, which can be constructed with the [graphic forbidden-face cycle basis](https://github.com/eliottcassidy2000/each-problem/commit/b062bf04d0c9df8afadd04b6db45560361f0b17e).

## Special cases

* A source or sink has t_v=s_v=u_v=0, so the relative Ω2 rank equals choose(n−1,2), the standard cone count (relative H2 can be nonzero).
* A cyclic apex with shore sizes a,b≥1 has t_v=u_v=ab and s_v=n−1. This explains why the unique-intermediary correction is large, even though the relative H2 vanishes there by the explicit filling.
* In a doubly regular tournament on n=4r+3≥7, each vertex is in (n²−1)/8 triangles and each incident arc is in (n+1)/4≥2 triangles. Thus s_v=n−1, u_v=0, and the rank is (n−1)(3n−7)/4 for every root. This is 21 at Paley 7 and 65 at Paley 11. The root marks are invisible to this dimension alone.

## Exact finite replay

For each labeled board at orders 4,5,6, independently enumerated every allowed two-path and every forbidden endpoint pair in full and deleted boards; compared the dimension difference against the formula using directed triangles. Root fixed at 0. All 33,856 passed.
[
  {
    "n": 4,
    "checks": 64,
    "hist": {
      "2": 24,
      "3": 40
    }
  },
  {
    "n": 5,
    "checks": 1024,
    "hist": {
      "5": 280,
      "6": 624,
      "7": 120
    }
  },
  {
    "n": 6,
    "checks": 32768,
    "hist": {
      "9": 3760,
      "10": 14368,
      "11": 9200,
      "12": 4720,
      "13": 480,
      "14": 240
    }
  }
]

This resolves the relative Ω2 subtraction problem at all sizes. For Ω3 use the cycle rank of the endpoint graphs before/after removing v; unlike Ω2 the missing constraints may interact through entire graph components. No universal H2 proof follows merely from these dimensions.
