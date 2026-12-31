# A single power test already determines both shift parameters

For the [dossier tests](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), put g(n)=log(n/r_3(n)), f(n)=g(n)+d log log n−B, and E(n)=f(n^(p^2))−f(n^p)^2/f(n) for a fixed p>=2. Suppose f has the standard growth c(log n)^κ<=f(n)<=C(log n)^(1/2) eventually, for some κ>0, from the Kelley–Meka and Behrend-scale bounds. The fixed shifts do not affect this hypothesis if κ is chosen smaller than the available lower exponent.

If E is merely bounded on the tail, there is one constant A in [p^κ,p^(1/2)] such that

    f(n^p)−A f(n) = O(sup_{x>=n}|E(x)|).

In particular if the signed test passes, the right hand side is o(1) by the [pointwise equivalence](https://github.com/eliottcassidy2000/each-problem/commit/1960540db6af1b9514928c41007aa6f5fd28db20). If Q(n)=g(n^p)/g(n), then Q(n)→A>1. The nonzero denominator in the previous parameter calculator is therefore not a separate hypothesis once a test passes.

Proof: let q(n)=f(n^p)/f(n). The exact difference q(n^p)−q(n)=E(n)/f(n^p) is summable along every p-orbit by the lower power bound. Its total absolute tail is uniformly O(sup_{x>=n}|E(x)|/(log n)^κ). The orbit limit A_n is positive for all sufficiently large n: otherwise q(n^{p^j})→0 so f(n^{p^j}) eventually decreases, contrary to growth. Taking logs of consecutive ratios, then averaging them, gives p^κ<=A_n<=p^(1/2). The partition inequality r(Y)<=ceil(Y/X)r(X) for Y>=X gives g(Y)>=g(X)−log 2, hence f(Y)>=f(X)−log 2 since d>=0. For any large fixed bases X<Y<X^(p^J), compare X^(p^k), Y^(p^k), X^(p^(k+J)). The quasi-monotonicity and divergence force the exponential growth rates along the three orbits to agree. Hence A_n=A is the same for all bases. The uniform tail estimate now guarantees q(x)>=1+c_0 for every sufficiently large x. Re-sum the exact difference using f(n^(p^j))>=(1+c_0)^j f(n), proving the displayed rate. The unshifted Q differs from q by o(1), since the shifts are only O(log log n).

## A parameter-free read

Let E_0(n)=g(n^(p^2))−g(n^p)^2/g(n), and define on a tail where Q is separated from one

    U(n)=E_0(n)/(Q(n)−1)^2,
    L(n)=log log n−2 log(p)/(Q(n)−1).

There is *at most one* (d,B) passing this single power test. If it exists, its parameters have the unique raw reads
     
    d = −lim U(n)/log log n,
    B = lim [U(n)+d L(n)].

Conversely, if Q is separated from one, these two limits exist, and the first read d is nonnegative, then the test passes with the returned B. This follows from the [exact parameter-response identity](https://github.com/eliottcassidy2000/each-problem/commit/1a72732961bd926a58da0d968f308a24c8ff4513): E=E_0+(Q−1)^2(d log log n−B)−2d log(p)(Q−1)+o(1). The discarded square is o(1) by the lower power growth, and Q is bounded above by partition and no-carry product estimates. Thus E=(Q−1)^2[U+dL−B]+o(1). Together with pointwise equivalence the reads follow in both directions. This removes both the search over (d,B) and any conditional subsequence division by a vanishing denominator; it does not establish either limit for the actual maxima.
