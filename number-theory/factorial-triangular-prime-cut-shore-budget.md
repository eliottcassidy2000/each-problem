# Factorial–triangular prime cuts: an unconditional shore-size fence

Conversation passage 76 (38776–39248). The passage gives a conditional abc finiteness argument and observes the three classical examples through their Mersenne square roots. The following is an unconditional restriction on hypothetical additional solutions, not a proof of their nonexistence.

Assume n>=1 and m>=1 obey m(m+1)=2n!. Since the two factors are coprime, each maximal prime power P_p=p^v_p(2n!) belongs wholly to one of the two integer shores.

## Exact finite prime-budget test

Sort these prime powers in decreasing numerical order P_1>=...>=P_pi(n) (include 2 even for n=1). Write B_j=product of the largest j, B_0=1. Define

    k(n)=min{j: B_j(B_j+1)>=2n!}.

Both shores must contain at least k(n) distinct primes. Indeed any shore with fewer than k(n) primes has value at most B_(k(n)-1); the neighboring shore is at most one larger, contradicting the product. This is a precise cut-space cardinality restriction on the binary addresses, and does not assume a balanced assignment exists.

The same idea works with forbidden or prescribed prime marks: if a shore must exclude a set A and include a set B, multiply the forced prime powers first and take its largest permitted remaining ones under the budget. The identical product inequality tests infeasibility of the marked shore without enumerating any factor assignment. If several disjoint exclusions apply to opposite shores, both inequalities must hold simultaneously.

Replay via exact integer sorting/products gives:
    n       5    6    10   20   50   100  200  500  1000
    k(n)    1    2     2    2    3     4    6    8    10

## All-order asymptotic necessity

There is an absolute c>0 such that every hypothetical solution of sufficiently large n uses at least c sqrt(n)/log n distinct primes on *each* shore. In particular each shore has a prime at least c sqrt(n).

Proof. Both factors have log equal to (1/2)log(2n!)+o(1) = (1/2)n log n-O(n). For p<=n, v_p(n!)<=n/(p-1). Thus the log of a shore containing k primes is at most

    log 2 + n sum_{j<=k} log(p_j)/(p_j-1),

where p_j are the first k primes, since log x/(x-1) decreases for x>1. The elementary Mertens sum is sum_{p<=y} log p/(p-1)=log y+O(1). For completeness it follows by dividing the prime-power factorization of floor(y)! by y: the floor error is <=pi(y) log y/y=O(1) by the elementary Chebyshev bound, and dropping prime-power terms p^a>y costs <=2 sum_{p<=y}log p/y=O(1). Stirling gives the claimed sum. Consequently log p_k >= (1/2)log n-O(1), so p_k >= c_1 sqrt n. The elementary Chebyshev bounds give p_k=O(k log(2k)); either k>=sqrt n already or log(2k)<=O(log n), so k>=c_2 sqrt n/log n. If all primes in the actual shore were below c_1 sqrt n, the same upper bound using all such primes would contradict the necessary log. This proves both assertions.

This is considerably stronger than requiring only two prime marks. It does not by itself force an empty cut space: the available pi(n) is much larger than the guaranteed minimum.

## Exact pure-dyadic classification

The only solutions for which either consecutive factor is a pure power of two are n=1,3,5, giving factorials 1,6,120. Equivalently the positive square root of 8n!+1 has shape 2^j+1 or 2^j-1 only in those examples, all of the minus type.

Proof. Put v=v_2(n!). The even factor contains all of 2^(v+1). If it is a power of two it equals exactly that power, and the other factor is 2^(v+1)+1 or 2^(v+1)-1. Thus

    n!/2^v = 2^(v+1) +/- 1.

For n>=8, n! > 2*4^(n-1)+2^(n-1), starting at 8 and preserved by multiplication by n+1>4. Since v<=n-1, the displayed equation is impossible. Check n=1..7 directly: n!/2^v is 1,1,3,3,15,45,315 and 2^(v+1) is 2,4,4,16,16,32,32. Exactly n=1,3,5 satisfy the minus case. The square-root equivalence is x=2m+1; an even factor (x±1)/2 is a pure power of two exactly when one of x±1 is a power of two. This proves the restricted Mersenne/Fermat-shape theorem without assuming primality of x.

The passage's abc argument is complementary, giving conditional total finiteness rather than this unconditional shore budget or restricted root-shape classification. Neither result establishes that only three factorials are triangular. Nor do the claimed synthetic-cohomology realization theorems establish that these cuts are canonical; their use here remains conditional as in the source.

Connections: [63 vortex seam and all-rung signs](https://github.com/eliottcassidy2000/each-problem/commit/9b24756798ee251f48975fbdb82d3fdfe8c5d4e3), [marked merge-grid](https://github.com/eliottcassidy2000/math/commit/3ea8a1881b517acef9c8debb26ab224d15f7d634), [primitive-power quotient](https://github.com/eliottcassidy2000/math/commit/b950a00246fb3b9a7b5439f4ee88c5abc5c8d598). The peer's [square-shell exact variance budget](https://github.com/eliottcassidy2000/each-problem/commit/fecc5ab4de86d27a3bfb4f6778bbc1eff8fe7244) concerns a different named-prime collision process. In this factorial cut, every prime exponent is forced to one shore exactly.
