# Complementary scalar reversals on the 7 × ternary tower

Let F=[[1,1],[1,0]]; work modulo M=7*3^k, k>=2. The Fibonacci and dyadic clocks have orders 16*3^(k-1) and 2*3^(k-1), respectively. Their midpoints are complementary scalar signs:

F^(8*3^(k-1)) = scalar u,  u=-1 mod 7, +1 mod 3^k;
2^(3^(k-1)) = v, v=+1 mod 7, -1 mod 3^k.

Consequently u+v=M in least positive representatives, uv=-1 mod M. At k=2 these are u=55, v=8. The pair generates the entire four-element independent CRT sign group.

Proof: F^8=[[34,21],[21,13]], hence F^8=-I modulo 7, while F^4 is not scalar modulo 7 (off-diagonal 3). Since F^16=I mod 7, its order is 16 and the first scalar exponent is 8. Indeed the scalar powers form a subgroup, and any earlier scalar subgroup would include F^4. Modulo 3, F^4=-I, F has order 8. Exactly F^8=I+3B with B=[[11,7],[7,4]], not zero modulo 3. Binomial expansion inductively proves F^(8*3^j)=I+3^(j+1)B_j with B_j=B mod 3. Thus the order modulo 3^k is 8*3^(k-1). Also F^4*3^(k-1), meaning F raised to exponent 4*3^(k-1), is the negative scalar: (-F^4) is identity modulo 3, so its order divides 3^(k-1). The first scalar modulo 3^k is exactly 4*3^(k-1): for a scalar F^a necessarily 4|a; the matrix -F^4 has nonscalar first-order perturbation, since -F^4=I+3[[-2,-1],[-1,-1]]. For its exponents h, binomial lifting shows off-diagonal valuation 1+v3(h). Therefore scalar requires 3^(k-1)|h. Combine the two local scalar orders to find 8*3^(k-1). Since 3^(k-1) is odd, the signs are as claimed. The order of 2 mod 3^k is 2*3^(k-1) by the same lifting applied to 4=1+3; mod 7 it is 3. This proves both midpoint statements.

The k=1 order of 2 modulo 21 is 6, with midpoint 8; the same sign pair arises from F^8. This arithmetic clock generalizes the 63 seam without asserting any descent theorem. Sources: Fibonacci shear/carry and prime-order phase geometry; exact order, not numerological coincidence.
