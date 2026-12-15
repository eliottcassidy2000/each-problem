# Two nested Pascal addresses can be masked more cheaply at both ends

[Riemann’s single-address theorem](https://github.com/eliottcassidy2000/math/blob/ae808ea03e36f8e5982c02d1edd022d157fd24f5/research/gilbreath-arbitrary-boundary-traces-and-exact-carry-masking.md) shows that splitting changes between the two boundary traces cannot help for one flipped suffix bit. For two bits it can help by an exponential factor. Here is the exact two-budget result when their complemented residue addresses are nested.

Let T=2^k divide the retained suffix width. Use Riemann’s common v-chart: an incoming change at time s is the monomial v^s, a terminal change is J(v^s)=v^s/(1+v)^(s+1) modulo v^T, and a suffix flip at complemented address a contributes (1+v)^a. Distinct complemented addresses a⊂b mean that every one-bit of a is a one-bit of b. Write x for the number of common one-bits, y for common zero-bits and d for the number of differing bits. Set R=2^x, C=2^y, M=2^d−1. Then the smallest possible pairs of counts, under componentwise comparison, are the nondominated members of

    (RM, 0),   (0, CM),   (R, C).

Equivalently, with incoming and terminal unit prices α,β≥0, the exact minimum total price is min(αRM, βCM, αR+βC). More generally a pair of budgets can afford a mask iff it coordinatewise dominates one of the displayed counts. This describes edits of the raw parity traces, not changes of integer prime gaps or of the composed charge.

## Proof

On a binary digit the monomial basis is (e₀,e₁), while the J basis is (e₀+e₁,e₁). On common one-digits use the monomial chart and on common zero-digits use the J chart. Keep the d differing digits as a vector-valued entry. The target is now an R-by-C array with the same vector

    W = e₀^⊗d + (e₀+e₁)^⊗d

in every entry. In monomial coordinates W has M nonzero entries; in full J coordinates it also has M, because e₀ becomes the sum of both basis elements and e₀+e₁ becomes the first basis element. An incoming edit is supported in only one common row, and at any selected column contributes at most one monomial coordinate of W. A terminal edit is supported in only one common column, and in any selected row contributes at most one J coordinate of W. This is the tensor-product binomial expansion; no assumption is made about the edit’s behavior on the other entries of its own row or column.

If some column is untouched by terminal edits, each row needs at least M incoming edits to supply that column, hence at least RM across all rows. If some row is untouched by incoming edits, the other pure threshold CM follows symmetrically. If neither case holds, both collections must touch every row and every column, so at least R incoming and C terminal edits are necessary.

Pure edits attain RM or CM by expansion in the corresponding full basis. For the mixed bound, supply the e₀^⊗d part by one incoming edit per row. On the common zero-digits an incoming e₀ has both J coordinates, so it covers every column. Supply the (e₀+e₁)^⊗d part by one terminal edit per column. On the common one-digits a terminal first-basis vector has both monomial coordinates, so it covers every row. Thus all three displayed corners are attained exactly.

For example with six bits, one common one, one common zero and four differing bits, the best pure mask uses 30 changes, but the mixed mask uses exactly two at each boundary. Exhaustive small checks through four address bits obtained the same answers by enumerating the complete terminal trace and taking the forced incoming trace. For arbitrary incomparable a,b the same untouched-row/column argument gives lower bounds, but the differing vector need not split into one edit in each basis; no general exact formula is claimed here.

[The earlier submask shadow](https://github.com/eliottcassidy2000/math/blob/ae808ea03e36f8e5982c02d1edd022d157fd24f5/research/gilbreath-arbitrary-boundary-traces-and-exact-carry-masking.md) supplies the pure expansions. The [marked seam comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a037df7a60d84273a3b39decc928649c3a2422a6/sources/project11-divided-seam-visible-coupling-intersection.md) supplies the distinction between two independent views and a coupled witness. The [marked wedge atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-marked-wedge-disjoint-triangles-and-knight-shear.md) retains the role of the endpoint under swapping; here a joint mask requires both roles. The [known-input terminal distance](https://github.com/eliottcassidy2000/math/blob/310951ba35eed89bafbea603a83e41f4ae0c8ffe/research/gilbreath-known-carry-terminal-trace-distance.md) is a different noise model. No assumption that these two flips occur in a genuine prime prefix is made.
