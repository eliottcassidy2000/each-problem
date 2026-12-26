# S90dn: exact common denominator of the weighted physical spectrum

The [S90dn archive](https://github.com/eliottcassidy2000/math/commit/f5851d2bc471b82de1e151c61d5e4853ac591930) predicts the odd part of M=binom(n,2) as the common denominator. Instead the exact least common denominator, for n>=4, is M/gcd(M,2) on the ordinary quotient and M/gcd(M,4) after merging converse.

All ordinary eigenvalues are 1−2j/M. Their denominators divide M/gcd(M,2). Degrees 2 and 3 both occur: the wedge gives the centered square score sum and the three-edge star gives the cube score sum (see [cubic mode](https://github.com/eliottcassidy2000/each-problem/commit/262e7d8b7e9b13b8a226ac7818958e1ad0cdfde9)). Their denominators have least common multiple M/gcd(M,4,6)=M/gcd(M,2). Merging converse removes odd degrees, so all remaining denominators divide M/gcd(M,4), which degree 2 attains. At n=3 both denominators are 3. At n=8, M=28: the ordinary denominator is already 14 rather than 7; at n=16 both quotients retain powers of two (60 and 30 respectively).

The [cut-order hierarchy](https://app.slack.com/archives/C0CR5PHT4LR/p1798284006585179) also distinguishes the first degree surviving a signed projection from the whole degree bank. Its probability law is different: it is not an arithmetic explanation of this denominator.
