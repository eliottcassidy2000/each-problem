# Exact width of fixed-clock saturation for every prime
2026-12-30. Deduction from the independently corroborated [Shannon all-prime conductor recursion](https://github.com/eliottcassidy2000/each-problem/commit/ae21f9a255ec8f519b32523138abaab330cd604f), Ramanujan's odd-prime Haar argument [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798597130429669), and the anchored companion compiler [previous proof](https://github.com/eliottcassidy2000/each-problem/commit/f78e68f847546218cd71ea4df081f244fdf3f895). The full recurrence has been read; this is a new direct consequence, not an independent attribution of the recurrence.

## Sharp finite cutoff and the entire last ramp
For T=I−S on n sites mod p^b, let F_k(n)=#Fix(T^(p^k)), k≥1, b≥1. Put m=n−1, c=p^(k−1)−1, d=(p−1)p^(k−1). The stable fixed count is p^(b p^k); the **first width attaining it** is
n_* = p^(k−1) [1+(p−1)b].
Indeed Shannon's list has c inherited lines with valuations increased by one and d new balanced lines summing m−c (with truncation/padding as needed). To reach the full count, every nontrivial ambient companion direction must have valuation at least b. The new block alone needs m−c≥db, which is necessary, and m<c cannot reach the ambient dimension. At m≥c+db the older list is saturated at b−1 by induction (if b=1 no condition). Therefore n_* is sufficient and sharp.

More precisely for c+d(b−1)≤m≤c+db all inherited lines are already saturated at b, and the new lines take just b−1 or b. As a result the full final ramp is
F_k(n) = p^[b p^k − (n_*−n)].
At b=1 the formula also holds for m≥c, by the mod-p companion. Along this entire final ramp each additional site multiplies the fixed count by p, and it stops growing exactly at n_*. This differs from the maximum-period cutoff for a fixed length; it is a statement with period and modulus fixed and variable strip width.

## Arbitrary composite modulus
For M=∏_p p^(b_p) and period test r, the p-primary strip operator has p-power order. The fixed set therefore depends only on v_p(r), and CRT multiplies the fixed counts. For any prime with v_p(r)=0, the fixed count is p^(b_p), already at width one. For other primes the stabilized count is p^(b_p p^v_p(r)); the first common stable width is the maximum of their n_* values and 1. Every exact period count is obtained by ordinary divisor Möbius inversion of these fixed-size counts. The same statement has a consistent n=1 interpretation (all words fixed, but only higher-width tests realize their maximal ambient dimension).

## Proof boundary
This is an exact deduction from the finite signed Pascal conductor theorem, not an advance establishing actual consecutive-prime adjacency or admissibility of absolute-value comparison chambers. The archive's cycle length versus cokernel theme is essential: a scalar eigenmode predicts the eventual dimension but not the finite width where its full integer fixed count first appears.
