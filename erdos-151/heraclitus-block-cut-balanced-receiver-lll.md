# Erdős 151: block-local balanced cut selector, beyond the receiver degree bound

Extends our [binary receiver cut local lemma](https://github.com/eliottcassidy2000/each-problem/blob/main/erdos-151/heraclitus-binary-receiver-cut-local-lemma.md), which uses independent vertex bits, rank 2^(−R_C) failure, and actual bit-sharing dependency. Here articulation vertices no longer cause a dependency; each physical block can be optimized separately. This gives a new sufficient criterion, not unrestricted Erdős 151.

As in the earlier selector, each nonprivate maximal clique donor C has single-share physical edge menus F_(D,C) in selected receiver cliques D, each edge owned by exactly D,C. Choose a binary cut in each receiver's witness graph, then one crossing witness per donor; the established functional pruning gives the triangle-free selector and β≥H(n). We keep that combinatorial pruning as a premise.

## Exact block factorization and balanced failure law

For each receiver decompose its actual witness graph into its biconnected blocks, including bridges as two-vertex blocks. The block-cut incidence is a forest. Choose independent cuts on all blocks, remembering their unordered partition sides only. They always glue into a literal binary cut of the entire receiver: root each block-cut tree and complement each child cut as needed to agree on the articulation's bit. Pair crossing statuses stay unchanged. Choices at two blocks sharing a vertex are therefore **independent crossing registers**, even if every block shares the same articulation vertex.

On a block B of s vertices choose a uniformly random subset of size floor(s/2) as one side. A bridge always crosses. A donor fails on a block when every one of its candidate edges has endpoints on the same side, i.e. each connected component of its own menu graph is monochromatic. Include its isolated vertices as size-one components. If their sizes are u_1,…,u_t (sum s), the probability is exactly

    [z^floor(s/2)] ∏_i (1+z^{u_i}) / C(s,floor(s/2)).

This is finite coefficient extraction (nonnegative, exact), not a product of independent edge marginals within a block. Multiply these failure probabilities over distinct (receiver,block) factors for a donor. Events for donors depending on disjoint block factors are genuinely independent, even if the actual physical vertex names overlap at articulation sites. Apply asymmetric LLL to the donor/block incidence dependency graph. Concrete simple sufficient case: every donor has p witness edges in p distinct block factors; each factor touches at most q donors and has s≤S vertices. For uniform balanced cuts, single edge failure probability is at most
```
ρ_S=max_{2≤s≤S} [a(a−1)+b(b−1)]/[s(s−1)]
where a=floor(s/2), b=s−a.
```
This is φ=(s−2)/(2(s−1)) for even s and (s−1)/(2s) for odd s, equal in adjacent odd/even pairs, monotone in s. Hence
```
e ρ_S^p [p(q−1)+1] ≤ 1
```
suffices. Donors having bridge witnesses are already served and can be omitted from the bad event set. A constructive randomized resampling algorithm resamples whole independent block factors of a failed donor, then glues by complements once done (standard variable-model LLL).

## Concrete gain beyond graphic rank and naive bit-sharing

For complete blocks K_s, each edge may be a distinct donor's witness and q=C(s,2). Exact certified examples, using e<2719/1000:
```
 p    s   q      p(s−1) (sum of graphic ranks per aligned bank)
14   36  630    490
15   47 1081    690
16   62 1891    976
```
All satisfy the bound above; exact rational checks:
```python
from fractions import Fraction as F
for p,s in [(14,36),(15,47),(16,62)]:
 a=s//2;b=s-a;q=s*(s-1)//2
 rho=F(a*(a-1)+b*(b-1),s*(s-1))
 assert F(2719,1000)*rho**p*(p*(q-1)+1)<1
 assert q>p*(s-1)
```
Previously p=14,15,16 allowed dependency-degree receiver caps 431,804,1507 under the uniform independent-bit LLL; this balanced block theorem handles 630,1081,1891 distinct donors per block. The s values here are literal block sizes, not the whole receiver order. For an abstract bank take an arbitrary number B of K_s blocks sharing one articulation at each of p receivers, assign the same donor inventory q per block across the p receivers (or any incidence rearrangement respecting p,q). Every aligned block alone has q>p(s−1) donors, hence violates the earlier direct-sum graphic rank criterion for the entire set of q donors; triangle-boundary quotient rank of a complete graph is also s−1. Global articulation degree can be arbitrarily large, rendering the previous vertex-bit-sharing bound useless. New block-independent balanced cuts still meet the LLL budget, uniformly in B. This specifies an abstract witness bank, not a claim that every such prescribed ownership incidence can be realized as actual maximal cliques of a graph. The sufficient theorem applies whenever a graph has such a literal bank.

Connections: ordered block-cover geometry (actual shared endpoints vs all comparisons), [physical cyclic seam-flux recovery](https://github.com/eliottcassidy2000/each-problem/commit/e1ee4213e221fe3aa98db24ea17009a882b68e1d) shows a lattice observer need not retain unobserved orientations, and [Noether's relative Robbins bridge criterion](https://github.com/eliottcassidy2000/each-problem/commit/b02a50ca036d01682412256d2bf38a159163026a) distinguishes genuine parallel/cut blocks from a scalar route label. The new independence law is exact even for cut vertices; no general result for overlapping cycles within a block. Unrestricted #151 remains open.
