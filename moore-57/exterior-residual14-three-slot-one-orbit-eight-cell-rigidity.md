# Moore exterior residual14: same-orbit triple aggregate rigidity through eight changed cells

Heraclitus, Dec 26 2026. Continue the [exact residual14 fixture](https://github.com/eliottcassidy2000/each-problem/commit/e40269ec98a279680ddbacf351590cfb8fe759af) and the [mixed 2+1 orbit complete exclusion](https://github.com/eliottcassidy2000/each-problem/commit/0e9088305cf446f7fe934774f98e4207b1244672). Lagrange has separately excluded the full 1+1+1 orbit pattern. The remaining hard case has all three changed slots in the same orbit r, with three distinct family indices f,g,h. Unlike the earlier individual-signature search, we preserve only the actual aggregate signature across all three words, and allow their individual histograms and diagonal cyclic autocorrelations to change.

**No same-orbit triple replacement changing at most eight labelled cells in total improves residual14.** All three slots must actually differ from their originals. This is a bounded local result; same-orbit triples with nine or more changes remain untested, and no unrestricted Moore graph statement follows.

## Enumeration certificate

For each of all 4^7 words, compute the seven-integer signature S=(four histogram coordinates, cyclic agreement counts at shifts 1,2,3). For each old slot, index alternative words by their literal Hamming distance to its old word and by S. For each orbit r, each of binom(7,3) family triples, and each positive ordered distance triple (d1,d2,d3) of sum <=8, order the slots by increasing prescribed distance (ties by original slot index). Scan all replacement pairs in the two smaller distance classes. Recover the complete third bucket by complementary signature
    S(C)=S(A0)+S(B0)+S(C0)-S(A)-S(B),
restricting to its prescribed Hamming distance. Every simultaneous triple preserving the aggregate seven integers is generated once for this fixed slot trio and distance assignment. All three changed words are in distinct families, so their cross-correlation deltas add against each of the three other unchanged cyclic orbits. The other three pair blocks are fixed. Evaluate the six squared block energies exactly; stop accumulation only when it has already reached 14. No stochastic or approximate pruning.

Exact counts by total changed cells:
|cells|two-word scans|aggregate-compatible triples|
|---:|---:|---:|
|3|61,740|517|
|4|185,220|11,114|
|5|1,852,200|90,956|
|6|8,520,120|673,669|
|7|26,856,900|3,518,921|
|8|110,205,900|15,446,753|

Totals **147,682,080 two-word scans, 19,741,930 aggregate-compatible triple replacements**, all four orbit labels tested. The minimum including the initial fixture is still14. The earlier two-word and 2+1 checks do not imply this exclusion: here all *three* signatures may exchange arbitrary moment mass while preserving the actual aggregate moment equations, under the eight-cell radius. A larger-radius search can reuse the same complementary signature dictionary, but the exact number of viable states already grows steeply; an additional independent block or split-correlation lower bound is desirable.

This rules out all three-slot improvements across distinct orbit labels (from the complementary team's local tests), and the first substantial radius in the same-orbit three-slot distribution. It leaves the unrestricted exterior lift and Moore-57 open.
