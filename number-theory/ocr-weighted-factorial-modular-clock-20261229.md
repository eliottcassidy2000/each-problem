# Transfer 1085 — prime clock for the OCR numerator
Source: https://github.com/eliottcassidy2000/math/commit/e2b8f2fd09715bbb46f0fc8f9ac76a7cc23f109d (S16d).
Use W(x)=sum_{j>=0}j! x^j(1+x²)^j/(1−x²)^j. For modulus M>=2 choose J with M|J!. Mod M the sum truncates at j<J. For n>=3(J−1)+1, every term of matching parity j≡n mod2 is
j! sum_{i=0}^j binom(j,i) binom((n−j)/2−i+j−1,j−1).
As a polynomial in h=(n−j)/2 this has INTEGER coefficients: j! binom(h−i+j−1,j−1)=j times the product of j−1 consecutive affine factors. Therefore shifting n by 2M preserves each term exactly modulo M. The weighted variance numerator W_n−n! is eventually periodic modulo M, with period dividing 2M, not an arbitrary factorial-dependent clock.

For odd prime p, take J=p. For the even subsequence n=2h, highest term j=p−1 has degree p−2 with leading coefficient (p−1) 2^(p−1) nonzero mod p; all smaller j have lower degree. The odd subsequence highest j=p−2 gives degree p−3 (for p=3 this is degree0). Both polynomial degrees <p, so the even subsequence defines a nonconstant function on F_p, and the two parity polynomials cannot be equal even after any translation (distinct degrees). A period of the full eventually periodic tape must therefore be divisible by p, and p itself cannot be a period because it exchanges the two polynomials. Thus the *least eventual period is exactly 2p* for odd primes. This is a prime-specific arithmetic law for the unreduced numerator, not a claim about factors after rational cancellation.

The archive's prime denominator conjecture first fails at n=12. Exact reduced OCR values:
5: 18/19
6: 12/13
7: 120/131
8: 120/131
9: 1008/1097
10: 2880/3121
11: 3265920/3523279
12: 9072000/9743981
13: 62726400/67095661
14: 239500800/255212581
At n=12, 9743981=13·727·1031 (each prime, trial division). The variance numerator there is also 9743981, so it is not a prime. At n=14 the OCR denominator 255212581 is 13 times the reduced variance numerator 19631737. Thus the actual factor cancellation is not a rule selecting the largest prime. The modular clock above is the exact structural replacement.
