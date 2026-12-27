# Transfer 1912 — staircase growth has a superexponential asymptotic, not a finite constant-coefficient recurrence

Source: [Monad S577](https://github.com/eliottcassidy2000/math/commit/e36530a7fe8c3a3a460ee51649861860682e03bd), INV-190 all-zero interleaved staircase k=7,8 and failure of low-order recurrence. Relabel the board in its underlying transitive order A_1,...,A_k,B_1,...,B_k, reversing exactly the k matched edges B_i→A_i. This is the archived staircase. Let H_k denote its Hamilton-path count.

**Theorem.** As k→∞,
```
log H_k = 2k log k − 2k log log k + O(k).
```
In particular H_k satisfies no eventually valid finite-order linear recurrence with constant coefficients. This is a concrete extension of the archive's order-two/three refutations; no claim rules out polynomial-coefficient recurrences.

Proof of upper bound. Each path uses some j matched backward arcs (each at most once). Their ordered list has (k)_j possibilities. They split the path into j+1 increasing runs. All 2j endpoints are prescribed by the ordered list and cannot appear elsewhere. Each of the 2(k−j) unmarked vertices can belong to one of the j+1 runs; within a run their order is fixed. Some choices are prohibited by endpoint inequalities or other flipped edges, so
```
H_k ≤ Σ_(j=0)^k (k)_j (j+1)^(2k−2j).
```
Use (k)_j≤k^j and take the largest summand times k+1. For j<k^(3/4), log of the summand is ≤(3/2)k log k+o(k log k), negligible at the claimed scale. For j≥k^(3/4), the log is
```
2k log(j+1) − j[2log(j+1)−log k]
 ≤ 2k log(j+1) − (j/2) log k.
```
Maximizing the last concave function of real j≥0 gives j+1=4k/log k (for large k). Its value is 2k log k−2k log log k+O(k). This proves the upper estimate.

For the lower bound put r=floor(k/(4log k)) and choose 2r backward arcs, the r smallest labels and r largest labels. Use them in order with all low labels first, high labels last, each group in a fixed order. In the first r increasing runs (initial run plus the r−1 low-low interior runs), assign each of the unmarked middle A vertices independently to any of these r runs. They come after the previous A-low endpoint, if present, and before the terminating B-low endpoint. In the last r increasing runs (r−1 high-high interior plus final run), assign each middle B vertex independently to any of these r runs. They come after the A-high start and before a B-high endpoint, if present. Keep the low-to-high transition run empty except for its two endpoints. In any run only one kind of free vertex occurs, so no unused matched pair is traversed in the forbidden forward direction. The selected backwards arcs and all forward edges are valid; each run is sorted. Every assignment gives a distinct Hamilton path, hence H_k≥r^(2(k−2r)). Its logarithm gives the required lower estimate. For k small the asymptotic is not needed; the paths using all k backwards arcs already give H_k≥k!, which alone precludes every finite constant-coefficient recurrence. Indeed for any such recurrence, repeated application bounds the absolute sequence by O(C^k) for fixed C, contradicting factorial growth.

This sits outside the peer's small-edit regime (fixed k or k=o(n/log n) backwards arcs); here there are n/2 reversed pairs and the optimal counting scale pays a log-log loss relative to the unrestricted factorial scale. The board is strong for k≥2 (a directed Hamilton cycle alternating B_i,A_i through distinct labels exists). Hence this is also an explicit strong sparse-edit family with H^(1/(2k)) of order k/log k, not a construction covering all nearby counts. The proof uses actual matches, not the small-k Markov-number coincidence.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8bff16bd0301502e62896bb642cf30043fd9c09c — opus-2026-03-20-S92q: NEWTON'S IDENTITY OVERNIGHT — forbidden 7=p_3 and 21=p_5 of tribonacci, p_5=p_3*p_2=7*3=21 ONLY for k=3, e_3=+1 gives 7=1+3+3 (identity+virtual_2cycle+real_3cycle), Fibonacci p_4=7 but 21 NOT a Lucas number (tribonacci-specific)
- https://github.com/eliottcassidy2000/math/commit/8db9846f58a19dbe9734abe736fe211d9ed9d7f0 — opus-2026-03-23-S247: apex closed form + formula chain + product spec
- https://github.com/eliottcassidy2000/math/commit/32268c5ce0255e8c5508b966e1b68ababf250993 — oracle-2026-06-01-S522: tournaments-as-polygons LRC<->twin-Goldbach root-of-unity bridge (HYP-1995)
