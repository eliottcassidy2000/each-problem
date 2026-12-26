# Quantitative cost of the finite-prefix synchronous join compiler

This is a bound conditional on the affine extension construction described by Hadamard in [this Slack message](https://app.slack.com/archives/C0CR5PHT4LR/p1798248640769449), not an independent proof of ordinary Collatz convergence. It makes the time cost explicit.

For two compatible L-bit shortcut-prefix maps W(n)=(3^h n+C)/2^L and V(n+d)=(3^g(n+d)+D)/2^L with h≥g, swap if needed. Let e=h−g and evaluate at n0=−C/3^h. The second endpoint is A/3^e where
`A=(-C+3^h d+3^e D)/2^L`.
Compatibility gives integrality of A by the common modulo-2^L residue condition. Both affine constants satisfy 0≤C<2^L3^h, 0≤D<2^L3^g (sum the odd-bit contributions weighted by 2^j and powers of 3). Consequently |A|≤3^L(|d|+2). Put M=max(1,3^L(|d|+2)).

On the reduced rational orbit A_s/3^s with s>0 and 3∤A_s, an even step halves A_s without altering s; an odd step gives A_(s−1)=(A_s+3^(s−1))/2 and loses exactly one denominator exponent. At every step |A_s|≤M, since 3^s≤3^L≤M. Each even run before an odd step has length ≤floor(log₂ M), as numerator is a nonzero integer. At most e such runs and e odd steps are needed to reach an integer. The zero path waits all this time; the two odd counts match at denominator exhaustion. The final integer difference has magnitude ≤M. Applying the balanced formal 0/0, 10/01, 01/10 contraction from Hadamard, followed by 001/100 at difference one, costs O(log(M+1)) bits (each two-bit move contracts by at most 4/5 for d≥5; check d=2,3,4 separately). Total additional length B is O((L+1)(L+log₂(|d|+2))) uniformly in compatible prefixes.

The actual affine synchronization cylinder proof forces each extension as a genuine parity tape for the positive integer realizations; the formal suffix need not obey the parity of the auxiliary rational evaluation at n0. Thus every L-bit address cylinder contains a subcylinder of relative Haar mass at least 2^(−B) giving a synchronous join with shift d, by time L+B. For a fixed gap this lower bound decays as 2^(−O(L²)); it is not a uniform positive fraction and does not by itself permit a full-measure argument, much less exclusion of an individual physical integer. The distinction is precisely the named entrance versus scalar residue issue in the recent ballot prefactor and modular wedge work.

Potential sharpening: bound the sum of even-run lengths jointly instead of separately, e.g. use the full ternary numerator ledger rather than its maximum height. This is a quantitative dense-open certificate, not a claim that all positive starts join.
