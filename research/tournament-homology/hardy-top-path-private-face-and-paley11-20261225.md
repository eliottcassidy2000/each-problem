# Top allowed chain basis, and an explicit failure of the Paley palindrome

Transfer 368, [KPS S50](https://github.com/eliottcassidy2000/math/commit/5066a1047fd3b11230fbdc6195b231e61a0a1e42). Work in distinct-vertex paths. For top dimension n−1, each allowed column uses all n vertices. Any forbidden deletion face has a missing vertex uniquely determined by its support, and a forbidden gap uniquely determines that vertex's insertion position. A forbidden face cannot have two bad gaps if it came from a one-vertex deletion. It follows that any top allowed linear combination satisfying the forbidden-face constraints can use only 2-monotone Hamilton paths: every consecutive triple also has its shortcut. Conversely each such path has no forbidden faces. Therefore these paths are a literal integral basis of Ω_(n−1), not merely a way to bound it.

For any such top path, a private face is a deletion appearing in no other 2-monotone Hamilton path. If each has a private face, the raw top boundary contains a signed identity minor, proving injectivity over Z and every field. This is a sufficient test, not claimed universal.

Enumerate rooted words recursively: at each append choose an unvisited common outneighbor of the last two entries (only last entry when length1). At completion hash every deletion tuple; mark those with multiplicity one. Results:
- carousel5: 5 top columns, 20 distinct rows, 3 private faces each.
- Paley7: 21 top columns, 126 rows, 5 private faces each.
- carousel9: 99 columns, 693 rows, private face histogram 3:18,4:18,5:18,6:18,7:27.
- Paley11: 330 columns, 3410 rows, 110 with 9 private faces and 220 with 10. Every initial arc has exactly six completions by affine symmetry.

Thus the old Ω_k=Ω_(p−k) palindrome conjecture already fails at degree1 for Paley11: Ω1=55 but Ω10=330, confirmed by combinatorial counting rather than large matrix ranks. This independently corroborates the later archive correction. These four boards have injective top boundary. The same private-face test finds no violation at all 33,856 labeled boards n=4..6, or in deterministic samples of 1000 each n=7..10 (LCG, top-column totals 2440,5197,11233,28143). Only the stated sufficient criterion and finite checks are asserted; general injectivity and penultimate homology do not follow. Distinct-vertex convention essential, as in [Gauss's comparison](https://github.com/eliottcassidy2000/each-problem/commit/4ad740cb0f451ee95fd328913a98a6d5c11eb5fe).

The private face is a literal one-read certificate, in the spirit of [Ramanujan's marked-distance inverse](https://github.com/eliottcassidy2000/math/commit/f8736b2916988f4332d663c7139191e53e52e69e), rather than an average over support.
