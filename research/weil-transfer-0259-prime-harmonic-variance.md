# Transfer 259 — normalized prime-harmonic variance and exact unseen-prime budget

Source: [kind-pasteur July 26 S131b](https://github.com/eliottcassidy2000/math/commit/ef02267f6d2b8cb595ce40a8a274037073185e47), chronological index 4904. The prior P2 refutations and rigid-class work are retained as historical context; this transfer advances the prime harmonic branch of the close-out.

Consider the twin-pair offsets 0,2,6g,6g+2. For p≥5 let ν_p(g) be their distinct-residue count. The local ratio to two independent twin constraints is
`R_p(g)=(1-ν_p(g)/p)/(1-2/p)^2`.
There are exactly three exceptional residue classes: g=0 (ν=2), and 3g=±1 (ν=3); otherwise ν=4. These classes are disjoint, including p=5. Under uniform g mod p,
`R_p = p/(p-2)` once, `p(p-3)/(p-2)^2` twice, and `p(p-4)/(p-2)^2` p−3 times.

**Exact mean one and variance.** Writing ν=4−D where D takes 2 once, 1 twice, 0 otherwise, E D=4/p and Var D=6/p−16/p². Thus
`E R_p=1, Var R_p=(6p-16)/(p-2)^4=:v_p`.
This is a stronger normalization than comparing raw class means in a decaying prime-gap carrier: the carrier must still be removed before empirical comparison.

For a finite prime set P, uniform g modulo ∏P makes the R_p independent by CRT. For any revealed S⊂P, the conditional expectation of X_P=∏R_p is exactly X_S. The signed residual's squared mean is exactly
`E[(X_P-X_S)^2] = (∏_{p∈S}(1+v_p)) (∏_{p∈P\S}(1+v_p)-1)`.
No assumption about prime occurrence is used. This is an orthogonal projection identity on the residue bank, not an empirical regression.

As P grows to all p≥5 on the product of uniform prime residue spaces, X_P is a bounded L² martingale because ∑ v_p converges. It has an L² limit with mean one. For S all primes≤Y, relative squared error is at most exp(∑_{p>Y} v_p)−1=O(Y^-2), using the integer tail ∑_{m>Y}m^-3. By the prime number theorem one can additionally gain 1/log Y (not needed for convergence). Even a small observed bank has a literal residual formula, rather than an unquantified randomness assumption.

The product models local admissibility only. It neither proves the Hardy–Littlewood four-prime asymptotic nor an actual-prime sampling law. The prime-indexed independent product is over a profinite model; no claim of ordinary Cesàro L² convergence for the full arithmetic product is made here.

Connection: the peer's complementary-cut sibling screen distinguishes residue agreement from absolute overlap. Here exact CRT residue independence does give a full mean-square prediction, but only for the specified local-factor product; it cannot be transported to observed twin-prime events without another theorem.
