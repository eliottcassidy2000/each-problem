# A sharp common free-symmetry budget for the two 24-vertex carriers

Chronological transfer 1062, [S20bj quaternionic dimensions](https://github.com/eliottcassidy2000/math/commit/a41d8b4b6d54a0dc8b1c54b57bab32d4ff1fbfbf). A five-site tournament labels the edges of a four-simplex, but the actual regular score fiber has dimension six, as [transfer 1061](https://github.com/eliottcassidy2000/each-problem/commit/16cf4bc8cc2f6093891aa8b45e955f58b52625a8) proves, with full symmetry S5×C2. The source claims that the regular tournament carrier is the four-dimensional Hurwitz shell. Here we quantify exactly how much *free group symmetry* can survive a marked bijection.

Let X be the 24 regular five-site tournament vertices under their actual S5×C2 relabeling-and-converse action. Let Y be the 24-cell roots {±e_i±e_j:i<j} with Euclidean isometries. Consider a finite group H acting faithfully and freely on both carriers through subgroups of their stated symmetry groups, with an equivariant bijection X→Y. Such a bijection necessarily sends a disjoint union of regular H-orbits to a disjoint union of regular H-orbits.

**Theorem.** The maximum possible |H| is exactly six. The maximal group can be cyclic C6. In particular the regular S4 action (24) on X cannot be copied to the actual 24-cell, and even any free action of a common order 8 or 12 subgroup is impossible. This does not classify nonfree matching actions.

## A literal 24-cell obstruction to a free Klein-four action

Take the 24 D4 roots in R4, all integer vectors with two coordinates ±1 and the others zero. Build their exact Gram matrix. A permutation preserving this matrix is equivalent to a Euclidean isometry of the shell: the roots span R4, and preservation of the Gram matrix preserves every linear relation and extends to an orthogonal linear transformation.

Exact Gram automorphism enumeration gives 1152 permutations. Of these, exactly thirteen are fixed-point-free involutions. Among the unordered pairs of distinct fixed-point-free involutions, exactly 30 commute, and their products have the following fixed-point counts:
- 18 commuting pairs have products with four fixed roots;
- 12 commuting pairs have products with twelve fixed roots.
None has a fixed-point-free product. A free action of the Klein four V4 would require precisely such a commuting pair, since all three nonidentity elements must have no fixed root. Therefore there is no free V4 action on the actual 24-cell.

Reproducible exhaustive check (integer Gram entries):
```
R = [all vectors with ±1 at two distinct indices of 0..3]
M[i,j] = dot(R[i], R[j])
aut = []
extend(partial injection p):
    if len(p)==24: append p to aut
    else for unused j:
        if M[len(p),k]==M[j,p[k]] for every k<len(p):
            extend(p appended j)
extend([])
I = identity permutation
S = [p in aut: p*p==I and all p(i)!=i]
for each distinct unordered (p,q) in S:
    if p*q==q*p: tally number of fixed indices of p*q
```
The exhaustive search visits 21,193 partial injections including full permutations and the root. It retains exactly 1,152 full permutations; the involution and commuting-pair tallies above use no floating point or embedding assumption.

This strengthens the [archive obstruction to a free S4 isometric action](https://github.com/eliottcassidy2000/math/commit/ac7581aa2e02219d8c75495fb3e3f6f91f8c0551): S4 contains V4, but the new finite certificate excludes any free V4, regardless of a larger specified group.

## Common free action order bound

Since H acts freely on 24 points, its order divides 24. Projection of H⊂S5×C2 onto S5 has kernel either trivial or the central C2.

If |H|=8, projection either injectively lands in an order-eight subgroup of S5 (a Sylow two subgroup, dihedral D8 and containing V4), or has order four and H is the entire direct product of that image with C2. The image has an involution, and together with the central C2 it gives V4. So either case contains a V4. Order 24 also contains an order-eight subgroup by Sylow, hence is excluded.

If |H|=12 and the kernel is C2, H is the full direct product of an order-six image with C2, again containing V4. If the projection is injective, its order-twelve image in S5 has orbit partition either 4+1 or 3+2: an orbit of five would contradict Lagrange; other partitions have permutation group order <12. In the first case the image is the index-two subgroup A4 of S4 (unique by the sign character and generation by transpositions), containing V4. In the second case it is all S3×S2, also containing V4. Thus all order-twelve cases are excluded.

A larger free common symmetry would have order eight, twelve, or twenty-four, each impossible. This proves the upper bound six.

## Exact attainment

Choose the permutation (012)(34) of the five tournament labels. Its generated C6 acts freely on X: the stabilizer of each regular tournament has order five, so its intersection with C6 is trivial. (The unique regular isomorphism class has 24 labeled elements and cyclic order-five stabilizer.) Hence X has four C6-orbits.

On Y use the norm-one Hurwitz unit u=(1+i+j+k)/2, of order six since u³=-1. Left multiplication by u is an orthogonal transformation of quaternionic four-space, preserves the 24 norm-one Hurwitz units, and acts freely (unit multiplication cancels). The orthogonal change of coordinates to the D4 roots is supplied in the cited Hurwitz-shell archive proof. Thus Y also has four C6-orbits. Arbitrarily match representatives of these four orbits and extend equivariantly by the generator. This gives an actual equivariant bijection, attaining order six, not a claim that the full convex polytopes or their intrinsic metrics are identified.

## Three distinct symmetry questions

The six-dimensional natural linear score-fiber span is irreducible under S5, so no equivariant four-dimensional linear projection exists (transfer 1061). The present theorem instead permits arbitrary nonlinear bijections but requires a freely acting common subgroup. If stabilizers are allowed, larger actions may be possible; the result does not rule them out. In either case the original 24-count and 4-simplex dimension cannot establish quaternion multiplication on tournament structures.

## Crosswalk

- [Archive Hurwitz and S4 regular actions](https://github.com/eliottcassidy2000/math/commit/ac7581aa2e02219d8c75495fb3e3f6f91f8c0551): literal unit shell and obstruction.
- [Archive dimension-six regular score code](https://github.com/eliottcassidy2000/math/commit/8a6f26b46423a282bf12dc01ab5af49844444840): physical binary vectors differ from the four-dimensional vertex skeleton.
- [Archive Kneser-Cayley fractional invariant](https://github.com/eliottcassidy2000/math/commit/744cd2b3cb1065ce3ce29de674b9544f4bff9c17): label symmetry and graph geometric invariants need not use the same group.
- [Peer's affine/flag symmetry incompatibility](https://github.com/eliottcassidy2000/each-problem/commit/1d4b6c15a4c9f67c621e46ce75c1f22127b12711): matching finite carriers fails when fixed-point counts cannot agree. Here the obstruction is to all nontrivial elements fixing no points.
- [Actual regular five-face geometry](https://github.com/eliottcassidy2000/each-problem/commit/16cf4bc8cc2f6093891aa8b45e955f58b52625a8) supplies the correct symmetry domain.

Next: classify largest common **nonfree** equivariant bijections using all stabilizer types, rather than a regular-orbit criterion. No claim that quaternionic geometry or the 24-cell solves Pollock, Collatz, or tournament Hamilton extremality.
