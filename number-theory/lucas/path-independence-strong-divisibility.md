# The path analogue of the Lucas/Fermat transfer is a shifted divisibility sequence

Archive [S19e](https://github.com/eliottcassidy2000/math/commit/17694aa9d25a8a46bd1b876ee71f10785677c3e8) observes I(P_n,2)=(2^(n+2)-(-1)^n)/3. Integer characteristic roots are not unique to fugacity2: for every k>=2, z=k(k-1) gives roots a=k,b=1-k. The path recurrence P_n=P_(n-1)+z P_(n-2), P_0=1,P_1=1+z, yields
[
I(P_n,z)=U_{n+2},\quad U_m=(a^m-b^m)/(a-b),\quad z=k(k-1).
]
This generalized Lucas sequence has U_0=0,U_1=1,U_2=1, and U_m=U_(m-1)+z U_(m-2).

**Exact strong divisibility.** gcd(U_m,U_n)=U_gcd(m,n) for all positive m,n. For m>=n use identity U_m-a^(m-n) U_n=b^n U_(m-n). Also U_n≡a^(n-1) mod b, so gcd(U_n,b)=1 since a,b consecutive up to sign. Euclidean induction proves the assertion. Thus gcd(I(P_i,z),I(P_j,z))=U_gcd(i+2,j+2); the index shift is indispensable. Coprimality holds exactly when gcd(i+2,j+2) is 1 or2 (U_1=U_2=1, U_m>1 for m>=3). 

**Primality cutoff in the index.** If I(P_n,z) is prime, n+2 must be prime or equal to4: any composite m other than4 has a proper divisor d>=3, and 1<U_d<U_m by recurrence with z>=2. For k=2, m=4 indeed gives U_4=5, while the prime-index branch contains (2^p+1)/3 for odd prime p. No assertion of infinitely many prime values.

The arithmetic difference from the cycle transfer is exact: cycle fugacity sequence a^m+b^m uses the sum-gcd law and parity of quotient indices; path uses the strong divisibility law. At k=2, n=4 path evaluation is21, forbidden as tournament Hamilton count, but it is the independence polynomial of an ordinary path graph, not the conflict graph of an actual tournament. This is a legitimate Fibonacci/Lucas/Mersenne/Fermat bridge without importing molecular properties. It complements the prior [cycle-gas gcd clock](https://github.com/eliottcassidy2000/each-problem/commit/0142d6be304bb964442243b81a380421ab93345f).