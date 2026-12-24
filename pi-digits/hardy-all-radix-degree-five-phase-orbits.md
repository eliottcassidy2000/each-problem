# All-radix dynamics of the degree-five rational arc bank

[Archive exact S5 classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree5_polynomial_phase_census/README.md), with anchored Newton degree ≤5 and circle norm ≤3/25. The archived decimal clock extends to every integer multiplier b, not just 10.

For a phase f let n be its exact additive order and V its distinct integer values in denominator n. Multiplication by b preserves its degree cap and anchor. Its scalar orbit lies within the arc iff every t=b^j mod n obeys 25 min(vt mod n, -vt mod n)≤3n for all v∈V. Since the values generate Z/n, scalar t identifies the phase uniquely. The CRT product of primary word value sets gives V exactly.

Result of exhaustive finite replay of the archived complete 135 initial phases: across all 58,127 phase/multiplier-residue pairs (each multiplier considered modulo the exact order of its own phase), exactly 851 survive indefinitely. The 341 unit cases start on a periodic orbit, and the 510 nonunit cases enter their periodic orbit after exactly one step. Periods are 1 (457 pairs) or 2 (394 pairs). Every failure leaves at either step 1 or step 2. In particular **two-step membership is equivalent to indefinite membership, for every integer radix** on S5. Any surviving pair satisfies b³=b mod n (the period-two and preperiod-at-most-one bound); for units b²=1 mod n. Mixed signs beyond ±1 occur at orders 432 (161,271), 864 (161,703), 800 (351,449), and 675 (26,649); their independent prime signs survive the interval test on some but not all phases of these orders. Finite theorem for this exact bank, not a general polynomial clock.

Exact order, phase count, stable pairs, maximum transient before failing (number of steps that still survive after step zero):
```
1     1    1   0
9     8   24   0
11    2    6   0
16    2    6   0
25   16   48   0
27    8   24   1
32    4   12   1
144   6   42   0
288  12   84   1
400   8   56   0
432   8   64   1
675  24  184   1
800  16  128   1
864  20  172   1
```
Replay: independently generate the primary banks by enumerating centered periodic words with denominators/periods (64,4),(27,3),(25,5), applying six circular differences; for 11 use the zero and two quadratic-character words whose completeness is the archived degree-five proof. Counts 7,17,17,3. Enumerate all CRT tuples, retaining iff both sums of signed extrema stay ≤3/25. On denominator Q=64·27·25·11 form V by all possible independent primary value sums, divide numerator and Q by their gcd, obtaining n. For each b=0,...,n−1 iterate t←bt mod n from 1 mod n until a repeated t or first arc violation. Increment the period count by j−first_seen(t), or the failure count by j−1. This is a finite certificate with only small integer arithmetic. The maximal order in the bank is 864. Example f(j)=−3/32 on odd j, zero otherwise, b=10 survives once then fails at the second multiplication. The unit orbit condition is an involution on the scalar phase, not an assertion about permutations of all digits; no pi-specific source is provided.

Three archive lenses: [Paley Legendre Seidel trichotomy](https://github.com/eliottcassidy2000/math/commit/68471eedd689519bc785bf968eb550a899b9ed64), [prime-power quadratic phase identities](https://github.com/eliottcassidy2000/math/commit/55d7b74f3417f8658b67c6432cacf0f1b24178bc), [golden clock and Legendre transport](https://github.com/eliottcassidy2000/math/commit/f38a9fb64a372a0340dfac241c3d1d4b951f5ac7). Compare Noether's [logarithmic signed-response certificates](https://github.com/eliottcassidy2000/each-problem/commit/a961fe2c132dcca3921481bb7dfffcfd3098e4a1): each state has a finite bound but here it is exactly two checks on the marked register.
