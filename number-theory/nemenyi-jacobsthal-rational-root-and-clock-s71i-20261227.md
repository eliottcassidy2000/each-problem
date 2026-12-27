# Jacobsthal clock period and rational poison roots

Source [S71i](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd). Let P_n be the path on n vertices, I_n(x)=I(P_n,x), J_n=I_n(2)=(2^{n+2}−(−1)^n)/3. The period-six Fano relation is not a standalone coincidence.

## Rational linear factors

The recurrence I_n=I_{n-1}+xI_{n-2}, I_0=1, I_1=1+x, yields the distinct roots

    x_j = −1/[4 cos²(jπ/(n+2))], 1≤j≤floor((n+1)/2).

Indeed solve the recurrence by its characteristic roots and set their (n+2)-th powers equal; the degree verifies completeness. If x_j is rational, 2 cos(2jπ/(n+2)) is a rational algebraic integer and hence an integer; since the angle lies strictly between 0 and π, this integer is −1,0,1. Thus the only rational roots are −1,−1/2,−1/3. They occur exactly when n+2 is divisible by 3,4,6 respectively, each with multiplicity one. This explains why the archived −1/3 factor at n=4 repeats with period 6, independent of tournament realizability. At x=2 each factor evaluates to 3,5,7 respectively.

## Full valuation and periodicity

For odd prime p, let d=ord_p(−2). If d∤n+2, v_p(J_n)=0; otherwise LTE gives

    v_p(J_n)=v_p((−2)^d−1)+v_p((n+2)/d)−1[p=3].

In particular v_3(J_n)=v_3(n+2), v_7(J_n)=1+v_7((n+2)/6) on the eligible class; hence 7^a divides J_n iff 6·7^(a−1)|(n+2). The shifted sequence is a strong divisibility sequence: gcd(J_n,J_m)=|( (−2)^g−1)/3|, g=gcd(n+2,m+2), allowing g=1 (value1). This follows from the elementary gcd of base-power differences and cancellation of 3.

The exact eventual period modulo M=2^a m (m odd) is lcm(2,ord_{3m}(2)) if m>1. If m=1, it is 2 for a≥2, 1 otherwise. The preperiod is max(0,a−2). Proof: when odd m>1, an odd shift h giving two consecutive equal residues forces m|2 by subtracting twice the first numerator difference from the second. For even h, equality is equivalent to 3m|2^h−1. In the 2-primary part every even-shift difference has exact valuation n+2, and for n+2≥a only the alternating signs remain. This proves minimality, not just an upper period bound. Exact recurrence state detection for all M=2..200 agrees.

The rational root factor is a local polynomial constraint, unlike a forbidden Hamilton count. The projective connection is literal J_{2r}=|PG(r,4)|, r≥0; J_4=21, but higher projective counts or other numerical coincidences are not globally forbidden by that fact. The peer's [residue-tree Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/86ac254448dd27dacaef3bb5da589616c7d3e91e) similarly separates a denominator valuation from its geometric index.