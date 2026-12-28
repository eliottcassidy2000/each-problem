# The consecutive-sided Heron prime-order wheel

Let r>=3 be integral and set p=2r+1. A triangle (r-1,r,r+1) has rational area iff r=2m and m²-3z²=1 with m,z positive integers. Heron's formula gives area r sqrt(3(r²-4))/4. For odd r the radicand is 7 mod 8, impossible; for r=2m the rational-area test reduces to the displayed Pell equation. Consequently m=m_k=((2+sqrt(3))^k+(2-sqrt(3))^k)/2 and p=p_k=4m_k+1 for k>=1.

## Exact wheel
If p_k is prime then k is coprime to 3 and even, equivalently k=2 or 4 mod 6. Indeed m_0=1,m_1=2 and m_(k+2)=4m_(k+1)-m_k. Modulo 3 its sequence is (1,2) repeating, so odd k force p_k divisible by 3; modulo 5 it is (1,2,2) repeating, so k divisible by 3 forces p_k divisible by 5. None of these cases can equal the small prime itself.

More generally any odd prime q not dividing 6 has an exact finite wheel for k. Work in F_q[s]/(s²-3) and put u=2+s, of norm 1. Then p_k=0 mod q iff 2u^(2k)+u^k+2=0. The two candidate roots have discriminant -15 and product 1. If (3/q)=1, u lies in F_q^*; otherwise u lies in the norm-one subgroup of F_(q²)^*. Hence its order divides q-(3/q). Candidate roots for q≠3,5 can meet that torus only if (-15/q)=(3/q), i.e. (-5/q)=1. Among these primes the hit residues are the discrete logarithms of the candidate roots in <u>; there are either zero or two residue classes modulo ord(u) (distinct inverse roots), with one exceptional class only when q divides 15.

Thus the Pell carrier supports a *reciprocal-root wheel* selected by the quadratic character of -5, not merely generic prime trial division. It does not imply any infinitude of prime p_k.

## Power-of-two middle side
For r=2^a, a>=3, the normalized radicand 3(4^(a-1)-1) is 5 mod 8, impossible. The sole nondegenerate rational-area case is (3,4,5), r=4, p=9. Thus no prime Fermat order 2r+1 lies simultaneously on this triangle-area Pell carrier. The odd constructible rectangle of indices (15,17) is instead a dyadic boundary, not a Heron compatibility.

## Replay
```python
from math import isqrt
m,n=1,2
for k in range(100):
    assert (4*m+1)%3==0 if k%2 else (4*m+1)%3!=0
    assert ((4*m+1)%5==0) == (k%3==0)
    m,n=n,4*n-m
# Check the character obstruction directly in F_q[s]/(s²-3).
for q in (7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97):
    a,b=1,0
    hits=[]
    while True:
        if (4*a+1)%q==0: hits.append((a,b))
        a,b=(2*a+3*b)%q,(a+2*b)%q
        if (a,b)==(1,0): break
    if pow(-5%q,(q-1)//2,q)==q-1: assert not hits
    else: assert len(hits) in (0,2)
```
