# S65 — the purported permanent-gap construction fails by an all-order packing-pair rigidity theorem

Actual [kind-pasteur S65 receipt](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) asserts complete permanent-gap coverage via formal coefficients (T−10,3,1) at the cubic rung, where T=(H−1)/2. The fact that these nonnegative coefficients solve H=1+2α1+4α2+8α3 does not establish tournament realizability. The exact converse below shows that this coefficient family is impossible *except at its initial value*. This refutes the proposed proof mechanism, not the Chan–Pak conjecture.

## Sharp all-order pair-gap theorem

Let a tournament contain a family of r≥3 vertex-disjoint simple odd directed cycles; α2 is the number of unordered pairs of disjoint simple odd cycles. Then either the tournament is an ordered join of exactly r cyclic triangle SCCs and any number of singleton SCCs, or
α2 >= binom(r,2) + r−1.
In particular if α2=binom(r,2), then I(z)=(1+z)^r and H=3^r. The positive gap r−1 is sharp for every r≥3.

Proof. Fix a disjoint family C1,...,Cr. The binomial term is supplied by its pairs; every additional pair counted below is genuinely different.

1. If some Ci has length at least five, the tournament induced on its vertices has a directed triangle (an acyclic tournament has no directed cycle). It differs from Ci, and is disjoint from the r−1 other Ci. This supplies r−1 extra pairs.

2. Otherwise all Ci are triangles. If a vertex outside their union is mixed on some Ci, it forms a cyclic triangle with two of Ci's vertices, disjoint from all r−1 other Ci.

3. Suppose a cross block between two fixed triangles Ci,Cj is not constant. Regard it as a 3×3 matrix. The number of mixed rows plus mixed columns is at least two: if a row is mixed and no column is mixed then all three rows are identical and mixed; if there is also a mixed column the count is already two; transpose for the other case. Each mixed row or column produces exactly one cyclic triple using a singleton vertex of one block and a directed edge of the other. These are distinct additional triangles, each disjoint from the r−2 other fixed triangles. Hence at least 2(r−2)≥r−1 extra pairs.

4. In the remaining case the fixed triangles are genuine modules. Contract them to marked vertices, leaving all other vertices as singletons. Any directed triangle in this quotient either meets at most one marked block (and contributes r−1 extra pairs with the fixed triangles), exactly two marked blocks (27 is not needed: there are nine choices of their physical vertices, each disjoint from the r−2 other fixed triangles), or three marked blocks. In the last case, the three blocks give 27 distinct cyclic triples, one choice per block. They supply 27(r−3) pairs with the other fixed triangles and 27*8/2=108 pairs of mutually disjoint mixed triples, because each vertex chosen in each block has two alternatives for a disjoint second triple. Each lower bound is at least r−1. If there is no quotient triangle, it is transitive, and all directed cycles of the original board remain within a single fixed block. Thus exactly the asserted ordered join occurs.

Sharpness: take the ordered join of one strong four-vertex tournament (two intersecting cyclic triangles, no other odd cycle) and r−1 cyclic triangles. Its polynomial (1+2z)(1+z)^(r−1) gives α2=binom(r−1,2)+2(r−1)=binom(r,2)+r−1, and maximum packing size r.

## Consequence for S65

The proposed cubic vector (T−10,3,1) has α3=1, so three disjoint cycles do exist, and α2=3 is exactly the pair minimum. Our theorem forces α1=3 and the entire polynomial (1+z)^3. Thus the sole possible value from that proposed family is H=27. All odd H>27 require a DIFFERENT actual coefficient vector. Formal nonnegative polynomial feasibility does not prove integer tournament realization.

The archive itself flags H=21 as a separate open gate at that historical time; the later project has independently settled that value. This result is about the invalid cubic construction, not another claim to have completed Chan–Pak. Likewise there is no implication that the values H>27 are impossible by other constructions.

## Exact test of the sharp families

For r=3 through 12, coefficient expansion yields (r+1,binom(r,2)+r−1) for the sharp family, and (r,binom(r,2)) for the equality family. Every simple odd cycle in the joined board is wholly inside an SCC, so this is an exact physical realization in order 3r+1 or 3r respectively. Arbitrary singleton padding preserves all counts. This all-order proof needs no extrapolation from the finite tournament census.

Three lenses: [hidden cubic entry](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The recent collaborator triangle-deletion inversion identifies the maximum packing coefficient physically; the present theorem shows what its minimum possible pair marginals *force* at the full tournament level.
