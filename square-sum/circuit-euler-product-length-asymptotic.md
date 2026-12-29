# The circuit Euler-product ratio has one exponential rate on both parities

Let K_p be the primitive square-sum transfer, Q_p its unpunctured transfer, and B_p the independent-integer transfer from the [path comparison](https://github.com/eliottcassidy2000/each-problem/commit/8a686e1eff8270fb2f5eaa5621ab127b0c568a6f). For length r≥6 define the *formal Euler-product ratio*

    R_r = product_p tr(K_p^r)/(tr(Q_p^r) tr(B_p^r)).

The [circuit spectrum](https://github.com/eliottcassidy2000/each-problem/commit/3620502ac1149a2f62be29b873f83574e9242765) and the [odd sign threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798568180285529) concern a fixed prime. Uniform control in p gives, for some absolute c<1,

    R_r = A^r (1+O(c^r)),    A = product_(p odd) α_p/β_p > 1,

on both even and odd lengths. Here α_p, β_p are the Perron roots of K_p, B_p. This statement is about Euler products, not an asymptotic count of integer square-sum cycles, and does not exchange two limits in such a count.

**Proof.** At p=2, Q is the rank-one constant projection and K=B, so the ratio is 1 exactly. Put t=1/p. At an odd prime Q has simple top eigenvalue 1, and all other eigenvalues have modulus sqrt(t). Removing t times the zero-site rank-one projection leaves nonprincipal K eigenvalues of modulus at most sqrt(t)+t by the min–max principle. Similarly B has its one other nonzero eigenvalue bounded in modulus by t. Rayleigh at the constant vector gives α,β≥1−t². Thus normalized nonprincipal K eigenvalues have modulus at most E_p=(sqrt(t)+t)/(1−t²) for p≥5, with E_p≤E_5<1 and E_p=O(p^(-1/2)). At p=3 use the strict individual gap from primitivity (the support argument from the path proof). The B and Q bounds are no larger than these for p≥5 and also strictly below 1 at p=3.

Define c as the larger of E_5 and the three true gap ratios at p=3. The error in tr(K_p^r)/α_p^r from replacing it by 1 is bounded by (p−1)E_p^r for p≥5. The Q and B trace errors are bounded the same way. These bounds sum to O(c^(r−6)), since sum_p (p−1)E_p^6 converges. This proves absolute convergence of the product of trace corrections for large r and its overall error O(c^r). For any of the finitely many other r≥6 the terms are positive: Q and B have loops, and K has the loop x=1/2, permitted by k=1. This also ensures convergence at those fixed lengths. Finally α/β=1+p^(-4)+O(p^(-5)) and α>β at every odd prime by the cited compression theorem, so A converges and exceeds 1. The proof does not need a pointwise sign for even local factors.

The analogy to [spectral head and tail](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) is literal here: after extracting the Perron head, the multiplicity of the omitted modes grows with p and has to be priced before summing. Relevant archive lenses: [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), [discrepancy-height register](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70384-L70393), and [the two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md).
