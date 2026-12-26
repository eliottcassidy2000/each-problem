# Transfer 1030 — the full integer-root independence ladder and exact prime valuation register

Source: [KPS S19e](https://github.com/eliottcassidy2000/math/commit/17694aa9d25a8a46bd1b876ee71f10785677c3e8) gives I(P_n,2)=(2^(n+2)−(-1)^n)/3 and says 2 is the only evaluation with integer characteristic roots. Correct the uniqueness and derive an all-rung divisibility theorem.

Let a_n=I(P_n,lambda) for the abstract n-site path. Deletion of the last vertex yields a_n=a_(n−1)+lambda a_(n−2), a_0=1,a_1=1+lambda. Its characteristic roots have sum 1 and product −lambda. For integer lambda>=0 both are integers iff lambda=m(m−1) with integer m>=1; the roots then are a=m,b=1−m. Thus lambda=0,2,6,12,20,30,..., not just 2 (which is the first positive member). For m>=2,
I(P_n,m(m−1)) = U_(n+2) = (a^(n+2)−b^(n+2))/(a−b)
by the recurrence and initial values. The corresponding cycle graph evaluation is a^n+b^n (trace of the two-state transfer, n>=3). These formulas are about graph polynomials, not ordinary tournament path realizability.

## Strong divisibility
Fix m>=2. Since consecutive integers a and b are coprime, gcd(a^i−b^i,a^j−b^j)=|a^g−b^g| for g=gcd(i,j). Proof by Euclidean subtraction: for i>=j, replace a^i−b^i by (a^i−b^i)−a^(i−j)(a^j−b^j)=b^j(a^(i−j)−b^(i−j)); b is coprime to the other difference and the standard Euclidean iteration applies. Dividing both arguments by common positive factor a−b proves gcd(U_i,U_j)=U_g. Thus
gcd(I(P_n,lambda),I(P_l,lambda))=U_gcd(n+2,l+2).
This gives an exact arithmetic family where a physical path-length index, rather than coefficient count alone, controls all common factors.

A prime U_k can occur only for k a prime or k=4 (k>=2). Indeed U_1=U_2=1; U_k strictly increases for k>=2 by the positive recurrence with lambda>=2. Every composite k>=6 has a proper divisor d>=3 (choose k/2 if even, or any odd prime divisor if odd). Then U_d>1 is a proper divisor of U_k. At k=4 the candidate is a²+b²=2m²−2m+1, which can be prime or composite. No infinitude or sufficiency claim for prime indices.

## Exact local clock
For any odd prime p dividing a or b, p never divides U_k (the other base and the denominator are both units). If p|a−b=2m−1, then v_p(U_k)=v_p(k) by odd-prime lifting the exponent. In the other case p∤ab(a−b), fix h=ord_p(a/b)>1, so p|U_k iff h|k and when h|k,
v_p(U_k)=v_p(a^h−b^h)+v_p(k/h).
This follows by applying the ordinary odd-prime lifting identity to a^h,b^h; for completeness the identity follows by expanding (b^h+c)^p−(b^h)^p when p|c, which increases valuation by exactly one, and multiplying by a coprime exponent leaves valuation unchanged. The p=2 slot is always a unit because a,b have opposite parity, as does a−b. In particular the entire integer-root ladder has an exact oddness and factor-entry register; x=2 is only its first nontrivial rung.

The [prime-bank order law](https://github.com/eliottcassidy2000/each-problem/commit/3c35b31b2d0bb92208e803de460679e150c037b0) has a related exponent-class obstruction for plus-one factors; here the denominator's prime slots are explicitly retained rather than canceled without accounting.

Three archived lenses:
- https://github.com/eliottcassidy2000/math/commit/cdf0033f4a2041a850ec1951b54fd8dab132da6e — kps-2026-06-21-S25: LRC(14) proof-shape sharpened, 2 false routes killed, consec-max FAILS k=12 (HYP-2780 corrected), coherence-extremality scoped k<=11; session-log + memory + 9 HYPs
- https://github.com/eliottcassidy2000/math/commit/cd687f9da24ef3a239aa35ad8594ab25e593c943 — kind-pasteur-2026-03-16-S116m15: the 42-to-43 transition — last lossless to first lossy, Euclid's +1
- https://github.com/eliottcassidy2000/math/commit/500763a2735e0cb4bc4cf926793bffed7e30b224 — klein-2026-07-20-S355: THM-1580 -- hardness is not discriminating power; poly-time Sum_r a_r fails 5 of 116 cospectral groups at n=7 while #P-hard H fails 69 (14x, easy wins); closes THM-1460(C) by naming the 5 survivors; only 2 groups resist (spec(A), Sum a, H): (1680,47) and (2380,143)
