# Fano chirality under adaptive line marks, one erasure and one wrong read

Inputs: [Hardy's four Fano marked orbits](https://github.com/eliottcassidy2000/each-problem/commit/479d4e75f5e16d5fc696698375267a3200173905), [Hadamard's fixed-mark coding classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798691396560729), and [Shannon's Hamming repair code](https://github.com/eliottcassidy2000/each-problem/commit/5c027c08b7a5216af0bc704cd112a4f8da60c213). These concern known unmarked class and fixed named line orientations in Hardy's convention. A query reads the sign of a named line; no repeated measurements of a line are allowed.

For H=189 the two eight-word chiral classes are S={8,22,112,110,37,67,59,93} and S xor 127. Directly S xor 8 is the linear simplex code D={0,30,45,51,75,85,102,120}; the seven nonzero elements have weight four. Opposite-class difference supports are the all-seven set plus exactly the seven concurrent-line pencils, with masks 7,25,42,52,76,82,97. Thus for read set A, cross-orbit distance is min over pencils P of |A intersect P|. An exact or noisy read distinguishes the two classes iff the punctured cross-class distance exceeds the sum of the two error radii.

The optimal worst-case numbers of distinct line reads are:
| budget | fixed preselected marks | adaptive marks |
|---|---:|---:|
| clean |3|3|
| one erasure |6|5|
| one incorrect sign |7|7|

Two incorrect signs, or a combined one erasure and one error, cannot be corrected even from seven reads: opposite-class distance is three.

### Clean and erasure proofs
Three concurrent lines detect chirality by their parity (the pairwise difference restriction is odd). No two reads can do so, since every pair of lines can be disjoint from at least one pencil, allowing an opposite-class word with identical observed values. To tolerate any one erasure in a fixed bank, every pencil must meet that bank at least twice. Removing any two lines removes two members of their common pencil, so at least six reads are necessary; six suffice.

Adaptively read any pencil. If no erasure, stop. If one of its three lines is erased, use a different pencil containing a known line but avoiding the erased one; read its two remaining lines. This needs at most five total queries. Four cannot suffice: after two honest reads, examine the next query. If it is their pencil completion, erase it; no distinct fourth line completes that pencil. If it is not, give its honest value and erase the fourth. In either case the three surviving lines do not form a pencil. Any nonpencil triple has a disjoint pencil, so the opposite orbit contains a completion with identical observations, making the transcript undecidable. This adversary also covers strategies that stop earlier.

### One wrong sign proof
Seven fixed marks distinguish because opposite-class distance is three. With any five read positions, some pencil meets them once (the pencil through the two omitted lines), hence an honest transcript is compatible with an opposite-class word with one error. Answer the first five adaptive queries honestly using any fixed S word. If the sixth query is j and the last unqueried line is k, choose the opposite word obtained by toggling the pencil through j,k. Its third line was among the five previous queries. Answer the sixth query with the opposite word's sign: then the original word incurs one error (at j), and the opposite word incurs one error (at the earlier pencil line). The strategy cannot decide after six queries. Thus seven is optimal even adaptively.

### Large class H=171
The remaining 112 masks split by total sign parity, 56 each. Clean fixed marks require all seven, as Hadamard showed. Clean adaptive marks do too: a decision tree of depth at most six partitions the full cube into subcubes of positive dimension. A monochromatic-class leaf on the large orbit must have every opposite-parity completion in the 16-word small-class union. Such a leaf has at least as many small-class as large-class words (parity balances in every positive-dimensional cube). Summing disjoint leaves makes it impossible to cover all 112 large words using only 16 small ones. There are opposite-large-class words differing in a single bit, so even one error or erasure makes worst-case chirality impossible. This differs from uniquely *repairing* into the H189 Hamming code: a repair may be determined while chirality of the original large class remains undecidable.

## Independent replay
Enumerate all nonempty read subsets and compute cross-class minimum distance. For read counts k=1..7 the numbers of sets by distance are:
```
k=1: d0=7; k=2: d0=21; k=3: d0=28,d1=7;
k=4: d0=7,d1=28; k=5: d1=21; k=6:d2=7; k=7:d3=1.
```
A minimax recursion over (queried mask, observed ones, erasure mask or allowed error count) computes optimum by taking min over unqueried lines and max over admissible outcomes. Candidate words are those within the allowed error budget on nonerased coordinates. Stop when candidates belong to at most one chirality. Exact memo state counts: 379 clean small-class states (value3), 1,947 one-error states (value7), 1,954 one-erasure states (value5), 1,954 clean large-class states (value7). The arguments above are independent of this replay.

## Archive connections
- [S452 signed root-star](https://github.com/eliottcassidy2000/each-problem/commit/48ae70140c284bcb54a27d2b256c20cb81447158) also has a distance-sensitive named cut register.
- [Boundary two-grid wall](https://github.com/eliottcassidy2000/each-problem/commit/8c9718254f19c9ed9b798ffcf921dc4bc775180f) distinguishes exact mark placement from number of marks.
- [Archive finite Fourier-to-Omega](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) and [flip-rank covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguish fixed observation from recoverability under ambiguity.

Purely finite marked-code theorem; not a Chan-Pak or Fermat-prime theorem.
