# S166: finite, mixed-precision value hook

Historical source: [mac-mini S166](https://github.com/eliottcassidy2000/math/commit/3549bdd8d8a2ed7268bb0a6e550f44ef3c009b59). The source reports the characteristic-zero closing lemma, not a new independent Lean build here.

Let R in Z_p[x], R(0)=r a p-adic unit, M≥1, L=x^-M R. Write x^M−tR=P h with P monic degree M, P≡x^M mod t, h≡1 mod t. Put C=h(0,t), b=−P(0,t)/(tr)=C^-1. Then for N,s≥1:
   
b≡1 mod (p^s,t^(N+1)) iff CT L^n ≡0 mod p^(s+v_p(n)) for every 1≤n≤N.

Proof: in Z_p((x))[[t]], negative/positive x-factor split yields CT log(1−tL)=log C over Q_p; the negative factor P/x^M has x-constant 1 and all positive-time x-exponents strictly negative, so its logarithm has no constant. Consequently log b = Σ CT L^n t^n/n. A series in t p^s Z_p[[t]] exponentiates into 1+t p^s Z_p[[t]] (v_p(k!)≤k−1); conversely log(1+u) has coefficients in p^s whenever u does (v_p(k)≤k−1). Both arguments work coefficientwise through N. Thus the mixed precision is necessary and sufficient. Without a unit r the exact value hook loses its ability to detect b: the P(0,t) comparison acquires v_p(r) extra valuation. The reduction mod t alone is not enough, and divisibility by p^s of ghosts alone incorrectly treats p-multiple addresses as full information. For R=1+x^(M+B), M,B coprime, the first nonzero CT occurs at M+B and equals binom(M+B,M): the first witness can be delayed arbitrarily with sparse support. This connects the first surviving lift (peer Boxeph S24 unit banks) with a *named* coefficient address, not just its occurrence count.

Source crosslinks: [S163 ghost precision](https://github.com/eliottcassidy2000/each-problem/commit/c0d3a0aba30c1bdb0cc90ae03506055664721024), [S243 wild hidden unit](https://github.com/eliottcassidy2000/each-problem/commit/2ddf1873c25c00b5000472bcd47b70e485f7a774), and [S165 finite cone receiver](https://github.com/eliottcassidy2000/each-problem/commit/07dc1e2dd4c6745c4169c8510dc18f4e3a804301). This is a finite p-adic extension of the historical hook, not a new GMC2 proof or shtuka descent.
