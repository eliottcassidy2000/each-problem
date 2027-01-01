# Transfer 881 (S35c9): coefficientwise odd-cycle factorization, with exact pack-size refinement

Read the [actual S35c9 merge receipt and its session record](https://github.com/eliottcassidy2000/math/blob/bc7339090e0b262353b42e004ecd7f5477ea7db5/00-navigation/SESSION-LOG.md#L16-L26) and [THM-081](https://github.com/eliottcassidy2000/math/blob/bc7339090e0b262353b42e004ecd7f5477ea7db5/01-canon/theorems/THM-081-walsh-cycle-formula.md). The source asks for an all-order Walsh proof of OCF, extending its n=5 identity and n=7 disjoint-triangle coefficient. The one-cycle sum alone is insufficient in general. Here is a direct coefficient bijection, separate from the square-zero determinant proof already known. It also keeps the pack size and shows its coefficient law depends only on two contracted shape parameters.

Use signs A_ij for i<j, +1 for i->j. Let
```
Z_T(t)=sum over disjoint directed odd-cycle packs P of (2t)^|P|,
```
including the empty pack. Count cycles up to cyclic rotation, length >=3. H_T is the ordinary Hamilton path count. All equalities below are coefficientwise in the Walsh characters on independent edge signs.

For a support F, both H and Z have zero Walsh coefficient unless F is a linear forest of even-edge paths (singleton unmarked vertices allowed). For H this is immediate from the requirement that each component occur contiguously in a Hamilton permutation and reversal of odd-edge path blocks. For Z, every selected edge must lie in the pack; a branching support cannot occur, and a whole cycle support must be an entire odd cycle of the pack, so reversal cancels. In a path forest, every odd-edge component can be reversed inside its containing cycle, keeping its neighboring blocks and labels. This pairs contributions of opposite sign (when a sole component closes, an odd-edge path could not give an odd cycle in the first place). Therefore the vanishing is valid for each coefficient of t separately, not merely t=1.

Now F has d edges in r nontrivial even paths. Contract them to r marked blocks and keep every unused site as an unmarked singleton, altogether m=n-d blocks. Let epsilon(F) be the product of the signs of its path traversals, independent of orientation because the path lengths are even.

## Exact pack-order coefficient

For permutations sigma of the m labeled blocks whose cycles all have odd lengths, write c(sigma) for its total number of cycles, and u(sigma) for the number of UNMARKED fixed points. Then
```
hat Z_T(t)[F] = epsilon(F) 2^(r-n)
   sum_(sigma all odd) 2^c(sigma) t^(c(sigma)-u(sigma)).
```
Proof: for a term of Z containing F, each actual pack cycle becomes a cycle of blocks. Its length parity is unchanged because each contracted path removes an even number of edges/sites. A marked fixed point represents the actual odd cycle obtained by closing that marked path; its length is at least three, and the omitted closing edge is a distinct edge. An unmarked fixed point represents an unused singleton, not a real loop. Every odd block permutation extends to exactly 2^r directed cycle packs containing the support by choosing the path orientations independently and expanding. Conversely each candidate pack yields the block permutation and these orientations uniquely. Each actual cycle of k contracted blocks contributes 2t, divided by 2 for every original selected or unselected cycle edge in its Walsh indicator. Across real cycles the denominator counts the d contracted edges and every block except u unused singleton sites. Thus the factor from the pack is 2^(c-u) t^(c-u) / 2^(d+m-u)=2^(c-n) t^(c-u); multiply epsilon(F)2^r. This proves the polynomial identity without using OCF.

Equivalently let x mark the r named path blocks and y mark the m-r singleton blocks. The weighted block-permutation EGF is
```
exp(2t*x+2y+2t*sum_(k odd>=3)(x+y)^k/k)
 = exp(2(1-t)y) * ((1+x+y)/(1-x-y))^t.
```
Multiply its [x^r y^(m-r)] coefficient by r!(m-r)! and epsilon 2^(r-n). The entire sign-adjusted coefficient polynomial has nonnegative coefficients, and depends on (m,r) apart from the explicit 2^(r-n) scale. Thus the physical block marking affects its pack-size law, not merely a scalar total count.

## A direct Walsh proof of odd-cycle factorization

At t=1 erase the mark distinction. The ordinary EGF of all odd-cycle permutations weighted by 2 per cycle is exp(2 sum_(k odd) z^k/k)=(1+z)/(1-z). For m>=1 its coefficient is 2, so the weighted permutation sum is exactly 2 m!. This gives
```
hat Z_T(1)[F] = epsilon(F) 2^r (n-d)! / 2^(n-1).
```
Independently, every Hamilton permutation containing the even-path forest F is obtained by orienting the r paths (2^r ways) and ordering the m blocks (m! ways). Every candidate path has n-1 independent edge factors, so its Walsh coefficient is the same epsilon 2^r m!/2^(n-1). The impossible supports vanish on both sides as above. All Walsh coefficients agree, hence H_T=Z_T(1) for EVERY tournament, including even order. This is the sought direct spectral proof of the known OCF theorem, not a new Hamilton-count surjectivity proof.

At n=7, a single wedge gives m=5,r=1, and the weighted block sum is 176t+64t^2. Thus hat Z(t)[wedge]=epsilon(11t/4+t^2), so the two-triangle term itself (unweighted pack coefficient) is epsilon/4. The full H coefficient is epsilon*15/4. This confirms the archive's isolated n=7 read with the physically correct sign convention and extends it to every order and pack size.

## Exact mean actual pack count in the coefficient law
Normalize the nonnegative polynomial by its value at 1 (erase epsilon). For m>=2 its mean is
```
2 sum_(odd k<m) 1/k + 1_(m odd)/m - 2(m-r)/m.
```
Indeed differentiating the full-cycle EGF at weight 2 gives the first two terms for expected c; a specified block is fixed with probability 2/m by removing that block from the weighted count 2m!. There are m-r unmarked candidates, so subtract expected u. At m=1 the actual count is 1 for the marked block, 0 for the unmarked. This is a logarithmic coefficient-law statistic, not a uniform random tournament's physical cycle packing distribution.

## Independent exact replay
Enumerate all candidate directed odd-cycle packs on 2..8 named sites, by least-site cycle representation and increasing cycle index. For each candidate sum its Walsh coefficients over every subset of its edges, scaling by 2^n so that a pack on l vertices with j cycles gives integer weight 2^(n-l+j). Compare every resulting support and polynomial coefficient with direct permutation enumeration of the contracted blocks, not with OCF.
```json
[{"n":2,"pack":1,"supports":1,"nonzero":1,"comparisons":3},{"n":3,"pack":3,"supports":8,"nonzero":4,"comparisons":18},{"n":4,"pack":9,"supports":23,"nonzero":13,"comparisons":61},{"n":5,"pack":45,"supports":228,"nonzero":91,"comparisons":520},{"n":6,"pack":225,"supports":1153,"nonzero":511,"comparisons":3583},{"n":7,"pack":1575,"supports":13759,"nonzero":4516,"comparisons":43487},{"n":8,"pack":11025,"supports":99859,"nonzero":36289,"comparisons":312015}]
```
359,687 exact coefficient comparisons. The proof covers all unsupported monomials as well, so the finite enumeration need not iterate empty positions of the Walsh cube.

This expands the [odd-cycle length high-pass filter](https://github.com/eliottcassidy2000/each-problem/commit/826e8108d11ac8b8054c1743ad8c15bc47f63cef) from single cycles to entire disjoint packs. The peer [square-zero determinant path-cover decoder](https://github.com/eliottcassidy2000/each-problem/commit/27520e3085667d072bf538af7a73c756938bd13b) recovers length-resolved cycle parities from path covers; this gives a complementary positive polynomial explanation at each named Walsh support. Archive lenses: [rooted harmonic separation](https://github.com/eliottcassidy2000/math/commit/aaebe13e281e912a15033f059a763a9ce2fc622e), [multi-owner overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). No H=21 assertion follows purely from the coefficient identity; the physical tournament-realizability obstruction is separate.
