# Sharp odd-prime-power clock for the weighted factorial OCR numerator

This resolves the odd-prime-power extension of Nemenyi's prime clock https://github.com/eliottcassidy2000/each-problem/commit/915c9e059eca5e550deb349688ff734415251497.

Let W(x)=Σ_(j≥0) j! x^j(1+x²)^j/(1−x²)^j. For every odd prime p and e≥1 the least eventual period of W_n−n! modulo p^e is exactly 2p^e.

The peer already proved the upper bound dividing 2p^e and exact period 2p at e=1 by truncating the factorial sum at J with p^e|J! and expressing each parity as an integer polynomial. We use that same polynomial but retain its derivative mod p, which is NOT obtained merely by differentiating the j<p truncation.

For clarity, on the even subsequence n=2h and sufficiently large h, the contribution of each positive even j<J is

    P_j(h)=j Σ_(i=0..j) binom(j,i) ∏_(s=1..j−1)(h−j/2−i+s).

The j=0 term vanishes eventually. Let P_e(h)=Σ_(j even,0<j<J)P_j(h), choosing the least J with p^e|J!. Then W_(2h)≡P_e(h) mod p^e eventually. For e≥2, J≥2p (indeed v_p((2p−1)!)=1). We compute the function P_e'(h) mod p on F_p.

- Even j<p: derivative degrees ≤j−2, with top contribution at j=p−1, of degree p−3 and leading coefficient (p−1)(p−2)2^(p−1)≡2 mod p.
- For p<j<2p, write j=p+r. Each product of j−1 consecutive affine factors contains a block of p successive factors, exactly h^p−h mod p. Its remaining monic factor has degree r−1. On F_p the derivative of the whole product is minus that remaining factor, since h^p−h vanishes there and has derivative −1. Thus on F_p the j-term derivative is represented by a polynomial of degree ≤r−1. At the top even j=2p−2, the degree is p−3 and the leading coefficient is −(2p−2)2^(2p−2)≡2 mod p.
- Multiples j of p vanish as polynomials mod p by their prefactor. For j≥2p+1 each product contains TWO disjoint p-factor blocks, hence is divisible by (h^p−h)^2 in F_p[h]; its derivative vanishes at every element of F_p.

Consequently for every e≥2 the derivative function P_e' has an F_p polynomial representative of degree p−3 with leading coefficient 4 mod p, nonzero because p is odd. This includes p=3, where the representative is nonzero constant. Thus choose an integer h₀ with that derivative nonzero mod p, and extend it arbitrarily far in the same residue class.

For e≥2, polynomial Taylor expansion with integral coefficients gives

    P_e(h₀+p^(e−1))−P_e(h₀)
       ≡ p^(e−1) P_e'(h₀) (mod p^e),

because 2(e−1)≥e. This is nonzero modulo p^e, excluding period 2p^(e−1) of the full tape. Any least eventual period divides the existing period 2p^e (general property of eventually periodic sequences), and its reduction mod p must be a multiple of the least mod-p period 2p. Hence it is 2p^j for some j≥1. If j<e it would imply period 2p^(e−1), already excluded. This proves sharpness. Since n! vanishes eventually modulo p^e, subtraction of n! makes no difference.

The key extra layer is the derivative contribution of the first p-factor block j=2p−2. The mod-p value of those terms vanishes pointwise, but their derivative need not. The higher p-factor blocks then vanish both in value and first derivative. This is the prime-power lift of the exact scalar clock, not a statement about reduced OCR denominator factors or the ordinary Collatz conjecture.
