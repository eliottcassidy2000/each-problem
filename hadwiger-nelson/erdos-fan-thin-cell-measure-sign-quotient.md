# Fan §9: exact thin-cell area, sign quotient, and mesh-collision radius

Personal ordered close-reading receipt: [Fan manuscript §9](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/fan.tex) and [actual fan.py](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/fan.py) read in full. The guarantee uses actual local hypotheses, simultaneous regular samples, exact-direction arms, completeness of through/interface data, fuzzy halves, arc and twist rules. In particular the code's `ok` is a one-way relaxation and the `Patch` constraints are not the full topological assertion. No SAT/RUP replay is claimed.

## Full formal star and exact physical signs

Use the source's n=6h directions in positive cyclic order, unit and antipodally paired. Assume the full star is present. Let their cyclic angular gaps be g_i, with g_min>0. The source's Figure 4 / deflection and distance formulas give the two circular rails at each transverse direction with angular offsets ±alpha(r), alpha(r)=arcsin(r/2). For
```
0<r<r_* = 2 sin(g_min/2)
```
the n narrow intervals around transverse directions are disjoint: each has angular width 2 alpha(r), and the complementary intervals have widths g_i-2 alpha(r). This is an exact first collision threshold, not simply asymptotic disjointness. Indeed when r=r_* the rails of any two neighboring transverse bins with minimal gap meet, and for r>r_* their narrow intervals overlap.

For a point in a narrow interval, both opposite center distances exceed 1. For every other opposite pair exactly one of the two signs is negative. For a point in a wide complementary interval exactly one distance from each opposite center pair is below 1. Therefore the sign patterns of all n unit-center predicates on the radius-r circle have exactly 2n different strict words: n words with n/2 negative consecutive directions (wide), and n words with n/2-1 negative consecutive directions (narrow). Here consecutive is in the cyclic order, since |ru-d_i|<1 iff u·d_i>r/2. Every consecutive block in these two families appears once in the sweep; the n distinct transverse intervals and n intervening gaps give the indicated blocks. No two can coincide (length or starting index differs). Each boundary contains exactly one zero sign in this regime, giving 2n distinct additional words.

Compare the literal `make_cells` code: n even limiting bins with three patches and two rails, and n odd bins each with one patch. Thus 4n patches plus 2n rails =6n atoms. The strict-sign-only quotient has 2n words, not 4n: each wide word identifies the odd-bin patch and one extreme cell on each neighboring even bin, whereas every thin word has a single cell representative. The limiting-direction/bin and through/interface marks must not be replaced by this quotient. This is a source-specific loss certificate even when all strict predicates are known.

## Exact area budget

Within the disk of radius R<r_*, the union of the n narrow cells has angular measure 2n alpha(r) at radius r, independently of the individual gaps. Its Lebesgue area is
```
A(R)=2n integral_0^R r arcsin(r/2) dr
    =n [(R^2-2) arcsin(R/2) + R sqrt(4-R^2)/2].
```
The area per narrow cell is A(R)/n. Expanding alpha gives
```
A(R)=n R^3/3 + n R^5/120 + O(n R^7).
```
Thus narrow-cell area fraction is n R/(3 pi)+O(n R^3), even though the number of narrow sign words is half of the strict sign bank. Wide intervals have total angular size 2pi-2n alpha(r), and their total area is pi R^2-A(R). The rare geometric cells are order R^3 rather than R^2, without being redundant in the finite sign encoder. For equally spaced directions r_*=2sin(pi/n); letting n grow, the condition R<r_* is essential. With nR→lambda in (0,2pi), the area fraction tends to lambda/(3pi). This uniform scaling is independent of a coloring; it measures geometric test regions, not actual palette probabilities.

The two tangent rails and three patches realize the source's 3-to-5 local figure by an explicit sign mechanism. For the hexagonal single phase the collision scale is exactly 1, while added phases reduce it according to their minimum actual separation. This is a meaningful metric refinement of the triangular/hexagonal plane chart, not evidence of a Platonic-solid extension.

Cross-lenses: [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), [radial band filter](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/radial-band-filter/README.md), [curvature and duality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md). The previously established [monadic binary witness bank](https://github.com/eliottcassidy2000/each-problem/commit/f51dc083e036c70c7400f1673aed19d4cc30ea67) accounts for combinatorial compatibility; the present sign quotient does not justify removing cells from the SAT encoding. Next in personal ordered reading: §10 Sixfold.
