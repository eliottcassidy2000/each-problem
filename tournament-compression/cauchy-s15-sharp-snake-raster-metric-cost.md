# S15: the sharp raster/snake delta cost ratio is three, not a universal free percent

Source [kind-pasteur S15](https://github.com/eliottcassidy2000/math/commit/c599dbaae49462129631d2bbc5151ceb5381eea9) combines seven candidates and calls snake scan a free one-percent gain. The code's snake permutation is a valid involutive row reversal conditional on dimensions, but the universal magnitude and sign of path-prediction gains can be tested exactly without appealing to compressed byte sizes.

Let image values lie in any metric space with distinguished baseline 0; for byte delta costs use the cyclic metric d(x,y)=min(|x-y|,256-|x-y|), or the discrete metric 1[x!=y] for number of nonzero residuals. In each row i (zero-based) denote left and right values by L_i,R_i, and let V_i be the sum of distances of adjacent values within the row. The raster and snake path costs include the initial cost d(0,L_0), which is the same for both. They have the same within-row sum V=sum_i V_i by metric symmetry. Their seams are exactly
```
raster: d(R_i,L_(i+1)) for i=0,...,h-2;
snake:  d(R_i,R_(i+1)) for even i,
        d(L_i,L_(i+1)) for odd i.
```
By the triangle inequality the absolute difference of a seam's cost is <= d(L_(i+1),R_(i+1))<=V_(i+1) if i even, and <=d(L_i,R_i)<=V_i if i odd. Thus each odd row is charged at most twice, and no even row is charged:
```
|C_raster-C_snake| <= 2 sum_{i odd} V_i <= 2V.
```
Since both costs are >=V, this proves C_raster<=3 C_snake and C_snake<=3 C_raster, including the zero-cost case. If h=2 there is only one seam and the bound improves to factor 2; if h=1 or w=1 the orders give the same cost. These ratios are sharp, not just loose upper bounds.

For h>=3,w>=2, choose two values 0 and z at positive distance D. Take row0 constant 0; row1 equal 0 on its first w-1 positions and z at its last; row2 and all later rows constant z. Raster has only the one within-row change, cost D. Snake reverses row1 and pays D entering it, D changing inside it, and D leaving it, for total 3D. Reverse row1 of this construction to exchange the two path costs exactly. For h=2 omit row2 and get D versus 2D. These examples also attain the absolute seam inequality. They work for both byte metrics, so the distinction is genuine on the source's actual delta residuals. Notation accounts for the first baseline-coded pixel.

The metric theorem is independent of compression backend, but **is not** a universal multiplicative bound on compressed bytes: ordering and higher symbol correlations can change those costs arbitrarily. In the independent uniform byte model, both raster and snake are just fixed permutations of the data, and their subsequent delta strings have exactly the same law; expected output length is equal under any fixed deterministic backend. Thus there is no distribution-free expected improvement either.

## Benchmark and fingerprint scope

The source reports 36/36 comparisons on selected synthetic and generated images at three sizes; it mixes zlib and Brotli candidates against PNG and returns a size plus method name rather than full bytes. The prose claims an M² rank/energy fingerprint predicts a winner, but no such selector appears in the actual `encode_unified` function: it tries every method. It includes candidate mechanisms with the [float32 coefficient wall](https://github.com/eliottcassidy2000/each-problem/commit/b3d1e7f80a6de5c989d216cbd6943750e2539500) and the [truncated stable position register](https://github.com/eliottcassidy2000/each-problem/commit/61993810d09eea66feb30afe0001ce7a498e935e) (the reported widths do not exceed 256). It also does not record backend choice in its byte-length oracle. This means the result is a finite size comparison, not an universal inverse or winner-prediction theorem.

## Archive lenses

- [S1 sum-free grading seam](https://github.com/eliottcassidy2000/math/commit/ab93cb20a2fb33724246f770295df09cca4d352c): a seam's arity is a real structural constraint, not a scalar global average. Here odd rows alone carry the entire boundary discrepancy.
- [S283 paired counting identities and dual lens](https://github.com/eliottcassidy2000/math/commit/390dfe875c8fcee10344b3158b3f98601655e777): two counting charts can share a bulk identity but differ in their named transitions. Our two path costs share all within-row variation while changing only seams.
- [S27 cyclic Gram floor and no global inference from flatness](https://github.com/eliottcassidy2000/math/commit/a86b99f92383631a68ba378c4b4142ffcd143180): the symmetry of uniform input gives exact equality of the transformed laws, not a claim that one ordering is always better.
- [Root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) keeps the first endpoint, which is essential for the exact path cost.
- [Heraclitus's all-order parity and boundary-code theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798586288860379) is a separate example where the particular parity shore fixes the kernel; the odd rows similarly carry the entire metric discrepancy here.

This proves a sharp theorem for the delta norm and explicitly identified path transitions, not a general compression dominance theorem, Chan–Pak, Collatz or Gilbreath.
