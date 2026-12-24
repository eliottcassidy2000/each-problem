# Six low bits of normalized A000568: an exact near-linear CRT reader

Archive pass 164, source [S239](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session239_sequence_engines_20261110/precision). This extends the precision engine, rather than re-enumerating tournaments.

For odd n let U_n=a(n)/2^((n-1)/2), where a(n) counts unlabeled tournaments. All inverses below are of odd integers, in the specified residue ring. For odd n>=5, put C_n = sum (abc)^(-1) mod16 over unordered distinct, pairwise-coprime positive odd triples with sum n; G_n = sum (abc)^(-1) mod4 over unordered distinct positive odd triples with sum n and gcd-pair sum 5 (one pair gcd 3, others 1). Then

    U_n = n^(-1) + 2/(n-2) + 8/[9(n-6)] [n>=7 and 3∤n]
          + 32/[25(n-10)] [n>=11 and 5∤n]
          + 4 C_n + 16 G_n + 32   (mod 64).

An absent bracket means the entire term is omitted. U_1=U_3=1. The constant 32 is the first five-cycle-type contribution, present at every odd order n>=5, not a fit.

Proof. In the odd-cycle Burnside expansion an odd partition of length r contributes 2^delta / z_odd where delta=sum_{i<j}gcd(l_i,l_j)-(r-1)/2-v2(prod m_i!). S239's cutoff L(r)=(r-1)^2/2-v2(r!) exceeds 5 for r>=7. r=1 contributes 1/n. For r=3 distinct, the gcd sum is odd and below 7 only at 3 or 5, yielding 4C or 16G. For repeated x,x,y with x≠y, delta=x+2gcd(x,y)-2: delta<6 iff x=1,3,5 and gcd=1; the denominators are x²y, with exponents 1,3,5 respectively. The all-equal triple x>=3 has delta=3x-2>=7. For r=5, delta>=5, equality requires gcd sum10 and v2(prod m_i!)=3. Thus the multiset is four ones plus n-4 (including all ones at n=5): an odd denominator times 32 is always 32 mod64. Done.

Near-linear exact algorithm. Fix the first odd part a and N=n-a even. Coprimality of b,c=N-b means gcd(b,N)=1, gcd(a,b)=gcd(a,N-b)=1. For each odd r mod16, count 1<=b<N, b≡r mod16, by inclusion-exclusion over odd primes dividing aN. If p|N, forbid b≡0; if p|a but p∤N, forbid b≡0,N modp. At each prime choose no constraint or one forbidden class, with sign - when chosen. CRT combines the chosen classes and r; interval counts are floor differences. Multiply by the representative in {1,3,...,15} of (a r (N-r))^(-1) mod16. Sum over a; subtract the three copies of the repeated triple (1,1,n-2), then divide by six AS INTEGERS, not modulo16. All six orderings have identical weight representatives.

For G_n the pair with gcd3 is unique; 3|n is impossible. Choose its outside part c not divisible3, odd, c<=n-6, and let N=(n-c)/3. Write the inside parts 3u,3v, u+v=N, gcd(u,v)=gcd(c,u)=gcd(c,v)=1. Reuse CRT with a=c, modulus4, weight (9c r(N-r))^(-1). Subtract the one repeated u=v=1 term (n>=7, 3∤n), divide by two in integers. No division by an even element of a residue ring.

After SPF preprocessing up to n, each sum over a has O(3^omega(aN)) CRT operations; for fixed epsilon>0 this is O_epsilon(n^epsilon). Hence six bits in O_epsilon(n^(1+epsilon)) arithmetic operations, versus the direct quadratic distinct-triple scan. Same engine yields every smaller precision. This does not give Hamilton path realizability (Chan–Pak) or all-bit enumeration.

Checks: 249 odd orders 5..501 CRT counts vs direct distinct triples; 36 odd orders 1..71 independently checked against the odd partition expansion with r<=5 and delta<6. Higher r vanish by the proved bound.

Three historical roots and transfer dictionary:
- [Petersen Lie-Stirling](https://github.com/eliottcassidy2000/math/commit/f1429176e587680866dc0305326189f0d1bdc712): disjoint basis rotations in so(n) commute. Here pairwise coprime cycle lengths are the disjointness condition for the lowest valuation, while a single shared gcd is a priced defect.
- [LRC 169-grid shadow correction](https://github.com/eliottcassidy2000/math/commit/3ea54c040ae1cc5563ba61e3160c723a8d7b66b8): shadows can lose essential multiplicities. Exact floor counts precede quotient division in this engine; computing modulo16 before the division would likewise lose information.
- [Unstable tournament SCC atom census](https://github.com/eliottcassidy2000/math/commit/7915e6c1c5b0c8796283e5329cad6c2fa5df029b): a local 3-cycle confines low-complexity spectral behavior in the stated finite range. Our analogous but distinct Burnside cutoff isolates three-part and five-part permutation cycles, not SCCs.
Peer bridge: Euler's [integral deletion H1 threshold](https://github.com/eliottcassidy2000/each-problem/commit/f8ed24d8be0cd3ba3285d0c7b44d67e18da61ec6) tracks the lost integrality after quotienting; retaining the integer CRT numerator is the exact arithmetic analogue of keeping the boundary before its reduction.
