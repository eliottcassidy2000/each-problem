# Ratio-spread scale versus structure: marked zero mode has a Poisson limit

Source [opus S560](https://github.com/eliottcassidy2000/math/commit/1bd121ed00071c87c7ded9a7a9e0fdbf1eef7e5e) contrasts the 2·5 and 2·7 composite scales. Use the reviewed [S559 occupancy theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/e90b53a3fc3ee02c9f6921b4a3d02a4e8b28037c). With q odd prime, m=q−1, let A_q count 2m words over {0,1,...,m} containing every nonzero letter. Let B_q further require a zero in one of the m designated even rows. Let λ>0 solve λ/(1−e^(−λ))=2.

**Theorem.** Under uniform sampling from the A_q words, the number Z of zeros converges in distribution to Poisson(λ). The numbers of zeros in marked and unmarked rows jointly converge to independent Poisson(λ/2) variables. In particular
\[
B_q/A_q\longrightarrow 1-e^{-\lambda/2},
\quad \frac{B_q}{q^{2m}-(q(q-1))^m}
\sim \frac{1-e^{-\lambda/2}}{1-e^{-1}}\,
\frac{e^{\lambda-2}}{\sqrt{\lambda-1}}
\left(\frac{4(e^\lambda-1)}{e^2\lambda^2}\right)^m.
\]
Thus the normalized residual fraction falls exponentially even while its absolute count grows superexponentially, with log B_q=2m log q + m log(0.8359057675...)+O(1). This is a precise statement only about the parity-matched unit-grid test.

Proof. Let X_1,...,X_m iid positive-truncated Poisson(λ), and Z_0 independent ordinary Poisson(λ). Condition on S=ΣX_i+Z_0=2m. The occupancy probabilities under this condition are proportional to 1/(z!∏_j x_j!), which are exactly the multiplicities of uniform labelled words with all nonzero letters present. For each fixed z≥0, lattice local CLT gives P(ΣX_i=2m−z)~1/√(2πmσ²), σ²=2(λ−1), and uniform local CLT bounds this quantity by C/√m for all z, so dominated convergence gives P(S=2m) with same asymptotic and the conditional law of Z_0 converges in total variation to Poisson(λ).

For fixed z, its zero positions are uniform over the binom(2m,z) subsets. The marked count M is hypergeometric: P(M=j|Z=z)=binom(m,j)binom(m,z−j)/binom(2m,z)→binom(z,j)2^(−z). Together with tightness of Z this gives the joint limiting distribution of counts on two shores. Poisson splitting yields independent Poisson(λ/2). Hence B_q/A_q→P(M≥1)=1−e^(−λ/2). The normalization probability without the cover restriction is 1−(1−1/q)^m→1−e^(−1). Insert the S559 asymptotic. All constants are exact in λ.

Actual exact counts: unnormalized A_5=166824, A_7=4115105280; normalized B_5=82056, B_7=2099093760, hence increasing from q5 to q7 multiplies the normalized residual size by >25000 while dropping its conditional proportion from 0.355798 to 0.251321. The proof supports the scale distinction without claiming that all tuples of the larger LRC problem are structurally isomorphic.

Archive connections: the 1/2 split is a marked antipodal two-shore register; occupancy Poisson limit encodes the previously hidden zero mode; the Hamilton slot entropy proof (S577) shows how a small per-word selection cost can still leave huge physical count. All three require retaining the actual labels.
