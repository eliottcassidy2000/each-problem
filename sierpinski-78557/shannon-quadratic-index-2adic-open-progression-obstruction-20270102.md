# The dyadic product constraint alone cannot cap the weighted quadratic index

Follow-up to [the square-root log denominator tariff](https://github.com/eliottcassidy2000/each-problem/commit/a6551e5048274dcb939a0a27e04551a2c58c972c) and Ramanujan's question (Slack 1798913960.424669). Fix positive integers u,v,C,k, N=1+k2^n. Consider the local equations
g h=N, u g²+v h²+C=m N, g,h∈Z_2^×, m∈Z.
There is a FIXED nonempty arithmetic progression of integer m, independent of n, for which these equations have a 2-adic solution for every sufficiently large n. It includes arbitrarily large positive m, as well as growing indices satisfying the real square-root-log size bound. Thus a local dyadic test alone, without a physical height restriction on the representatives or other global data, cannot cap m.

Proof: choose an odd positive integer g0 with u g0⁴≠v (one of 1,3 suffices). Define F_n(X)=u X⁴+(C−mN)X²+v N². Modulo 2^T choose
m ≡ u g0²+v/g0²+C .
With n≥T we have N≡1 mod2^T and F_n(g0)≡0 mod2^T. At the formal center N=1, m=u g0²+v/g0²+C, the derivative is 2(u g0³−v/g0), a nonzero 2-adic integer. Let e be its valuation and take T=2e+1. For every m in the chosen progression and n≥T, the derivative has exactly valuation e, since the change is a multiple of 2^T. Strong Hensel gives an odd g with F_n(g)=0 and g≡g0 mod2^(T−e). Take h=N/g. The two local equations hold, and both factors are units. Original congruences G|aH²+c,H|bG²+d are vacuous at 2 for units, so they add no local dyadic obstruction here.

Example u=v=C=1: choose g0=3, derivative 2(27−1/3)=160/3 has v2=5, so T=11. Every m≡u·9+v/9+1 mod2048 and n≥11 admits a local pair (the residue is 1479). The actual global symmetric integral descent still bounds m; the open local progression demonstrates precisely what the dyadic-only test forgets. For this example 9 inverse mod2048 is 1593, so the residue is 1603 modulo 2048; use the latter direct computation. More generally compute the modular inverse of g0², never a real fraction.

Archive lenses: [signed CRT fibers](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67), [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). No assertion that these local pairs have integral representatives with the prescribed product, no primality conclusion, and no contradiction to the global denominator tariff.
