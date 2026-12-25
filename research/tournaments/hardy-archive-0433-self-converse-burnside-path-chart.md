# Self-converse tournaments: explicit GS reachability and odd-partition count

Source [S78](https://github.com/eliottcassidy2000/math/commit/6452ad8b92171158d8a769947d59168aabb8f42a) asks for the missing counting formula and infers reachability from n<=6. Here is a direct all-order derivation, not a claim of historical novelty.

An automorphism group of a tournament has odd order: otherwise an involution swaps some pair of vertices, contradicting their directed arc. If T is self-converse and n>=2, its automorphisms and anti-automorphisms form a group of twice that odd order. Sylow's theorem supplies an anti-involution tau, and all anti-involutions are conjugate by automorphisms (conjugation by an anti-automorphism is equivalent on tau to conjugation by an automorphism, by multiplying by tau). Tau has at most one fixed vertex; thus n=2m+epsilon gives m swapped pairs and epsilon fixed vertices.

## Symmetric Hamilton path

For even n choose from every exchanged pair the vertex v with v→tau(v). For odd n choose v with v→o, where o is the fixed vertex; exactly one member of each pair has that property. The selected m vertices form a tournament and have a directed Hamilton path v1→...→vm (by the usual insertion induction). Append o if present, then tau(vm)→...→tau(v1). All seam arcs are guaranteed by construction; reflection makes the remaining arcs valid. Hence every self-converse tournament admits a GS chart, for all n, and the converse is immediate.

More precisely let H_tau count all choices of one vertex per pair and all orders of those vertices forming a directed path, subject only to the last vertex having a valid central seam (v→tau(v) if even or v→o if odd). These are exactly the tau-symmetric Hamilton paths. Let C be the centralizer of tau in Aut(T). Then GS(T)=H_tau/|C|. A full symmetric Hamilton path determines its reversing involution uniquely; conjugacy gives |Aut(T)|/|C| possible involutions, and every labeled GS chart has |Aut(T)| equivalent path labels. This removes the archival incorrect identification of |Aut| with n!/H (H is not the labeled orbit size).

## Exact self-converse class formula

All self-converse classes are orbits of tau-fixed tournament boards under W=C2 wr S_m, the vertex centralizer of our fixed reflection. Indeed if an isomorphism carries tau to another anti-involution, an automorphism conjugates it back. Burnside counts the orbits. A group element fixing a board must have odd order by the involution obstruction. Its pair permutation has an odd cycle partition lambda=(l1,...,lc) of m; on each cycle the net sign must be positive. There are (m!/z_lambda)2^(m−c) such elements, where z_lambda=prod_l l^(multiplicity_l) multiplicity_l!. All are conjugate within W to the unsigned pair permutation.

There are B=Σ_i (li−1)/2 + Σ_{i<j} gcd(li,lj) orbits on unordered pairs of the m pair labels: internal odd cycles contribute circular distances and between cycles contribute gcd. The tau-fixed orientation bits have (1+epsilon)c+2B independent choices under this permutation: one bit per paired-vertex arc, another to the fixed center if present, and two arc-orbit bits for each pair of pair labels (parallel and crossed). Odd-order permutations cannot reverse orientation in an orbit, even when the two pair labels are exchanged, since such exchange would have even order. The fixed count is therefore 2^((1+epsilon)c+2B).

Divide the weighted sum by |W|=2^m m!. The exact number of self-converse isomorphism classes is

SC(2m+epsilon)= Σ_{lambda partition m into odd parts} 2^(epsilon c+2B)/z_lambda.

For n=0,1 the empty partition gives 1 as expected. This is a signed-pair-space Burnside calculation, not a formula for the total A000568.

Numerical check: exact rational partition sum gives m,SC(2m),SC(2m+1):
1 1 2
2 2 8
3 12 88
4 176 2752
5 8784 279968
6 1492288 95458560
7 872687552 111698291584
8 1787154671104 457509297625088

Independently enumerated every reflection-fixed tournament at n=2..7, canonized by degree refinement followed by exhaustive permutations within refinement blocks, then restricted to charts containing the descending spine. In every case both banks give the same class count:
2 2 1
3 4 2
4 16 2
5 64 8
6 512 12
7 4096 88

The pair orbit factorization is structurally different from [Gauss's reciprocal Delannoy chart](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51): the odd cycle partition is an actual symmetry type, not a Walsh support-component count. The marked path formula shows the separate extra data needed to recover GS cardinality within a class.
