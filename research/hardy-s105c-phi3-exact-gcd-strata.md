# S105c — Exact arithmetic separation of the Phi_3 cone ladder

Source [S105c](https://github.com/eliottcassidy2000/math/commit/ffd90aa256b05e02e8d3db38042ad26d6026f30b) connects 7,21,73,273,... to P_k=Phi_3(2^k), projective-plane counts. The cone analogy alone does not identify forbidden Hamilton counts.

## The gcd theorem
For m,n≥1 put g=gcd(m,n), a=m/g, b=n/g. Then
- if 3∤ab, gcd(P_m,P_n)=P_g;
- otherwise gcd(P_m,P_n)=3 if g even, 1 if g odd.

For p≠3 dividing both, x=2^g has multiplicative order dividing gcd(3a,3b)=3 and not dividing a or b. Thus order exactly 3, 3∤ab, and p divides P_g. Conversely if p divides P_g with p≠3 and 3∤ab, lifting the exponent in (x^(3a)-1)/(x^a-1) gives v_p(P_m)=v_p(P_g)+v_p(a); similarly for b. Since gcd(a,b)=1 the minimum is v_p(P_g). The factor 3 is present with exponent exactly one iff the index is even: Phi_3(2^k)=3 mod 9 when k even (equivalently 2^k≡1 mod3 and (1+3t)^2+(1+3t)+1≡3 mod9), otherwise 3 does not divide it. This proves the formula.

Consequences: after removing 3, the prime supports of distinct v_3(k) strata are pairwise disjoint, even when k is not a power of three. Every prime p≠3 in the kth rung satisfies v_3(ord_p(2))=v_3(k)+1, and p≡1 mod3. The strict increase of P_k and the gcd theorem imply P_m divides P_n iff m divides n and 3∤n/m. Thus the 7→21→63 numerical rail is not the same as the Phi_3 ladder: P_1=7, P_2=21, P_3=73, with the first two sharing 7 and the third coprime to both. In particular P_(3^j) are pairwise coprime; this is the literal ternary analogue of pairwise coprimality of Fermat numbers, without a primality assertion.

Exact replay of 40,000 integer pairs (m,n) from 1 through 200 against BigInt Euclidean gcd gave no discrepancies. The blockwise valuation separation is a genuine modular observer, unlike a purely numerical equality of moments. It does not prove five Fermat primes or exclude further Hamilton numbers.
