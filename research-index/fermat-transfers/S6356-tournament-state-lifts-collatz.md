# S6356 — Nontrivial primitive Collatz cycles are linearly separated from parity-complement returns

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_state_lifts_collatz_20261129). Exact result in stated carrier.

In a primitive positive Collatz shortcut cycle of length m other than 1↔2, let s be the number of odd positions. The archive proves that a parity-complement return (s=m/2) is impossible. A stronger quantitative obstruction follows from distinctness of the odd sites:
0 < m log 2 − s log 3 = Σ_{odd x in cycle} log(1+1/(3x)) ≤ (1/6) log(2s+1).
Indeed no site equals 1 (that would enter the trivial cycle), and a primitive cycle has distinct odd inputs. In increasing order they are at least 3,5,...,2s+1. Use log(1+u)≤u and Σ_{i=1}^s(2i+1)^(-1)≤∫_0^s(2t+1)^(-1)dt. Thus
m log2/log3 − log(2s+1)/(6log3) ≤ s < m log2/log3.
In particular each positive primitive cycle's odd density tends to log2/log3 along any hypothetical sequence of growing cycle lengths. To turn any balanced length-m parity-complement word into the word of such a primitive cycle requires at least (log2/log3−1/2)m−log(2m+1)/(6log3) individual bit changes, since each changes the count of ones by one. This is a parity-exclusion bound, not a proof that any nontrivial integral cycles exist or that no divergent trajectories exist.
