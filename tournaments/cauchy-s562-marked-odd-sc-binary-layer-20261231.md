# S562 transfer: the odd self-converse colour coefficient has exact first binary layers

Source [actual S562 proof/script](https://github.com/eliottcassidy2000/math/commit/5d36bb93b381c0b81e05c136bac2c78580556015) establishes the odd self-converse partition identity and explicitly attributes the earlier known formula. Our [S561 pair gauge](https://github.com/eliottcassidy2000/each-problem/commit/971d8b149c91fe97cef00043280dfc6ccf698a50) gives the actual colour interpretation. Refine by weight of the fixed-point colour.

Let F_m(x) count edge-two-coloured tournaments with vertex two-colouring, weighted by number of vertices of the second colour. Then F_m(1)=SC(2m+1), F_m(0)=SC(2m). Write B(w,v)=[x^w]F_(w+v)(x), w,v>=1 and m=w+v. Burnside on separately named colour shores gives
    B(w,v)=sum_(a odd partition of w, b odd partition of v) 4^c(a union b)/(z(a) z(b)).
Note the denominator uses *separate* multiplicities even when the same cycle length occurs on both shores. For each term with r total cycles the valuation is
    m-r+2 sum_(i<j) gcd(d_i,d_j)-sum_(j,colour) v2(m_(j,colour)!).
Repeated non-one cycles cost at least four in the doubled gcd excess per repeated pair, dominating the factorial savings. Only repetitive ones within a colour shore can give the minimum.

The following formulas describe a definite first potentially nonzero binary bit; when the bit is 1 the stated exponent is the exact valuation.

## Both weights odd
Put g=gcd(w,v).
* If g=1 or 3, the valuation is exactly m+2g-2.
* If g>=5, divisibility by 2^(m+7) holds, and the normalized bit is
    1[w>=3 and gcd(w-2,v)=1] + 1[v>=3 and gcd(v-2,w)=1] mod 2.

Proof: r=2 contributes the single one-cycle partition on each shore at exponent m+2g-2, with odd denominator. For r=4 the two colour sizes are cycle counts (3,1) or (1,3); factorial valuation is at most 1. Minimum exponent m+7 occurs exactly with two ones and a third odd part on the three-cycle shore, coprime to the other shore's lone part. The formula includes the three-ones case. For r>=6 use sum gcd>=binom(r,2) and factorial valuation<=r-2, giving exponent at least m+r^2-3r+2 which is larger. If g>=5 the r=2 term has exponent >=m+8 and cannot contribute to the first displayed bit.

## One odd, one even
Write o for the odd weight and e for the even weight. If e=2, valuation is exactly m+2. If e>=4, divisibility by 2^(m+3) holds, and the normalized bit is the parity of the number of unordered odd pairs a<b with a+b=e and gcd(a,b)=gcd(a,o)=gcd(b,o)=1.
Proof: r=3 has two cycles on the even shore. If both are ones (e=2), the denominator's factorial gives exactly one binary factor and all gcds are one. Otherwise a repeated equal part a>=3 creates at least four gcd excess for at most one factorial factor; minimum exponent m+3 therefore arises exactly at the pairwise coprime, distinct decompositions. For r>=5 the general lower bound above is already larger.

## Both even
Let d=1[w=2]+1[v=2]. Divisibility by 2^(m+8-d) holds, and the normalized bit is the parity of pairs of unordered odd decompositions a+b=w, c+d'=v such that the four parts are pairwise coprime (ones can repeat). The two shores remain distinguished. For r=4 both shores have two cycles; only the shore of size two can save a factorial bit without paying a strictly larger gcd penalty. The terms with every pairwise gcd equal to one have exactly the stated exponent, and everything else lies above it. Higher r>=6 obey the same general lower bound. This is an exact finite arithmetic register for the leading weight-resolved bit, not the bit of the total SC count.

Independent exact integer replay over all 230 positive weight pairs with 3<=m<=22 verified these formulas: compute the two-partition Burnside numerator with common denominator w!v!, divide exactly, and compare the lower bits. Thus summing over weights is not needed to read their first potential binary layer. Note the zero-weight endpoints are the separate even mirror and are not included here.

Three archive lenses: [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5). Compare the S560 scalar low-bit tariff: the separate vertex colours preserve the shore multiplicities, rather than forgetting them in the unmarked total.
