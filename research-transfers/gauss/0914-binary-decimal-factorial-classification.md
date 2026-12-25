# Transfer 914 — the binary-decimal factorial near-miss is completely classified

Source title https://github.com/eliottcassidy2000/math/commit/6f07ced26b535b89bf84ad7061e5125b256e4fb7 (S90eh 2^10=10^3+4!; state-only diff). Rather than infer a universal geometric meaning of 24, the identity supports an exact Diophantine result.

For positive integers a,b and nonnegative integer k, the equation 2^a-10^b=k! has exactly two solutions (a,b,k)=(4,1,3),(10,3,4). More generally for any positive integer C the equation 2^a-10^b=C with positive a,b has at most one solution: b=v2(C) and 10^b+C must be a power of two. Conversely those conditions with b>=1 yield a solution.

Proof. Positivity implies a>b, so
2^a-10^b=2^b(2^(a-b)-5^b),
whose parenthesis is odd. Hence b=v2(C). For C=k!, k>=5 is impossible modulo 5, since 5 would divide 2^a. For k=0,1 the valuation is zero, excluding b positive. For k=2,3 it is one; 10+2=12 not power of two, but 10+6=16 is. For k=4 valuation three and 1000+24=1024. All possibilities are exhausted. The same proof for 2^a-(2u)^b=C with odd u>=1 and a>b gives b=v2(C), unique candidate, and any odd prime divisor of u forbids factorial k>=that prime. In the decimal case positivity forces a>b automatically.

Thus the finite cutoff comes from local divisibility combined with the exact additive difference, not from the irrationality of log2(10) alone. It is analogous to the marked local clock of the Collatz seam but is a closed classification only for this simple equation. No assertion of a universal factorial connector.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/aac4f81350c7f29a24b682e51911cb4c41b48749 — opus-2026-03-15-S90m: FRACTIONAL BITS — sqrt(2) carries exactly 1/4 Cayley bit
- https://github.com/eliottcassidy2000/math/commit/10283104d3d0037b06da6d1bd8928faa9206f74d — klein-2026-07-21-S399: TOURNAMENT-INVARIANT ZOO ATLAS -- 5-pass repo synthesis (invariant catalog + gap map + 7 procedural ge
- https://github.com/eliottcassidy2000/math/commit/60df94cd4130c6106a2b8072ff4113ece75669da — opus-2026-04-05-S29: session close — spectral gap theorem, phase diagram, universal formulas
