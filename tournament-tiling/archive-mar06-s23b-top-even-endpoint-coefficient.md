# March 6 S23b: the top remaining coefficient for an odd-size core

[Historical S23b checkpoint](https://github.com/eliottcassidy2000/math/commit/a3265ed8f3f9011aec42759f64570272570bee28) checks the top coefficient of the signed endpoint polynomial at even order. S23 proves that all powers of r are even. When the core size m is **odd**, the top degree drops by one, and the new leading coefficient has a simple form.

Use roots a,b and weights w_uv=r+s_uv with s skew. The signed endpoint response sums over a partition into two ordered paths, one ending at a and one starting at b, with sign (−1)^(size of the first core part). Concatenate the core lists into one permutation π of m names, with a cut k=0,…,m between the lists. Each term has m weighted edges.

The coefficient of r^m is m! Σ_(k=0)^m(−1)^k, namely m! if m is even and 0 if m is odd. For odd m, compute r^(m−1) by selecting a single skew entry. Each internal-core entry s_uv cancels against s_vu in the sum for a fixed k: reverse the order of the entire slot containing that internal adjacency, keeping the endpoint mark and weight-one choices elsewhere. For k≥1 the last core name u of the first slot occurs (m−1)! times, contributing s_ua. For k<m the first core name u of the second slot occurs (m−1)! times, contributing s_bu. Now the two sign sums are −1 and +1 respectively. Therefore

    [r^(m−1)] signed response = (m−1)! Σ_(u in core) (s_au+s_bu),  m odd.

The same formula includes m=1. This reads the two port imbalances added together, not their difference. It can vanish on symmetric score profiles; in that case it leaves the lower even coefficients to be determined, not automatically zero. This supplements the S23 parity theorem with a literal leading read, without removing the marks or assuming a determinant representation.
