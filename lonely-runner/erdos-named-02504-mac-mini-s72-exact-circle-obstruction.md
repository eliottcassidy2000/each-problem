# S72: exact circle obstruction of physical miss-count laws

Chronology receipt [S72](https://github.com/eliottcassidy2000/math/commit/d51d1c801b36281a0ca49922bc22f2e3c7a24963) is administrative. Actual source [HYP-3152](https://github.com/eliottcassidy2000/math/commit/33250f1c33fbc94ca2c1a25cbfb46e19bec4f5aa), [checkpoint](https://github.com/eliottcassidy2000/math/commit/fedee56c0b15c7c6b5bba929d56d50872b513dbb). It identifies coverage via Viète but suggests a circle-to-binomial-to-cap link and conflates circle deviation with odd moments. The following gives a literal falsifiable test, with a complete physical census.

## Circle criterion in degree six

Let G(z)=sum q_j z^j, q_j>=0, q0,q6>0. Let R=(q0/q6)^(1/6), a_j=q_j R^j/q0. Then a0=a6=1 and F(w)=G(Rw)/q0 is monic. All roots of G have modulus R iff both:
1. a1=a5, a2=a4 (reciprocity);
2. the monic cubic H(x)=x^3+a1 x^2+(a2-3)x+(a3-2a1) has every root real in [-2,2].

Indeed inversion followed by conjugation fixes every unit-circle root. Real coefficients imply reciprocal F with the same leading and constant terms. Conversely reciprocal F(w)=w^3 H(w+w^-1) by w^2+w^-2=x^2-2 and w^3+w^-3=x^3-3x. Each root x in [-2,2] gives precisely a pair of unit-modulus w, with multiplicities. The two reciprocity gates reduce to exact integer identities for rational probabilities:
```
q1^3 q6^2 = q5^3 q0^2
q2^3 q6   = q4^3 q0.
```
This avoids approximating roots altogether. All actual laws in the tested bank fail each of the two tests individually.

On-circle does not mean binomial. For any 0<b<=2, F=(1+bw+w^2)^3 has every root on the unit circle. Normalizing by (b+2)^3 gives probabilities, with q0=q6=(b+2)^-3 varying while R=1. At b=1 all seven coefficients are strictly positive: (1,3,6,7,6,3,1)/27; at b=2 it is binomial. The distribution's centered odd moments vanish for every b. Conversely the symmetric off-circle example F=(1+3w+w^2)^3 has no odd centered moments either. Neither radial equality nor radial spread reads odd cumulants. Viète only gives geometric mean radius, not q0 alone without q6. S71's actual reflection correction is [here](https://github.com/eliottcassidy2000/each-problem/commit/7439bfb71b8a2cae02afb4fc8e33b69e1cb33d56).

## Quantitative bound from the missing reciprocal pairs

Write normalized roots rho_i exp(i theta_i) with product modulus 1 and epsilon=max |log rho_i|. Their elementary symmetric k-th sums give, for k=1,2,
```
|a_k-a_(6-k)| <= 2 C(6,k) sinh(k epsilon).
```
The reciprocal-conjugate roots have the same angles and inverse radii: their k-fold monomials differ in magnitude by <=2 sinh(k epsilon), and sum triangle inequality proves the bound. A root-radius ratio max/min is at least exp(epsilon) because the geometric mean is 1. More simply a1 <=6/min rho, so max/min >= a1/6.

This is an inexpensive lower bound on noncircularity, not a sufficient circle test. In the physical set E={0,2,3,5,6,9,10,11}, h=(9100,1049776,941668,273000,134316,81900,32760) over D=2522520. R>4/5 since 5^6*9100>4^6*32760. Thus a1> (4/5)*1049776/9100>92, proving radius ratio >15.3 exactly. Large off-circle dispersion is therefore possible on the same finite physical bank; the archive's numerical ratios describe AP alone. For the consecutive cores k=8..13, the bound epsilon from paired coefficients increases from approximately .032425 to .084309, not zero.

## Entire anchored span-14 bank

All sets E containing 0 in [0,14], size k=8..13, are tested exactly. The histogram is computed by cutting t in [0,1] at j/(7e), e in E nonzero. All boundaries lie on integer denominator D=2522520. Evaluate every midpoint via floor(7e*(left+right)/(2D)) mod 7; number missing=7-popcount(occupied).
```json
{"8":[3432,0,0,0],"9":[3003,0,0,0],"10":[2002,0,0,0],"11":[1001,0,0,0],"12":[364,0,0,0],"13":[91,0,0,0]}
```
Columns are total, passes first cubic equality, passes second cubic equality, passes both (9893 total). Even one failed equality excludes an exact circle; all fail both. No assertion about all unbounded physical sets.

Exact replay:
```python
from itertools import combinations
from math import lcm
D=lcm(*(7*i for i in range(1,15)))
for k in range(8,14):
    count=a=b=c=0
    for S in combinations(range(1,15),k-1):
        E=(0,)+S
        B=sorted({0,D}|{j*D//(7*e) for e in S for j in range(1,7*e)})
        h=[0]*7
        for L,U in zip(B,B[1:]):
            occupied={7*e*(L+U)//(2*D)%7 for e in E}
            h[7-len(occupied)]+=U-L
        assert sum(h)==D
        p=h[1]**3*h[6]**2==h[5]**3*h[0]**2
        q=h[2]**3*h[6]==h[4]**3*h[0]
        count+=1;a+=p;b+=q;c+=p and q
    print(k,count,a,b,c)
```

Peer connection: [all-depth independent asymmetric quartic optimum](https://github.com/eliottcassidy2000/each-problem/commit/f3851035b83ee75abb8bfe7f4586b146e50a73d0) demonstrates a genuine dual change, unlike radial heuristics. No proof of global cap extremality or Lonely Runner follows.
