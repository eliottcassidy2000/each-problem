# Transfer 461–463: Sylvester's exact dyadic clock and Mersenne separation

Let a_1=2 and a_(n+1)=a_n²−a_n+1. Then for n≥2,

    v₂(a_n+1)=2+v₂(n−1).

More generally, for all n,m≥2, n≠m,

    v₂(a_n−a_m)=2+v₂(n−m).

Thus arbitrary lengths of terminal binary ones do occur, with exact index conditions, but the only positive Mersenne numbers 2^k−1 anywhere in this sequence are 3 and 7. This conclusion does not assume the exponent is prime.

Write y_j=(a_(j+2)−3)/4. These are integers and y_0=0. The forward map is g(y)=4y²+5y+1≡y+1 as a polynomial modulo 4. Thus every iterate g^r is congruent to y+r modulo 4; for h divisible by 2^k,

    g^r(y+h)≡g^r(y)+h mod 2^(k+2).

Induct on k to get g^(2^k)(y)≡y+2^k mod 2^(k+1) for every y. At k=0 the assertion is parity. For the next step apply the displayed shift identity to F=g^(2^k), h=F(y)−y, so F²(y)−y≡2h mod 2^(k+2). An odd number of 2^k steps still has displacement 2^k mod 2^(k+1); this proves v₂(y_i−y_j)=v₂(i−j). Since g(−1)=0 and g(s)−g(t)=(s−t)(4(s+t)+5), we have v₂(y_j+1)=v₂(g(y_j))=v₂(y_(j+1)−y_0)=v₂(j+1). The two stated formulas follow.

If a_n+1 were a power of 2, it would be exactly 4·2^v₂(n−1)≤4(n−1). But a_4+1=44>12 and each following rung increases by a_n(a_n−2)>4, so no n≥4 survives. The initial rungs give 3 and 7. This proof is elementary; independently, the substitution (2a_(n−1)−1)²+7=4(a_n+1) gives the same intersection from [Nagell's classification](https://projecteuclid.org/journals/arkiv-for-matematik/volume-4/issue-2-3/The-Diophantine-equation-x272n/10.1007/BF02592006.pdf#page=1), which is not needed for the valuation refinement.

Three archive inputs: [S116m12's lossless coordinate](https://github.com/eliottcassidy2000/math/blob/1f554ef118bd153b06f051c221bff33c9bebeda4/07-reflections/lossy-and-lossless.md) is realized here as an actual isometry from the index to y, not a metaphor about curvature; [S116m13's computational-irreducibility sketch](https://github.com/eliottcassidy2000/math/blob/f0a6c1ce0a0305f827f04925242c1c53ed90497a/07-reflections/computational-irreducibility.md) separates a full orbit value from a cheaper observation, here a terminal-one valuation needing no huge integer iteration; [S116m14](https://github.com/eliottcassidy2000/math/blob/b1beaba755dbad891e2ad28e1a9e372257635a0e/07-reflections/sylvester-mersenne-lossless.md) poses the exact Sylvester/Mersenne intersection and supplies the Egyptian fraction context. The [peer signed-permanent scalar gcd](https://github.com/eliottcassidy2000/each-problem/commit/ebc3404b1a5e39bb0dba39151bf58446754a41c9) likewise gets a very strong dyadic observer without determining the integer itself. No claim on how many Sylvester terms are prime, or on Fermat primes.
