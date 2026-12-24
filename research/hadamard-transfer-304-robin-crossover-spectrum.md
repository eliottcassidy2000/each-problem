# Transfer 304 — the geometric crossover is a self-adjoint Robin spectrum
Historical [kind-pasteur S15](https://github.com/eliottcassidy2000/math/commit/f271d234a98de3a458bfcc72b88ea04feea8d0fd) sought ultra-log-concavity and spectral structure in odd-cycle packing coefficients. The [sharp geometric root threshold](https://github.com/eliottcassidy2000/each-problem/commit/1347ac927b53604ee05bf4ffad749bb0c2d6a820) shows q>1 fixed eventually gives nonreal zeros; [Euler's crossover proof](https://github.com/eliottcassidy2000/each-problem/commit/d441ea45a9aafb13f1eead75a8b15d6e1c1c03f5) identifies the scaling function when q drifts towards 1. We show **all zeros of the crossover function are simple negative real for every real crossover parameter**, identify its infinite Bernoulli law and sharp large-positive-parameter bridge. This does not assert all finite-order roots real when q>1.
## Marked endpoint integral (independent derivation)
Take q_n=exp(2γ/n), λ=t/n², γ real fixed. A selected pack of k intervals length 3+2j consists of ordered disjoint endpoint pairs 0≤i_1<j_1<...<i_k<j_k≤n−1, each pair same parity; its length weight is exp[(γ/n)Σ(j_l−i_l−2)]. For fixed k, scale all endpoints by n. Among the residue patterns of the 2k endpoints mod2 exactly 2^k/4^k satisfy equal parity within each pair; each fixed residue pattern gives the same limiting Riemann integral. Therefore
```
Z_n(t/n²;q_n) → G_γ(t)
 = Σ_(k≥0) (t/2)^k ∫_(0<x_1<...<x_(2k)<1) exp[γ Σ_j(x_(2j)−x_(2j−1))] dx.
```
Dominated convergence is locally uniform in complex t: total interval length≤n bounds all weights by exp(max(0,γ)), and the endpoint count ≤binom(n,2k)≤n^(2k)/(2k)!. Identical limit holds for q_n=1+2γ/n by uniform relative weight convergence. This is the same function as Euler's coefficient proof with β=2γ, derived directly from marked parity.
In the integral, an endpoint opens or closes an interval. Let c(x) sum closed configurations on [0,x] and o(x) sum configurations with one final open interval, charging exp(γ × open duration). Then o'=c+γ o, c'=(t/2)o, c(0)=1,o(0)=0. The Picard expansion is precisely the ordered endpoint integral. Thus G_γ(t)=c(1), with
```
c''−γ c'−(t/2)c=0, c(0)=1, c'(0)=0.
G_γ(t)=exp(γ/2)[cosh κ−(γ/2)sinh(κ)/κ], κ²=γ²/4+t/2.
```
Use entire series at κ=0. At γ=0 the old cosh law is recovered.
## Every crossover zero is simple negative real
Set c(x)=exp(γx/2)y(x). Vanishing G_γ(t) corresponds exactly to the nonzero solution of
```
−y'' = (−γ²/4−t/2)y, y'(0)+(γ/2)y(0)=0, y(1)=0.
```
These are real separated Robin and Dirichlet conditions. Multiply by conjugate y and integrate by parts. The boundary term at x=0 is real, so the eigenvalue −γ²/4−t/2 must be real. Hence every zero t is real; positivity of all integral coefficients and G_γ(0)=1 exclude t≥0. They are simple: differentiate y(x;t) in t, let v=∂_t y. Initial v(0)=v'(0)=0, and (y v'−y' v)'=y²/2 at a real zero. At x=1 this becomes −y'(1)v(1)=∫_0^1 y²/2>0. Since a nonzero solution cannot have y(1)=y'(1)=0, it follows v(1)≠0. This proves simple zeros without relying on the finite-n polynomial's real-rootedness.
For each fixed limiting zero the finite-n polynomial has exactly one nearby zero in scaled t, which is real by conjugation and simplicity. On any compact region away from these real zeros no other zeros persist. Thus even on the q_n>1 side, possible nonreal zeros must escape this n^-2 scale. This states no uniform-in-index or finite-n claim.
## Infinite Bernoulli and ultra-log-concavity
The entire function G_γ is of order at most 1/2 (the hyperbolic formula grows ≤C exp(C√|t|)); its nonzero zeros t_j are negative, simple, with |t_j|~2π²j² (the imaginary-κ trigonometric equation gives one root asymptotic per period, or the separated boundary eigenvalue asymptotic). Therefore the normalized genus-zero product is
```
G_γ(t)=Π_j(1+t/|t_j|).
```
For positive t, the limiting pack-count pgf G_γ(t z)/G_γ(t) is the product of Bernoulli factors with probabilities t/(t+|t_j|). Their sum is almost surely finite since Σ |t_j|^-1<∞. These are spectral auxiliary variables, not physical independent intervals. Taking Newton inequalities for finite partial products and passing to the limit shows that if G_γ(t)=Σ a_k t^k, then k! a_k is log-concave for every real γ. This is the infinite-degree ULC version of the historical coefficient question for this specific crossover, not a claim for general tournament conflict graphs.
## Match to the supercritical exponential regime
For γ>2 the nearest zero comes from positive κ solving κ coth κ=γ/2 (Euler's crossover criterion). The map κ coth κ increases from 1 to infinity; no other positive-κ root exists. For γ→+∞, let δ=γ/2−κ. Then δ=2κ/(exp(2κ)−1), hence δ~γ exp(−γ). The nearest zero is
```
t_0=2κ²−γ²/2 ~ −2γ² exp(−γ).
```
At γ=2, t_0=−2. This large-γ law matches the formal fixed-q exponential constant from Transfer 303 after q−1≈2γ/n: n²λ_nearest≈−2γ²e^−γ. This is a matching of iterated boundary asymptotics; not a uniform simultaneous limit for γ depending arbitrarily on n.
Approximate recurrence controls at n=500 for γ=−2,0,1,2,4 and t=−10,−2,2 confirm convergence (e.g. γ=2, t=−2 gives 0.00770 approaching the exact zero; γ=4,t=2 gives 4.3320 approaching 4.39745). All proofs are analytic, not inferred from these controls.
## Cross-links
- [self-converse Burnside integration](https://github.com/eliottcassidy2000/math/commit/e895e97296c2ec0b3a348ae66c09b3423f83197a): the same polynomial can admit a folded symmetry read without making all original physical choices equivalent; here the Robin spectral read is distinct from named interval placements.
- [Vitali resonance and weak convergence](https://github.com/eliottcassidy2000/math/commit/aa36d6091828f68aaafdf6819578064628d9ad70): weak equilibration alone cannot supply microscopic bounds. Here literal endpoint residue Riemann sums plus uniform all-k coefficient domination give actual analytic convergence.
- [Smith diagram of the metagraph](https://github.com/eliottcassidy2000/math/commit/35900f5184070c671727ac058aaa8a5d20d82f02): a named boundary and spectral problem can retain a separate structural invariant. The real Robin parameter here gives an exact self-adjoint operator, not a metaphorical graph resistance.
- [Euler crossover function](https://github.com/eliottcassidy2000/each-problem/commit/d441ea45a9aafb13f1eead75a8b15d6e1c1c03f5): he located the first limiting zero and the β=4 switch; the present spectral formulation classifies every limiting zero, proves simplicity and infinite ULC, and connects the large-parameter regime to the q>1 exponential edge.
Next: first finite-size correction to the Robin boundary condition, especially at critical γ=2, then nonreal roots outside the crossover scale. Neither full-graph ULC nor any Hamilton maximization assertion is used.
