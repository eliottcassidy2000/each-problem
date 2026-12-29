# The golden 89/84/168 echo has two different five-adic periods

The user-supplied corpus at lines 7701–8050 relates F11=89=4F8+F5=84+5, the 84/168 scale echo, and the five-address mod25 clock in mod100. The actual golden shift has a 5-adic bifurcation rather than a universal five-step clock.

## Exact companion scaling fence

Put B(n)=floor((n+1)/phi), phi=(1+sqrt5)/2, and Fibonacci F_j. The identity F_j/phi - F_(j-1)=(-1)^(j-1) phi^(-j) follows from Binet or the recurrence. Hence for t>=1 and j>=3,

B(t F_j)=t F_(j-1)+floor(phi^(-1)+(-1)^(j-1)t phi^(-j)).

The literal scaled companion equals t F_(j-1) precisely when t<=floor(phi^(j-1)) for even j and t<=floor(phi^(j-2)) for odd j. This is because floor of the correction must be zero; irrational endpoints cannot be equality. Beyond that threshold the scaled golden vector is not the Ferrers companion vector. On the valid scale segment its signed norm Q=t²(-1)^(j-1). In particular j8 permits every 1<=t<=29, including 4 and 8, but at t30 the norm need not equal -900. This proves the local meaning of 84 and 168 without extending a scaling identity across carry boundaries.

## Exact 5-primary lift periods

Let A=[[1,1],[1,0]] and Q(x,y)=x²-xy-y². A negates Q. For primitive vectors mod 5^k (not both coordinates divisible by5), the period under A is exactly

- 4*5^k if Q(x,y) not divisible by5;
- 4*5^(k-1) if Q(x,y) divisible by5.

Indeed A mod5 has characteristic polynomial (X-3)^2 with eigenvalue 3 of order4. Thus a fixing exponent must be divisible by4. Put N=A^4-I=[[4,3],[3,1]], det N=-5, and N²=5A^4. In mod5, N has rank1, and its kernel is x=3y, exactly the vanishing locus of Q=(x-3y)² mod5. For primitive v, the valuation of Nv (minimum coordinate valuation) is therefore either 0 or1, and never >=2: multiplying by the adjugate of N would force v divisible by5. For integer t prime to5, (A^(4t)-I)=N times a matrix commuting with N which reduces mod5 to t I+binom(t,2)N, invertible. Furthermore A^20-I=5 N U with U integral, commuting with N and invertible mod5. This follows by expanding (I+N)^5 and using N²=5A^4; U=I+2N+2N²+N³+N^4/5 reduces to I+2N, invertible. Successive fifth powers multiply the exact matrix valuation by a further factor of5 in the sense A^(4*5^s)-I=5^s N U_s, U_s a commuting unit mod5: expand (I+5^s N U_s)^5, divide by 5^(s+1)N, and all terms beyond the first vanish mod5. For any positive t, combine with its prime-to-five part. Thus valuation of (A^(4t)-I)v equals v5(t)+valuation(Nv), proving both periods.

There are 4*25^(k-1) primitive ramified vectors and 20*25^(k-1) unramified vectors, based on the four nonzero points on the kernel line and twenty other nonzero mod5 points. Each case has exactly 5^(k-1) full primitive orbits. Singular vectors reduce to their primitive stratum by removing common powers of5.

## Decimal register

Combining the earlier exact primitive mod2^a period 3*2^(a-1) with the five-primary result, any vector primitive at both primes has CRT period mod 2^a 5^b equal to 3*2^max(a-1,2)*5^b or 3*2^max(a-1,2)*5^(b-1), according to Q not divisible or divisible by5. In mod100 these are 300 and 60. They are distinct from additive translation +80 which preserves the mod4 coordinate and moves the mod25 five-address clock by +5. Thus the additive affine clock has order5, whereas the actual golden shift may have period60 or300. A^3 has respective periods20 or100 in these two decimal strata.

The 84/168 scale vectors are not primitive at 2; their common 2-power must be removed before applying the period rule. Their Q norms retain that scaling. The arithmetic three-step identity A³=4I+A^-3 is exact independently of both observer reductions. None of these finite-period distinctions gives a pointwise Hardy estimate, Collatz descent or a Fermat cutoff.