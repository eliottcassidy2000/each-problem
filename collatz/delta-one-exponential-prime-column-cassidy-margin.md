# Exponential prime-column agreement gate for Collatz δ1

This extends the finite [BasinColumns Bessel obstruction](https://github.com/randogelist/attack-on-stokes/blob/main/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/BasinColumns.lean) and [RootCriterion](https://github.com/randogelist/attack-on-stokes/blob/main/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/RootCriterion.lean). It is an elementary new receiving inequality, not an actual construction of the required merging columns. Work in [1,X] where X is a multiple of the product of a finite bank Q of distinct primes. The Collatz success indicator f(n) is constant on actual meeting components. Set s=E f=share X. Suppose for each q there is an orbit anchor y_q such that all but an ε_q fraction of the multiples of q meet y_q. Let a_q be the (possibly unknown) success bit of that anchor.

Choose one bit a so that the primes Q_a carrying that bit have S_a=Σ_{q∈Q_a}1/q≥S/2, S=Σ_{q∈Q}1/q. Let M_a=Σ_{q∈Q_a} ε_q/q. Under uniform n on [1,X], the named events q|n are genuinely independent by CRT, even though f and the meeting events need not be independent. Put Z=Σ_{q∈Q_a}1[q|n]. On f(n)≠a, every active event is a column error. Therefore for any 0<η<1,
```
min(s,1−s) ≤ Pr(f≠a)
 ≤ Pr(Z<(1−η)S_a) + M_a/((1−η)S_a)
 ≤ exp(−η² S_a/2) + M_a/((1−η)S_a).
```
For common ε this yields min(s,1−s)≤exp(−η² S/4)+ε/(1−η). The Chernoff step follows by E(exp(−t Z))=∏(1−(1−exp(−t))/q)≤exp(−(1−exp(−t))S_a), choosing t=−log(1−η); the usual elementary estimate on the exponent gives −η²S_a/2. The argument conditions on the *actual* anchor success bits only in its proof; the certificate need not know them.

The published Bessel coefficient uses Σ1/(q−1), differing from S by a bounded amount; its obstruction is quadratic in the interior distance. Here for η=1/2 the receiving cost is S≥16 log(2/b) plus ε≤b/4 to guarantee min(s,1−s)≤b. In particular a target b=1−ρ at Cassidy's calibrated scale ≈.00306086045 would require S≥104 (rounding upward) and ε≤.0007652. A stricter simple rational numerical choice b=6/2000=0.003, ε=1/2000, S≥105 also works: exp(−105/16)+.001<.003. This is a genuine role for the historical 2000 budget as a rational accuracy scale near the calibrated epsilon, not a proof that the calibration itself affects the Collatz dynamics. The bound is on either endpoint; selecting the upper endpoint needs the positivity/branch information. Since δ1>0 and has a limit as in the cited source, improving b cofinally to zero at cutoffs X→∞ would force δ1=1. A single finite successful certificate does not prove a limit.

## Two-valued universality and exactly why it is separate

The user's screenshot states a theorem about computable providers h_P in {-2000,0}, with support on one column, whose nonhalting predicate is equivalent to ∀n P(n)=1. This is a programmable predicate transfer, not an ordinary Collatz orbit realization. The arithmetic gate above uses actual meeting components of the fixed shortcut map rather than arbitrary input providers. To connect an undecidability result to this route would require a uniform computable reduction into that fixed component problem, preserving both the integer starts and the meeting semantics; no such reduction is supplied here. Changing 2000 changes a numerical observer scale, not the proof of universality unless checked in the original specification.

## Next concrete target

The root-source column certification requires X divisible by the product of Q and almost every multiple in each column to meet one anchor. The receiving inequality replaces polynomial mass in inverse accuracy by logarithmic mass, but reciprocal-prime mass grows only like log log of cutoff and CRT product heights are severe. Actual cofinal meeting certificates or a non-grid arithmetic substitute remain necessary. This does not improve the independently reported explicit positive density floor numerically without those certificates, and does not prove Collatz.
