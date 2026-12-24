# Exact finite core reduction for the converse of Rédei; correcting the March odd-cycle gap

Transfer 309/5413, actual index 45, raw ordinal 46, [Kind-Pasteur S21](https://github.com/eliottcassidy2000/math/commit/b7ab7c5eef1489a18638765444be0a6a03b00a96).

## The archived gap in alpha_1 is false

Take an ordered sum of a directed triangle and the strong four-site tournament (mask 59, lexicographic i<j bits 1 iff i→j). The latter has exactly two triangles and no longer odd cycles. There are no cycles crossing shores. Thus c3=3, alpha_1=3, alpha_2=2 and H=3·5=15, not 7. More generally every nonnegative alpha_1 occurs: use that many triangle components (H=3^alpha_1). The archive's n≤6 check cannot exclude this seven-site counterexample. The missing alpha_1=3 statement is not a valid proof of the true H=7 gap.

## A sharp logarithmic core fence

The strong components of a tournament form a total order, and every Hamilton path concatenates Hamilton paths in precisely that order. Hence H=product of H(C). Singleton components may be discarded, or reinserted arbitrarily, without changing H. By [Busch (2006)](https://doi.org/10.37236/1141), a strong tournament on s sites has H≥5^((s−1)/3). For s≥4 this is strictly greater than 3^(s/3) because (s−1) log 5 > s log 3. For s=3 H is exactly 3. Consequently every tournament with H=h>1 has a singleton-free core on at most floor(3 log_3 h) sites. Equality before rounding is attained by precisely ordered sums of triangles; this also proves sharpness for h=3^k. For any h the exact converse is therefore decidable by a finite search, without assuming eventually every odd h occurs.

For minimum size, individual factor bounds are sharper: s≤1+3 log_5 k for a strong factor of value k. Define g(k) as minimum size of a strong tournament with H=k (infinity if none), and f(1)=0 for the empty core. Then f(h)=min_{k|h,k>1}(g(k)+f(h/k)). Every minimizer yields a construction by ordering those components. This is an exact multiplicative-partition optimization rather than an inference from an unmarked cycle count. The s bound excludes s≥7 for k≤21 (5^2=25); the finite below-seven census excludes 7 and 21 as strong values, and their nontrivial factorizations also require a factor 7. Both gaps are classical; see the [2016 discussion of the range](https://mathoverflow.net/questions/232751/the-number-of-hamiltonian-paths-in-a-tournament). We do not claim their discovery or the unrestricted converse.

## Exact minimum core sizes through 75

Census uses the complete 6,880 isomorphism reps of order eight from [transfer 294](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b), whose canonical one-vertex extension procedure is given there. Deleting recursively gives every smaller class. Retain literal (not canonicalized) subboard masks: counts at orders 3–7 are 8, 62, 649, 4852, 13743. Test strong reachability from every vertex; endpoint subset DP counts each Hamilton path. For h≤75, representatives at order >8 cannot improve a finite minimum≤8; for the two absent values the bound already excludes order≥7. Thus these minimum sizes are unconditional.

| h | minimum size | witness mask(s) (strong components) |
|---:|---:|---|
| 1 | 0 | — |
| 3 | 3 | 3:5 |
| 5 | 4 | 4:59 |
| 7 | impossible | — |
| 9 | 5 | 5:906 |
| 11 | 5 | 5:746 |
| 13 | 5 | 5:732 |
| 15 | 5 | 5:745 |
| 17 | 6 | 6:20529 |
| 19 | 6 | 6:15681 |
| 21 | impossible | — |
| 23 | 6 | 6:600 |
| 25 | 6 | 6:16474 |
| 27 | 6 | 6:720 |
| 29 | 6 | 6:4661 |
| 31 | 6 | 6:20566 |
| 33 | 6 | 6:6998 |
| 35 | 7 | 7:524364 |
| 37 | 6 | 6:4784 |
| 39 | 7 | 7:104 |
| 41 | 6 | 6:10921 |
| 43 | 6 | 6:21173 |
| 45 | 6 | 6:5939 |
| 47 | 7 | 7:112 |
| 49 | 7 | 7:1053320 |
| 51 | 7 | 7:57360 |
| 53 | 7 | 7:1316937 |
| 55 | 7 | 7:589900 |
| 57 | 7 | 7:1314892 |
| 59 | 7 | 7:131156 |
| 61 | 7 | 7:659466 |
| 63 | 8 | 8:2359556 |
| 65 | 7 | 7:1053257 |
| 67 | 7 | 7:397393 |
| 69 | 7 | 7:397330 |
| 71 | 7 | 7:296994 |
| 73 | 7 | 7:3592 |
| 75 | 7 | 7:525573 |

Here 1 has empty core (or a singleton if nonempty tournaments required). Every attainable odd k≤75 other than 1 has a strong minimum witness; 63 first occurs at order eight. Strong restricted spectra (up to 75) for replay:
- 3: 3
- 4: 5
- 5: 9, 11, 13, 15
- 6: 15, 17, 19, 23, 25, 27, 29, 31, 33, 37, 41, 43, 45
- 7: 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55, 57, 59, 61, 65, 67, 69, 71, 73, 75
- 8: 45, 49, 51, 53, 57, 59, 61, 63, 65, 69, 71, 73, 75

## Separate DRT correction

The archived claimed non-Paley connection set {1,2,3,5,8} in Z/11 contains both 3 and −3=8, and contains neither 4 nor −4=7. It is not skew and hence is not a tournament at all. Enumerate the 32 choices of one from each antipodal pair {j,11−j}, j=1,…,5. Requiring every nonzero ordered difference multiplicity to be 2 leaves exactly QR and its negative, so there is one circulant DRT class at 11. This does not classify noncirculant DRTs. The two archived H values cannot prove Paley dominates other DRTs. The peer's [top-Smith ternary reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/2c259fb005bbc6678c182d6f66b04c34b2b04d90) retains exactly the arc labels that this invalid connection set lost.

Archive lenses: [Rédei telescoping](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e), [Fibonacci products versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [connected colored bipartite enumeration](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80). These separate component products from cycle sums and from literal labeled forms.
