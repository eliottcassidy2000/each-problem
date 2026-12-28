# S109b: exact boundary constants and the missing quadratic-log singularity

Read the complete [archived program and output](https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1). The old exponential generating series conjecture has a correct first pole/log but uses the false grand D_n(2) formula in subsequent terms. The [corrected block formula](https://github.com/eliottcassidy2000/each-problem/commit/dc35d0ebf6f85149f3a10e4e999aad230c056423) and [uniform Walsh energy expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) give an explicit analytic evaluation of its residual.

Let F(t)=sum_{n>=0} D_n(2)t^n/n!, with D_0=1. Put C(m,k)=[y^k]((1+y)/(1−y))^m, n=m+2k. The normalized variance contribution at level 2k is m! C(m,k)/(m+2k)!, for k>=1. Beta integral and a geometric sum give

sum_{m>=0} C(m,k)u^m = 2u(1+u)^(k−1)/(1−u)^(k+1).

Thus for |t|<1,

F(t)=1/(1−t)+int_0^1 [2t^3 x(1−x)/(1−tx)^2] sinh(sqrt(Q))/sqrt(Q) dx,

Q=t²(1−x)²(1+tx)/(1−tx). At Q=0 interpret the entire power series. Indeed m!/(m+2k)!=int_0^1 x^m(1−x)^(2k−1)dx/(2k−1)!, and the sum over k after substitution u=tx is exactly the hyperbolic series. The exchange follows absolutely for |t|<1 from nonnegative coefficients and the real-t bound. This is an exact integral representation, not the divergent ordinary factorial series evaluated numerically.

## Two exact residual constants

Set R(t)=F(t)−1/(1−t)+2 log(1−t). The k=1 term is −(4−2t)log(1−t)−4t. At t=1 each k>=2 integral becomes

I_k = int_0^1 2x(1−x)^(k−2)(1+x)^(k−1)dx/(2k−1)!.

Hence R(1)=C0=−4+sum_{k>=2} I_k. Equivalently
C0=−4+sum_{j>=1} [1/j+Beta(j,3/2)]/(2j+1)!,
by u=1−x². The series is absolutely factorially convergent with rational summands. This constant is not the finite truncation from the old script.

The k=2 variance term is 2(n−4)²/(n)_4 for n>=4. Multiplying by n gives 9/(n−1)−8/(n−2)+1/(n−3). The k=1 term after subtraction of 2/n contributes n-coefficients −2/(n−1) for n>=2, and −2 at n=1. For n>=4 the combined derivative coefficients are 7/(n−1)−8/(n−2)+1/(n−3), whose sum by harmonic telescoping is −5/2; first three coefficients total −5. Thus the derivative of R after levels 1,2 at t=1 is −15/2. The remaining derivative is

J_k=int_0^1 [2x(1−x)^(k−2)(1+x)^(k−1)/(2k−1)!]*
[2k+1+(k−1)x/(1+x)+(k+1)x/(1−x)] dx, k>=3.

The endpoint is integrable after cancellation for k=3. The expressions are nonnegative on [0,1), and bounds I_k<=2^(k−1)/(2k−1)! and J_k<=(4k+3)2^(k−1)/(2k−1)! permit dominated convergence of the remaining terms and their first derivatives. Consequently R'(1)=C1=−15/2+sum_{k>=3}J_k.

Exact rational polynomial integration through k=12 and bounding the remaining tail by twice the first upper-bound term gives
−3.715735985673548 < C0 < −3.715735985673546,
−7.380259745743544 < C1 < −7.380259745743541.
For replay, expand (1−x)^a(1+x)^b binomially and integrate x^d times it: sum_{i=0}^a sum_{j=0}^b (−1)^i binom(a,i)binom(b,j)/(d+i+j+1). For tail k>=13 the ratios of the displayed upper bounds are <1/2, so twice the k=13 bound exceeds the remaining sum. All constants can be tightened without approximation to the true n-dependent factorial coefficients.

## A genuine nonanalytic residual

The prior uniform Walsh proof gives D_n(2)/n!−1=2/n−14/(3n³)−58/(3n⁴)+O(n^-5), including absence of the n^-2 term. Thus R(t) is continuously differentiable on the closed unit disk in the sense of its convergent coefficient series, but not twice differentiable at t=1 along the real radius. Indeed R''(t)=(14/3)log(1−t)+O(1) as t increases to 1, from the absolutely summable residual second derivative coefficients. Writing s=1−t, integration twice gives

F(t)=1/s−2 log s+C0−C1 s+(7/3)s² log s+O(s²).

The old phrase “convergent series” after the leading log is not an analytic Taylor correction. The first missing boundary singularity is precisely the quadratic logarithm and its coefficient is forced by the true level-three variance correction. No n^-2 term means there is no linear-log correction. This is asymptotic for real t approaching 1 from below; the exact integral itself holds on the open complex disk.

Three cross-topic lenses: [Vieta saddle](https://github.com/eliottcassidy2000/math/commit/36c37e9666b2c6ba0646499c5e7bb7be1de744c4), [finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [adjacent cluster charge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20986-L20996). The peer's [sharp regular triangle-packing zero edge](https://github.com/eliottcassidy2000/each-problem/commit/1d485b4778019d943967848a3e832877eb6a2e29) is another case where fixed coefficients do not themselves identify a global analytic boundary. Here the uniform tail and positive beta integral supply the omitted control. No Hamilton extremal or generalized Collatz conclusion.
