# The three cubic floor functions detect compositeness exactly

The user-supplied corpus at lines 7001–7350 links the cubic floor, its Ferrers transpose, and multiplication floor through A+B=4C on primes. Retain the missing zero-residue board to extend that identity to all integers n>=2. Define

A(n)=sum_{k=1}^{n-1} floor(k³/n),
Y=(n-1)(n-2), B(n)=sum_{y=1}^Y floor((ny)^(1/3)),
C(n)=sum_{i,j=1}^{n-1} floor(ij/n).

Write Z3=#{1<=k<n:n divides k³}, Z11=#{(i,j) in [1,n-1]²:n divides ij}.

**Exact theorem.** The identity A+B=4C holds iff n is prime, and in general the nonnegative defect is 4C-A-B=2Z11-Z3. In particular even after retaining the cubic zero mass, the product board detects every composite.

Proof. Pair k with n-k. The cubic residues are opposite, so nonzero pairs contribute n and zero pairs contribute zero. This counts every residue even when a pair consists of one fixed site (use the equality of twice its residue to n or zero). Thus A=(n-2)(n-1)(n+1)/4+Z3/2. Similarly fixing j and pairing i with n-i gives C=(n-2)(n-1)²/4+Z11/2. The Ferrers transpose is exact: (n-1)^3=nY+(n-1), so for each k<=n-1 the integer floor(k³/n)<=Y, and k=n is already above the board. For a nonzero residue, allowed y are floor(k³/n)+1 through Y; for zero residue include the equality site y=floor(k³/n). This y>=1. Therefore B=(n-1)Y-A+Z3. The defect identity follows.

If n prime neither zero board has a nonzero site. If composite, Z11>0 by taking proper complementary integer factors. For every k counted in Z3, inject it into Z11 by sending k to (k,k² mod n) if the second coordinate is nonzero, and to (k,k) otherwise. Thus Z3<=Z11, and 2Z11-Z3>=Z11>0. This handles every integer n, not just odd primes. It is a finite characterization of primality by the three Fredholm/Ferrers totals, not a faster primality test or a proof excluding any Fermat rung.

## Local prime-power decomposition

If n=product p^e, then Z3+1=product p^(e-ceil(e/3)), because k³ vanishes iff k is divisible by every p^ceil(e/3). The all-residue product-zero board has local size p^e+e(p^e-p^(e-1)): if i has valuation v<e, there are p^(e-v)-p^(e-v-1) choices for i and p^v for j; i=0 gives p^e choices. CRT multiplies local counts; remove the zero row and zero column. Hence Z11=product[(e+1)p^e-e p^(e-1)]-2n+1.

For squarefree n, Z3=0, so the entire discrepancy is twice the product-zero mass. In particular for distinct primes p,q, Z11=2(p-1)(q-1) (the two complementary ordered divisor shores). The measured discrepancy is exactly 4φ(n). On this promised semiprime family, it recovers p+q=n+1-defect/4, and hence the pair of roots of z²-(p+q)z+n. For n=p³ the defect is 4p³-7p²+3. For n=p²qr (distinct primes), it is 2[(3p²-2p)(2q-1)(2r-1)-2p²qr+1]-(p-1). At 60 this gives 2[(12-4)(6-1)(10-1)-120+1]-1=481. This retains exactly the missing valuation geometry rather than applying the prime formula on composites.

The associated formal-frame inversion correction also generalizes, separately: for odd n and u=φ(n), use distinct unit slopes r,s and unit scales t. The two involutions swapping slopes/inverting scale and inverting scale alone commute, and only t inversion can fix frames. Its fixed-point count is u(u-1)2^ω(n), by the two square roots of one at each odd prime power. Replacing scale inversion with negation has no fixed points. Therefore the difference of Burnside orbit totals is u(u-1)2^ω(n)/4. This is a distinct unit-frame observer, not interchangeable with the all-residue cubic floor board.