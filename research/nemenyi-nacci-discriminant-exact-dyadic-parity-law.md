# All-nacci discriminant: literal 2-adic transition

Source [S90u](https://github.com/eliottcassidy2000/math/commit/dae91a72472d1f553d9bf3c2673210f200cad964), actual [discriminant experiment](https://github.com/eliottcassidy2000/math/blob/dae91a72472d1f553d9bf3c2673210f200cad964/04-computation/two_five_eleven_s90u.py). The archived list 5,−44,−563,9584,205937 comes from one exact formula, not a numerical generational hypothesis.

Set f_k(x)=x^k−x^{k−1}−...−1, F=(x−1)f_k=x^{k+1}−2x^k+1. Then F'=x^{k−1}((k+1)x−2k). Take the product of F' over roots of F. The determinant signs cancel: Res(F,F')=(k+1)^{k+1}F(2k/(k+1))=(k+1)^{k+1}−2(2k)^k. Since f_k(1)=1−k, 
disc(f_k)=(-1)^{k(k+1)/2}[(k+1)^{k+1}−2(2k)^k]/(k−1)².
The bracket is strictly negative for k≥2, since F decreases strictly from F(1)=0 to its critical point 2k/(k+1)>1. Thus sign follows a four-step law and there are no repeated roots.

**Exact dyadic transition:** v₂(disc f_k)=0 for even k; k−1 for odd k. For even k numerator and denominator odd. For k≡3 mod4, numerator valuation k+1, denominator valuation 2, so result k−1. For k≡1 mod4 (k≥5), set h=k−1, v₂(h)=s≥2. Strip 2^(k+1) from numerator; the remaining difference is (1+h/2)^(2+h)−(1+h)^(1+h). Its valuation is that of their quotient minus 1. Factor quotient as
(1+h²/[4(1+h)])^(1+h/2)·(1+h)^(−h/2).
The first factor minus 1 has exact valuation 2s−2 (odd exponent). The second has exact valuation 2s−1 (2-adic LTE, including inversion). Unequal valuation means their product minus 1 has valuation 2s−2. Subtracting denominator valuation 2s leaves k−1. Exact BigInt checks through k=40 agree.

The 3→5 transition goes from 2²·11 to 2⁴·599 (absolute values), genuinely two more dyadic bits, while every even dimension is unramified at 2 in its polynomial discriminant. This is a polynomial-order discriminant statement, not a claim about the field discriminant or primality of the residual odd part. The companion inverse/forward trace identities in the previous transfer explain the universal initial values 1,3,7 and their change once j>k. No identification of logarithms and phases is assumed.
