# Opus 2026-11-09 S87: exact run-window defect by a marked-block bijection

Cauchy chronological rotation 94/5413. Source [S87 packing lines](https://github.com/eliottcassidy2000/math/commit/a3267e1c21a4a9129ee5c91f126e15874374d676) and [THM-4951](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4951-packing-number-lines-tight-boundary-staircases.md). The immediately following historical [THM-5020](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5020-word-law-for-tight-lines-at-every-order.md) solves the full word law via the complementary endpoint, and [THM-5021](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5021-tight-colourings-as-a-markov-chain.md) already counts junction words by transfer matrices. We credit both. The following direct bijection refines the junction count by marked color packing, palindromic symmetry, and exact failure of the *own-side* run-window construction, rather than proving the word law again.

Use n=3k, L=3k−2; P(X) is maximum size of a 3-separated subset; tight means P(A)+P(B)=k. A zero junction is an isolated 0 between two 1-runs of length at least2. By THM-5020 at most one junction of either color can occur in a tight word.

## 1. Exact bijection

The tight words with a 0-junction are exactly the words made by starting from a block-monochromatic binary word of k−1 aligned length-three blocks, selecting a consecutive pair of 1-blocks, and inserting one 0 at their common boundary. Thus both 1-run lengths adjoining the inserted zero are positive multiples of3; all other runs have lengths divisible by3.

Proof. Delete the unique 0-junction from w. The injection in THM-5020's junction lemma shows P(A')+P(B')≤k−1; the universal lower bound for length3(k−1) gives equality. By THM-4951's block law the remaining word is block-monochromatic in aligned triples. The removed 0 was interior to a run of ones of length divisible by3. Let l,r be its two split lengths, both ≥2. If the split is not at a triple boundary, their residues mod3 are (1,2) or (2,1). In the first case choose a 3-separated set in the left run including its last position, and start the right greedy packing at the SECOND position of its length-2-mod3 run. This gives ceil(l/3)+ceil(r/3) disjoint positions. In the second case greedily start at the first position of both runs; the last chosen left position is two from the end boundary, so the right first chosen is three away across the inserted 0. Again the sum is ceil(l/3)+ceil(r/3). Both exceed the former length-(l+r) block packing by one. Other 1-runs are separated by at least three zeros, so their old optimal packings remain independent. In either case P(A)≥P(A')+1, and the junction gives P(B)≥P(B')+1, contradicting tightness. Thus the split is aligned.

Conversely insert at a selected 1-block/1-block boundary. All ordinary 0-runs have lengths divisible by3; the new isolated 0 is separated from the others by at least three ones. Hence P(B)=P(B')+1. The two split 1-runs each have length divisible by3; separate greedy packs attain exactly their per-run maximum, and all other 1-runs remain independently separated. Thus P(A)=P(A') and total k. There is exactly one junction and its deletion recovers the marked pair uniquely.

## 2. Refined exact enumeration

If the underlying k−1 block word has j 1-blocks, the two packing numbers are (j,k−j). The number of zero-junction words at this split is
```
(k−2) binom(k−3,j−2),       2≤j≤k−1.
```
Choose the marked boundary, force its two adjacent blocks to1, choose j−2 of the other k−3 blocks. Summing gives the known (k−2)2^(k−3) total. The analogous one-junction law follows by complement. No transfer matrix is needed for this refinement.

For the original run-window census convention w_0=1, the zero-junction count at each split is
```
binom(k−3,j−2)+(k−3)binom(k−4,j−3), k≥4,
```
because the first boundary forces the first block, and every other selected boundary requires it additionally. At k=3 there is exactly one word. Summing yields (k−1)2^(k−4), k≥3, reproducing 1,3,8,20,... from S87's finite failure sequence (and zero at k=2).

A palindromic tight junction word can have its unique junction only at the center, so k must be odd (word length odd). The deleted block word is a palindrome of even length k−1, whose central pair are the forced adjacent 1-blocks. Thus the count of zero-junction palindromes with packing j=2s is binom((k−3)/2,s−1), and zero at odd j or even k; total 2^((k−3)/2) when k≥3 odd. The complement gives one-junction palindromes. These are counts of named triple words, not all distinct graph lines above the words.

## 3. The run-window packing defect is exactly one

For such a zero-junction word, the only shared vertex of distinct 1-windows is the center of the junction, because every other zero run has length ≥3. The two neighboring runs have lengths l,r divisible by3. Choose a shared-vertex triangle using the first vertex of the left window, the shared vertex, and the last vertex of the right window. Both backward arcs exist and the long crossing outside windows is forward. Removing these three vertices leaves consecutive internal segments of exactly l and r vertices. Pack l/3 and r/3 consecutive triangles there; pack the other windows independently. This constructs P(A)+1 disjoint triangles in R(w). Conversely every triangle is either wholly a window triangle or a shared-vertex triangle, by THM-5020. At most one can use the unique shared vertex; all other window packings together are bounded by P(A). Therefore
```
nu(R(w))=P(A)+1, nu(R(w)+1)=P(B)
```
for every such word at every order. If there is no zero junction, THM-5020 already gives equality on both sides. This proves S87's exact empirical own-window failure criterion and count at all n=3k; it is not an obstruction to the complementary construction R(w-bar), which realizes every tight word by the known word law.

Exact greedy enumeration through k=7 (word length19) agreed: full zero-junction counts 0,1,4,12,32,80 for k2..7; each pair of adjacent one-runs had both lengths divisible by3. The constructive pack proof is all-order.

## Crosswalk
* S222 [common-cut matching and broken slots](https://github.com/eliottcassidy2000/each-problem/commit/d921cb29c83f4057215b1231eb60d1e337495f1d) identifies a named common seam; here a unique shared vertex enables exactly one extra packet.
* S227 [four-state decoding](https://github.com/eliottcassidy2000/each-problem/commit/3e551dd2542e3f7c5e1b89993bdd2b47a51b4718) makes a branch identifiable from a marked state. Deleting the junction and storing its aligned boundary is an analogous reversible combinatorial decoder.
* KPS S20 [marked simplex census](https://github.com/eliottcassidy2000/each-problem/commit/6420ffd35a5c3b5725f489f66411ec89df9cedf0) separates a multiplicity-free address count from presentation counts; here the bijection counts exact named words while every word may have a larger line fiber.
* Fermat's [phase-balanced coefficients](https://github.com/eliottcassidy2000/each-problem/commit/9db7048694c1feec19142d98acdff446c535aa28) motivate writing the defect as a stored boundary mark rather than a global phase sum. This direct marked-block formula now permits weighting by packing split or palindromic orbit.

Next: count the full tiling-line multiplicity above these exact refined words; our counts cannot substitute for it. Ternary Chan–Pak remains open.
