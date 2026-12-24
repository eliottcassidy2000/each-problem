# S90ap: first wrap window for k-nacci traces

[Historical source](https://github.com/eliottcassidy2000/math/commit/112f4611f5826e0e5b14c8f00f1243926e087426). Let M_k be the companion with characteristic polynomial y^k−y^(k−1)−⋯−1. Multiplying the reciprocal polynomial by 1−z gives (1−z)det(I−zM_k)=1−2z+z^(k+1). Therefore

    tr(M_k^r) = 2^r−1 − r Σ_{j=1}^{floor(r/(k+1))} (−1)^(j−1)/j · binom(r−kj−1,j−1) · 2^(r−(k+1)j)

for r≥1, using the following coefficient calculation. Expand −log(1−2z)+log(1−z)−log(1+z^(k+1)/(1−2z)); the coefficient of z^r times r is the trace. In the j-th term the coefficient of z^(r−(k+1)j) in (1−2z)^(-j) is binom(r−kj−1,j−1)2^(r−(k+1)j).

In particular the historical unwrapped segment r≤k gives 2^r−1. Throughout the entire first wrap k+1≤r≤2k+1 the exact correction is r·2^(r−k−1), not merely the first value k+1. The second wrap begins at 2k+2, where it adds k+1 back to the trace relative to the first-wrap formula. This is a generating-function identity for a recurrence, not a criterion for Mersenne primality.