# The signed power-mean tests are equivalent to pointwise vanishing

For the actual r=r_3 interval maxima and each fixed (d,B), p>=2 as in the [dossier tests](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), write f(n)=log(n/r(n))+d log log n−B and E_p(n)=f(n^(p^2))−f(n^p)^2/f(n). Use a sufficiently large tail with f>=1. Then

    mean_{n<=N} E_p(n) → 0   if and only if   E_p(N) → 0.

This strengthens the [signed-to-absolute mean comparison](https://github.com/eliottcassidy2000/each-problem/commit/8b8b735fe29344deecda510ef0438df7c52e94ef): a nonzero-height spike in the actual error necessarily persists across a comparable interval to its right. It does not prove either vanishing assertion.

## Uniform modulus without excluding any ambient scales

For positive integers a,b the no-carry product gives r(2ab)>=r(a)r(b). Indeed choose extremal digit sets and map (x,y) to x+2a y. In an arithmetic progression equation the discrepancy in the x-coordinate is strictly between −2a and 2a and thus must vanish before the y-equation is read. Both sets are progression-free, so no nonconstant progression occurs.

For X,Y integers with 0<h=Y−X<=X/4, put q=floor(X/(2h))>=2. Subadditivity and the product bound imply

    0 <= log r(Y)−log r(X) <= r(h)/r(X) <= 1/r(q).

Thus the logarithmic loss has a uniform modulus at all scales, not only across good dyadic shells. Even the elementary ternary digit set with digits 0,1 gives r(q)>=c q^(log_3 2); the discrepancy per digit is strictly between −3 and 3. With [Behrend-scale lower bounds, for example Elkin](https://arxiv.org/abs/0801.4310), one has r(q)>=c_α q^α for every fixed 0<α<1.

For every fixed j in {1,p,p^2}, the bound applies at X=N^j,Y=(N+h)^j when h/N is sufficiently small: their relative difference is at most j·2^(j−1)h/N for h<=N. For larger relative differences up to N use the crude r((2N)^j)<=2^j r(N^j). The two logarithmic numerator terms have a Lipschitz modulus in h/N. Together,

    |f((N+h)^j)−f(N^j)| <= C (h/N)^α,   0<=h<=N.

As proved in the linked signed-to-absolute comparison, f(n^p)<=C_p f(n) on a sufficiently large tail by the same digit product. The quotient b^2/a is uniformly Lipschitz on the convex region a>=1, 0<=b<=C_p a. Hence |E_p(N+h)−E_p(N)|<=C(h/N)^α as well.

## From signed means to pointwise values

Let S(M)=sum_{n_0<=n<=M}E_p(n), and let ε_N=N^(-1) max_{N−1<=M<=2N}|S(M)|. For 1<=L<=N, compare E_p(N) to the average over [N,N+L−1]. Then

    |E_p(N)| <= 2N ε_N/L + C (L/N)^α.

If the signed mean tends to zero then ε_N→0. Taking L/N comparable to max(1/N, ε_N^(1/(1+α))) gives |E_p(N)|=O(ε_N^(α/(1+α))+N^(−α)). The reverse implication is the elementary Cesaro theorem. Alternatively, one spike forces an interval of the same sign and fixed relative length, which contradicts small signed prefixes. This does not make dyadic or other sparse sampling alone sufficient, and the scalar oscillator counterexample to inferring the cube test from the square test is unaffected.
