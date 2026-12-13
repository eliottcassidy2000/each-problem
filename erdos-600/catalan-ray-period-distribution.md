# The Catalan factor never disappears on a primitive ray

Use the [central fibre period lattice](https://github.com/eliottcassidy2000/math/commit/60e90267072410b1916258a46d1659991e5975db). Let M=2k+1 and C=C_k, the Catalan number. In the interior of the central chamber, consider primitive directions (u,v) (positive and gcd(u,v)=1). The eventual period on the ray n(u,v) is exactly

    C * M / gcd(M,u+v).

In particular the Catalan factor is **unavoidable** on every primitive ray, and the spectrum is precisely C times the divisors of M. To prove this, L lies inside C Z², so a primitive direction can enter L only at a multiple of C. After dividing by C, the remaining lattice is the kernel of u+v mod M: both generators have sum M, and the determinant is M. Every divisor in the formula occurs even along consecutive-width directions (u,u+1), as 2u+1 runs through every residue mod the odd integer M and large u puts the direction in the chamber.

## Exact limiting proportion on primitive directions

Sample primitive (u,v) with max(u,v)<=X in any fixed positive angular subcone of the central chamber. For each prime power p^a exactly dividing M, the truncation J=min(a,v_p(u+v)) is asymptotically independent across p, with

    Pr(J>=j) = p^(1-j)/(p+1)     for 1<=j<=a.

Thus the local probability of J=0 is p/(p+1); for 1<=j<a it is (p-1)/(p^j(p+1)); for j=a it is p^(1-a)/(p+1). These give the frequency of every period C times a divisor of M, by taking the product for the corresponding J's.

**Proof.** Primitive pairs become uniformly distributed among classes mod M that are not simultaneously zero mod any p dividing M. For each such class, count via Möbius inversion of the gcd using only divisors coprime to M. Each fixed class and divisor is a translated grid in a dilate of a fixed polygon, giving its area term with boundary error O(X/d+1) at divisor d (constants may depend on M and the cone). Summing d<=X gives O(X log X), and completing the area factor to the convergent coprime Euler product also costs O(X). CRT gives independence between the surviving local classes. Modulo p^a, among the p^(2a)-p^(2a-2) allowable pairs, u+v=0 mod p^j forces u to be a unit. There are phi(p^a) choices for u and p^(a-j) for v, giving the stated tail.

Examples: four centers give periods 2 and 10 in proportions 1/6 and 5/6. Six centers give 5 and 35 in proportions 1/8 and 7/8. Eight centers give 14,42,126 in proportions 1/12,1/6,3/4. The density is a property of primitive **width directions** in the local model, not of graph extremizers or of a global #600 repair.
