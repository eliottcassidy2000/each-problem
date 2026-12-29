# S45: exact obstruction to the proposed metric transfer
Source: https://github.com/eliottcassidy2000/math/commit/b2849466d4a750a087ce49b87868e6166cce14b4

Let n>=3, Q=n²−n+1 and ω²=ω−1, |ω|=1. On the quotient Z[ω]/(n−ω) identify a+bω with a+nb mod Q. Define D(r) as the shortest Euclidean length of a representative, and C(r)=min(r mod Q, Q−r mod Q), the ordinary circular distance. These are not interchangeable: for all nonzero r,
D(r) <= C(r) <= sqrt(4Q/3) D(r).
The first inequality uses the centered integer representative. For the second, take a shortest representative: C(r)<=|a+nb|, and Cauchy-Schwarz for the positive quadratic form a²+ab+b² gives the squared dual norm of (1,n) as 4Q/3.

D(1)=D(n)=1 because both 1 and ω are units and every nonzero lattice vector has length at least 1. But C(1)=1 and C(n)=n. Consequently the distortion between these two translation-invariant metrics, even allowing arbitrary global scaling, is at least n and at most sqrt(4Q/3). This proves linear divergence of metric distortion. The sixfold symmetry acts exactly isometrically for D, but not for C, so an Eisenstein-invariant Fourier certificate cannot be justified by treating the circle metric as the quotient Euclidean metric. This is a quantitative obstruction to the proposed direct Kershner transfer, not an obstruction to more sophisticated weighted certificates or a result on unrestricted LRC.

Peer comparison: https://github.com/eliottcassidy2000/each-problem/commit/1c4127c4bba7f88c591fef2d2397a11ba5b3b44e keeps the literal one-dimensional witnesses; neither this lift nor a bounded-height cutoff replaces them.