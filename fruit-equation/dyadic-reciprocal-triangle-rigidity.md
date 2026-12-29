# Dyadic reciprocal-triangle rigidity

**Complete elementary result under the stated dyadic and positivity assumptions.** This is not a general solution of the non-dyadic fruit equation or the abc conjecture.

Let positive dyadic rationals l_1,l_2,l_3 sum to 1. Suppose their reciprocals satisfy the strict triangle inequalities and N = (1/l_1+1/l_2+1/l_3)/2 - 3 is an integer. Then, up to permutation, (l_1,l_2,l_3)=(1/4,1/4,1/2) and N=2.

Proof. Use a primitive common denominator 2^k, so l_i=a_i/2^k, a+b+c=2^k, gcd(a,b,c)=1. Exactly two numerators are odd, say a,b; write v=v_2(c)>=1. Integrality is
2^k(ab+bc+ca)=2(N+3)abc.
An odd prime appearing in one numerator must appear in at least two: otherwise the term that excludes that numerator is a unit modulo p. It cannot appear in all three, by primitivity. If it appears in two, their valuations coincide: unequal valuations would give the numerator ab+bc+ca valuation equal to their minimum, smaller than v_p(abc), impossible. Thus for pairwise coprime odd x,y,z,
a=xy, b=xz, c=2^v yz.
The numerator of the reciprocal sum in denominator 2^v xyz is 2^v(y+z)+x. As xyz is odd, integrality forces xyz | 2^v(y+z)+x. In particular x|y+z. Since k>v, the identity x(y+z)+2^v yz=2^k forces v_2(y+z)=v. Therefore y+z=2^v r x for an odd positive r, and yz divides 2^{2v}r+1 after canceling x. Hence yz<=2^{2v}r+1.
The triangle inequalities on reciprocals are exactly the triangle inequalities on the three positive integers 2^v z,2^v y,x after multiplying by 2^v xyz. Thus 2^v|y-z|<x.
Now 4yz=(y+z)^2-(y-z)^2 > x²(2^{2v}r²-2^{-2v}).
Combine to get x²(r²-2^{-4v})<4r+4/2^{2v}<=4r+1.
If x>=3, the left side is at least 9(r²-1/16), strictly greater than 4r+1 for every integer r>=1. Since x is odd, x=1.
Then |y-z|<2^{-v}<1, so y=z=1 (coprimality). The sum is 2=2^v r, forcing v=1,r=1. Thus (a,b,c)=(1,1,2), k=2. Direct substitution gives N=2 and strict positivity.

The same proof works for non-strict triangle inequalities: replace strict by weak in the displayed bounds, still excluding x>=3 and forcing y=z. In particular there is no degenerate dyadic counterexample.

The decisive mechanism is shared-prime pair addresses plus the physical triangle width. The local divisibility data alone are insufficient; it is the inequality on the named two odd legs that collapses the odd shared factor. The result is a bounded dyadic statement, not a general prime adjacency or abc claim.
