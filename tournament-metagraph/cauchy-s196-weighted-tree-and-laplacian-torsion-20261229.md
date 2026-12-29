# Exact weighted metagraph tree count and Laplacian torsion order

Transfer 1214, [Opus S196](https://github.com/eliottcassidy2000/math/commit/f4342132b13e9119d3412008ef28dc6180e267d0), catalogs gaps in edge count, diameter, spectral gap, topology and spanning trees. The recent results solve the weighted spectral and asymptotic metric problems, not the exact simple adjacency. Here we derive the entire directed weighted tree count and the exact torsion order of its integer Laplacian from the same signed spectrum.

Let N=binom(n,2). The physical flip count matrix R on unmerged tournament classes has row sum N and integer row Laplacian L=NI−R. In the converse-merged setting define R exactly the same way, counting all physical flips into each merged class from a representative. Let d_r=dim W_r^{S_n}, from [the signed Walsh cycle index](https://github.com/eliottcassidy2000/each-problem/commit/dd1a8822ecf4ffcc771bc91329a2f7054a6fde0d). Put e_r=d_r in the unmerged chain, and e_r=d_r for even r and 0 otherwise in the merged chain. Set D=∏_{r≥1}(2r)^{e_r}. This is the product of all nonzero eigenvalues of L because restricting to invariant functions on the Boolean cube gives the grade-r eigenvalue 2r.

For an unmerged class C with automorphism order a_C, its number of labeled boards is s_C=n!/a_C. For a merged class let h_C=1 when self-converse, 2 otherwise, and s_C=h_C n!/a_C. In both cases Σ_C s_C=2^N and the stationary weight is s_C/2^N by detailed balance. Let τ_C count weighted spanning in-arborescences directed toward C, with edge multiplicity R_{UV}; loops do not contribute. The directed matrix-tree theorem and the zero-row-sum property yield the exact formula
```
τ_C = D · s_C / 2^N.
```
Proof: irreducibility follows from projecting the connected Boolean cube. The adjugate of L has rank one, with its columns proportional to the all-ones right kernel and its rows proportional to the stationary left kernel. Its diagonal entries are the rooted in-arborescence cofactors. Their sum equals D by the coefficient of the characteristic polynomial at the simple zero eigenvalue. This fixes the proportionality constant exactly. In particular τ_TT=n! D/2^N. This counts directed physical-edge choices in the quotient, not unweighted simple graph spanning trees.

## The integer Laplacian torsion order

All tournament automorphism groups have odd cardinality: a nontrivial involution would reverse a pair of vertices, contrary to preserving its directed arc. Their orders all divide n!, so their LCM divides the odd part odd(n!). Conversely for every odd prime p, take a Sylow p-subgroup of S_n. It has odd order, hence no element interchanges an unordered pair setwise. Choose one orientation in each orbit of unordered pairs and transport it around that group; the absence of pair interchange guarantees consistency. This constructs a tournament admitting the whole Sylow subgroup as automorphisms, so the maximal p-valuation of a_C equals v_p(n!). Therefore
```
lcm_C a_C = odd(n!).
```
The gcd of all rank-(V−1) minors of L is the torsion order of coker(L), where V is the relevant class count. These minors are exactly cofactors up to sign. The adjugate calculation shows their gcd equals gcd_C τ_C. With h_C=1 or2 and a_C always odd, and with the transitive class having a=1,h=1, that gcd is τ_TT/odd(n!) in both versions. Thus
```
|tors coker(L)| = 2^{v₂(n!)−N} ∏_{r≥1}(2r)^{e_r}.
```
This is the full product of nonzero Smith factors of the integer row Laplacian, not an assertion of its individual factors or a particular convention for a grounded directed critical group. The odd factor loss relative to the transitive-root tree count is precisely the Sylow realization, not a spectral estimate. For n=4 the weighted transitive-root counts unmerged/merged are 72/12 and torsion orders24/4. For n=5 they are 3185049600/53084160 and torsion orders212336640/3538944. Integer products and divisibility verified through n=9 using the exact signed partition grade bank. This is an exact weighted quotient enumeration without visiting individual tournament boards at high order.

## Spectral tree entropy
Write V for the number of relevant classes (merged or unmerged). Then in both cases
```
(1/V) log D = log N −1/(2N)+O(N^−2).
```
Indeed the identity term of the signed grade cycle index is binom(N,r)/n!, giving Bin(N,1/2) weights (conditioned on even r when merged). The absolute coefficient sum of each nonidentity signed orbit polynomial is bounded by 2^B, so the normalized grade distribution differs from this binomial law in total variation by O(n²2^−n), using the same orbit loss as transfer 1209. Assign the test function log(2r) at r>0 and value zero at r=0, bounded by log(2N), so the error from that distribution comparison is negligible even relative to N^−2. If X=(2r−N)/N, then E X=0 and E X²=1/N; the third moment vanishes and the fourth is O(N^−2). Conditioning on even r preserves all fixed polynomial moments of degree <N because the alternating binomial sum vanishes on such polynomials. Taylor-expand log(1+X) through third order on |X|≤1/2, and bound the tail by elementary binomial exponential concentration. This yields log N−1/(2N)+O(N^−2). The r=0 convention only alters an exponentially small contribution. Thus the per-class logarithm of the weighted tree determinant has a universal first correction, despite rare automorphism sectors and the substantial distinction between class counts.

## Three fresh archive lenses
- [Finite-time right-frame audit](https://github.com/eliottcassidy2000/math/commit/fb065abda66fc7cc8861e46b9f389506340b728d) distinguishes an average from an extremal scalar. Here the stationary orbit factor, rather than an unweighted mean of classes, determines the actual root cofactor.
- [Cartesian-product trichotomy](https://github.com/eliottcassidy2000/math/commit/28371df6ac59cb84df885b438ad9926f1641a051) gives the relevant product geometry: the hypercube spectrum descends to an invariant subspace but the quotient tree weights retain the physical multiplicities.
- [Exact small-order Hamilton variance](https://github.com/eliottcassidy2000/math/commit/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541) uses Fourier grades for a particular function; here the full multiplicity polynomial controls a tree determinant instead.
- Peer [Littlewood's endpoint-rooted extension](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab5a8a20b516522edd4da8ac270444452e74a854) similarly keeps automorphism ratios, but its state changes order rather than the same-order adjacency here. The LCM realization furnishes an exact stabilizer tariff, and may be compared to the current conditional Moore critical-group discussion without equating the lattices.
