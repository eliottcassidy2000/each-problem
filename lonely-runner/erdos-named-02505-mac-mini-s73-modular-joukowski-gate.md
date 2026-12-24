# S73: modular certificates exclude all circle roots and nonreal Joukowski images

Source [S73](https://github.com/eliottcassidy2000/math/commit/009e84522d0db7720cf91030e68f47f8fa2b9eb5) proposes Joukowski real-rootedness as a proof route. The true geometric implication holds, but the reverse fails for real roots off the circle. [S72](https://github.com/eliottcassidy2000/each-problem/commit/4b2de090b09e684833344ca286495439e95f0d2b) excludes all roots lying on the circle together. We now prove **not one root lies on that circle** for any of the 9893 physical laws in the same bank, by a small finite-field certificate. Also every image polynomial has a nonreal root.

## Geometry and exact algebra

Let P(z)=sum h_j z^j with positive h0,h6, integer coefficients. Set u=(h0/h6)^(1/3)=R^2. Then J(z)=z+u/z is real iff z is real OR |z|^2=u: for z=x+iy, Im J=y(1-u/(x²+y²)). Therefore real-rootedness of the pushforward does not, by itself, imply circle-rootedness. In fact negative real roots always map to real points <=-2R, however far they lie from the circle. The exact circle criterion also requires that the image lie in [-2R,2R]. The image polynomial (with multiplicity) is proportional to Res_z(P(z),z²-Wz+u); it is a degree-six real polynomial even when reciprocal reduction to a cubic is unavailable.

If any root z of P lies on |z|²=u, then u/z=conj(z) is another P root. In particular P(z) shares a root with B_u(z)=z^6 P(u/z). We use the contrapositive.

## Six-prime certificate

Take a prime p=2 mod 3, not dividing h0 h6. Work mod p with u_p=(h0/h6)^((2p-1)/3), the unique cube root of h0/h6. Compute b_j=h_(6-j) u_p^(6-j) mod p. If gcd(P,B_up)=1 over F_p[z], then P has **no root** on the real radius R circle.

Proof: if there were such a root, the integer polynomial resultant in indeterminate v, Res_z(P,z^6 P(v/z)), would vanish at u. The cubic v^3-h0/h6 is irreducible over Q unless h0/h6 is a rational cube; indeed a reducible cubic has a rational root. In the irreducible case the monic cubic divides that resultant over Q. Its coefficients lie in the localization Z_(p), and so does the quotient by monic polynomial division. Reducing mod p and evaluating v=u_p then forces resultant zero, contrary to gcd=1. In the rational cube case, p does not divide the rational cube root's denominator and reducing the exact resultant identity yields the same contradiction. Primitive normalization of h is allowed, and we skip primes dividing endpoint coefficients. This argument certifies nonreciprocal *individual roots* rather than only failure of all-root reciprocity.

For the physical bank, the first passing prime in [11,17,23,29,41,47] has frequencies
```json
{"11":3385,"17":5505,"23":892,"29":102,"41":8,"47":1}
```
All 9893 laws pass. Moreover every one violates at least one Newton real-negative-root necessary inequality
 h_j² C(6,j-1) C(6,j+1) >= h_(j-1) h_(j+1) C(6,j)².
Positive endpoints and nonnegative coefficients exclude positive real roots, so by Newton there is a nonreal root. Since no circle root exists, this root has a nonreal Joukowski image. Counts columns total, circle exclusion, Newton violation, both:
```json
{"8":[3432,3432,3432,3432],"9":[3003,3003,3003,3003],"10":[2002,2002,2002,2002],"11":[1001,1001,1001,1001],"12":[364,364,364,364],"13":[91,91,91,91]}
```
No numerical root extraction or rounding, and no "near stability" inference. Thus the proposed proof target of exact real-rooted Joukowski image fails at EVERY physical row in this bounded bank, including AP. No global LRC claim.

## Exact replay

```python
from math import lcm,gcd,comb
from functools import reduce
from itertools import combinations
def cert(h,p):
    a=[v%p for v in h]
    if not a[0] or not a[6]: return False
    u=pow(a[0]*pow(a[6],-1,p)%p,(2*p-1)//3,p)
    b=[a[6-j]*pow(u,6-j,p)%p for j in range(7)]
    while b:
        inv=pow(b[-1],-1,p)
        while len(a)>=len(b):
            i=len(a)-len(b); c=a[-1]*inv%p
            for j,v in enumerate(b): a[i+j]=(a[i+j]-c*v)%p
            while a and not a[-1]: a.pop()
        a,b=b,a
    return len(a)==1
D=lcm(*(7*i for i in range(1,15))); primes=[11,17,23,29,41,47]
from collections import Counter
bank=Counter()
for k in range(8,14):
    total=good=bad=both=0
    for S in combinations(range(1,15),k-1):
        E=(0,)+S; B=sorted({0,D}|{j*D//(7*e) for e in S for j in range(1,7*e)})
        h=[0]*7
        for L,U in zip(B,B[1:]):
            occupied={7*e*(L+U)//(2*D)%7 for e in E}
            h[7-len(occupied)]+=U-L
        g=reduce(gcd,h); h=[v//g for v in h]
        p=next((p for p in primes if cert(h,p)),None)
        n=any(h[j]**2*comb(6,j-1)*comb(6,j+1)<h[j-1]*h[j+1]*comb(6,j)**2 for j in range(1,6))
        total+=1; good+=p is not None; bad+=n; both+=p is not None and n
        assert p is not None and n
        bank[p]+=1
    print(k,total,good,bad,both)
print(bank)
```

The legitimate geometric analogy is to a real-rooted *Laurent reciprocal quotient*, not a theorem mapping arbitrary arithmetic sector laws into independence polynomials of claw-free graphs. Circle-root preservation cannot be used as a proof of cap extremality on these laws. The seventh cyclotomic polynomial does have a real cubic Joukowski quotient, x³+x²−2x−1, but its normalized q0 is 1/7, not the AP cap or a binomial coefficient. Uniform sector and binomial probability laws are different carriers.

