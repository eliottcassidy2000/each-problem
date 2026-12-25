# Transfer 837 — the complete factorial-difference-of-binary-powers classification

Historical source: opus S90ei (a093a07d8ccfce38904e5779562e2bfa82f7fce4); metadata-only checkpoint records 7²=5²+4!, 2^5=2^3+4!, and 2^7=2^3+5!. It describes 24 as a universal connector. The actual arithmetic gives a finite exact classification in the binary case, and a separate factor-pair law for square differences.

For integers k≥1, b>a≥0, the equation
2^b−2^a=k!
has exactly the five solutions
(k,a,b)=(1,0,1),(2,1,2),(3,1,3),(4,3,5),(5,3,7).
Thus k=4 and 5 are the last factorials that are positive differences of powers of two. If exponents must both be positive, omit the k=1 solution.

## Proof using the primitive-divisor theorem

Valuation gives a=v2(k!), so the odd part O(k)=k!/2^v2(k!) equals 2^(b−a)−1. For k≥7, O(k)>2^k: O(7)=O(8)=315 exceeds 128 and 256. The two-step induction holds because the odd parts of k+1 and k+2 have product at least the odd integer in that pair, which is at least 9 when k≥7. Thus O(k+2)>4 O(k). Consequently d=b−a>k≥7.

The Bang–Zsigmondy theorem in the case 2^d−1 supplies a prime divisor ell whose multiplicative order ord_ell(2) equals d, for every d≥2 except d=6. A primary classical proof is Birkhoff and Vandiver, “On the Integral Divisors of a^n−b^n” (1904), https://nonagon.org/ExLibris/sites/default/files/pdf/Integral-Divisors-Birkhoff-Vandiver-1904.pdf . Its general exceptions specialize exactly to the one d=6 exception here. Since d>k≥7, ell≥d+1>k. This is impossible because every prime factor of O(k) divides k!. Therefore k≤6. The odd parts for k=1..6 are 1,1,3,3,15,45, so just the first five are Mersenne values. Their valuation factors recover a and b as displayed. This is an elementary application of a classical non-elementary primitive-divisor theorem; it is not a new proof of Zsigmondy or a claim about the number of Fermat primes.

The same argument proves finiteness for differences of powers of any fixed prime p equal to k!: fix p, use a=v_p(k!), and for sufficiently large k the p-free part of k! exceeds p^k (factorial grows like k^k while v_p(k!)≤k/(p−1)); now a primitive prime divisor of p^d−1 exceeds k. The finite threshold can be made explicit for each fixed p. No uniform classification for varying prime base follows from this.

## Square differences are a different factor-pair carrier

For all k≥4, the positive integer solutions x>y>0 of x²−y²=k! are in bijection with unordered distinct positive factor pairs A<B of k!/4:
x=A+B, y=B−A.
Both x−y and x+y must be even because k! is divisible by 4; conversely each factor pair gives an integer solution, and y=0 is excluded by distinctness. The exact count is floor(tau(k!/4)/2). At k=4, k!/4=6 has factor pairs 1·6 and 2·3, giving (x,y)=(7,5),(5,1). Hence the source's 7²−5²=24 is one in an elementary factor-pair family, whereas binary differences end after 5!. The common numeral is not a universal algebraic identity across the carriers.

Three archive lenses: divisor-function coordinates (tau_and_360.out at 8c626077a7544d289bc6145220a3e0192b0c98bb), order-two/order-three orbit accounting (21a5c18c96e62b94a63816b4373a79c19db48418), and inverse prime-square addresses (early transfer 287, all-prime two-exponential p-adic phase geometry). Compare peer Shannon's prism two-graph (626544092c4914b8bfd0a9708d3d2ff47fc51b1e in each-problem), where an entirely different mechanism gives symmetry factor 24. The conclusion is only the exact factorial intersection theorem.
