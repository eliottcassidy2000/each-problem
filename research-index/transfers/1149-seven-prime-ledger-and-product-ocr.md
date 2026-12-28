# Transfer 1149 — why 7 and 13 disappear, and infinitely many OCR denominator primes in an exact product ensemble

Pinned archive index885/raw886, Opus March22 S155 [source](https://github.com/eliottcassidy2000/math/commit/b1dda3c6395cc2e21897d607f4a66b5be471be05), tournament_primes_complete_s155.py/out. Its exhaustive OCR(7) value is correct, but a growing finite set does not prove infinitude. [Earlier OCR census](https://github.com/eliottcassidy2000/each-problem/commit/873b0a98791073b280a287a82f81c262b1974824) gives exact orders7–9 and a one-fiber prime provenance. [Previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/6bc01a1252a603334a168c28f1799af1d9568262) proves infinite distinct denominator primes for conditional H. Here explain the precise disappearance of 7 and 13 at order seven, and prove an actual infinitude theorem for an explicitly specified OCR ensemble. **The uniform all-tournament OCR(n) infinite-prime conjecture is still open here.**

## Arithmetic ledger at n=7
Use C_s for the number of boards realizing one named assignment of sorted scores s, F_s for their sum of H, and N_s=n!/∏ c_i! for the number of assignments. Put M=n(n−1)/2, μ=n!/2^(n−1), B=Var(E[H|s]), V=Var(H). Then
```
S=Σ_s U_s, U_s=N_s F_s²/C_s,
B=S/2^M−μ²,
OCR=B/V.
```
A pole of a single fiber is not a pole of B until the other terms are checked; even if B is integral at p, dividing by V can introduce a pole. For any odd p the exact local balance is v_p(OCR)=v_p(B)−v_p(V).

One inherent integrality rule: on the space of (board, Hamilton path) with fixed named score assignment, relabeling within score groups acts freely (a permutation fixing the ordered path fixes every label). Hence ∏c_i! divides F_s. More generally on all labeled boards weighted by H^r, r≥1, the orbit total n! H^r/|Aut T| is divisible by n! because Aut T acts freely on H paths. Thus the numerator of every raw positive moment is a multiple of n! before dividing by 2^M, and the variance is divisible by the odd part of n! in the localization Z[1/2]. None of this proves that conditionally projected second moments retain those prime factors; their fiber denominators intervene.

Exact marked score recursion [CF](https://github.com/eliottcassidy2000/each-problem/commit/f18d198d3ec2d7bcff07b3528b35fc8997f8ca89) over all 59 score multisets at n7 gives
```
B=45309624598992375473439/29338278362134151168,
V=206325/128=(3²·5²·7·131)/128.
```
For p=7 only 11 named counts C_s are divisible by 7; all with valuation exactly one. Their N_s each gain at least one 7, so no fiber has a pole. Reducing U_s modulo 49 after canceling integral factors gives:
```
s         C_s     U_s mod49
0134445     14       32
0224445     28       16
0233346     14       32
0233355     28       16
1124445     56        0
1133346     28       16
1133355     56       30
1222356     14       32
1222446     28       16
1222455     56        0
1233345    266       27
```
These contribute 21 mod49; the remaining 48 fibers contribute 7 mod49. Since 2^21=1 mod49 and μ²=0 mod49, B=28 mod49 exactly as a p-adic integer. Both B and V have valuation one, so the OCR quotient loses 7 (its residue mod7 is 3). This is a finite cancellation of score contributions followed by a variance cancellation, not a forbidden Hamilton residue or a modular conductor.

For p=13 no named count C_s is divisible by 13 at n7; B and V are units, so no denominator factor. In contrast p=131 does not divide any C_s either, but divides V once and B is a unit. It enters solely by division by the variance. The local three-prime ledger across n6..9 is:
```
n     7:(vB,vV,vOCR)   13:(vB,vV,vOCR)   131:(vB,vV,vOCR)
6     (-1,0,-1)       (0,1,-1)          (0,0,0)
7     (1,1,0)         (0,0,0)           (0,1,-1)
8     (-1,1,-2)       (-1,0,-1)         (0,1,-1)
9     (-2,2,-4)       (-2,0,-2)         (-1,0,-1)
```
Thus primes can leave and re-enter for different reasons. At n7 the new primes 17,41,43,53,89,109,139 each have one simple pole in the sum after grouping, while 131 follows the variance mechanism. For example the width-two Pell score s=1223445 has C=164=4·41, F=10692, N=1260; its U_s is the unique 41-pole and 41U_s≡13 mod41. For 17 the two pole summands have residues 11,11; for 43 the three are 7,7,34; for 109 the pair is 7,7. None of these summed residues vanishes. This identifies actual arithmetic channels, not isolated prime coincidences.

To reproduce, enumerate nondecreasing scores with total M and every prefix lower bound binom(length,2), use CF for C_s and F_s, compute N_s, and sum rational U_s; independently use the even-forest variance formula (or raw endpoint DP). This generates 22,59,167,490 rows at n6,7,8,9. Reduce every local fraction before modular inversion; no division by a p-multiple is used. The resulting OCR values agree exactly with the historical census and transfer1198.

## Infinite prime set for product OCR, proved
A specified natural ensemble removes the cross-fiber cancellation ambiguity without pretending to be the uniform full cube. Take an **ordered ordinal sum of k independent uniformly labeled five-site tournaments**, with the k named blocks fixed, every earlier block dominating every later block. Within this support, the complete score multiset recovers the separated shifted local score multisets (ranges differ by increments of 5), hence the conditional mean of H is the product of the single-block conditional means. Also H itself is the product of the independent blocks.

For one five-board, μ=15/2, E H²=1185/16, B/V=129/133. Let
```
a=E[(E[H|score])²]/μ²=183/140,
b=E[H²]/μ²=79/60.
```
Since 1<a<b, the OCR of the k-block ensemble is exactly
```
R_k=(a^k−1)/(b^k−1).
```
Indeed subtract μ^(2k) from the conditional squared moment and the raw squared moment, then divide. This is a genuine variance-explained fraction for the specified support and sampling law.

Assume the reduced denominators of R_k involve only finitely many primes. Both numerator and denominator sequences are rational series, and the Hadamard quotient theorem of [van der Poorten](https://www.numdam.org/article/GAU_1982-1983__10_1_A3_0.pdf#page=2) as in transfer1148 forces their quotient series to be rational. But for small z it equals
```
Σ_(j≥1) [ (a b^(−j) z)/(1−a b^(−j) z) − (b^(−j) z)/(1−b^(−j) z) ].
```
This series converges locally uniformly away from the displayed poles, since b>1. The two pole banks are disjoint because 1<a<b implies a≠b^m for any integer m, and each pole is simple with nonzero residue. Thus infinitely many poles contradict rationality. **Infinitely many distinct primes occur in the reduced OCR denominators of the ordinal-block ensemble.** This is not the full uniform space of all 5k-site tournaments; the distinction is necessary. It gives a clean theorem for a genuine conditioning-and-product operation with the same OCR statistic. The aggregate full-space problem remains unresolved because one cannot restrict the sampling support without changing both B and V.

## Archive crosswalk
- [Cauchy’s Pell width-two score projection](https://github.com/eliottcassidy2000/each-problem/commit/c1ca5bdd3c7f5c229ddb295ca6b014c64d190f9f) explains the 41-pole directly (other Pell primes may have multiple supporting fibers).
- [Ordinal-core Hamilton multiplication](https://github.com/eliottcassidy2000/each-problem/commit/3140efeeb27714f96dd8ed230d56c401d9635c01) distinguishes the actual graph product from a numerical product.
- [Fermi lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) suggests keeping the ensemble fixed before forming moments.
- [Peer's four-prime shared-clock modular synthesis](https://github.com/eliottcassidy2000/each-problem/commit/6340e53a2f16f9c54b301d5c00bae820ae08996e) retains a named fiber rather than confusing modular coverage with absolute counts; likewise the present restricted OCR is not a statement about the full cube.
