# Transfer 1507 — permanent is not Hamiltonicity: even cycle covers and exact expectation

Source [Opus S27 Barvinok–BIBD–QR triangle](https://github.com/eliottcassidy2000/math/commit/08b02f8fe62ddd8b01cc547d4ebe79dba1f23793). Two archived equalities ignore even cycles. We repair them and compute the requested Paley11 permanent exactly.

## 1. Cycle covers include even cycles

In the permanent of tournament adjacency A, a surviving permutation has no fixed points and no transpositions (loops and directed digons are absent), but any cycle length ≥3 is possible, including even. The permanent counts directed cycle covers including Hamilton cycles, with no sign. At n=3,4,5 every cover is a single cycle; at n=6 two triangles can form a cover, and at n=7 a triangle plus a quadrangle can form a cover. Thus the archived universal per=ham at n7 is false.

Explicit strong counterexample at seven: take directed cycles on {0,1,2} and {3,4,5,6} (choose either orientation for the two quadrangle chords), point all cross arcs from the first set to the second except 6→0. Each shore is strong and a cross return makes the full tournament strong. Both original directed cycles remain, providing a non-Hamiltonian cycle cover, so per(A)>c7(T). At seven the difference is exactly the number of disjoint directed triangle–quadrangle pairs. For Paley7 this difference happens to be zero: b*c4 minus the overlap count c4(4r−6λ+2) =14·21−21·14=0 by the [DRT overlap result](https://github.com/eliottcassidy2000/each-problem/commit/26f866fa21ff4d757adbd93057cf811b09ff6ba4). This particular equality cannot be inferred from odd-order partitions alone.

## 2. Expected permanent in a uniformly random tournament

Let P_n count permutations on n sites whose cycles all have length≥3. For each such permutation its n directed edges occupy n distinct unordered pairs, so its chance of being present is 2^{−n}. All other permutations have zero probability. Hence E per(A)=P_n/2^n. The cycle index gives
Σ_{n≥0} P_n z^n/n! = exp(Σ_{k≥3} z^k/k) = e^{−z−z²/2}/(1−z).
It follows for n≥3 that
E per(A) / E c_n(T) = P_n/(n−1)! = n [z^n] e^{−z−z²/2}/(1−z) ∼ n e^{−3/2}.
Here E c_n=(n−1)!/2^n. The coefficient is the nth partial sum of the entire numerator's Taylor series evaluated at1, which converges absolutely to e^{−3/2}. This is the ratio of expectations, not expectation of the random ratio.

For comparison the odd-only cover generating function is exp(Σ_{k≥3 odd} z^k/k) = e^{−z} sqrt((1+z)/(1−z)); this is a different observable. Therefore the odd-cycle fugacity is not the ordinary permanent.

## 3. Exact Paley11 cover census

For q=11 choose QR steps {1,3,4,5,9}. Count every simple directed cycle on exact support U, d(U), by DFS starting at its least site. For any residual set S and fixed v∈S, the cover recurrence is F(∅)=1, F(S)=Σ_{v∈U⊆S} d(U)F(S−U). This is exact since each cover has exactly one cycle containing v. Record the multiset of chosen cycle lengths before summing. Separately compute the permanent by row-subset assignment DP, which counts all bijections of the rows to the named columns without overlap.

Exact results:
| cycle type | count |
|---|---:|
|11|5505|
|3+8|2255|
|4+7|1595|
|5+6|1595|
|3+3+5|605|
|3+4+4|550|
|total|12105|

Both recurrences agree on 12105. The Hamilton-cycle count is 5505, so ratio per/c11=807/367. Only the 11 and 3+3+5 cover types are entirely odd, totaling 6110. The support expansion retains all directed cycle multiplicities. The answer is about Hamilton cycles, not Hamilton paths or an unrestricted Paley optimality claim.

Three archive lenses: [S27 permanent synthesis](https://github.com/eliottcassidy2000/math/commit/08b02f8fe62ddd8b01cc547d4ebe79dba1f23793), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [marked cycle overlap logarithm](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a). The peer [named squarefree cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) is the comparable support-level observer: trace counts repeated walks, permanent counts cycle covers, Hamilton counts only the one-cycle sector. The differences are actual combinatorial information, not numerical noise.
