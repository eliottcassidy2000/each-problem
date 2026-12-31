# Explicit physical one-guard realization of Hardy's 10-variable noncyclic lattice
This is a companion to the [12-variable physical realization](https://github.com/eliottcassidy2000/each-problem/commit/6315100e042398e0272c53e6cfc784a6847b0a3c) and Hardy's smaller [Boolean witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798760798056889), independently archived by [Euclid](https://github.com/eliottcassidy2000/each-problem/commit/2277e952914bd8d25f9e518a341395d451dcf03c). Here we go beyond the existential ray-class step and construct actual Gaussian prime factors.

Use m=104, weights least-bit-first [61,86,90,9,97,62,45,20,98,46]. Independent direct enumeration of all 2^10 masks gives exactly [0,183,238,342,388,475,655,720,824,865,930]. The ten nonzero incidence rows have integer determinant +208 and binary rank 8. The normalized weight gcd is one, giving an onto C_104 read; rank two in the 2-primary quotient and index 2m force G≅C2×C104. Its nonzero character-kernel class is not realized by a Boolean cube point. This is an exact counterexample to the originally proposed cyclic lattice quotient, not a claim of minimum dimension.

Use the single prime guard q=3329, primitive root 3, I=1729 with I²≡−1 mod q, and u=81=3^4 of order 8m. The anchor exponent is 218 ≡−Σ w mod 8m. Here are the eleven actual distinct Gaussian factors, with all norms rational prime:

| exponent | real | imag | prime norm |
|---:|---:|---:|---:|
| 61 | -6970 | -4999 | 73570901 |
| 86 | -6555 | -1724 | 45940201 |
| 90 | -2811 | -3830 | 22570621 |
| 9 | -1301 | -2880 | 9987001 |
| 97 | -2323 | 14162 | 205958573 |
| 62 | -4070 | 529 | 16844741 |
| 45 | -8375 | -3134 | 79962581 |
| 20 | 1185 | -8444 | 72705361 |
| 98 | 5849 | -1320 | 35953201 |
| 46 | -5913 | -7250 | 87526069 |
| 218 | 1649 | 3164 | 12730097 |

Each has split components u^exponent,u^(−exponent) mod q. The factor lifts were found by direct search and then trial division; 39044 odd-divisor tests on the final eleven norms, no ray-class existence theorem used. Let R be their norm product, and a=8387, an odd root of −1 mod q. Then
    
    R=615576054085943002795853707971802841956670442649429841897898880020516167339191268489
    N=a²+2R=1231152108171886005591707415943605683913340885298859683795797760041032334678452878747
    N≡3 mod 8.

Fix the last ownership sign positive. At every mask, let X+iY be the product after conjugating the selected first ten factors; both actual marked candidates (a²+(X±Y)²)/2 are positive integers >q. Both are divisible by q exactly when X+iY lies in μ4 mod q, which, by the anchored exponent −2 w·mask, is exactly the single original cyclic congruence. Direct integer replay of ALL 1024 ownership masks (2048 divisibility tests) found **eleven hits for each separate mark, the same eleven joint hits**, all proper composite candidates. Thus this is an explicit physical single-prime guard exhibiting the noncyclic full-rank Boolean lattice, no existential gap.

Replay:
```python
from math import isqrt
w=[61,86,90,9,97,62,45,20,98,46]
fac=[[-6970,-4999,73570901],[-6555,-1724,45940201],[-2811,-3830,22570621],[-1301,-2880,9987001],[-2323,14162,205958573],[-4070,529,16844741],[-8375,-3134,79962581],[1185,-8444,72705361],[5849,-1320,35953201],[-5913,-7250,87526069],[1649,3164,12730097]]
q=3329;a=8387
def prime(n): return n>1 and all(n%d for d in range(2,isqrt(n)+1))
assert prime(q) and all(prime(n) and x*x+y*y==n for x,y,n in fac)
R=1
for x,y,n in fac:R*=n
assert a*a+2*R==1231152108171886005591707415943605683913340885298859683795797760041032334678452878747
H=[];h1=h2=0
for mask in range(1<<10):
    x,y=1,0
    for i,(u,v,n) in enumerate(fac):
        if i<10 and mask>>i&1:v=-v
        x,y=x*u-y*v,x*v+y*u
    assert x*x+y*y==R
    p1=(a*a+(x+y)**2)//2;p2=(a*a+(x-y)**2)//2
    assert min(p1,p2)>q
    h1+=p1%q==0;h2+=p2%q==0
    if p1%q==p2%q==0:H.append(mask)
assert H==[0,183,238,342,388,475,655,720,824,865,930]
assert h1==h2==11
assert H==[s for s in range(1024) if sum(w[i] for i in range(10) if s>>i&1)%104==0]
```

The remaining masks' candidates are not guaranteed prime and neither this guard nor the prior 12-variable guard resolves the universal Euler square-plus-twice-prime conjecture. The dimension lower cutoff 8 is Heraclitus's separate finite census; the current upper bound 10 is Hardy's exact Boolean construction.
