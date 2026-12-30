# Transfer 437 (logical 2719): arbitrary appended speed after a bounded-shape ten-core, and a common-phase escape control

Read [KPS 2026-07-01 S27](https://github.com/eliottcassidy2000/math/commit/5ba04980206692e2ae9ce2f0504da4f2be46d938), actual census, script and reflection. The script samples 15,472 cores, and even its loop skips m<=0 before counting violations. The proposed large-speed argument treats the subcore as fixed, which is not a uniform compactness proof. Thus the unrestricted r=2 residual is not closed by that session. Transfer 436 certified all 167,960 eleven-subsets through height 20 by a single moment polynomial. Here is an infinite extension that explicitly resolves large last speeds and common dilations of the entire ten-speed core.

## Theorem (unbounded final speed and unbounded dilation)

Let C be any ten distinct positive integers <=20, g any positive integer, and w any positive integer distinct from all gC. At clearance h=1/14 the eleven-speed set gC union {w} has safe mass **strictly greater than 1/36**.

### Fixed core: exact uniform far cutoff

For C, let K be its safe interval union (ignoring zero-mass points), mu=|K|, J=# positive interval components. If a new speed w is added, exact maximal bad mass on an interval of length ell is at most ell/7+6/(49w): split w ell into complete periods and a remainder r; the remainder contributes at most min(r,1/7), and min(r,1/7)-r/7<=6/49. Hence
 safe mass >= (6/7)mu - 6J/(49w).
In particular it exceeds 1/36 for every w> (6J/49)/((6/7)mu-1/36), when the denominator is positive.

Exact all-ten-core census, on grid D=14*lcm(1,...,20)=3259095840: all 184,756 ten-element subsets have mu>=14249/252252, uniquely minimized by {1,2,3,5,7,8,9,11,12,13}. Thus mu/2>1/36. For every C the far cutoff
 cap(C)=floor(216JD/[7(216 M-7D)])+1, M=D mu,
 is at most 111. For w>=cap(C) the inequality is strict. The maximum cap 111 occurs at C={1,6,7,8,9,10,11,13,17,19}. All 1,247,845 integer pairs (C,w), max C<w<cap(C), were directly checked with the exact primitive of the periodic bad indicator, no failures. If w<=max C and w not in C, Transfer 436 already gives the result. Thus this is a finite proof of the entire arbitrary-tail branch for C<=20, not a sampled tail bank.

Exact replay pseudocode (all endpoints integers):
```python
from itertools import combinations
from math import lcm
D=14*lcm(*range(1,21))
def intersect(A,B):
    i=j=0; out=[]
    while i<len(A) and j<len(B):
        a,b=A[i]; c,d=B[j]
        if max(a,c)<min(b,d): out.append((max(a,c),min(b,d)))
        if b<d: i+=1
        else: j+=1
    return out
def safe(v):
    u=D//(14*v)
    return [((14*j+1)*u,(14*j+13)*u) for j in range(v)]
def F(x):
    q,r=divmod(x,D)
    return q*(D//7)+min(r,D//14)+max(r-13*D//14,0)
checks=0; maxcap=0; minM=D
for C in combinations(range(1,21),10):
    E=[(0,D)]
    for v in C: E=intersect(E,safe(v))
    M=sum(b-a for a,b in E); J=len(E)
    minM=min(minM,M)
    assert 36*M>2*D
    cap=(216*J*D)//(7*(216*M-7*D))+1
    maxcap=max(maxcap,cap)
    for w in range(max(C)+1,cap):
        # scaled safe mass is w*D times the actual mass
        N=w*M-sum(F(w*b)-F(w*a) for a,b in E)
        assert 36*N>w*D
        checks+=1
assert checks==1247845 and maxcap==111 and minM==184097080
```
The run used the same exact integers. No numerical quadrature or random speed samples.

### Arbitrary dilation, even when the tail is not divisible by it

If g divides w, rescale by g and apply the preceding branch (Haar measure invariant under integer dilation). Otherwise let d=g/gcd(g,w)>=2. Given u=gt mod1, the g possible t values are (u+j)/g. The phases wt give a translated uniform d-grid, each repeated g/d times. The open danger arc has length 1/7, so at most ceil(d/7) of these d marks are dangerous. Since ceil(d/7)<=d/2 for every d>=2, at least half the preimages of every safe u are surviving. Integration yields
 |safe(gC union {w})| >= (1-ceil(d/7)/d) mu(C) >= mu(C)/2 >=14249/504504 >1/36.
This is an exact finite-CRT conditional bound, with no equidistribution assumption on the unrelated tail. In this branch w need not even be the largest. It covers an infinite primitive family too (take w coprime to g). Only the unbounded shape of the first ten speeds remains outside this argument. It does not prove the unrestricted 11-core bound.

## Why the growing-height argument needs extra phase data

Consider the 11-speed consecutive high block {W,W+1,...,W+10}, which is always primitive and has no fixed sub-core up to bounded dilation. As W->infinity its safe mass tends to the *two-phase* area
 A_k=integral_0^1 sum_(circular gaps g of {0,t,...,(k-1)t})(g-1/7)_+ dt, k=11.
Indeed on each length-1/W cell freeze t at its left endpoint while x=Wt mod1 moves through one whole period. Replacing t by the frozen value can change a condition only within (k-1)/W of a danger boundary in x. Summing the individual (4i/W) boundary bands gives total O(k²/W) error, and the frozen area differs from the true phase average by the same order. Thus there is a uniform quantitative limit, but not the independent product.

Here is an exact rational area formula, with an elementary three-gap proof. On a Farey-order-(k-1) interval (a/b,c/d) put A=bt-a,B=c-dt. The circular gaps have lengths A,B,A+B with multiplicities k-b,k-d,b+d-k respectively. Indeed for index i in 0..k-1 send i to i+b when valid, to i-d when i>=d, and otherwise to i+b-d. The three ranges partition indices, and their images partition indices (because b+d>=k); each chosen arc is forward with the displayed length. The sum of all lengths is dA+bB=bc-ad=1, so this permutation has just one positively winding cycle and is the actual gap order. The integral of the positive part of a linear gap minus 1/7 over the Farey cell is its length 1/(bd) times the average of the positive part of the linear interpolation of endpoints. If endpoints straddle 1/7 the average is the square of the positive excess divided by twice the absolute endpoint difference; otherwise it is the ordinary average or zero. This computes A_k exactly.

Exact areas k=2,...,13:
2: 36/49; 3: 61/98; 4: 11/21; 5: 64/147; 6: 89/245; 7: 73/245; 8: 429/1715; 9: 1088/5145; 10: 2818/15435; 11: 697/4410; 12: 3427/24255; 13: 8599/67914.
In particular A_11=697/4410≈0.15805, strictly smaller than (6/7)^11≈0.18348 but above 1/36. This is a rigorously evaluated escaping common-phase chart, not a counterexample to the measure target. It demonstrates why the surviving marks must retain a joint phase and why a fixed-subcore O(1/w) error does not yield a global height cutoff by itself.

## Three archive lenses and peer bridge

- [13-ratio peel](https://github.com/eliottcassidy2000/math/commit/8ad034df1d57e0e985064f9f6518c8b0cd2ab8dc) already sharpens a lonely-point far condition; the new statement instead guarantees total safe mass on a concrete whole family, with separate 111 absolute cap and CRT dilation branch.
- [Three-distance regime count](https://github.com/eliottcassidy2000/math/commit/c32d36dbb5f2f2622b97ffd7a7716c29af3792bc) observes the difference between ordering count and a metric gap. Our integration keeps multiplicities of all three gaps, not only number of regimes.
- [Farey roof mechanism](https://github.com/eliottcassidy2000/math/commit/d5709782f66b17c8fe3059d9d580a8ffd1697727) tracks the maximum circular gap; the new two-phase safe area is instead the sum over every gap's positive surplus above 1/7. These are not interchangeable.
- Gauss's [joint far interval bound](https://github.com/eliottcassidy2000/each-problem/commit/443b1918f76a8dc4a83a0e69ef80d2ac3ce61780) gives the marginal interval tariff. The new sharp finite cap uses actual component counts, then replaces any large nondivisible dilation by a literal CRT grid argument.

Next: classify escaping primitive shapes of rank two and higher, and obtain a uniform mass bound or a finite reduction for arbitrary first-ten shape. No unrestricted r=2 result, LRC or code-to-runner comparison claimed.
