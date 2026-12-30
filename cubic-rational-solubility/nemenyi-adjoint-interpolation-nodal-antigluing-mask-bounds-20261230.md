# Adjoint interpolation bounds for anti-gluing masks of all nodal plane degrees

30 December 2026. Extends the partial-normalization Riemann–Roch mask threshold discussed for rational nodal quartics and quintics. This is a geometric necessary condition, not a general rational-point compiler.

## Exact interpolation law

Work geometrically over an algebraically closed field of characteristic zero. Let B be an integral degree d plane curve with only ordinary nodes, and let ν_S:B_S->B partially normalize exactly a subset S of nodes. For k<d put L=O_B(k), r=d-3-k. The exact sequence
0 -> L -> (ν_S)_*ν_S^*L -> direct sum_{P∈S} k_P -> 0
records the difference of the two branches in compatible fiber coordinates. Its connecting map δ_S to H^1(B,L) is, by Serre duality, the transpose of evaluation of sections of ω_B⊗L^{-1}=O_B(r) at the marked nodes, up to nonzero diagonal choices of branch coordinates.

For clarity, at a node the completed ring is k[[u,v]]/(uv), the normalization is k[[u]]⊕k[[v]], and the quotient is the difference of constant terms. A local dualizing generator restricts to du/u and −dv/v. Pairing the branch difference with a dual section therefore multiplies it by the section's value at the node: the residue is (a(0)−b(0))h(P). This proves the claimed diagonal-weight evaluation description. Plane adjunction gives ω_B=O_B(d−3); for 0≤r<d, every section of O_B(r) lifts to a homogeneous plane polynomial of degree r, by the plane restriction sequence and H^1(P²,O(r−d))=0.

Hence, when r≥0,
h^0(B_S,ν_S^*L)−h^0(B,L) = |S| − rank Eval_r(S).
More strongly, a section that truly fails to glue at every node of S, and is glued at all other nodes, has a relation in the dual of Eval_r(S) with every coefficient nonzero. This is a statement about the literal marked support; rank failure on a larger set is not enough. If S is empty, the section is a plane polynomial of degree k.

Now let G_1,G_2,G_3 be distinct smooth conics and B avoid their pair crossings. Suppose each G_i has an even divisor on the rational normalization of B, yielding a section h_i of ν^*O_B(1) with h_i²=ν^*G_i after a geometric scalar normalization. A node cannot lie on any G_i: even contact would require tangency to both distinct branches, impossible for a smooth conic. Thus each h_i has a well-defined nonzero ± gluing sign at every node, and its anti-gluing support S_i is exactly where the branch values differ. Products h_i h_j and h_1h_2h_3 have supports S_i△S_j and S_1△S_2△S_3, with O(2) and O(3) respectively.

Whenever 2k<d the relevant product cannot descend as a plane degree-k polynomial: its square would equal the product of k distinct G's as a plane polynomial, since a nonzero degree-2k difference cannot vanish on B; unique factorization forbids that square. Consequently the supports are nonempty in these ranges. (For k=1 this holds for every d≥3.) This also excludes equal pairs of masks for every d≥5, not only the equal-triple pattern, and excludes all-zero total XOR for d≥7.

## Uniform marked size bound via lines

Any line contains at most floor(d/2) nodes of B, by Bézout and the two branches at every node. For a point P in S, group the other points by lines through P. They can be covered by max(ceil((|S|−1)/2), largest group size) lines **not** through P: pair points in distinct groups, then use singleton lines, which achieves the stated number. If |S|≤2r+1 and floor(d/2)−1≤r, this builds a degree≤r polynomial separating P from every other marked site. Extend to degree r by extra factors not through P. Doing this at each P proves Eval_r(S) surjective, contradicting any nonzero relation. Therefore any nonempty anti-gluing support has size at least 2r+2 in this range.

Specializations:
- Individual masks k=1: for d≥5, |S_i|≥2d−6. At d=4 the same formula gives 2 via constant evaluation (one site is always independent).
- Pair masks k=2: for d≥7, |S_i△S_j|≥2d−8.
- Total mask k=3: for d≥9, |S_1△S_2△S_3|≥2d−10. Already d≥7 excludes zero total anti-glue.

These are necessary Hamming-weight and distance conditions, before any arithmetic norm obstruction. In the actual cyclic three-conic setting the three individual weights are equal. For d=4 and 5 the individual bounds recover the earlier partial-normalization RR results without a separate Riemann–Roch case split.

## The first sextic boundary has geometric content

At d=6 each individual support has size ≥6. If exactly six nodes are anti-glued then they lie on a conic: Eval_2 is a square six-by-six matrix and dependence means a nonzero quadratic vanishes at all six. No five-node subset is dependent by the preceding line-separation argument, so the unique relation is fully supported and the conic unique up to scalar. By Bézout with B, that conic spends its entire intersection number 12 at the six nodes; it meets no other points of B. The conic may be reducible. This is a necessary condition, not sufficient for a prescribed half-root mask to occur.

There is a further strict improvement of the individual bound for every d≥9. Suppose |S|=2r+2, r=d−4. No conic can contain all of S, because it would have at least 2|S|=4d−12>2d intersection multiplicity with B. Fix P. If the other 2r+1 points lie on a conic not through P, select five of them to cover by that conic. Otherwise their quadratic evaluation vectors span the full six-dimensional space; select a basis of six and omit a vector with nonzero coefficient in the expansion of the vector of P. The remaining five evaluation vectors do not span P, so a conic through those five misses P. In the first case where the other points have a conic, none of their containing conics can contain P (else a conic contains S). The residual 2r−4 points are coverable by r−2 lines avoiding P because floor(d/2)−1≤r−2 for d≥9. Multiply the found conic by the lines. This gives a degree≤r separator at every P, contradiction. Thus |S_i|≥2d−5 for d≥9.

## Relation to the ongoing cubic witness search

This is the general named-node version of the partial-normalization RR obstruction, supplementing [the anti-glue menu](https://github.com/eliottcassidy2000/each-problem/commit/4fb25092b8367cc477d92c0883ea6781d41a037b). It does not assert nonexistence of all actual higher degree base curves: a support passing interpolation still needs a section whose square is the prescribed conic, descent of the resulting cover, and the point-height certificate. It also does not cover nonnodal curves or curves that are not avoidance curves.

Three archive lenses:
- [Relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753): use the connecting map of the exact sequence rather than inferring an inclusion from Betti numbers.
- [Varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261): retaining named restriction ranks is the correct test when marginal dimensions differ.
- [Variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): the marked support may forbid a putative fixed-dimensional residual. Here the rank is exactly a polynomial evaluation rank and its lower bound is certified by explicit separators.
