# Transfer 939 — the symmetric/antisymmetric golden cross-gcd

Source [opus:2026-03-16:S90bn](https://github.com/eliottcassidy2000/math/commit/c49fc6537bee425a54023a6bcd16f930a940f0ff) interleaves Fibonacci and Lucas sequences. Use standard indexing F_0=0,F_1=1,L_0=2,L_1=1. Let g=gcd(m,n) for positive m,n.

**Theorem.**
 gcd(F_m,L_n)=L_g if m/g is even and n/g is odd;
 otherwise it is 2 if 3|g, and 1 otherwise.
In particular the source's later claim of disjoint prime supports must retain its 2-primary exception at n divisible by 3, rather than test only odd/even n.

Proof. The addition identities, or the Fibonacci companion matrix, give gcd(F_m,F_n)=F_g (Euclidean algorithm using F_{a+b}=F_a F_{b+1}+F_{a−1}F_b and adjacent coprimality), F_{2n}=F_n L_n and L_n²−5F_n²=4(−1)^n. Thus gcd(F_n,L_n) has no odd factor. The divisor gcd(m,2n) is either g or 2g; the latter occurs exactly in the displayed even/odd quotient case. Outside that case, every odd prime common to F_m,L_n divides F_g, which divides F_n, impossible. In the special case, common odd-primary factors must divide F_{2g}=F_g L_g and only the L_g factor can contribute because gcd(F_n,L_n) has no odd factor. Conversely L_g|L_n when n/g is odd: in the golden quadratic ring write L_n=α^n+β^n, factor an odd power sum by α^g+β^g; the remaining quotient is symmetric in α^g,β^g and hence an ordinary integer. Also L_g divides F_{2g}, which divides F_m. The odd parts therefore agree.

For the dyadic part, the recurrence mod2 shows both sequences even iff 3 divides the index. The Lucas recurrence mod8 has period12 (list 2,1,3,4,7,3,2,5,7,4,3,7), giving v₂L_n=2 if n odd and 3|n, 1 if 6|n. The Fibonacci sequence mod4 has period6 (0,1,1,2,3,1), so at odd n divisible by 3 its valuation is1. If 3∤g no common factor2 is possible. In the special case 3|g, n/g odd makes v₂L_n=v₂L_g, and the above divisibility of L_g proves equality of dyadic parts. Outside that case, even n has v₂L_n=1; if n is odd then m must also be odd (else the special case holds), so v₂F_m=1. This completes the gcd law.

Exact BigInt check of all 10,000 m,n≤100 passed. It establishes the precise prime-ownership seam, not statistical independence of Fibonacci and Lucas primality, or a Platonic classification.