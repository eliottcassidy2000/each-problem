# Transfer 110–112: exact tournament relabeling XOR hulls

- [110, opus S35c6](https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093): the marked transfer Walsh formula identifies endpoint restrictions and gives a symmetry route. Its amplitude is corrected by the next source.
- [111, opus S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0): a factor two per unrooted even path repairs the amplitude. Transfer parity depends on the board order and its sign uses root traversal.
- [112, opus S35c8](https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac): a directed cycle indicator has Walsh support only in its own edges, and the coefficient of each subset is the product of its signed direction reads times 2 to minus the cycle length. The cycle-count coefficients sum these literal supports.

## Affine closure is not majority closure

[Abel's majority theorem](https://github.com/eliottcassidy2000/each-problem/commit/fa3b44694642abe1a7ab43f60d1b1f303facaa92) gives the full arc cube from any tournament relabeling orbit at n≥4. The **ternary XOR** hull is different. If the outdegree parities are mixed, it is the whole cube; if the parities are constant, it is precisely the codimension-(n−1) affine slice of orientations with that same parity at every named vertex.

Proof. Let V be the binary linear span of differences of two orbit members. Relabelings act affinely on orientation bits, but linearly on differences, so V is invariant under induced edge permutations. Ternary XOR reaches exactly T+V.

First relabel so that two chosen vertices i,j are adjacent numerical labels. Swapping them gives a difference supported on ij and on both ik,jk for every external k where they disagree on out-neighborhood membership. Write D for those sites. This difference has odd edge parity and has incidence boundary (1+|D|)(e_i+e_j). Since |D|≡d_i+d_j−1 mod 2, the boundary is zero precisely for pairs of the same outdegree parity. Relabeling carries this statement to any named edge.

Any four vertices have two of the same outdegree parity inside their induced board. Their two external comparisons inside the four contain exactly one agreement and one disagreement, by the same parity identity. Take the corresponding adjacent-label swap difference in the full board and add its image under interchanging these two witness sites. Exactly a four-cycle remains. Therefore V contains all four-cycles. Those span the even-edge subspace of the cycle space: take the triangle basis through a fixed root, and sum pairs whose nonroot edges share a site. Each pair is a four-cycle, and the line graph of the complete graph on nonroot sites is connected, so these pairs generate every even sum of basis triangles.

If all degree parities agree, every orbit difference has zero boundary and a same-parity swap supplies an odd vector in the cycle space. Thus V is the whole cycle space. If degree parities are mixed, a different-parity swap and its relabelings span every even vertex-boundary vector. A same-parity pair still exists by pigeonhole, supplying an odd cycle-space vector. Combining with the even cycle space gives the full arc space. This proves both cases.

Checks: all 64 order-four and 1,024 order-five masks and 200 deterministic order-six masks have the predicted affine rank under relabeling differences.

For majority rather than XOR, an orbit of size s can produce at most s^(3^h) outputs by depth h (copy leaves to fill out a complete ternary tree). Hence covering the full cube requires 3^h log₂ s≥binom(n,2), showing a logarithmically growing lower bound in n even with s=n!. This does not settle sharp majority depth. The [rooted four-cycle atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) and [marked matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) supplied the useful named-cycle and affine-versus-linear distinctions.
