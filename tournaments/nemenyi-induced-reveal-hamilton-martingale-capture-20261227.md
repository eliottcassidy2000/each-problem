# Nested induced-board reveal law

Source: [S110e](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665). The archive's universal coefficient magnitude gives a literal restriction identity. Let Z_n=H_n/EH_n on a fair tournament and Q_{2k}^{(m)} its normalized degree-2k part on the first m named vertices. Use the same orientations, and denote their induced σ-field by F_m. For every m≤n,
E[Z_n|F_m]=1+Σ_{k≥1:2k<m} [(m)_(2k)/(n)_(2k)] Q_{2k}^{(m)}.
Proof: coefficients on a fixed even linear forest with c components have magnitude 2^c/(ambient falling factorial), and their sign is independent of the number of spectators. All supports using any edge outside the induced board average to zero. This establishes exact projective compatibility of the filtered Walsh pieces, including the sign that the archive sometimes omitted.

By orthogonality its explained variance is
Σ [(m)_(2k)/(n)_(2k)]² A(m−2k,k)/(m)_(2k),
with A(s,k)=[x^k]((1+x)/(1−x))^s. The leading term is exactly 2(m)_3/(n)_2². The same formula with m replaced by each intermediate size gives a martingale; the successive explained-variance differences are the exact squared increments. This is not the expectation of a rescaled H_m alone, because degrees have different restriction factors.

If α=m/n is bounded away from zero, the fraction of variance explained is
α³+[2α³−3α²+α⁶]/n+O(n⁻²).
For this, expand degree two as 2α³/n+2(2α³−3α²)/n², degree four as 2α⁶/n², and bound the remaining tail by O(n⁻³) uniformly in the regime. Total variance is 2/n+O(n⁻³). In particular a fraction α of named vertices reveals α² of edges but α³ of the information. For fixed m, the degree-two term gives explained fraction (m)_3/n³+O(n⁻⁴), unless m<3 when the read is constant. The same ratio for any randomly selected independent subset of exactly m labels follows by symmetry.

This is the exact induced-clique branch of the [dense observation frontier](https://github.com/eliottcassidy2000/each-problem/commit/9b880a2d94c8ed03607e4bd15716180d2cf44653), but the second-order term comes from the archive's full disjoint-path bank rather than from wedge extremality.