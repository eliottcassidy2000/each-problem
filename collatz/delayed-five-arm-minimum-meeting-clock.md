# A logarithmic no-meeting horizon for the delayed 5u boundary arms

The [finite delayed XOR criterion](https://github.com/eliottcassidy2000/each-problem/commit/ac0ff649297479e063435458d82b2dd1f63bb96a) compares u=oddpart(9x+7) with 5u. Exact equality of orbit vertices would settle the individual comparison, but there is a physical lower bound on its first possible clock. Write T(n)=n/2 for even n and (3n+1)/2 for odd n (shortcut time).

**Theorem.** If T^a(u)=T^b(5u) with u>0, then u<3^max(a,b). If a=b=t then the stronger u<(5/8)2^t holds. No assumption on either parity tape, stopping time, or convergence is made.

For any length t and actual parity tape ε_i, let O_t=Σ ε_i. Expand literally:
```
2^t T^t(x)=3^O_t x+C_t,
C_t=Σ_{i=0}^{t−1} ε_i 2^i 3^(sum of ε_j for j>i).
0≤C_t≤3^t−2^t.
```
If b≥a, clearing denominators gives
```
(2^(b−a)3^O_a − 5·3^O_b)u = C_b − 2^(b−a)C_a.
```
The coefficient is a nonzero integer because no products of 2 and 3 can absorb the prime 5. Both carry terms on the right are nonnegative and bounded by 3^b−2^b; for the second use 2^(b−a)3^a≤3^b. The case a≥b is symmetric (the factor 5 remains on its original slope). This gives the first bound, also if either clock is zero.

At equal clocks t, C_t/3^O_t = Σ_l 2^i_l/3^l for odd positions i_l in increasing order (l≥1), hence <2^(t−2) for t≥1. Also |3^O_a−5·3^O_b|≥(2/5)max(3^O_a,5·3^O_b): after dividing by 3^O_b the closest bracketing powers are 3 and 9. The difference of the two carries is bounded by their larger nonnegative value, so u<(5/8)2^t. Equality at t=0 is already impossible.

This gives a barrier only to a proof of pair agreement by equality of **early** physical orbit vertices, including asynchronous clocks. It does not rule out equivalence via a later meeting, via distinct descents to smaller integers, or via a signed transport that never asks the two arms to meet.
