# GLN canonical runs: exact item count and row gap/key tariff

Read full pinned [UniversalSystem/Runs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/Runs.lean) and [UniversalSystem/System.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/System.lean). Source-level deductions, not a compiled patch.

Let L=2^h. In Runs, ends(X) is the selected row/node pairs X.map e union one terminal sentinel (u,L) per table row; these are disjoint by Uses.spec. System.input_mod proves table has exactly L rows, since low h bits recover the row index. Uses.image_run and item's rowOf/nodeOf inverse show the map ends→run is injective and onto. Consequently the source's card_run inequality is in fact the exact identity
  #run(X)=#X+L.
It holds even before the physical Fit and counter conditions. It shows the original sentinel overhead cannot be trimmed by finding a shorter canonical run without changing the interface.

For one active row, with k selected node indices out of 0..L−1, its literal chain has k+1 positive gaps i+1−prev summing L+1. Every positive composition of L+1 into k+1 parts yields exactly one sorted endpoint set, by partial sums. Hence number of chains is binom(L,k), minimal maximum gap is ceil((L+1)/(k+1)), and the count with gap cap D is the coefficient of z^(L+1) in (z+...+z^D)^(k+1). This is an exact row-only capacity, not a claim that all these chains pass the odd physical port condition. The cap count can also be written Σ_j (−1)^j binom(k+1,j) binom(L−jD,k), with invalid binomials zero.

If a table has a active rows, Uses.range identifies all selectable pairs with an a×L rectangle, so the entire unfiltered canonical run count by size is z^L(1+z)^(aL). For arbitrary selected subsets at fixed size k the exact count is binom(aL,k); for fixed per-row counts k_i it is Π binom(L,k_i). The actual Fit/weight may reduce those counts arbitrarily. This distinguishes the source's structurally forced lookup-chain overhead from a physical fill count.

## Compact key for a fixed externally known table

System.item stores full row integer u plus prev p and node i, with 0≤p≤i≤L. For active rows there are (L+1)(L+2)/2 possible item pairs; every inactive row has only its forced canonical sentinel (u,0,L). For a fixed table, row index and triangular index i(i+1)/2+p identify every potentially canonical item. The exact universe size is a(L+1)(L+2)/2+(L−a), and a dense joint rank needs ceil(log₂ of that quantity) bits. This is much smaller than storing each 2^(h³)-bounded u independently. It is an optimal fixed-table named-key code, not a drop-in change to the universal System: the original item decoder is independent of x, and using row-index keys requires table access to recover u. It does not change the actual odd-port pairing or counter gate. The source's even/odd paired_split precisely separates the lookup-chain proof from those physical contacts.

This complements the [modular lookup invoice](https://github.com/eliottcassidy2000/each-problem/commit/a8d8dfa027a0158725416c3d02dddce42fc89227) and [literal table payload](https://github.com/eliottcassidy2000/each-problem/commit/114fe18045c215124ecc60fc403f91e10eec5242). No RH or global GLn theorem asserted.
