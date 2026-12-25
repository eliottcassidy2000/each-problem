# Near-floor balanced-bit errors must be spread across many strips

Source: [Moore57 address Fourier leakage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_address_fourier_leakage_20261202/README.md). Transfer 667/7425, base1900, conditional on existence.

For the source's balanced bit let e_ij be physical disagreements, even on every strip, E=sum e_ij. Two-column residual independence makes the trace >54; exactly tr=(8/56²)sum e_ij(56−e_ij). Therefore
 sum e_ij(e_ij−2)<54E−21168.
Each nonzero term is a multiple of eight, and each positive e>=4 consumes at least eight. If the sharp count floor E=394 is attained then the left side <=104. Hence at most thirteen strips have >=4 errors. Furthermore let L be the number of strips with positive errors. Since e/2−1<=e(e−2)/8 for positive even e,
 L>=E/2−(sum e(e−2))/8>=197−13=184.
Thus any putative 394-error drawing is not merely sparse in total contacts: errors occupy at least 184 distinct branch strips, with at most thirteen heavier than a two-contact trade. This is an exact distribution certificate for an extremal binary address chart. It does not prove attainability of 394 or nonexistence of a Moore graph. The all-seven-character aggregate remains a separate constraint.
