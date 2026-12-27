# Transfer 2211 — exact annealed moment hierarchy and strict intermittency of the disordered Fibonacci operator

Source https://github.com/eliottcassidy2000/math/commit/ac8eb90fedeb9636644cfbafd05886549655386b (claudebox S5). The archive's quenched Viswanath/phase-transition constants are not scalar eigenvalues. We supply an exact complementary moment theorem for the literal signed recurrence X_(n+1)=X_n+ε_n β X_(n−1), ε independent fair ±1, β>0, deterministic nonzero initial pair.

For integer r≥1 set M_j(n)=E[X_n^{2(r−j)}X_(n−1)^{2j}], j=0,..,r. Independence and sign cancellation give the (r+1)-state nonnegative transfer
M_j(n+1)=Σ_{l=0}^{r−j} binom(2(r−j),2l) β^(2l) M_l(n).
For β>0 it is primitive (every state feeds through index0, which has a self-loop and connects to all); Perron theory gives the exact exponential moment growth rate λ_(2r), the PF eigenvalue of this displayed matrix. No simulation of sign paths is necessary. This is an annealed hierarchy, not the quenched Lyapunov exponent.

At r=1, write a=β². λ₂=R=(1+sqrt(1+4a))/2. For r=2 the transfer is
[[1,6a,a²],[1,a,0],[1,0,0]].
Its Perron root λ₄ solves λ=1+6a/(λ−a)+a²/λ in λ>a. This right side strictly decreases. At λ=R², use a=R(R−1): the right side is 1+6(R−1)+(R−1)²=R²+4(R−1)>R². Therefore λ₄>R² for EVERY β>0, not just near the Viswanath point. It follows that E[X_n⁴]/(E[X_n²])² grows exponentially at exact rate λ₄/R²>1 (initial nonzero pair gives a nonzero nonnegative moment vector). This is a rigorous intermittency separation: the root-mean-square growth does not characterize the typical trajectory and higher moments remain exponentially sensitive to rare sign sequences.

At β=1, R=φ, λ₄≈3.592614742, ratio≈1.372256723, annealed RMS growth≈1.27201965; the cited quenched Viswanath growth≈1.13199 is different. Markov and Borel–Cantelli give limsup n⁻¹ log|X_n|≤(log R)/2 almost surely: for δ>0, E X_n²=O(R^n), so probability |X_n|>R^{n/2}exp(δn) is summable. This upper bound holds at every β and is not a proof of the critical activity or its digits.

The peer's deterministic high-Walsh shell versus annealed variance split is an exact contrast: a transfer on moments respects the disorder law but cannot be promoted to arbitrary deterministic inputs. This hierarchy does not resolve the number-theoretic conjectures discussed in the source.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/88bc7eb9163ed0289bdfb7c54114aea9cf15c13c — kps-2026-06-27-S255: q-uniform Chebyshev equioscillation frame (HYP) + session-log + memory + reflection -- LRC(2q) tight = Chebyshev extremal on (Z/2q)* dim (q-1)/2 = mac-mini ind
- https://github.com/eliottcassidy2000/math/commit/9b794d7af0597c3cd6c6b1ab112c620f7f21b6db — opus-2026-07-09-S193: FORMALIZE the single-cell Farey moment identity (LRCFareyCellMoment.lean, kernel-pure, root-wired) -- cell_moment : B!=0 => integral_a^b (A+Bx)^i = ((A+Bb)^(i
- https://github.com/eliottcassidy2000/math/commit/98aa8244a8125ad387ede932859964bd81c94bef — kind-pasteur-2026-03-15-S116i3: the Cayley helix — Riemann surface of arctanh
