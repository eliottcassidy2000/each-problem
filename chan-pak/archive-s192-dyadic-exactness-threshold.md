# When a dyadic residue and a size bound force exactness

[S192](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S192.md) programs the required odd residue modulo (2^k) and locates a strong count within (O_k(\sqrt N)) of N. For any candidate count H with that residue, exactness follows as soon as `|H−N|<2^k`. If the construction is one-sided, the half-open window `N≤H<N+2^k` works too, including N and excluding the next congruent value.

A quantitative uniformity target: if an estimate `|H−N|≤C·2^(αk)√N` were valid for a usable growing range of k and some fixed α<1, then the choice `k > (log₂ C + (log₂ N)/2)/(1−α)` would force exactness. Hence a bound known for each fixed k, even with excellent finite checks, is not enough. The proof needs both sublinear exponential growth in the error constant and construction validity at that depth. The nonuniform bank’s number of marked inputs affects cost and validity but is not automatically the approximation constant.

**Next test:** measure the dependence on modulus separately in the bank construction and the two-ended selector; do not substitute the asymptotic fixed-k notation into a k growing with N.
