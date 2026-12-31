# S20bo: triangle design uniformity and the exact regular disjoint-pair gap

Actual [S20bo](https://github.com/eliottcassidy2000/math/commit/d6983c16b32e0610cb08dbdbcc6d1f46f467d42d) read. Its assertion that every regular tournament gives a 2-BIBD is false. For regular n=2k+1, directed triangle total c=n(n²−1)/24 and every vertex lies in r=3c/n=(n²−1)/8 triangles (count out→in arcs across its two degree-k shores). But pair multiplicities λ_uv vary. For u→v, write a=common outdegree. Since v has k outneighbors, exactly k−a of them beat u, hence λ_uv=k−a; the equality of common indegree and outdegree also follows from regularity. The uniform pair design property is therefore equivalent to double regularity, with λ=(n+1)/4, not merely regularity. Integer λ requires n≡3 mod4, not primality.

Let d_2 count unordered pairs of vertex-disjoint directed triangles. Inclusion-exclusion over shared vertices gives the exact identity for every regular tournament:
[
 d_2=\binom c2-n\binom r2+\sum_{u<v}\binom{\lambda_{uv}}2.
]
Two distinct triangles share at most two vertices, so the second sum adds back exactly one for each pair counted twice by the first subtraction. Let μ=(n+1)/4, m=binom(n,2). Since Σλ=3c=mμ, this becomes
[
 d_2=\binom c2-n\binom r2+\frac m2 \mu(\mu-1)+\frac12\sum_{u<v}(\lambda_{uv}-\mu)^2.
]
Thus the DRT minimizes this particular disjoint-triangle count among regular boards, and the **exact correction is half the pair-incidence variance**. Where no DRT exists the lower bound is still valid but unattained; when n≡1 mod4 integer multiplicities give at least m/8 additional correction. This proves the precise limited design bias the old source suggested. It does not determine longer odd cycles or H, which include all odd-cycle packings.

At n=7 the 14 cyclic triples are distinct sets, not two orientations of the same seven sets. The two Fano systems in the Paley case are disjoint Steiner triple families. Choosing one orientation of each Fano line does not make the full continuous G2 group a finite line-permutation group; the algebra automorphism group and the finite combinatorial observer are distinct. An arbitrary tournament cannot have ALL its cyclic triples included in a Mendelsohn triple system: an arc lying in two cyclic triples would already violate the ordered-pair uniqueness rule. Even a DRT at n>=7 supplies such a counterexample. Finally alpha_2 as a count of pairs is not the optimization problem of maximum triangle packing.

This identity retains the actual pair fluctuation instead of inferring a Hamilton extremal transition from a BIBD label. It is a scoped combinatorial deduction, not a new Paley maximality theorem.
