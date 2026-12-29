# The unsigned difference gcd has a closed binary valuation

Let D_n be the gcd of differences M_j(T)−M_j(T') of raw positive forward moments of the same order j, over all tournaments on n≥3 vertices. Use the [exact ordinary affine-lattice gcd](https://github.com/eliottcassidy2000/each-problem/commit/a9b9f095c66259b4972588f9bb14dbf3a9788bbb): the generators are 2 k! b! S(n−2h,b), with b=n−k≥1 and 1≤h≤floor(k/2). Define m(u)=max(0,floor(log2 u)−v2(u+1)). Then

    n odd:  v2(D_n) = v2(n!) + 1 − m(n).
    n even: v2(D_n) = v2(n!)     − m(n/2).

For odd n, a binomial coefficient attaining the maximum binary carry count m(n) can always be chosen with even lower index k (complement interchanges parity). If m(n)=0 take k=2. The generator with h=k/2 has Stirling multiplier 1; no generator can have fewer factors of two.

For n=2s, write F(j)=(2j)!(2s−2j)!. At even b=2j the factorial product is F(j). Minimizing its valuation over 1≤j<s gives v2(n!)−m(s), by deleting the zero units bit from Kummer’s subtraction. Choosing h=k/2 realizes one more factor of two than this minimum. The actual minimum comes instead from odd b=2j−1. Then k is odd and
    v2(k!b!)=v2(F(j))−v2(2j).
For each even N=n−2h the [reflected Stirling lemma](https://github.com/eliottcassidy2000/each-problem/commit/4d24e4328fe533b41ffbb8a02bb4cae93080c274) gives v2(S(N,2j−1))≥v2(2j)−1, so after the leading multiplier 2 every generator has valuation ≥v2(F(j)). This is sharp for any minimizing 1≤j<s: choose h=(k−1)/2, then N=b+1 and S(b+1,b)=binom(b+1,2)=j(2j−1), of valuation v2(2j)−1. The excluded endpoint j=s gives no lower valuation in any case.

Combined with the previously proved odd-prime valuations this determines D_n completely. This is different from both the absolute unsigned gcd G_n and the [signed raw-moment gcd](https://github.com/eliottcassidy2000/each-problem/commit/3b987832427b97d59a7dcf52aaed61c089702c47). An exact consequence for the absolute gcd at even n: its binary valuation is either v2(D_n) or v2(D_n)−1, never farther away. To check the remaining bit it suffices to test only those j for which binom(s,j) has maximum valuation, since all other transitive generators already meet v2(D_n). At even b=2j the transitive generator cannot fall below that floor, so only b=2j−1 is relevant. This narrows the absolute problem to one normalized Stirling parity on the maximal borrow interval, but is not necessary for the formula for D_n.

Archive lenses: [the oriented parity obstruction](https://github.com/eliottcassidy2000/math/commit/dea5e1b6abc48d7c8eb9d94b96a52b78462d4cee), [the exact reflection cancellation locus](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), and [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9).
