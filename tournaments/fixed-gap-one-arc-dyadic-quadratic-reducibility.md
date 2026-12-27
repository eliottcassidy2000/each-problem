# Fixed-gap one-arc families: eventual dyadic quadratic and exact reducibility split

The [one-arc fixed-even-gap construction](https://github.com/eliottcassidy2000/each-problem/commit/d147767a2abeddfc26e6fc5d6af029bfb2bff694) realizes H_A=2^(2k+1)+2^(k+2)d+g(2^k+2d), H_B=H_A+2d for fixed d>=1. The [physical marked sector recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/positive-overlap/EDGE_SECTOR.md) gives g(1)=1, g(2u)=g(u), g(2u-1)=g(u)+u-(u mod2). Here is exact eventual arithmetic, including an obstruction to using the power-of-two-gap witnesses as prime pairs.

Let q0=2d-1, ell its binary length, L=2^ell, R the integer obtained by reversing the ell binary digits of q0, C=L-R, and g0=g(2d). For k>=ell+1 put Y=2^(k-ell).

**Exact formula.**
```
g(2^k+2d)=g0+C Y
H_A=2 L² Y²+(4d L+C)Y+g0
H_B=H_A+2d.
```
Proof: write n-1=q=sum b_j 2^j. If b_j=1 the recursion strips that bit with no increment. If b_j=0 it adds floor(q/2^(j+1))+b_(j+1). The top bit is one and terminates at g(1)=1. For q=2^k+q0, each low zero bit j<ell adds the new 2^(k-j-1) term on top of its old contribution. The intervening zero bits ell<=j<k contribute a geometric sum 2^(k-ell), including the last next-bit increment. Hence the coefficient of 2^k is sum_(j<ell:b_j=0)2^(-j-1)+2^(-ell)=1-R/L. This proves the formula even when there is only one intervening zero.

## Reducibility theorem

Both polynomials are primitive in Z[Y]: their leading coefficient is a power of two and middle coefficient B=4dL+C is odd, since q0 has first and last bit one and R is odd. Their constants are positive odd integers, because g is a tournament path count (or directly by the recurrence).

If one is reducible over Q, Gauss's lemma gives integer linear factors. The leading coefficients may be taken positive; since the middle and constant coefficients are positive, both constants must also be positive (their product is positive, and both negative would make the middle coefficient negative). Thus the factors have leading coefficients 2^a and 2^b, a+b=2ell+1, and odd constants. For their middle coefficient to be odd, at least one of a,b equals zero. The other is 2ell+1. Hence the middle coefficient of a reducible polynomial is at least 2L²+1.

But if d is not a power of two then 2d<=L-2, so B=4dL+C <= 2L²-4L+C <2L². Both H_A and H_B are therefore irreducible over Q.

If d is a power of two, L=2d, q0=L-1, R=L-1,C=1,g0=1. Now B=2L²+1 and
```
H_A=(2L²Y+1)(Y+1)
   =(4d*2^k+1)(2^k/(2d)+1).
```
Both factors exceed one for k>=ell+1 (indeed for Y>=1), so the lower endpoint is composite. The upper endpoint has constant 1+2d>1: to attain middle coefficient exactly 2L²+1, the two positive odd constants must both equal one, contradiction. Thus H_B remains irreducible over Q.

Consequences:
- For the gap-two subfamily d=1, all pairs in this eventual range have a composite lower endpoint, e.g. 51=17*3, 165=33*5, 585=65*9. The initial 17/19 pair is outside that range. Thus the fixed-gap theorem does not supply an infinite twin-prime realization by this explicit family.
- More generally every prescribed gap 2d with d a power of two has this exact lower-endpoint factorization.
- For non-power-of-two d, both quadratics are irreducible as polynomials in unrestricted Y. This does not imply prime values, even less simultaneous prime values along Y=2^j. Local covering obstructions and sparse exponential sampling remain separate.

This theorem tracks the correlated absolute endpoint rather than treating a freely manufactured difference as a freely prescribed prime. The binary reversal arithmetic also connects directly with the [digital source ratio net](https://github.com/eliottcassidy2000/each-problem/commit/66c005f026b6c7c233477628ec7607cf259252d) and [literal prime-factor source seams](https://github.com/eliottcassidy2000/each-problem/commit/6fcc504ba486ca6dafa6f92a2e201f4d607d6ef5). No general Chan-Pak or prime-gap assertion is made.
