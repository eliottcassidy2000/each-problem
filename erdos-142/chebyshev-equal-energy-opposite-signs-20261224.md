# Erdős 142: equal collision energy, opposite Chebyshev positivity

Follow-up to the [degree-four backtrack compensation](https://github.com/eliottcassidy2000/each-problem/commit/4ba6b7c1f910c8f64df8a83742e9c7a4674b6af5). Write μ for the symmetric nonlazy jump law and ψ for its Fourier transform. With 0<q<1, a=(1−q)/q and c=1/q, the numerator is 1+T₄(a+cψ). At a nonzero x its inverse Fourier coefficient is
```
A₁ μ(x)+A₂ μ²(x)+A₃ μ³(x)+A₄ μ⁴(x),
A₁=c(32a³−16a), A₂=8c²(6a²−1), A₃=32ac³, A₄=8c⁴,
```
where μ^j denotes convolution. The positive normalization is the same for every bank.

## A flat positive bank with arbitrarily small energy

Take μ uniform on H minus zero for an odd additive subgroup H of size 2r+1 in the ambient group. At characters trivial on H, ψ=1; elsewhere ψ=−1/(2r). For every Chebyshev degree m, the normalized kernel from the peer discussion is in [0,1] and equals 1 when ψ=1. Thus for some f∈[0,1] its inverse Fourier coefficients are exactly f δ₀+(1−f)U_H, where U_H is the uniform subgroup law. All coefficients are nonnegative at every q and m, while h=Σμ²=1/(2r) tends to zero. The same argument applies to any normalized scalar filter valued in [0,1] on the relevant input interval. This is positivity, not an on-time return guarantee.

## A flat negative bank, same ambient group and same energy

Choose B≥11 and an odd modulus P divisible by 2r+1 with P>10B^r. Let the 2r jumps be the uniform signed powers ±B^i, 0≤i<r. Any equality of a sum of at most four jumps to x=1+B is digitwise: the modulus does not wrap the comparison, and in a zero sum of these powers with coefficient magnitudes at most five the leading term cannot be cancelled by lower ones. Thus μ(x)=μ³(x)=0, μ²(x)=2/(2r)², and μ⁴(x)=24(r−1)/(2r)^4. In fact a four-jump realization consists of the two target increments and one cancelling pair. There are 24 orderings for each of the r−2 other indices and 12 for either target index. All possible realizations are counted. The ratio is 3(r−1)/r². Hence the coefficient at x is negative exactly when
```
q²−6(1−q)² > 3(r−1)/r².
```
At q=3/4 and r=15 this reads 3/16>14/75, with exact margin 1/1200. Both banks are on the same group and have h=1/30, but one has positive convolutions at every degree and the other already fails at degree four. For q near one the contrast persists as r→∞. Both banks are synthetic; neither is asserted to be realized by near-extremizer weights. The subgroup example shows that actual short relations can supply all the compensation, while the dissociated bank shows that no return proof based on positivity can replace those relations by collision energy alone.

Archive lenses: [literal slot occupancy](https://github.com/eliottcassidy2000/math/commit/c39b56591b70b793ed6f9a594d68bbbd3a706fe8), [lattice/ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5), and [fixed-weight cyclic extrema](https://github.com/eliottcassidy2000/math/commit/8b9769fd07e131a2ec37599769557d3950ad7141). Next actual-extremizer test: determine whether the weighted endpoints of negative two-jump coefficients are repaid by nontrivial four-jump relations inside the physical Fejér window. Neither signed mean nor the fixed-length asymptotic follows.
