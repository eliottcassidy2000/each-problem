# Cubic transfer: complete dyadic trace clock for every integer coupling

Source S90am https://github.com/eliottcassidy2000/math/commit/213cb7cab8e187f5b9bc7615ec962cca1a65b21e gives characteristic polynomial f_x(λ)=λ³−λ²−xλ−x and reports period 8 mod8. We prove exact periods and preperiods at arbitrary dyadic precision and correct the unqualified periodic claim.

Let T_n(x)=tr(C_x^n) for the integer companion matrix, n≥0, so T0=3,T1=1,T2=1+2x and T_(n+3)=T_(n+2)+xT_(n+1)+xT_n. For all x, modulo 2 the trace is constant 1, period 1. For x odd and k≥2, the minimal period modulo 2^k is EXACTLY 2^k, from the initial term.

Proof of odd case: C_x mod2 has characteristic (λ+1)^3, hence C_x^4=I mod2 by Cayley-Hamilton. Repeated squaring gives C_x^(2^k)≡I mod2^(k−1) for k≥2. For k=2,3,4 direct recurrence modulo 2^(k+1) over all odd x residues gives Δ_t(0),Δ_t(1),Δ_t(2) divisible by 2^k, and Δ_t(2)≡2^k mod2^(k+1), where t=2^k and Δ_t(n)=T_(n+t)−T_n. Because the recurrence is integral the upper divisibility holds at all n. For induction,
   Δ_(2t)(n)=2Δ_t(n)+tr(C_x^n(C_x^t−I)^2).
For k≥4 the remainder is divisible by 2^(2k−2)≥2^(k+2), so the upper divisibility and exact valuation at n=2 lift. At k=2 the period cannot be 2 because T2−T0=2(x−1) may vanish mod4, but T3=1+6x, so T3−T1=6x≡2 mod4. Thus period4, and every later minimal period divides the upper 2-power and cannot divide its half by exact valuation at previous rung. This is a true dyadic trace lift, not simply the order of a matrix or a Bott analogy.

For nonzero even x write h=v₂(x)≥1. Hensel's lemma at the simple unit root λ=1 mod2 gives exactly one unit root α∈Z₂; factor f=(λ−α)(λ²−sλ+p), s=1−α, p=x/α. The defining identity α²(α−1)=x(α+1) gives α≡1 mod4 (since α+1 even), v₂(s)=h+1, v₂(p)=h. Let R_n be the trace of the quadratic factor. R0=2,R1=s,R_n=sR_(n−1)−pR_(n−2). Induction proves
   v₂(R_(2m))=hm+1,
   v₂(R_(2m+1))=h(m+1)+1,
as the p term has strictly lower valuation after the initial values. The same formula includes R0. Since T_n=α^n+R_n, the exact eventual period modulo 2^k is 2^max(k−h−1,0) by v₂(α−1)=h+1≥2 and the elementary binomial lifting of α^N−1. For k≥2, exact preperiod is 2 ceil((k−1)/h)−1: beyond that R_n vanishes, before it R_n is nonzero. Earlier periodicity is impossible because subtracting the always-periodic α^n gives a sequence that would be periodic and eventually zero, hence zero at every time after the proposed preperiod. At x=0 the trace equals 1 for n≥1 and 3 at n=0, giving period1 and preperiod1 for k≥2.

This separates genuine transient null-Jordan states from the unit clock. It also supplies the previously missing actual cubic derivative in the zero-coupling split: f≈−λ²−x, hence λ≈±sqrt(−x), not a universal direction for arbitrary perturbations. No H realization or Collatz inference.

Exact recurrence-cycle replay: 328 coupling/precision pairs, −20≤x≤20, 1≤k≤8.
