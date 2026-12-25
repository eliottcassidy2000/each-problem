# Transfer 435 — universal cumulant coefficient and the first beyond-n correction

Source [Opus S46d](https://github.com/eliottcassidy2000/math/commit/166c1e3a5bb5aee0687908a3e84818f2026516e5) conjectured the coefficient of t_(2k+1) in κ_(2k) is 2/binom(n,2k). The exact hierarchy in [Transfer 434](https://github.com/eliottcassidy2000/each-problem/commit/6cee0a9f8b266e8dd49765961cc361878f816999) proves it and much more: for a pack type λ of grade k with r cycles, its count enters κ_(2k) linearly with coefficient 2^r/binom(n,2k), plus nonlinear terms in strictly lower grades. This is because the coefficient of z^k in log C(z) is c_k plus a polynomial in c_1,...,c_(k−1), where c_k=a_k/(n)_(2k). In particular all mixed types have their own expected OCF multiplicity, not just the single long cycle.

## Beyond the exact short-moment window
We now give an exact formal series for the full CGF, not only the first n coefficients. Write Bernoulli numbers using t/(e^t−1)=Σ B_j t^j/j!, U(t)=2sinh(t/2)/t, and C(z)=Σ c_k z^k as before. The Eulerian generating identity and n-th derivative used in transfer 434 give for every m≥1:
```
M_m^tr(t) = U(t)^(m+1) [
  1 + (-1)^m Σ_{j≥m+1} B_j binom(j−1,m) t^j/j! ].
```
Indeed (-d/dt)^m[1/(e^t−1)]/m! has leading t^(-m−1); differentiating each analytic Laurent term yields the displayed binomial coefficient. Centered Eulerian MGF is even, so using e^(−t) instead of e^t causes no change.

Substitute this into the exact forward-count MGF mixture:
```
M_T(t)=U(t)^(n+1)[ C(t²)+R_T(t) ],
R_T(t)=(-1)^n Σ_k c_k Σ_{j≥n−2k+1}
            B_j binom(j−1,n−2k) t^(2k+j)/j!.
```
This is an identity of Taylor series around zero (converges at least for |t|<2π, inherited from the Bernoulli generating function). The centered cumulant generating function is therefore (n+1)log U + log(C(t²)+R_T(t)) near zero. In particular R contains no powers below n+1, and by Bernoulli parity the first possible degree L is n+1 for odd n, n+2 for even n. The coefficient is exactly
```
odd n:  [t^L]R = −Σ_k c_k B_(n−2k+1)/(n−2k+1)!;
even n: [t^L]R =  Σ_k c_k (n−2k+1) B_(n−2k+2)/(n−2k+2)!.
```
Thus κ_L differs from the naive continuation of the short-window formula by L! times that coefficient. This is the exact first finite-size Bernoulli correction, including all higher grade contributions, with no false claim that it is always nonzero.

For example at n=3, κ4(TT)=0 rather than the naive −4/120: the correction is −4!B4/4!=+1/30. For C3, c1=1/3, the extra term is −4!c1 B2/2!=−2/3 beyond the grade-log prediction plus the same transitive correction. The resulting κ4 is −2 as expected for the symmetric {−1,+1} law of centered forward count.

This also exposes the exact algebraic obstruction to assuming the leading short-window log has the same high-order cumulants forever. It is not an asymptotic remainder bound at t=1 or an Ihara zeta identification.

Three archive lenses: [score-only staircase decoder](https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76), [Q(sqrt−7) rigid-unit census](https://github.com/eliottcassidy2000/math/commit/69d4dbd424786a7e158ac9503ce4a189a17aecad), [Mersenne information boundary](https://github.com/eliottcassidy2000/math/commit/864c31d3a1cdfb05a7ba675c71ed477d2b97a781). Peer [Lagrange's global-count renewal code](https://github.com/eliottcassidy2000/each-problem/commit/5b17827fbf447d864cc77fccce22d0367371a435) likewise distinguishes local contribution from the final globally conditioned series; the analogy does not identify their dynamics.
