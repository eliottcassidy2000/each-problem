# A tight ancestry budget leaves no hidden loss between marked entries

[Reviewed S204, minimum-start ancestry](https://github.com/eliottcassidy2000/math/blob/b24f5de0ea0cf7fe9bfab803b378307a946451e9/session204/minimum-start-spine/PROOF.md). Let k_i be the selected minimum-start budgets, m_i the number of actual marked entries in the next core, and q_i the tail product. The exact parent law is (k_i=q_i\sum_{a\in A_i}s_a), and the next selected k_(i+1) is the smallest summand.

Define (d_i=k_i-q_i m_i k_{i+1}\ge0). This is exactly (q_i\sum_{a\in A_i}(s_a-k_{i+1})), so it vanishes iff every actual entry ties for minimum. Unrolling along the ancestry down to the singleton gives the exact identity
`k₀ = Π_i(q_i m_i) + Σ_i d_i Π_(j<i)(q_j m_j)`.
Thus equality in the old product bound occurs precisely on an ancestry whose entire entry set ties at every stage, and the first nontied entry costs at least the cumulative preceding multiplier times q_i. For example a product already equal to k₀−1 forces any single nonzero d_i to have all preceding multipliers and q_i equal to one. This is a cheap exact filter for the low-budget search: compare the named entry list to the available integer slack before reconstructing whole tail families.

This counts observable entry imbalance and does not remove the need for joint incidence marks or prove recursively returning coverage.
