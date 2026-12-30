# Transfer 640: a base-variable Kaprekar norm and exact Eisenstein seam

Source session S116m5 (16 March 2026), pinned [archive change](https://github.com/eliottcassidy2000/math/commit/b11187009830c34ead92c56bd5955f241d42c5ab). Its arithmetic identity 6174=2 Phi6(1)^2 Phi6(2) Phi6(3) Phi6(5) Phi6(3)=2*3²*7³ is correct. The interpretation as a forced Platonic hierarchy is not established by the numerical equality. The base-variable fixed-point branch gives a different, exact quadratic mechanism.

For base b=5k, k>=1, take the integer K_b=k(b-1)Q(b), Q(b)=3b²+4b+3. Its base-b digits are (3k,k-1,4k-1,2k); ordering yields outer gap 3k and inner gap k, including the tie at k=1. Its sorted-minus-reversed value is 3k(b³-1)+k(b²-b)=K_b. This is the known fixed branch, not a claim about other bases or dynamics; see [earlier all-base classification](https://github.com/eliottcassidy2000/each-problem/commit/3987ded41430097590ce6c5e25e20b43098c05c0) for the distinct seven-digit chart, and transfer 620 for the prior Kaprekar census.

## Exact shared-prime law
Phi6(b)=b²-b+1. Then
    Q(b)-3 Phi6(b)=7b.
Since gcd(b,Phi6(b))=gcd(b-1,Phi6(b))=1, and k divides b,
    gcd(K_b,Phi6(b))=gcd(Q(b),Phi6(b))=gcd(7,Phi6(b)).
Thus the *whole* shared divisor is 7 if b=3 or 5 mod7, and 1 otherwise. In particular no simultaneous valuation above one is possible, despite arbitrarily deep Hensel lifts on either quadratic shore. At b=10, Q(10)=343 but Phi6(10)=91=7*13; the overlap is exactly 7, not 7³. The three physical Platonic factors in the archived identity do not come from a common high-power divisor of the base-variable quadratics.

The internal seams are exact too: gcd(k,Q)=gcd(k,3); gcd(b-1,Q)=gcd(b-1,10)=gcd(b-1,2), since b is divisible by 5; gcd(k,b-1)=1. Thus the factors of K_b can be priced separately except for those explicit small overlaps. 

## Quadratic field and lifting
3Q(b)=(3b+2)²+5. For any odd p not 3 or 5, p divides Q(b) iff (3b+2)²=-5 mod p. It has exactly two simple residue cylinders iff Legendre(-5/p)=1, extending uniquely to p^e, and none otherwise. Restricting b=5k changes no counts at p!=5 because 5 is invertible. The odd prime p=3 has exactly one simple cylinder (Q mod3=b); 5 never divides Q(5k). For 2, Q is odd when b even and Q=2 mod8 when b odd. These are prime-power, rather than Jacobi-only, tests. At p=7, roots at levels 7,49,343,2401 are respectively {3,5}, {5,10}, {10,103}, {1132,2068}. Hence 10 is the least positive multiple-five base where v7(Q)>=3, but does not lift to 7^4. Every depth has two classes of k and exact natural density 2/7^e. The least-base triple coincidence is a genuine finite arithmetic statement, not a proof that Platonic solids cause Kaprekar dynamics.

Exact replay: for k=1,...,10000, extract the four digits of K in base b, sort and check the gap and fixed-value formulas and the gcd with Phi6(b); all 10,000 checks passed using integers. Exhaustive 7+49+343+2401 residue candidates produce the four displayed root sets. The proof gives all k and every depth.

Three archived themes: the source's Platonic dual factor bank; [seven-adic exact carry](https://github.com/eliottcassidy2000/each-problem/commit/3987ded41430097590ce6c5e25e20b43098c05c0); [two-sheet cyclotomic overlap](https://github.com/eliottcassidy2000/each-problem/commit/f3a142106e709518900aef3843769d3bcee4ea30). Cauchy's [critical prime p-adic lift](https://github.com/eliottcassidy2000/each-problem/commit/72b5ebf5e3e2369f70afe845525af83c6b6ab956) separates actual valuation from geometric multiplicity too. Here the second norm is in Q(sqrt(-5)), not the Eisenstein field. The open stronger question is whether special pure-power Q(5k) values can be classified effectively; no new Fermat-prime or Collatz cutoff follows.
