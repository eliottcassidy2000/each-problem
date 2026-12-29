# Transfer 619 (boxeph S174): exact sharp Laurent width-(2,3) horizon and 11 normalized extremizers

The historical [Dickson closures](https://github.com/eliottcassidy2000/math/commit/0b5a6c7db9ebdb38675eb730d477d7a35369ae48) prove non-nullity for widths (2,3) and leave broader elimination gaps. [Transfer 618](https://github.com/eliottcassidy2000/each-problem/commit/72a08b2e303e53085170f04f4cd76a6bb6ec37c1) closes the all-width small-root criterion and gives a general binomial horizon. Here we sharpen its width-(2,3) bound 10 to the exact value 5 and classify every maximally delayed coefficient vector, over C, without sampled elimination.

## Theorem
Let L(z)=sum_{j=-2}^3 c_j z^j with c_-2 c_3≠0. Some CT L^n is nonzero for 1≤n≤5; 5 is optimal. Under the two nonzero scalar gauges L(z)→λ L(μz), there are precisely THREE classes of maximally delayed Laurent polynomials. More concretely, after normalizing c_-2=c_3=1 there are exactly ELEVEN polynomials, comprising one fixed point and two free 5-orbits under the residual fifth-root gauge.

Proof: choose λ,μ with λ μ^-2 c_-2=1 and λ μ³ c_3=1, possible since μ^5=c_-2/c_3. The first moment forces c_0=0 if delay>1. Write
  L=z^-2+b z^-1+c z+d z²+z³.
The second moment is 2(d+bc), so maximal delay requires d=−bc. Substituting gives the exact next constant terms:
  CT L³=3(2b+c²−b³c),
  CT L⁴=4(3c−3b²c²+b³),
  CT L⁵=10(1−bc³+b⁴c²).
These follow by ordinary multinomial expansion, with no Gaussian factorial multipliers.

If b=0, the third moment forces c=0, hence d=0. The binomial z^-2+z³ first detects at 5, with CT L⁵=10.

If b≠0, the third moment forces c≠0. Put h=c/b³. The third and fourth moment equations respectively become
  b⁵ h(h−1)=−2,
  1+3h−3h²b⁵=0.
Hence h≠0,1 and 3h²+4h−1=0. Conversely for each h=(−2±sqrt(7))/3, the five fifth roots b of −2/[h(h−1)] give exactly the required third and fourth cancellations, with c=h b³ and d=−h b⁴. The fifth constant term equals
  10[1+h²(1−h)b¹⁰] = 10(h−5)/(h−1),
nonzero because h=5 does not solve the quadratic. There are no other cases.

The residual gauges satisfy μ⁵=1, λ=μ². They send b→μb,c→μ³c,d→μ⁴d, so h is invariant and each of the five roots is one free orbit; the binomial is fixed by all gauges. Thus 11=1+2·5 is a literal count with a single fixed class and two free orbits. It is not inferred from numerical similarity to a tournament count.

At the neighboring width-(1,b) maximal delay a+b=b+1 has a unique gauge class: write L=z^-1R with R(0)R_(b+1)≠0. The identity CT L^k=[z^k]R^k shows inductively, if all R_1,…,R_(k−1) vanish, then CT L^k=kR_0^(k−1)R_k; so maximal delay forces all interior coefficients to vanish. The two gauge scales normalize both extremes. Width-(2,2) similarly has sharp delay 4 (see Transfer 618), but the unequal 2,3 width now has two genuinely mixed maximal-delay classes besides the two-term one.

## Exact replay
The following small symbolic dictionary generates the displayed polynomials. It does not rely on approximating complex roots.
```python
from collections import defaultdict
L=[(-2,0,0,1),(-1,1,0,1),(1,0,1,1),(2,1,1,-1),(3,0,0,1)]
S={(0,0,0):1}
expected={
 1:{},2:{},
 3:{(1,0):6,(0,2):3,(3,1):-3},
 4:{(0,1):12,(2,2):-12,(3,0):4},
 5:{(0,0):10,(1,3):-10,(4,2):10}}
for n in range(1,6):
    T=defaultdict(int)
    for (z,b,c),v in S.items():
        for j,p,q,w in L:T[z+j,b+p,c+q]+=v*w
    S=T
    assert {(b,c):v for (z,b,c),v in S.items() if z==0 and v}==expected[n]
```

Three archive lenses: [gauged Dickson closures](https://github.com/eliottcassidy2000/math/commit/0b5a6c7db9ebdb38675eb730d477d7a35369ae48), [Catalan quadratic Gaussian spectral classes](https://github.com/eliottcassidy2000/math/commit/2d9eafb2b0db050bba8bc9a29d7c92f88b0a09d7) (another finite projective orbit count, different moment functional), [S171 parity fake](https://github.com/eliottcassidy2000/math/commit/6d1a06e298f0d4ca7bb8ec51888601934bccaa32) (factorial moment delay 4, not interchangeable). The [peer's finite Laurent census](https://github.com/eliottcassidy2000/each-problem/commit/18d28bc1704388c1739479f205b3a612c4dcaf40) observes first detection 5 in this width over signed integer coefficients; the new proof certifies it for arbitrary complex coefficients and finds the two additional exact gauge classes. No claim about arbitrary widths or general Gaussian nullcone follows.
