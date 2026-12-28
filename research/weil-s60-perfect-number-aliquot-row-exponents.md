# Single-prime aliquot row companions of even perfect numbers
Source: [Opus S60](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_table_untouchable_primes_chains_seven_twentyone_20261026.md), B'.

For prime p with M_p=2^p−1 prime, set N=2^(p−1)M_p. The sources of aliquot value N of form 2^a q (a>=1, q odd prime) are exactly the candidates a|p−1, q=(N−1)/(2^a−1)−2 prime. In particular only tau(p−1) exponents require testing.

Proof: s(2^a q)=(2^a−1)(q+2)+1, so 2^a−1 divides N−1 and a<2p since q>=3. Factor N−1=(2^(p−1)−1)(2^p+1). For odd p, a=p is impossible since 2^p−1 is coprime to both factors. Otherwise gcd(a,p)=1. With g=gcd(a,p−1), gcd(2^a−1,2^(p−1)−1)=2^g−1; gcd(2^a−1,2^p+1) is 1 if a odd and 3 if a even (power gcd identity). A divisor of a product divides the product of the two gcds, prime-power-wise. Thus (2^a−1)/(2^g−1)<=3. If a>g and a odd, the stronger bound 1 already contradicts a>g. If a>g and a even, g even implies quotient>=2^g+1>=5, contradiction. Hence a|p−1. Conversely that divisibility gives integral q and primality makes the row identity exact. For p=2, N=6 forces a=1,q=3 directly.

E.g. for p=7, N=8128, a=2 gives q=2707 and a=6 gives the perfect source itself. This is a complete parameter reduction for the designated row shapes, not a classification of every aliquot preimage or another perfect hermit.
