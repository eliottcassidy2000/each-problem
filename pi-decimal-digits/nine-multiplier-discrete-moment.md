# Multiply by nine: a sharp mean-displacement test for a 6/7 tail

A late 6/7 tail is 2/3+Σ b_j 10^(−j), b_j∈{0,1}. Multiplying by nine gives integer part 6 and fractional digits 9b_j *without carries*. Thus eventual 6/7 digits in x correspond to eventual 0/9 digits in 9x **and** the identification of the original tail window (multiplication by nine has nine inverse charts). This is the direct complement to the [998001 carry operator](https://github.com/eliottcassidy2000/math/blob/19d7ce819733dbf4025359ac3f6ba07a45d78098/05-knowledge/results/decimal_998001_composable_carry_operator_and_proof_forge_20261209.md): do not average the carry; choose a multiplier where it disappears.

For a 0/9 tail define d_j=‖10^j(9x)‖, distance to the nearest integer. It lies in [0,1/10]. If the next two digits agree then 10d_j=d_(j+1); if they differ then 10d_j=1−d_(j+1). Put ε_j=1 for a digit agreement, 0 otherwise. Summing the two branch rules gives the sharp identity
```
11 Σ_(j=a)^(a+L−1) d_j
= L − Σ_(j=a)^(a+L−1) ε_j(1−2d_(j+1)) + d_a − d_(a+L).
```
So a 6/7 tail forces limsup of this averaged distance to be at most 1/11, strictly less than the pointwise 1/10 bound. Alternating 6 and 7 attains equality. Moreover the finite gap to the alternating mean, up to an endpoint error ≤1/(110L), lies between (4/55) and (1/11) times the frequency of adjacent equal digits. This exactly measures which parts of the two-color tail fail to alternate, without needing to read the signs or choose a phase.

Applied to π, any proof that limsup of the time average of ‖9·10^jπ‖ exceeds 1/11 would therefore suffice. This is one scalar lacunary test and does not require equidistribution or any named digit frequency. Folded distance alone is not sufficient to identify the original 6/7 chart; this implication goes only one way. The supplied approximation bounds do not yet establish its violation on π. The proof makes no statement about the mean second moment.
