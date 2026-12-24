# Split and nonsplit primes in the dyadic Lucas chain

[Opus S90by](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) tracks the iteration A_j=L(2^j), A_1=3 and A_(j+1)=A_j²−2. Its fifth value is indeed composite: 4,870,847=1087·4481 (both factors prime by trial division). The first break contains one prime of each of two distinct residue mechanisms.

If a prime p divides A_j, j≥1, then p is odd and p≠5 (the trace recursion starts at 3 and is then fixed at 2 modulo 5). In a splitting field of X²−X−1 modulo p let α be one root; the other is −α⁻¹. Since 2^j is even, trace zero gives α^(2^(j+1))=−1 and hence α has order exactly 2^(j+2). Now:
- If the two roots are in F_p, then p≡1 mod 2^(j+2).
- If they are not, Frobenius swaps them, so α^(p+1)=−1. Hence p+1≡2^(j+1) mod 2^(j+2).

At j=5 the split factor 4481 is 1 modulo 128, while the nonsplit factor 1087 is 63 modulo 128. The same law applies to each prime divisor without needing any factorization of later terms. It only restricts allowable primes; it does not keep the initial run of prime values going or exclude later primes. This is a trace recurrence result, not a transfer to Fermat-number compositeness.
