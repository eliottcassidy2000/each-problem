# S330: asymptotic law for repeated-label square-sum four-cycles

Source [SQUARE_CYCLE_ACTIVATION](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/SQUARE_CYCLE_ACTIVATION.md). Pass 239, actual index 5388, Dec 24, 2026.

The archive identifies exact first heights and the root-template count. Instead of counting templates, count all their actual positive integer lifts, i.e. simple unordered four-cycles whose opposite middle edge sums coincide, in the square-sum graph on 1,...,N.

**Theorem.** Their number R(N) satisfies
```
R(N) = [2/(3 pi²) · (log(1+sqrt(2)) − pi/4)] N^(3/2) log N + O(N^(3/2)).
```
The leading constant is approximately 0.006482895681310277. This counts actual cycles (not orientations, and not spanning Hamiltonian repair switches); it concerns repeated edge labels only.

## Physical lift weight

Use the source's exact canonical vertices (t,A−t,t+B−A,B−t), where A=a², B=b², C=c², a²+c²=2b², 0<a<b<c. Reversal identifies t with A−t, so 1≤t≤floor((A−1)/2). The maximum vertex equals B−t and the sole possible collision within this parameter range is 2t=2A−B. The resulting count at height N differs by at most a universal O(1) from
`[min(a²/2, N−c²/2)]_+`.
This accounts for positivity and distinctness, including tiny a=1 cases. No cycle exists when c²>2N.

Each positive root progression is uniquely a scale k≥1 times one obtained from a primitive Pythagorean triple. Use Euclid parameters m>n≥1, gcd(m,n)=1, opposite parity:
a=k|m²−n²−2mn|, b=k(m²+n²), c=k(m²−n²+2mn).
Indeed the primitive progression roots are odd, and (c+a)/2,(c−a)/2,b are the primitive legs and hypotenuse. Primitive Euclid parameters uniquely recover the odd and even leg, irrespective of which leg is longer. Scaling preserves this uniqueness. In particular each actual cycle is counted exactly once by its square-label progression and canonical t.

## Weighted lattice integral

For k≤sqrt N let R_k=N^(1/4)/sqrt k, and u=m/R_k, v=n/R_k. The lift weight is N f(u,v) where on the cone 0<v<u,
`f(u,v)=max(0,min((u²−v²−2uv)²/2,1−(u²−v²+2uv)²/2))`.
It vanishes beyond the compact region u²−v²+2uv≤sqrt2. It is piecewise Lipschitz on that region, with rectifiable boundaries; along its cone boundaries use the interior value. Standard mesh-cell comparison gives the weighted Riemann-sum error O(R+1) on any parity lattice of mesh 2/R. Explicitly interior cells differ from sampled value by O(1/R), and only O(R+1) cells meet its finitely many algebraic arcs or straight boundaries.

For R≥1, restrict to coprime m,n of opposite parity by Möbius inversion over odd d, since an opposite-parity pair has no common factor 2. The unrestricted opposite-parity weighted lattice sum at mesh d/R is (1/2)(R/d)² I + O(R/d+1), with I=integral f over the cone. Sum d up to O(R); the tail of sum d^(-2) is O(1/R), and the error is O(R log(2R)). Therefore
`sum_(m,n primitive opposite parity) f(m/R,n/R) = (4/pi²)R² I + O(R log(2R))`.
Here (1/2)∏_(p odd)(1-p^-2)=4/pi². This is an elementary parity-refined lattice estimate, not an appeal to unproved prime distribution.

Evaluate I by polar coordinates u=r cosθ, v=r sinθ, 0<θ<pi/4. Set A=(cos2θ−sin2θ)²/2, C=(cos2θ+sin2θ)²/2, so A+C=1. The radial integral is
`int_0^1 A r^5 dr + int_1^(C^(-1/4)) (1−Cr^4) r dr = (C^(-1/2)−1)/3.`
Since C^(-1/2)=sec(2θ−pi/4), integrate to obtain I=(log(1+sqrt2)−pi/4)/3 exactly.

Finally sum k≤sqrt N. The leading contribution is (4/pi²)N^(3/2)I sum_k 1/k = (2/pi²)I N^(3/2)log N+O(N^(3/2)). No k>sqrt N contributes, because the primitive positive largest root is at least 7. Extending to sqrt N is harmless: for each such k R_k≥1 and any empty lattice sum is covered by the error. Sum errors N sum_k R_k log(2R_k)=O(N^(3/2)): use k/sqrt N and the integrable function x^(-1/2)log(2/x). Total O(1) physical lift rounding errors are O(sqrt N log N), because each k contributes O(R_k²) candidate parameter pairs. This proves the theorem.

## Literal arithmetic controls

The exact root-and-lift enumeration at N=100,1000,10000,100000,1000000,10000000 gives respectively R(N)=1,330,27353,1343260,57375825,2287523953. At N=100 the sole repeated cycle is the source's height-99 motif. The ratios to N^(3/2) log N approach the predicted coefficient only logarithmically (at 10^7 ratio .00448799); this is consistent with, not a proof of, the error estimate.

```python
from math import gcd,isqrt
for N in [100,1000,10**4,10**5,10**6,10**7]:
 root=isqrt(2*N); total=0
 for m in range(2,isqrt(root)+1):
  for n in range(1,m):
   if gcd(m,n)>1 or (m+n)%2==0: continue
   a=abs(m*m-n*n-2*m*n); b=m*m+n*n; c=m*m-n*n+2*m*n
   for k in range(1,root//c+1):
    A=(k*a)**2; B=(k*b)**2
    lo=max(1,B-N); hi=(A-1)//2
    cnt=max(0,hi-lo+1); bad=2*A-B
    if bad%2==0 and lo<=bad//2<=hi: cnt-=1
    total+=cnt
 print(N,total)
```

Three archive bridges: S330 first height and common-difference 96, S329 square reflection identity, older Fibonacci Euclid-parameter golden norm and Gauss circle boundary themes. Fermat's fixed-center Pollock four-dimensional volume charge likewise distinguishes actual integral representations from a larger abstract moment box; here a two-dimensional parity lattice plus scaling produces N^(3/2)log N and the silver-ratio integral. This is an asymptotic square-sum graph theorem, not evidence for Hamiltonian path repair at every size or any proof of Chan–Pak/Pollock.
