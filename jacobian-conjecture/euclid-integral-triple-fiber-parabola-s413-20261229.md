# S413 transfer: all integral triple fibers are on a parabola

Source [opus July19 S413](https://github.com/eliottcassidy2000/math/commit/08228155c4c11f7057a84a9874894a4c754cfaaf); [Tao's exposition](https://terrytao.wordpress.com/2026/07/21/a-digestion-of-the-jacobian-conjecture-counterexample/). Reuse the cubic chart from [our prior field histogram](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6). The [local prime-power law](https://github.com/eliottcassidy2000/each-problem/commit/2428fba63fdee945c302fccdc17462bbbc2b4501) does not classify physical integral sources.

Let t=1+xy and F=(A,B,C)=(t³z+y²t(4+3xy), y+3xt²z+3xy²(4+3xy), 2x−3x²y−x³z).

**Theorem.** An integer target admits three distinct integer preimages iff C=0, A=(j+1)(j+2), B=4j+6 for some integer j. They are (0,B,A−4B²), (1,j,2−3j), (−1,j+3,3j+11). Thus B²−16A=4 is the integral triple-fiber parabola with the stated congruence. Example (2,6,0) has lifts (0,6,−142),(1,0,2),(−1,3,11).

Proof. On x≠0 set v=y+1/x,w=1/x. Exact substitution gives A=v²+vw−Cv³, B=2w+4v−3Cv². Thus v is a simple root of P=Cv³−2v²+Bv−2A and x=2/P'(v), y=v−1/x, z=(2x−3x²y−C)/x³. At x=0 necessarily C=0 and there is one lift (0,B,A−4B²). Therefore at most three lifts. With C=0, x divides2 for nonzero integral x, and the two nonzero lifts must have x_1=−x_2 by the quadratic derivative. Their v difference is −1/x_1, so y_2−y_1=3/x_1. Hence |x_1| divides gcd(2,3)=1. Take positive x_1 and y_1=j. The formulas follow, and direct substitution verifies every j.

For C≠0 reflection (x,y,z)→(−x,−y,z) takes (A,B,C)→(A,−B,−C), so assume C>0. Order the three real simple roots v_1<v_2<v_3. The derivative signs are +,−,+. Partial fractions of 1/P at infinity give sum 1/P'(v_i)=sum v_i/P'(v_i)=0, so sum x_i=0 and sum x_i*y_i=−3. Write u=x_1>0,v=x_3>0,S=u+v, x_2=−S, a=y_1−y_2,b=y_3−y_2. Then ua+vb=−3. Consecutive root gaps L=−a−1/S−1/u>0, R=b+1/v+1/S>0 satisfy CLR=2/S by the middle derivative. Since S divides C, LR<=2/S².

If v>=2, b>=0 and R>=2/S, so L<=1/S. If u>=2, a<=−1 and L>=1−1/S−1/u, giving S<=2u/(u−1)<=4. Only (u,v)=(2,2) could occur, but 2a+2b=−3 is impossible. If u=1, a<=−2 and L>=1−1/S>1/S. Thus v=1.

Then b>=−1, R>=1/S, L<=2/S. If u>=2, a<=−1 and u+1<=3u/(u−1), leaving u=2,3. Also allow u=1. In these three cases decreasing a increases both L,R (b=−3−ua), so start with a=−1 or, for u=1, a=−2.
- u=3: a=−1,b=0 gives L=5/12,R=5/4, violating LR<=2/16.
- u=2: a=−1,b=−1 yields L=1/6,R=1/3,C=12, and further decreasing a violates the bound. But x_2=−3 gives z_2=y_2+2/3, not integral.
- u=1: a=−2,b=−1 gives L=R=1/2,C=4, and further decreasing a violates the bound. The roots are y_2−1,y_2−1/2,y_2; Vieta says their sum is 2/C=1/2, hence y_2=2/3.
Thus no triple integral fiber for C≠0.

## Reproducible complete target-local check
```python
from math import isqrt
from itertools import product
from collections import Counter
def F(x,y,z):
    t=1+x*y
    return (t**3*z+y*y*t*(4+3*x*y),y+3*x*t*t*z+3*x*y*y*(4+3*x*y),2*x-3*x*x*y-x**3*z)
def fibers(A,B,C):
    ans={(0,B,A-4*B*B)} if C==0 else set()
    N=abs(C) if C else 2
    for d in range(1,N+1):
        if N%d: continue
        for x in [d,-d]:
            if not C: pairs=[(B*x-2,4)]
            else:
                D=16*x*x-12*C*(B*x*x-2*x)
                if D<0 or isqrt(D)**2!=D: continue
                pairs=[(4*x+isqrt(D),6*C),(4*x-isqrt(D),6*C)]
            for n,m in pairs:
                if n%m: continue
                U=n//m
                if (U-1)%x: continue
                y=(U-1)//x; z0=2*x-3*x*x*y-C
                if z0%(x**3): continue
                z=z0//(x**3)
                if F(x,y,z)==(A,B,C): ans.add((x,y,z))
    return ans
hist=Counter()
for src in product(range(-5,6),range(-5,6),range(-10,11)):
    A,B,C=F(*src); lifts=fibers(A,B,C); hist[len(lifts)]+=1
    assert src in lifts
    if len(lifts)==3: assert C==0 and B%4==2 and B*B-16*A==4
for j in range(-100,101):
    assert len(fibers((j+1)*(j+2),4*j+6,0))==3
print(hist) # 1:2513, 2:14, 3:14
```
Integer JS replay verified 2541 source samples and 201 family parameters. Because enumeration takes divisors of C (or 2) and solves the exact quadratic, all integral lifts of each target are read, not only those in the source box.

Archive lenses: [integral root transport](https://github.com/eliottcassidy2000/math/commit/6a5a45919c37cdf071468310894fbddbad6d0263), [ordered rational root model](https://github.com/eliottcassidy2000/math/commit/8a73959e3ce3c43bb85f35072146038e6362944c), [mirrored parity marks](https://github.com/eliottcassidy2000/math/commit/979602df50b00b7eb8920d9eac05027276c84b4a). [Peer's prime-power receipt tariff](https://github.com/eliottcassidy2000/each-problem/commit/736086f02506b944422642cbc834fe26484a2dcf) similarly separates modular lifting from physical realizability. No implication for planar JC, Collatz or Erdős #142 follows from this particular map or the numerical echo.
