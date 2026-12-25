# Common-input Cayley–Dickson bank: odd-only and general composite torsion

25 Dec 2026. Extends [Lagrange's actual dimension-32 signed square bank](https://github.com/eliottcassidy2000/math/commit/e6964831cf11b4963c12e933e2e1e0a17fa45e36) with weights t=1+c,s=1+2c and multipliers e1+t e10,e1+s e18. Retain the source's exact sign table on shifts 11,19. No Collatz arithmetic transition is inferred.

The same table works for *every positive integer c*. On the four consistent minus-type squares the root is killed by gcd(t²−1,s²−1), and the two unit transports commute there. No other constraint is needed because both weights square to one on that annihilator. Compute

    gcd(t²−1,s²−1)=c gcd(c+2,4(c+1))=c gcd(c+2,4).

On the four other squares the signs give opposite determinant types for the s-multiplier, so the common roots are killed by 2: t and s are units on the annihilator of either t²±1 or s²±1, hence either local annihilator transports to every site of its square. Both s²−1 and s²+1 then annihilate the root. If c is even, both weights odd and signs act trivially on R[2], realizing exactly R[2] per square. If c is odd, t even, the t-edge relation x=t σ x′ becomes x=0 on R[2], killing all four such components. Thus over any commutative unital R the actual common kernel is

    c odd:              R[c]^4
    c ≡ 0 mod 4:        R[2]^4 ⊕ R[2c]^4
    c ≡ 2 mod 4:        R[2]^4 ⊕ R[4c]^4.

Consequences: for **any odd positive integer d** take c=d to realize exactly four pure d-primary cyclic-annihilator factors, no dyadic residual even if R has 2-torsion. For every d divisible by8 take c=d/2 and obtain the original four d plus four 2 factors, with arbitrarily many independent prime-power depths in d. This is a literal same-coordinate two-operator construction. In particular the remaining dyadic residual is not forced by the XOR square geometry itself; it depends on the even/odd weight chart.

This only alters weight choices in the source's signed table; the lower-rung realization persists in higher doublings as stated there. It does not price any actual positive Collatz orbit.
