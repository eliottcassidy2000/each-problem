# C017: the 20-element affine group is the exact local chart of the six-Sylow Petersen geometry

Full authorized source lines 8001–8500 read; transcript SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. This chunk connects the affine normalizer of C5, the six Sylow-five labels, and the five tetrahedral frames. The [prior six-Sylow dyadic theorem](https://github.com/eliottcassidy2000/each-problem/commit/203a13cb08bcd947e865f9ae52da5b9567bda9fa) now admits a literal affine chart with a canonical matching-color label.

## Theorem
Fix the 5-cycle g:x→x+1 on the original labels F5. Identify the six odd refinements of the Petersen dyadic critical space with the six Sylow-five subgroups. Write infinity for <g>. The remaining five refinements have a canonical F5 labeling, equivariant under the entire normalizer N=AGL1(5) of <g>. The five invariant leftover perfect matchings of K6 from our previous theorem are precisely
    F_x={{infinity,x},{x−1,x+1},{x−2,x+2}}, x in F5.
The color x of a syndrome pair is the omitted original point of its physical Petersen edge. Thus finite pair {a,b} has color (a+b)/2, while {infinity,a} has color a.

## Proof
For an original label x, there are three Petersen edges whose two disjoint duads use the four points other than x. The corresponding 4-cycle classes are pairwise orthogonal and distinct: on those four points each square is the complement of one matching, so two overlap in exactly two edges. Their labels on the six refinements are disjoint, hence these three labels form a perfect K6 matching. It cannot be an original Petersen star: the three disjoint duad matchings on the four points have six distinct duads. These five matchings are exactly the five leftover factors. Denote each by F_x, indexed equivariantly by the missing point x.

For fixed infinity, each F_x contains exactly one pair incident to infinity, giving its other endpoint the name x. Because the F_x partition the complete graph edges, this labels all five other refinements uniquely. Every element of N fixes infinity, permutes the factors by its action on old points, and hence acts on the newly labeled endpoints by the identical affine rule y→ay+b. This is a canonical equivariant identification of the five nonfixed forms with the original five points, not just matching their permutation counts.

The point stabilizer at x has the multiplier y−x→2(y−x), a four-cycle on the other finite labels. It preserves F_x and exchanges its other two pairs. Its square fixes both pairs as sets (cannot interchange them after two iterations), so each pair consists of opposite points relative to x. The only two are {x−1,x+1} and {x−2,x+2}. This proves the formula.

The complete exact dictionary in the g=(01234) convention:
```json
[
  {
    "edge": [
      "01",
      "23"
    ],
    "pair": [
      2,
      1
    ],
    "color": 4
  },
  {
    "edge": [
      "01",
      "24"
    ],
    "pair": [
      3,
      "∞"
    ],
    "color": 3
  },
  {
    "edge": [
      "01",
      "34"
    ],
    "pair": [
      4,
      0
    ],
    "color": 2
  },
  {
    "edge": [
      "02",
      "13"
    ],
    "pair": [
      3,
      0
    ],
    "color": 4
  },
  {
    "edge": [
      "02",
      "14"
    ],
    "pair": [
      2,
      4
    ],
    "color": 3
  },
  {
    "edge": [
      "02",
      "34"
    ],
    "pair": [
      "∞",
      1
    ],
    "color": 1
  },
  {
    "edge": [
      "03",
      "12"
    ],
    "pair": [
      4,
      "∞"
    ],
    "color": 4
  },
  {
    "edge": [
      "03",
      "14"
    ],
    "pair": [
      3,
      1
    ],
    "color": 2
  },
  {
    "edge": [
      "03",
      "24"
    ],
    "pair": [
      2,
      0
    ],
    "color": 1
  },
  {
    "edge": [
      "04",
      "12"
    ],
    "pair": [
      0,
      1
    ],
    "color": 3
  },
  {
    "edge": [
      "04",
      "13"
    ],
    "pair": [
      2,
      "∞"
    ],
    "color": 2
  },
  {
    "edge": [
      "04",
      "23"
    ],
    "pair": [
      4,
      3
    ],
    "color": 1
  },
  {
    "edge": [
      "12",
      "34"
    ],
    "pair": [
      2,
      3
    ],
    "color": 0
  },
  {
    "edge": [
      "13",
      "24"
    ],
    "pair": [
      4,
      1
    ],
    "color": 0
  },
  {
    "edge": [
      "14",
      "23"
    ],
    "pair": [
      0,
      "∞"
    ],
    "color": 0
  }
]
```
Thus <g> has three physical syndrome orbits of size five: star from infinity, pentagon edges, pentagon diagonals. The multiplier 2 exchanges the two finite orbits; they are distinguished by the rotational C5 chart, not by the full affine normalizer.

## Two named rotor witnesses
[Euclid's two rotor syndromes](https://github.com/eliottcassidy2000/each-problem/commit/4ba38b537bff086a16089d22f7514113348a56b6) are (03,24) for C3=(012), and (04,12) for C3=(013). Our canonical affine labels give {0,2} (color1) and {0,1} (color3), respectively. This independently confirms Lagrange's distance-two versus distance-one interpretation; the affine shift normalizes the otherwise arbitrary starting point in the five nonfixed forms. Their symplectic pairing is 1 (common endpoint 0); their sum is the pair {1,2}, color4. This last statement follows because the difference of two quadratic forms sharing a common third form cancels it. It is a three-syndrome line with the precise six-label mark.

## Scope and archive lenses
The source's other 20-element group, the binary dihedral preimage of D10 in binary icosahedral symmetry, has nontrivial center and must not be identified with this affine group. The exact finite arithmetic affine return address can transfer to the five nonfixed labels, not to an asserted Collatz orbit or spin-group isomorphism. The square-bracket and aliquot ideas in this chunk remain distinct.

* [Five-return affine address source](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/five_return_fermat_aliquot_20261208/README.md)
* [Golden quintic affine symmetry](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_quintic_recursive_colors_20261203/QUINTIC.md)
* [Riemann's F4 dyadic spread and physical preimage obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4a2c4c262663e23beb942a72600009f7c6328f27)
* [Gauss's six pentagon form model](https://github.com/eliottcassidy2000/each-problem/commit/c3bcd58c126c048c05702ca9c808fbae23ae3f14)

Next: compare the F4 scalar triality with the affine multiplier exchange; they both act on the actual named factor colors but are not automatically equivalent. The rotor edit cost eight remains invisible to the isolated syndrome.
