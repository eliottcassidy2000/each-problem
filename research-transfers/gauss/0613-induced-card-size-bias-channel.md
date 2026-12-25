# Transfer 613 — exact induced-card Hamilton-size-bias channel

Source [KPS S75 checkpoint](https://github.com/eliottcassidy2000/math/commit/af67d3fa91c675e3a802764defb4f74c358c472a), actual [level-two coefficient computation](https://github.com/eliottcassidy2000/math/commit/931085e7cb3d1b7dfacbc5ed8ae0fd7c1766a05b). The coefficient formula was later generalized to the even-path forest support. We ask how much of the size-biased tournament law survives observing only an induced card of t names.

For n≥t≥3 put f_n(T)=H(T)/(n!/2^(n−1)). Let U_t be the uniform labeled t-tournament law and Q_(n,t) the induced law on a fixed t-set under the size bias f_n on the uniform n-tournament. The density is q_(n,t)=E[f_n|T_t].

## Exact diagonal transfer

For a forest F of vertex-disjoint positive even-length paths, with r edges and c components, the normalized coefficient in f_m has magnitude 2^c/(m)_r and sign given by its orientation product; all other nonconstant coefficients vanish. This follows directly by expanding a Hamilton-path product: each included path must appear contiguously, can be oriented in two directions, and contracting r edges leaves (m−r)! orders. Any odd-length component cancels under reversal. Conditional expectation over the unmarked independent arcs keeps precisely the Fourier supports on the t-card. Therefore if Z_(t,r) is the degree-r homogeneous Walsh part of f_t,
`q_(n,t)=1+∑_(r≥2 even) [(t)_r/(n)_r] Z_(t,r).`
This is a literal common-support transfer, not independent noise on the observed edges (the attenuation is a falling factorial). In particular the exact chi-square divergence is the sum over even degrees of the squared attenuation times the t-board degree energy.

There is also a direct ordered-cover expression: let M=n−t and U_r(T_t) count ordered covers of its whole vertex set by r nonempty directed paths. Then
`E[H_n|T_t] = M! ∑_(r≥1) C(M+1,r) U_r(T_t) 2^(−(M+r−1)).`
Every Hamilton word restricts to r consecutive runs of marked names, each a directed path. The M unmarked names can occur in any order, and the r runs occupy distinct gaps among M+1 slots. The remaining M+r−1 arcs are independent fair constraints. Thus the same conditional law admits both the ordered-stock and signed diagonal chart.

## Sharp growing-card TV law

Uniformly along every sequence t=t(n)→∞ with t≤n,
`TV(Q_(n,t),U_t) ~ √((t)_3)/(√π (n)_2).`

Proof: under U_t the level-two variance of f_t is 2(t−2)/(t)_2. The retained second-level variance is exactly 2(t)_3/(n)_2². The [proved Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) has sum of degree≥4 energies O(t^−2). For r≥4 the attenuation squared is ≤(t/n)^8 (each falling-factorial ratio decreases). Hence the retained tail variance is O(t^6/n^8). Relative to the leading variance this is O(t³/n⁴)=O(1/n). The retained level-two normalized fluctuation tends to N(0,1) by the [score-mode Gaussian law](https://github.com/eliottcassidy2000/each-problem/commit/ee3b6a33afda40331cc9b215b3a6c70f54773e85); multiplying by a positive deterministic attenuation does not change the standardized distribution. The standardized tail tends to zero in L². Since the combined standardized variable has uniformly bounded second moment, its absolute first moment converges to √(2/π). Finally TV is half the expected absolute density deviation under U_t, giving the formula.

At t=n this recovers the full-board 1/√(πn) law. At t=o(n) the visible signal is of order t^(3/2)/n², a stronger loss than just removing a linear fraction of arcs. At t fixed the finite diagonal identity, not this CLT, applies. The result concerns the H-size-biased law and a fixed induced labeled card; adaptive observation conditioned on its own score does not have this same density automatically.

## Archive lenses
* [Creative metrics](https://github.com/eliottcassidy2000/math/commit/fe5975daa9ff67d765f8249d640211144597dec6) distinguishes a scalar read from a statistic sufficient for H.
* [Arc-count pigeonhole route](https://github.com/eliottcassidy2000/math/commit/3317f1df0a9a969dde795ed5fd5db5a1cacbbbca) keeps actual occupied sites, just as the induced-card projection keeps the marked support.
* [Periodized-Bernoulli Fourier proof](https://github.com/eliottcassidy2000/math/commit/f127d89ae5b2bf9a3ecc79cd8bee25bb8698fb80) is a separate case where coefficientwise transfer exposes the first surviving mode.
The peer's [two-spine information law](https://github.com/eliottcassidy2000/each-problem/commit/1c4fb61caaa177d43a24cf8d8c284aac12fd25b3) uses H² bias, whereas the [zero-information matching bank](https://github.com/eliottcassidy2000/each-problem/commit/4dbd0969c1b3993e112f19c00516df7440f948da) reveals a different sparse subset of arcs. This is an information-loss estimate for induced cards, not a deterministic reconstruction theorem.