# Prime sum/product switches: odd-gap divisor law and prime-gap collapse

A prime switch of gap h>0 is four distinct primes paired so the higher sum is larger by h while its product is smaller by h (equivalently their star values a+b+ab coincide). Sort the four primes a<b<c<d. The two possible non-extreme pairings have larger sum and product simultaneously, so the pairs must be {a,d},{b,c}. Put b=a+r,c=a+s, 0<r<s. Then d=a+r+s+h and bc-ad=rs-ah. Hence exact condition rs=(a+1)h.

For odd h, parity of the sums forces a=2. The complete finite bank is
r s=3h, r<s, 2+r,2+s,2+r+s+h all prime.
Conversely each such divisor pair yields a switch. The h=1 case is exactly {2,3,5,7}; the h=3 bank is empty (r=1,s=9 yields 15). The count of distinct odd h<=X admitting a switch is O(X loglog(3X)/log(2X)): r<=sqrt(3X), r+2 prime, and s+2 prime with s<=3X/r. The standard elementary prime upper bound gives O(X/(r log X)) possibilities for each r (small r handled as well). Summing over shifted primes r+2<=sqrt(3X)+2 uses sum_{p<=Y}1/p=O(loglog(3Y)), from partial summation. This counts representations, hence also gaps, and proves zero density without assuming the simultaneous primality of the extreme.

For a prime gap h=p>3, only r=1,s=3p or r=3,s=p are possible (if p=5 or larger). In the second case p+2 must be prime, forcing p=2 mod3, but the largest prime would then be 2p+5=0 mod3, impossible. Thus a prime gap p>3 is realized iff 3p+2 and 4p+3 are both prime, and the switch is then unique:
(2,4p+3) versus (3,3p+2).
The triple of linear forms p,3p+2,4p+3 is admissible: p=2 and3 each leave nonempty residue classes, larger primes exclude at most three. Therefore the usual prime-tuples conjecture implies infinitely many prime-gap switches. This is a conditional infinitude, not a claim of proving that conjecture. Examples p=7 (2,31)/(3,23) and p=19 (2,79)/(3,59) follow exactly.

For h=2 a=2 is impossible by parity. With a odd use r=2u,s=2v, 0<u<v. Then the four primes have exact rectangular form
2uv-1, 2u(v+1)-1, 2v(u+1)-1, 2(u+1)(v+1)-1.
If u=1, the only rectangle is v=2: modulo 3, v=0 forces 4v+3 composite, v=1 forces 2v+1 composite unless v=1, and v=2 forces 2v-1 composite unless v=2. So the only smallest-row instance is {3,5,7,11}. For four primes all >3, the nonzero residue sets of u,u+1 and v,v+1 must never multiply to 2 mod3, hence u≡v≡0 or u≡v≡2 mod3. Stronger sieves can retain this 2x2 rectangle rather than scalar gap h.

The result uses the same shifted multiplication (a+1)(b+1) as the archived unit switch and the same squarefree-product triangle as the recent square-sum gcd analysis, but with primality constraints on both factors. It does not prove twin primes or Schanuel; the latter is not needed for this integer identity.