# Transfer 1244 — Fractional Buffon clocks are dual, not universally self-dual

Source: https://github.com/eliottcassidy2000/math/commit/9a9cdc0d77515fc031b9f64d899375d018c8036b (Opus March22 S200), a-parameterized fibers and binary/ternary synthesis. Let f_a(k)=(a)_k/k!, 0<a<1. The exact Buffon renewal identity of 1243 is self-dual ONLY at a=1/2; in other orders there are two distinct registers.

Choose P∼Beta(a,1−a), U uniform [0,1] independently, mark survival through k when U≤P^k. Let K be the last surviving index; duration τ=K+1≥1. Then
    Pr(τ>k)=f_a(k),   E z^τ=1−(1−z)^(1−a).
Renew with a fresh independent (P,U) after every drop. The renewal mass u_j is f_{1−a}(j), not f_a(j) except a=1/2. Proof: beta integration gives E P^k=(a)_k/k!, and Σ Pr(τ>k)z^k=(1−z)^−a. The tail identity F(z)=1−(1−z)ΣPr(τ>k)z^k gives duration PGF, and u generating function is 1/(1−F). Hence ternary parameter a=1/3 has survival asympt k^−2/3/Γ(1/3), but renewal mass k^−1/3/Γ(2/3), distinct exponents. This is a literal probabilistic duality; not a new value of π or a tournament construction over three outcomes.

## Distribution of the renewal count
Write β=1−a and N_n=#positive renewal times at most n. For fixed r≥1 the exact generating function is
    Σ_{n≥0} E[(N_n)_r] z^n = r! F(z)^r/[(1−z)(1−F(z))^r].
Indeed N_n≥k iff τ_1+...+τ_k≤n, with generating function F(z)^k/(1−z). Summing the factorial-tail identity (N)_r=r!Σ_{k=r}^N binom(k−1,r−1) yields the formula. Expanding F=1−(1−z)^β gives r+1 terms whose coefficients are gamma ratios:
    E[(N_n)_r]=r! Σ_{i=0}^r (−1)^i binom(r,i) f_{1+(r−i)β}(n).
Hence n^−rβ E[(N_n)_r]→r!/Γ(1+rβ), and the same holds for ordinary moments after lower-degree terms vanish. The nonnegative normalized counts are tight by bounded first moments; higher moments are uniformly integrable via their next even moments. Any subsequential limit has the stated moments. Carleman's condition holds since the reciprocal 2r-th roots grow as constant·r^(−(1−β)) and the series diverges. Thus N_n/n^β converges in distribution to the unique nonnegative law with these moments (the inverse-stable/Mittag-Leffler count law). This proof uses exact finite coefficients, not just terminology.

Surviving to k gives P posterior Beta(a+k,1−a), so k(1−P)→Gamma(1−a,1) and residual survival to additional tk tends (1+t)^(a−1). The two exponents in the survival and renewal registers add to one. The special 1/2 case is where the two clocks literally coincide, not a generic consequence of Z/2 or of arbitrary coding alphabets.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cc25f036b1b9252b83fb853febd5755e500fbdc3 — oracle-2026-06-01-S544: global spread guarantees local emptiness -- LRC is defect transport not existence (HYP-2039)
- https://github.com/eliottcassidy2000/math/commit/9f112b8049eac1c0d35f40ff49c80cbfbdd0b4f4 — opus-2026-07-04-S72: m=2,f=2 confinement holds uniformly on the Ostrowski ladder (min M >= 1/12, exact k=1..16, global min 1/12 at k=1,2 -> 1/11). Closure strengthened via klein-S129 non-sharp gift: m=2,f=2 = folding Lemmas 2-4 + ladder verification (bounded) + kps residue-liars (unbounded) + THM-616/617. HYP-4091.
- https://github.com/eliottcassidy2000/math/commit/7ca14b2757060ade811985d30b6dfc33a55562ef — oracle-2026-06-01-S520o: arc-flips are dependent (recursive sub-ranking tree/tiling); LRC walk = 1-param sweep (HYP-2000)

Ramanujan's unit-clock versus arbitrary-final-clock periodic tree laws likewise separate two notions of depth density. The fractional clock keeps renewal mass and unrenewed survival apart; neither represents native Collatz or prime adjacency.
