# Integer fruit scores: denominator prime ownership for every rational subdivision

Let a,b,c be primitive positive integers of sum M, and let the reciprocal sides 1/a,1/b,1/c form a strict triangle. Put N=M(1/a+1/b+1/c)/2−3, and assume N is integral. This extends the [dyadic rigidity result](https://github.com/eliottcassidy2000/each-problem/commit/60746516ec91f7ee4da1b10f46a95eb7e11799c9) beyond prime-power denominators.

## Every prime has an exact ownership rule

In M(ab+ac+bc)=2(N+3)abc, let ℓ be prime.
* If ℓ∤M and occurs in a numerator, it occurs in exactly two at equal valuation. Three are impossible by primitivity. A singleton makes ab+ac+bc an ℓ-unit. For unequal positive valuations e<f at two numerators, the term involving the smaller one and the unit numerator is the unique valuation-e term, contradicting the valuation on the right. This works at ℓ=2 as well.
* If ℓ|M, it cannot occur in two numerators: the sum would put it in the third. If it occurs at exactly one with valuation e>0, then ab+ac+bc is an ℓ-unit, so e=v_ℓ(M)−v_ℓ(2(N+3)) exactly. In particular it can occur only if the latter difference is positive.

Consequently write a=uAB,b=vAC,c=wBC, where A,B,C are pairwise coprime and prime to M; u,v,w are pairwise coprime and uvw|M. Put T=M/(uvw). The three sides (A/w,B/v,C/u) form a strict triangle and

    (vw C + uw B + uv A)/(ABC) = 2(N+3)/T ∈ ℤ.

Indeed scaling the reciprocal sides by ABC gives that triangle, and gcd(T,ABC)=1 in the score equation proves integrality. This is an exact valuation rule, not a sufficient condition for realizing a score.

## A nontrivial solution needs at least two owners

Suppose all denominator primes that occur in numerators occur in a single numerator (or none occur). Reorder so u=v=1 and set x=A/w. Then (x,B,C) is a strict triangle and D=1/(BC)+(B+C)/(xBC) is a positive integer. If B<C, then x>C−B gives D<2/[B(C−B)]≤2. The only chance for D≥1 is B=1,C=2, and D=1 then forces x=3, the excluded boundary. Thus B=C=1 by coprimality. We have M=2A+w with w|M and gcd(A,w)=1, so w divides 2. If w=1, the strict triangle gives A=1; the score is 3/2. If w=2, the strict triangle and odd A give A=1 or 3; A=3 gives score 5/3 and A=1 gives the legitimate quarter-quarter-half score 2.

In particular **except for M=4 and lengths (1,1,2)/4, two different numerator positions must each carry a different prime ℓ|M with v_ℓ(M)>v_ℓ(2(N+3))**. This proves the odd-prime-power exclusion and a stronger obstruction for mixed-prime denominators with at most one eligible prime, or any number of eligible primes but only one actual owner. It does not exclude all mixed-prime denominators. Exact finite checks found the quarter solution alone for M≤350 and no odd-prime-power solution in 31,285 strict primitive cases with M≤1200 and p≤23.
