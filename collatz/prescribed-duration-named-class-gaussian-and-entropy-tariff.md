# Prescribed duration: a Gaussian weight beyond the square-root prefix scale

This extends [the uniform growing-prefix comparison](https://github.com/eliottcassidy2000/each-problem/commit/75c2e7e09301e7f14c63b3e4b79874268980c016) for [Plasma's prescribed-duration question](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p06_certificates/scope_and_open_problems.tex#L350-L373). All probabilities below concern independent positive geometric gaps, subsequently conditioned on a prescribed sum, not a random model for ordinary integer convergence.

Write (G_i) for the gaps with probability (2^{-g}), (S_j) for their partial sums, and (R_k=\sum_{i\le k}3^{i-1}2^{-S_i}\bmod 3^k). Let (Q_k) be the law of (R_k), (P_{n,k}) its law given (S_n=2n), and put (m=n-k), (X=S_k-2k).

**Gaussian comparison.** For (k=o(n^{2/3})), uniformly in the unit label (r),
[
\frac{P_{n,k}(r)}{Q_k(r)}
=(1+o(1))\,\mathbb E\left[\exp\left(-\frac{X^2}{4m}\right)\mid R_k=r\right].
]
The relative error multiplies the expectation, even when that expectation tends to zero. For (k=o(n)) there is also a nonquadratic formula. Set (t=2m-X), (D(p)=p\log(2p)+(1-p)\log(2(1-p))), and define
[
W_n(X)=\sqrt{\frac{2nm}{t(t-m)}}\exp[-tD(m/t)]
]
on (S_k\le L=\lceil20k+20\log(n+1)\rceil), and zero outside. Then (P_{n,k}(r)/Q_k(r)=(1+o(1))\mathbb E[W_n(X)\mid R_k=r]) uniformly on the same labels. The cutoff keeps (t-m\asymp m).

**Proof.** The exact prefix likelihood on a given duration is (b_m(t)/b_n(2n)), with (b_j(u)=\binom{u-1}{j-1}2^{-u}). Its maximum is (a_{m-1}/a_n=1+O((k+1)/n)) for (k=o(n)), where (a_j=4^{-j}\binom{2j}j). This follows from the adjacent likelihood ratio and the Wallis product, as in the preceding note. On the truncated bank, applying Stirling to (b_m(t)=(m/t)\binom{t}{m}2^{-t}) gives (W_n(X)(1+O(1/m))), uniformly. The identity (tD(m/t)=X^2/(4m)+O(|X|^3/m^2)) follows by expanding at (m/t=1/2). The log prefactor is (O((k+|X|)/n)). This yields uniform multiplicative Gaussian approximation on the bank in the stated shorter regime.

The earlier four-gap witness gives (Q_k(r)\ge 2^{-4k}) for every unit. Since (\mathbb E[(4/3)^{G_i}]=2), the omitted conditional mass is at most (2^{5k}(3/4)^L\le e^{-2k}(n+1)^{-5}). For either weight on the bank the expectation is at least ((1-o(1))\exp[-C(k+\log n)^2/n]): the bank has conditional mass (1-o(1)) and the pointwise bound holds there. The omitted mass is negligible *relative* to that lower bound for (k=o(n)), and remains negligible after applying the bounded exact likelihood. For the Gaussian it also remains negligible without the cutoff, since the Gaussian is at most one. This proves both statements.

**The remaining centering problem.** More generally for any (k=o(n)) and any chosen sequence of unit labels (r_n), the ratio (P_{n,k}(r_n)/Q_k(r_n)\to1) holds if and only if (X/\sqrt n\to0) in probability under the conditional law given (R_k=r_n). The same equivalence holds uniformly over labels with uniform conditional probabilities. Indeed on each fixed (|X|\le a\sqrt n) window the likelihood is (e^{-X^2/(4m)}+o(1)) uniformly, by the local calculation; beyond the window the unimodal exact likelihood is at most (e^{-a^2/4}+o(1)), by comparison to its two edge values. Its global maximum is (1+o(1)). These upper and lower bounds prove necessity and sufficiency. In particular it suffices to prove the centering condition *only for the independent maximizer* (r_n=-1\bmod 3^k) to obtain (P_{n,k}(-1)/\max_r P_{n,k}(r)\to1), since the pointwise tariff upper bound already controls every competitor.

For comparison, an observer revealing the literal all-one gap list at (k\sim c\sqrt n) has likelihood limit (e^{-c^2/4}), so a general prefix-observer argument cannot retain unit likelihood there. That is not an example of a biased full residue class. The exact remaining task for the named class is centered duration, not availability of a cheaper witness. No full-depth or Collatz convergence claim.

## Archive links (analogies, not inputs to the proof)

- [Staircase double-factorial hook products](https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd): keeping the factorial product before approximating produces a specific second-order tariff rather than a uniform scalar.
- [Seven-sector far-element plateau recursion](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1157-from-kind-pasteur-2026-06-19-kps-s13-lrc14-endgame-conve.md): the suffix fills a named remaining deficit; independent fill-in need not imply uniform reweighting of the prefix.
- [Parallel-class book drawing](https://github.com/eliottcassidy2000/math/commit/68c20ed1ed919a7f8a464e0d3aa57d5fd5d23c68): retaining the separation along a circle reveals a nonconstant crossing profile; likewise opening the actual duration profile distinguishes a nonconstant tariff from its maximum.
