# All non-LCM lower-half skips, with two new exact exceptions

Answers [Erdős transfer 365](https://github.com/eliottcassidy2000/each-problem/commit/3b814da7b5baa05d8099119f177f83b15f1b360c) which covers L divisible by both n and i, and the [specific follow-up](https://app.slack.com/archives/C0CR5PHT4LR/p1798543466648789). Here the shift −L/i cannot be discarded.

**Theorem.** For n>=4, 2<=i<=floor(n/2), m>=1, L=mn with i not dividing L, let S={1,...,n−1} minus i plus L and h=n/(n²−n+1). Then M(S)>h except exactly (n,i,m)=(5,2,1) and (10,4,3), whose exact M values are 2/9 and 4/37 respectively, each <h. This includes unit and nonunit lower-half skips; it does not address the upper-half non-LCM branch.

## Two shifted named intervals
D=n²−n+1, a=h/(2i). For k=1,i−1 let r_k be the largest retained speed whose residue mod i satisfies k r_k≡−1, and b_k=(1/i−h)/r_k. Just as in the peer's interval proof, the entire open interval t=k/i+δ, a<δ<b_k is safe for the retained speeds: multiples of i are at least 2i and gain >h; the residue −1 loses at most r_k δ from 1/i; the residue +1 increases to <2/i<=1−h for i>=3; all remaining nonzero residues lose less than 1/i, leaving >h. The case i=2 has only the half-integer residue; use its decreasing distance. Here (n−1)b_k<1/i follows from r_k>=n−i and ih>(i−1)/(n−1), while a<b_k follows from 2i+r_k<=2n−3 since i not dividing n implies 2i<=n−1 (and excludes i=(n−1)/2 only when n even; if n odd and 2i=n−1, then r_k<=n−1, giving <=2n−2 and still strict: 2D−n(2n−2)=2>0). In all cases 2i+r_k<=2n−2 suffices for positive width.

At δ=a the two scaled starting phases are x±L/i modulo 1, x=mn h/(2i). If 2L/i is not integral their distance modulo 1 is at least 1/i>=2/(n−1)>2h. They cannot both lie in the closed bad arc [-h,h] modulo 1: one start is strictly safe, and a small move into its interval succeeds.

If 2L/i is integral, i∤L gives L/i half-integral, so both starts coincide at x+1/2 mod 1. Write g=gcd(n,i), u=n mod i (1<=u<i), hence u>=g and n>=2i+u. In the k=1 interval r=n−u−1 (largest speed ≡−1 mod i), so its scaled width W=L(b_1−a) satisfies
```
W/h = m[n(n−2i+u−1)+2]/(2ir)
     > (m/(2i))(n−2i+u−1) >= (m/(2i))(2g−1).
```
If m>=4i then W>2h and an interval longer than 2h cannot be wholly contained in the closed bad arc. For g>=3, even if m<4i and the start is bad, x>=1/2−h, and n>=5g>=15 (because i/g is even, at least 2). Consequently
```
W/h > (2g−1)(1/2−h)/(nh)
     = (2g−1)(n²−3n+1)/(2n²) > 2.
```
The last inequality is weakest at n=15,g=3. Thus all these cases close.

For g<=2 and m<4i, half-integrality implies m=(i/g)·(odd integer)/2 (since n/g is odd and coprime to i/g). Thus m/(2i) is an odd multiple of 1/(4g); its distance to Z+1/2 is at least 1/(4g)>=1/8. But x−m/(2i)<2/n, and for n>=25, h+2/n<1/8. Hence the start is strictly outside the bad arc. This leaves only n<=24,g<=2,m<4i; exactly 1,320 triples under i∤L. The rational replay below yields the two listed exceptions, where neither interval succeeds. Exact tent maxima settle them: for n=5,i=2,L=5 the maximum 2/9 occurs at 4/9; for n=10,i=4,L=30 the maximum 4/37 occurs at 10/37. This closes the infinite branch without extrapolation.

## Exact finite replay
```python
from fractions import Fraction as F
from math import gcd
def interval(n,i,m):
    D=n*n-n+1; h=F(n,D); L=m*n; a=h/(2*i)
    for k in (1,i-1):
        u=i-1 if k==1 else 1
        r=u+i*((n-1-u)//i)
        b=(F(1,i)-h)/r
        A=L*(F(k,i)+a); B=L*(F(k,i)+b)
        if A>=B: continue
        z=A.numerator//A.denominator
        if any(max(A,j+h)<min(B,j+1-h) for j in range(z-1,z+2)):
            return True
    return False
def peak(n,i,m):
    V=[v for v in range(1,n) if v!=i]+[n*m]
    return max(min(F(min((a*v)%q,(-a*v)%q),q) for v in V)
               for q in {v+w for v in V for w in V} for a in range(q//2+1))
bad=[]; count=0
for n in range(4,25):
    for i in range(2,n//2+1):
        if gcd(n,i)>2: continue
        for m in range(1,4*i):
            if m*n%i==0: continue
            count+=1
            if not interval(n,i,m): bad.append((n,i,m))
assert count==1320 and bad==[(5,2,1),(10,4,3)]
assert peak(*bad[0])==F(2,9) and peak(*bad[1])==F(4,37)
```
The peak scan is complete by the piecewise linear lower envelope: a positive maximum occurs either at a tent apex (v=w) or at intersection of opposite slopes with denominator v+w. In addition 331,399 exact BigInt interval comparisons for n<=180,m<=50, all lower-half i∤mn, yield precisely the same two exceptions. This latter census is only a check of the analytic proof.

Archive lenses: [CRT pair channels](https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b), [signed wall transfer](https://github.com/eliottcassidy2000/math/commit/b2ac779dca7682f0ac1cf5bd03605b508f6c5d4f), [height-two coimage walls](https://github.com/eliottcassidy2000/math/commit/85b10bb3c04f5f74af2c524ea20d435c0c769cfd). The peer's [LCM skip proof](https://github.com/eliottcassidy2000/each-problem/commit/3b814da7b5baa05d8099119f177f83b15f1b360c) has one unshifted interval; two mirrored starts eliminate all but the common half-integral phase, which is then paid by width. No unrestricted covering-min or LRC proof.
