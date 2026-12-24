# Weil transfer 229: exact product-bank charged workspace tradeoff

Archive index4874, Oct24 S46 [native packet decomposition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session46_native_packet_decomposition_20261024/SYNTHESIS.md). The archive's 28-source capacity-one examples establish real context dependence, including a 37-clock 18-source atom, charged six-slot repairs, and failure of six-slot moves on 197 fibers despite full integer lattice span. S46 gave a sufficient single-token partial-sum buffer. Here we optimize a different, precisely defined, universal workspace interface. All claims about supply are conditional; no new native options are manufactured.

## Sharp exact-digit product bank

Let G=∏ C_(p^{a_i}) with total digit count M=Σ a_i. A b-bank workspace (1≤b≤M) consists of b disjoint banks of labelled physical slots, one selected in every bank. Require the sum of selected charge labels to identify G bijectively (every charge has exactly one legal workspace state). This makes restoration of the initial buffer charge equivalent to restoration of its actual selected slots. Assume all roles, resources and owner pins are jointly authenticated and compatible with both original target choices, as in S46 §6. An update replaces at most one selected slot in each bank, hence at most 2b slots.

Write M=bq+r with 0≤r<b. The exact minimum number of physical workspace slots in this interface is
```
B_b=(b−r)p^q+r p^(q+1).
```
For any balanced equal-charge atom, pair its positive and negative slots arbitrarily, and put d_j=g_j^+−g_j^- (choose the sign to match the actual original update). Let s_j=Σ_{i≤j}d_i. Starting buffer charge h, after the j-th original pair use the unique buffer state of charge h−s_j. Jointly updating that pair and the affected banks preserves the exact original margin and charge, changes at most 2+2b slots, and restores every workspace slot at the end because s_final=0. Each update is an actual simultaneous event in the declared interface; intermediate moves are not assumed legal individually. The bound on event size is sharp for universal direct updates at arbitrary initial phases: select two states differing in every bank, and let a nonzero original pair debt equal the negative difference of their charges. It can be followed by a reverse debt on different owners, making a two-pair primitive abstract atom. The first direct update must change every bank, using 2+2b slots. This does not rule out smaller events with a different schedule or non-bijective workspace.

Proof of optimal B_b. By bijectivity the product of bank sizes equals |G|=p^M, so their sizes are p^{m_j} with positive m_j (discard trivial one-slot banks). If m_i≥m_j+2, shifting one exponent unit from i to j reduces the sum, since p^{m_i}+p^{m_j}−p^{m_i−1}−p^{m_j+1}=(p−1)(p^{m_i−1}−p^{m_j})>0. Thus balanced exponents are optimal. To realize them, represent every cyclic coordinate by its ordinary base-p digits modulo p^{a_i}; partition all M named digit positions into b blocks with the desired sizes. Each bank contains exactly one slot per block word, labelled by that word's contribution to G. Summing those contributions is bijective, including for several blocks formed from one cyclic factor. This uses digit sets, not a false splitting of a cyclic p-power group into smaller groups. The common digit cover is a literal set factorization before any update.

## Actual charge group from S45/S46

For C2^4×C128, M=11. The exact workspace/event tradeoff within this interface is

| b | slots | max direct event |
|---:|---:|---:|
|1|2048|4|
|2|96|6|
|3|40|8|
|4|28|10|
|5|24|12|
|6|22|14|
|7–11|22|16–24|

Because 22 is the minimum digit-factorized inventory, b≥7 is dominated by b=6. For example 28 is also the number of source options in the archived atlas, but this equality alone is useless: the archive's *specific* 28 labels and their pins are not certified to be four independent digit banks, and their known 4-slot invariant persists. An authenticated native supply theorem would need to realize every required labelled alternative while avoiding the fixed remainder. The arithmetic tradeoff does not claim that.

## Necessary budget for any fixed atom

For a primitive balanced atom of s pairs, any pairing yields a minimal zero-sum sequence. Its s cyclic partial sums s_0,…,s_(s−1) are pairwise distinct: a repeated partial sum would give a proper consecutive zero-sum sublist, contradicting primitivity. Thus a single circulating selected buffer needs at least s different charge labels *regardless of pairing and ordering*. The archived h−s_j construction achieves s in an unrestricted label supply, so the single-token cost for a prescribed atom is exactly s. More generally any k-selected workspace with B physical binary slots needs at least s distinct occupancy states, hence binom(B,k)≥s. Charge collisions or pins can make that necessary bound insufficient. This separates universal group coverage (above) from adaptive supply for one known atom.

## Exact replay and structural ledger

For the exact binary group, encode four order-two bits and seven cyclic bits; enumerate each of 2048 charges in every b=1,…,11 partition. Check lossless unique round trip and all updates by each of 11 binary generators or the all-ones increment. 292,864 checks passed, integer operations only. The all-zero/all-max transition changes every bank, verifying worst direct event width in each partition. The all-p proof uses sum factorization and exchange of exponent units, not this finite replay.

Three specific archived roots: [37-clock primitive circuit and failed second application of a 3-cycle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session46_native_packet_decomposition_20261024/SYNTHESIS.md#3-a-real-s2s3-connection-with-its-exact-obstruction); [complete integer lattice yet 197 disconnected native fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session46_native_packet_decomposition_20261024/SYNTHESIS.md#5-why-full-integer-cancellation-still-need-not-make-a-route); [S44 exact named Jacobsthal continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session44_guarded_native_moves_20261023/SYNTHESIS.md#7-what-really-lies-behind-715815-and-the-ternary-fractions). A common idea is the injective phase address and its actual legality, not just an additive span. Eliott's [norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) separates one invariant chain from its coinvariant label. Poincaré's [integral prime-power pullback](https://github.com/eliottcassidy2000/each-problem/commit/6a9299b5f9abc649dd2ea88acbd2403b711243d5) keeps a shared nilpotent seam; our digit banks are a set-level bijection, NOT a ring decomposition, and cyclic carries explicitly connect their blocks. No assertion about actual d>1 tournament existence, unrestricted wiring, or a universal native constant-width compiler.
