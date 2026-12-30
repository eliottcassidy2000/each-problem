# Transfer 505 — affine reflection orbits of directed Hamilton paths

Historical source [opus 2026-03-12 S56](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712), THM-126/127. The order-seven exhaustive Hamilton result is correct. However every circulant tournament, not just Paley, has all rotations as automorphisms and every polygon reflection as an anti-automorphism. Hence dihedral symmetry alone cannot identify a maximizer. For p≡1 mod4 the quadratic-residue graph is not a tournament. Flat spectrum at seven and the finite maximum cannot replace a global Hamilton extremal proof.

## Exact affine orbit and marked half-path formula

Let n=2m+1≥3, S a selection of exactly one member of each antipodal pair in Z/n\{0}, a directed arc x→y iff y-x∈S. Let U={a∈(Z/n)^*:aS=S} with h=|U|. The ordinary affine action x→ax+b, a∈U, has order nh and acts freely on directed Hamilton paths, since fixing an ordered spanning path means fixing every vertex. U has odd order: a finite tournament has no nonidentity involutory automorphism (it would interchange the ends of an arc), so Cauchy's theorem applies. The reflection x→-x is an anti-automorphism for every choice S. All anti-affine maps are x→-ax+b with a∈U.

Extend the action on Hamilton paths by reversing order when applying an anti-automorphism. This group has order 2nh. If an anti-affine element fixes a path under this action, its square is pointwise identity, so a²=1 and hence a=1. Exactly the n reflections x→-x+b can contribute to Burnside. Each has unique midpoint b/2 and by translation all have the same fixed path count F. F is the number of length-m half-words selecting one vertex from every pair {j,-j}, j=1..m, satisfying all forward arcs and final arc to zero. They uniquely extend to (v1,...,vm,0,-vm,...,-v1) with no further arc checks, by reflection. Thus if H is the directed Hamilton-path count, the exact extended affine orbit count is
  (H+nF)/(2nh) = (H/n+F)/(2h).
The purely orientation-preserving affine count is H/(nh). Also h divides F because U acts freely on centered fixed paths. Marking the reflection eliminates the rotation coordinate but still needs the half-word pair choice. This is the correct distinction between scalar H and the orientation-reversing orbit count; no full automorphism-group classification is required. The half-word count has subset DP over 2^m pair subsets and 2m possible current vertices.

## Replays

Exhaustive S on odd n=3,5,7,9,11 (62 boards), with exact ordinary Held-Karp and centered half-word enumeration. Entries are (H,F,h,extended orbit count): frequency.
```json
[
  {
    "n": 3,
    "tab": {
      "3,1,1,1": 2
    }
  },
  {
    "n": 5,
    "tab": {
      "15,3,1,3": 4
    }
  },
  {
    "n": 7,
    "tab": {
      "175,9,1,17": 6,
      "189,9,3,6": 2
    }
  },
  {
    "n": 9,
    "tab": {
      "3267,35,1,199": 6,
      "3357,37,1,205": 6,
      "3159,33,3,64": 4
    }
  },
  {
    "n": 11,
    "tab": {
      "93027,181,1,4319": 10,
      "92411,185,1,4293": 10,
      "95095,185,5,883": 2,
      "93467,185,1,4341": 10
    }
  }
]
```
At order seven the Paley/converse pair has F=9 just like the six other circulants, but H=189 vs 175, and affine h=3 vs 1. At eleven the Paley pair has H=95095, F=185, h=5, extended orbit count 883; other boards can have the same F but different H. A separate complete circulant census up to n=15 gives n=13 and 15 maxima 3711175 and 198464295 attained by interval connection sets. Number-valued checks fit exactly in the IEEE integer range. These are restricted finite maxima, not general Chan–Pak coverage or Hamilton optimization.

The order-seven case concretely separates a marked symmetry quota from the number of paths; the abstract global count depends on both. This is analogous to the interval marker seam's physical count versus maximal-independent-set width: retaining an anti-action requires a separate fixed-state register, not just an aut-group denominator.
