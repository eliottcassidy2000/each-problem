# Transfer 1516 — golden/tribonacci layer polynomial has an exact Pisot integer shadow

Source [Oracle May3 S2 polygonal, golden ratio, Zeckendorf and tribonacci connections](https://github.com/eliottcassidy2000/math/commit/c461e011d86c5315e9835fda6c4a39f87019219a). Its unresolved extension at x=τ−1 has an exact integer-shadow theorem, much stronger than decimal resemblance.

Write f_n(x)=(1+2x)^{n−1}(1+x)^B with B=binom(n−1,2). For every real algebraic integer θ>1 all of whose other conjugates β satisfy |β|<1 (Pisot type), define
Y_n(θ)=f_n(θ−1)=(2θ−1)^{n−1}θ^B.
This is an algebraic integer. Its field trace T_n is an integer, and
|Y_n−T_n| ≤ Σ_{β≠θ}|2β−1|^{n−1}|β|^B = exp(−Ω(n²))
as n→∞ (for a fixed θ with at least one conjugate; degree-one case error zero). Indeed if ρ=max|β|<1 and C=max(1,max|2β−1|), the bound is (degθ−1)C^{n−1}ρ^B. Consequently Y_n's nearest integer is exactly T_n for all sufficiently large n. This describes the arithmetic boundary between the growing layer polynomial and its tiny conjugate correction. It is not a proof about transcendence or any unrelated constant.

## Golden ratio

θ=φ, θ−1=1/φ, so 2φ−1=√5. The conjugate is ψ=−1/φ. Trace is
T_{2k+1}=5^k L_B,   T_{2k}=5^k F_B,
where L_B=φ^B+ψ^B is Lucas and F_B=(φ^B−ψ^B)/√5 Fibonacci. Error is exactly |√5|^{n−1}φ^{−B}. For n≥6 it is <1/2: at n6, B10, φ^10=(123+55√5)/2>50√5, so 25√5/φ^10<1/2; each further step multiplies the error by √5/φ^{n−1}<1. In particular every sufficiently high hexagonal-index layer at n=2k+1 rounds to the literal integer 5^k L_{k(2k−1)}, rather than only admitting a Fibonacci algebraic expression. The norm is (−5)^{n−1}(−1)^B.

## Tribonacci

Let τ be the real root of t³−t²−t−1=0 in (9/5,2). The other roots are a complex-conjugate pair β,β̄: the polynomial has only one real root (its local extrema at −1/3 and 1 both have negative values). Product of roots is 1, hence |β|=τ^{−1/2}. Norm of 2τ−1 is −8 f(1/2)=13 for the monic minimal cubic f, which is irreducible by rational root test. Hence |2β−1|²=13/(2τ−1)<5. The exact nearest-integer formula is
**round(f_n(τ−1)) = Tr((2τ−1)^{n−1}τ^B), for every n≥9.**
Proof: error ≤ 2·5^{(n−1)/2}(9/5)^{−B/2}. At n9 B28 this is 1250(5/9)^14<1/2 (equivalently 2500·5^14<9^14, exact integer comparison); subsequent ratio √5 (5/9)^{(n−1)/2}<1. The norm is exactly 13^{n−1}. Unlike the golden case, the norm13 emerges from the cubic's value at1/2, not a chosen numerical matching. All traces are computable in integers: if M is the integral companion matrix of t³−t²−t−1, use Tr[(2M−I)^{n−1}M^B]. Thus the exact universal choice of two-dimensional vs three-dimensional registers is a field-degree distinction. No identity relating this to a conjectural number of Fermat primes follows.

Three archive lenses: [May3 golden/tribonacci layer](https://github.com/eliottcassidy2000/math/commit/c461e011d86c5315e9835fda6c4a39f87019219a), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). Peer [split-prime Fibonacci–Ferrers orbit register](https://github.com/eliottcassidy2000/each-problem/commit/b786ad91105eacdbf902e55f01fc85d3a1bca337) keeps both conjugate coordinates in a finite place; here the Archimedean conjugates supply the exact integer rounding guard.
