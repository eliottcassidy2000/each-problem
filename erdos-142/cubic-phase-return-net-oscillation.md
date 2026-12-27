# One cubic phase cycle quantitatively detects dyadic oscillation

This is conditional on the additive dyadic phase conclusion of the signed-square route in the [frontier dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), not a proof of that square input. Let
\[
 f(n)=(\log n)^\alpha C(\log_2\log n)+o(1),\qquad
 C>0,\quad C(u+1)=C(u),\quad 2^{\alpha u}C(u)\text{ nondecreasing},
\]
where the phase is continuous and \(\alpha>0\). Write \(a=\log_2 3\), \(M=\max C\), \(b=\alpha\log 2\), and \(A=\max C-\min C\).

## A quantitative estimate without any bounded-type assumption

For any integer \(q\ge2\), let \(g_q\) be the maximum circular gap of \(0,a,\ldots,(q-1)a\) modulo one. Then
\[
 D:=\int_0^1\frac{(C(u+a)-C(u))^2}{C(u)}\,du
 \ \ge\ \frac{(A-2bM g_q)_+^2}{M(q-1)^2}.
\]
In particular \(A\le 6bM/q+(q-1)\sqrt{MD}\) at every continued-fraction denominator \(q\) of \(a\): coupling each orbit point with the corresponding point of the rational grid costs less than \(1/q\) in circular distance, so \(g_q\le3/q\). Taking the best available denominator gives a bound without claiming bounded partial quotients for \(\log_2 3\).

**Proof.** Monotonicity gives \(C(u+h)\ge e^{-bh}C(u)\) for \(h\ge0\). Just after a maximum the value remains at least \(M-bMh\); just before a minimum it is at most \(\min C+bMh\), by applying the same inequality forward to the minimum and using the upper bound \(M\). Every translated orbit segment of length \(q\) visits each of the two directed intervals of length \(g_q\). The two observed values therefore differ by at least \((A-2bM g_q)_+\). Cauchy–Schwarz along the ordered segment bounds the square of this difference by \((q-1)\sum_{i=0}^{q-2}|C(u+(i+1)a)-C(u+ia)|^2\). Integrating in \(u\) and bounding the unweighted squared increment by \(M D\) proves the claim.

## The scalar this actually bounds

Set \(E_3(n)=f(n^9)-f(n^3)^2/f(n)\). The log-log weighted normalized statistic
\[
 \frac1{\log 2}\sum_{X\le n<X^2}
 \frac{E_3(n)}{3^{2\alpha}(\log n)^\alpha n\log n}
 \ \longrightarrow\ -D .
\]
The normalized summand before the weight is \(C(u+2a)-C(u+a)^2/C(u)+o(1)\), uniformly in the tail by positivity and the additive phase hypothesis. The weights are Riemann increments of \(u=\log_2\log n\) over one complete period. On integration, expand \(C(u+a)^2/C(u)\) as \(C(u)+2(C(u+a)-C(u))+(C(u+a)-C(u))^2/C(u)\). The first two terms cancel the integral of \(C(u+2a)\). Thus an upper bound on the magnitude of this negative scalar gives a uniform bound on the peak-to-trough phase deviation, not merely an averaged bound.

As a scale check on this scalar model, set \(C_q(u)=1+\epsilon\cos(2\pi q u)\) with \(\epsilon=b/[2(b+2\pi q)]\). Then \(C_q'+bC_q>0\), the oscillation is \(2\epsilon\), and \(D\) lies between \(2\epsilon^2\sin^2(\pi q a)/(1+\epsilon)\) and the same numerator divided by \(1-\epsilon\). For bounded-type rotations the oscillation to the fourth power is therefore the right worst-case order under just the one-sided monotonicity hypothesis: take a convergent denominator comparable to a sufficiently large constant times \(1/A\) for the lower bound, and use the cosines along convergents for the examples. No bounded-type assumption or corresponding power-law claim is made for the actual cubic shift. This model does not impose all the progression-specific inequalities of the interval maximum.

The result complements [Hadamard's diagonal phase reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/8a23049ecc42c3f65ce3ea4bfb8e7d05b4c5b457): one fixed cubic direction with a return-net estimate instead of an entire harmonic dilation bank. Archive parallels: the [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) suggests keeping the actual denominator; the [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) suggest preserving the shared phase before averaging; the [moderate-band robustness correction](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) warns that a finite band cannot handle an uncontrolled resonance.

Neither signed mean for the actual maxima, nor the fixed-length asymptotic, follows.
