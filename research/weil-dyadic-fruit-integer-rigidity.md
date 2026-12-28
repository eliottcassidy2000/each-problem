# Complete dyadic fruit rigidity

Let positive dyadic rational lengths l1,l2,l3 sum to one. Suppose their reciprocals are the side lengths of a nondegenerate triangle. If the fruit score N=(1/l1+1/l2+1/l3)/2−3 is an integer, then the lengths are exactly (1/4,1/4,1/2) up to permutation, and N=2. In particular the restriction to even scores can be removed entirely.

## Proof
Write the lengths as primitive positive numerators a,b,c over S=2^k. The sum is S, so exactly two numerators are odd; choose a,b odd and c even. Set W=2(N+3), a positive integer. The equation is S(ab+bc+ca)=Wabc.

An odd prime P dividing any numerator must divide at least two: otherwise ab+bc+ca is nonzero modulo P. It cannot divide all three, since S is a power of two. Moreover its valuations in the two numerators must be equal: if valuations are r<s, the sum of the three pair products has valuation exactly r, whereas the right side Wabc is divisible by P^(r+s). Thus for pairwise coprime positive odd A,B,C and e>=1,
a=AB, b=AC, c=2^e BC.
The reciprocal triangle, after multiplication by the common positive scalar S^(-1)2^e ABC, has sides 2^e C, 2^e B, A. In particular 2^e |B−C|<A<2^e(B+C).

The sum-reciprocal equation in these factors reads
W = S(A+2^e(B+C))/(2^e ABC).
Because S and 2^e are powers of two and ABC is odd, there is a positive odd integer h with
hABC=A+2^e(B+C).
Combining with the strict triangle bounds gives
h BC |B−C| < 2(B+C).
If B≠C and both are at least 3, their odd difference has magnitude ≥2 and BC>B+C, impossible. If B=C, coprimality forces both to be 1. Otherwise exchange B,C to put B=1, C>=3. The inequality C(C−1)<2(C+1) forces C=3. Then (3h−1)A=2^(e+2), so odd A=1, contradicting A>2^e(C−1). Thus B=C=1.

Now (h−1)A=2^(e+1), so again A=1. The primitive numerators are 1,1,2^e. Their power-of-two sum forces e=1, yielding lengths 1/4,1/4,1/2 and N=(4+4+2)/2−3=2. The reciprocal triangle (4,4,2) is nondegenerate. QED.

## Consequences
Equivalently, for positive original fruit variables x,y,z, if the normalized reciprocals of (y+z,z+x,x+y) are dyadic, an integral fruit equation x/(y+z)+y/(z+x)+z/(x+y)=N is possible only at N=2. To see this, put l_i proportional to the reciprocals and use the strict triangle inequalities of (y+z,z+x,x+y). This does not exclude integer fruit scores on non-dyadic rational subdivisions. In particular it proves the obstruction for score four within the selected dyadic carrier, not the ordinary fruit equation.

The proof uses prime-shared pair factors and a triangle inequality, not an exhaustive denominator search. It is a literal odd-prime extension of the dyadic valuation obstruction.
