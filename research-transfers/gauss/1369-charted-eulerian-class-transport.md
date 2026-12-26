# Transfer 1369 — exact chart-to-Eulerian-class transport matrix

Source https://github.com/eliottcassidy2000/math/commit/929b74f9de3a555f8e68d55a787ededdd4244383. Here Eulerian means all degrees even, not Royle-even. The archive conflates the raw chord graph with the true cycle-space completion. With the unique prefix-parity path completion (Transfer 1363), every labeled Eulerian graph has exactly one strict chart mask.

Define A(C,E) to count chart masks whose tournament class is C and whose completed undirected Eulerian graph class is E. Its exact row margin is H(C)/|Aut C|, by free action on directed Hamilton paths. Its exact column margin is n!/|Aut E|, since every labeled Eulerian graph has exactly one inverse chord mask. Converse-merged row margins add the ordinary row sizes of both classes when distinct (so double H/a in the non-self-converse case, just H/a in the self-converse case). There is no uniform approximation H or 2H without stabilizer correction.

The actual class counts and transport support:
```json
[
 {
  "n": 3,
  "m": 1,
  "ordinary": 2,
  "merged": 2,
  "eulerian": 2,
  "joint": 2,
  "jointMerged": 2,
  "maxT": 1,
  "maxE": 1
 },
 {
  "n": 4,
  "m": 3,
  "ordinary": 4,
  "merged": 3,
  "eulerian": 3,
  "joint": 5,
  "jointMerged": 4,
  "maxT": 2,
  "maxE": 3
 },
 {
  "n": 5,
  "m": 6,
  "ordinary": 12,
  "merged": 10,
  "eulerian": 7,
  "joint": 31,
  "jointMerged": 28,
  "maxT": 5,
  "maxE": 7
 },
 {
  "n": 6,
  "m": 10,
  "ordinary": 56,
  "merged": 34,
  "eulerian": 16,
  "joint": 350,
  "jointMerged": 214,
  "maxT": 11,
  "maxE": 35
 },
 {
  "n": 7,
  "m": 15,
  "ordinary": 456,
  "merged": 272,
  "eulerian": 54,
  "joint": 9892,
  "jointMerged": 5762,
  "maxT": 36,
  "maxE": 327
 }
]
```
At n6 there are *16 Eulerian classes*, not 91; 350 nonzero ordinary transport cells or 214 merged cells. At n7, 54 Eulerian classes versus 456 ordinary tournament classes, and the largest column touches 327 ordinary tournament classes. Thus neither map determines the other in general. The count of completed labeled graphs is 2^m; the count of true unlabelled Eulerian graphs is independent of the chosen path. To replay, enumerate strict chart masks, complete each by XOR of its chord path intervals, canonicalize the completed undirected graph under adjacent transpositions by pair permuting with NO orientation xor. Canonicalize the tournament separately with orientation xor. Count distinct (ordinary or merged ID, Eulerian ID) and support sizes per row/column.

The asymptotic class count comparison reverses the source's general suggestion:
V_Eulerian(n) ~ 2^m/n!, V_tournament(n) ~ 2^M/n!, ratio V_tournament/V_Eulerian ~ 2^(n-1).
Proof: Burnside for Eulerian graphs uses 2^(q-r), q unordered pair orbit count, r invariant boundary rank from Transfer 1352 (k-1 if some odd vertex cycle, k otherwise). Identity gives 2^m. For permutation moving s names, rank difference (n-1)-r <=s, and pair orbit deficit >=s(n-s/2-1)/2. Thus its contribution relative to identity is <=2^(-s(n-s/2-1)/2+s). There are <=n^s such permutations. For 2<=s<=n/2 the sum is exponentially small by a geometric bound (s=2 already decays), and for >n/2 the quadratic loss dominates n^n. Same argument, or exact odd-partition expansion, for tournaments. The ordinary-vs-merged factor tends to two but is not needed for this ordinary count ratio. This is not an asymptotic statement about the bipartite transport graph's densest columns.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7a36d7931591438c73d8a84211765e919259e0fe — klein-2026-07-11-S262: session log + crux-shrink note (~4-runner handles 99.9%)
- https://github.com/eliottcassidy2000/math/commit/a4ad4118853a69066842edfe9fc0dcd8665b281e — kind-pasteur-2026-03-16-S116j8: triangulating the natural numbers — three lenses converge at 7
- https://github.com/eliottcassidy2000/math/commit/f79ab51147cb254f8573c5cacc458c3c1067dea1 — codex-2026-06-01-S546b: audit prime-power zero branch cores
The small-runner handle, triple numerology lens and prime-power zero-branch census all distinguish raw coordinates from actual equivalence classes. Parmenides' exact physical phase bank (https://github.com/eliottcassidy2000/each-problem/commit/5dedeeb29a261db2c713d5da407b05520cac50f7) similarly counts literal probes rather than the kernel alone. Here the exact margins and joint support are different registers.
