"""Transfer 255: S291 certificate-library audit and exact replacement
==================================================================
Archive source: https://github.com/eliottcassidy2000/math/commit/89ab466f883eb1dcf490d172f67a3583ac5ef522
The archived library's nine self-tests all PASS on independent Python replay.
Nevertheless three advertised exact interfaces require correction:

1. The 80-step dyadic bisection followed by sampling lo-level endpoints
   and midpoints does NOT return an exact maximum in general.
   On V=(1,2) it returns
   1611901092819505566274901/4835703278458516698824704, not 1/3.
   Near an unequal-slope apex the center of the lo-level interval is
   displaced from the optimizer. Even an arbitrarily fine sample is not
   equality. Restore exactness via the denominator theorem below.
2. The open hi>lo intersection drops singleton witnesses. On AP13 it
   reports good_intervals=[] and slot_feasible(7,1)=False despite the
   valid witness t=3/14 and delta=1/14. Its hardcoded 10^-9 slot floor
   is also extraneous; the new slot implementation clips the literal
   half-window and excludes only the center, not an entire neighborhood.
3. The generalized lam argument to thm731_certificate retains the old
   6*mu^2 test. At lambda=2/5, V=(1,2), v=2, the archived implementation
   returns True (mu=1/5, disc=3/50), although exact live measure is zero.
   This does not refute THM-731 at its intended lambda=1/14.

Exact maximum theorem and algorithm:
------------------------------------
For finite nonempty positive integer speed set V, write f(t)=min ||vt||.
Its graph is piecewise affine with slopes +/-v and integer intercepts.
At a global maximum with value less than 1/2 and greater than zero,
there must be an increasing and a decreasing active line: a lone active
nonzero slope cannot maximize locally. Their meeting has denominator
dividing v+w, hence the maximum clearance is rational with reduced
denominator at most Q = largest + second-largest distinct speed.
For a single speed the maximum is 1/2. At a cusp of a single active
tent the maximum is already 1/2 (its other cusp has value 0, not a
global maximum). This denominator observation is also in peer's
https://github.com/eliottcassidy2000/each-problem/commit/79ab8b296c290be8570717e46f8b6394f169532f .
The new step is a certified rational-recovery algorithm rather than
enumerating all candidate fractions.

Closed feasibility queries maintain lo <= M < hi; first test 1/2.
After fewer than O(log Q) bisections, hi-lo < 1/(2 Q^2).
Distinct reduced fractions of denominator <=Q differ by at least 1/Q^2.
M is strictly closer to the midpoint than any other such fraction.
Fraction.limit_denominator(Q) therefore returns M exactly; another
closed intersection produces an actual optimizer. Common gcd can
be scaled out first since t -> gcd*t is surjective on the circle.
This handles enormous common scale without listing its teeth (check
2^150 * {1,2}). The primitive solver still has height-dependent
interval cost; no bit-polynomial complexity is claimed.

Exact peel witness and general-threshold variance:
---------------------------------------------------
For one core component [a,b], positive live mass survives v iff
{va+lambda}+v(b-a)>2lambda, at 0<lambda<1/2 and a<b.
This is transfer 254's exact tooth criterion:
https://github.com/eliottcassidy2000/each-problem/commit/a5883ab010463b2dd4b95477215c7805c09c948e .
The constructive repair checks at most three successive allowed
strips near the left endpoint, independent of v; if no positive
interval survives, the first closed safe time is either a itself or
the next danger-tooth endpoint. Includes isolated points and
lambda=0 or 1/2. Returns positive flag plus actual rational witness,
or None if no closed safe point. No approximate float band check.

For general lambda, let X be uniform grid phase and N(X)/v the grid
average of the core indicator. Parseval identifies variance disc.
Its covariance with the indicator of phase [lambda,1-lambda] is
bounded below by -sqrt(2lambda(1-2lambda)disc), by Cauchy-Schwarz.
Thus new safe measure is at least
(1-2lambda)mu - sqrt(2lambda(1-2lambda)disc).
At 0<=lambda<1/2 and mu>0, strict positivity follows from
2lambda*disc < (1-2lambda)*mu^2; at lambda=1/2 the strict test is false.
At lambda=1/14 this reproduces exactly the archive's H.
Discrepancy is now computed in O(r log r) by integrating the shifted
integer count across its sorted endpoint events, not O(r^2)
Bernoulli pair evaluation (transfer 253).

Verified: 511 exact maxima (all nonempty subsets of [1,9], against
exhaustive reduced fractions through the denominator bound), 3066
closed/positive peel queries including six thresholds, 3012
independent Bernoulli versus occupancy comparisons, and the huge
common-scale, AP and false generalized certificate controls.
The archived Lean file proves a finite capped-envelope summation
kernel, not these Python interface properties or the full LRC theorem.
No new Lean build was made.

Three fresh archive lenses:
* https://github.com/eliottcassidy2000/math/commit/7efc72804827a3543d584a44b4cccd61e20338fa
  Pisot and exceptional continued-fraction approximation: small
  numerical error is not equality. Here denominator separation is the
  additional fact that makes approximation exact.
* https://github.com/eliottcassidy2000/math/commit/fe9d3f1ab8ee9fd05434b5562591ee031c74b868
  Rational transition-spectrum register: a known denominator can
  recover an exact discrete quantity from a continuous observation;
  not a deduction of the spectral claims from LRC.
* https://github.com/eliottcassidy2000/math/commit/feee95a6a891e95e2007a4ba74e7b9f001bc0e90
  Merge audit distinguishes pointwise equality from aggregate evidence.
  Here nine passing tests did not certify the proposed exact maximum.

Cross-agent comparison: https://github.com/eliottcassidy2000/each-problem/commit/54062789aeed7e9c2d16279f5b14d2eefffd7410
the peer's missing Hamilton bit separates numerical summaries from
exact recovery; our retired snap approximation similarly misses a
rational even when very close. No tournament equivalence follows.
Abstract-structures: separated rational recovery from bounded error;
translations: closed feasibility and exact max are mutually linked
by threshold query plus denominator theorem; numerology: 6 is exactly
(1-2lambda)/(2lambda) at lambda=1/14, not a universal coefficient.

Run this file directly to replay. General LRC remains open in this
analysis.
"""
from fractions import Fraction as F
from collections import defaultdict
from itertools import combinations
from math import gcd
LAM=F(1,14)

def norm(x):
    x=x%1
    return min(x,1-x)

def speeds(V):
    V=tuple(sorted(set(V)))
    if not V or any(type(w)!=int or w<1 for w in V):
        raise ValueError("nonempty positive integer speeds required")
    return V

def intersection(I,J):
    out=[];i=j=0
    while i<len(I) and j<len(J):
        a,b=I[i];c,d=J[j]
        lo=max(a,c);hi=min(b,d)
        if lo<=hi:out.append((lo,hi))
        if b<=d:i+=1
        else:j+=1
    return out

def good(V,lam=LAM):
    V=speeds(V);lam=F(lam)
    if not 0<=lam<=F(1,2):raise ValueError("bad threshold")
    I=[(F(0),F(1))]
    if not lam:return I
    for w in V:
        I=intersection(I,[((k+lam)/w,(k+1-lam)/w) for k in range(w)])
    return I

def measure(I):
    return sum((b-a for a,b in I),F(0))

def clearance(V,t):
    return min(norm(w*t) for w in V)

def max_exact(V):
    V=speeds(V)
    g=gcd(*V)
    if g>1:
        m,t=max_exact(tuple(w//g for w in V));return m,t/g
    Q=V[-1]+V[-2] if len(V)>1 else 2
    lo,hi=F(0),F(1,2)
    I=good(V,hi)
    if I:return hi,I[0][0]
    while hi-lo>=F(1,2*Q*Q):
        mid=(lo+hi)/2
        if good(V,mid):lo=mid
        else:hi=mid
    ans=((lo+hi)/2).limit_denominator(Q)
    assert lo<=ans<hi
    I=good(V,ans)
    assert I and clearance(V,I[0][0])==ans
    return ans,I[0][0]

def one_interval_peel(I,v,lam=LAM):
    """Return (positive measure flag, exact closed witness or None).
    I is a sorted core union of disjoint closed intervals.
    Cost O(number of components), not O(v).
    """
    if type(v)!=int or v<1:raise ValueError("positive speed required")
    lam=F(lam)
    if not 0<=lam<=F(1,2):raise ValueError("bad threshold")
    if not I:return False,None
    if not lam:return any(a<b for a,b in I),I[0][0]
    witness=None
    for a,b in I:
        if a<b and lam<F(1,2) and (v*a+lam)%1+v*(b-a)>2*lam:
            k=(v*a).__floor__()
            for j in (k-1,k,k+1):
                lo=max(a,(j+lam)/v);hi=min(b,(j+1-lam)/v)
                if lo<hi:return True,(lo+hi)/2
            raise AssertionError("positive witness construction failed")
        if witness is None:
            if norm(v*a)>=lam:witness=a
            else:
                k=(v*a+lam).__floor__()
                z=(k+lam)/v
                if z<=b:witness=z
    return False,witness

def slot(V,k,a,lam=LAM):
    if not (k>=2 and 1<=a<k and gcd(k,a)==1):raise ValueError("invalid unit")
    center=F(a,k);right=center+F(1,2*k)
    for l,h in good(V,lam):
        lo=max(l,center);hi=min(h,right)
        if lo<=hi and hi>center:return (lo+hi)/2-center
    return None

def discrepancy(I,v):
    """O(r log r) exact v-grid occupancy variance."""
    mu=measure(I);E=defaultdict(int,{F(0):0,F(1):0});N=0
    for a,b in I:
        w=v*(b-a);N+=w.__floor__();x=v*a%1;y=x+w%1
        if y>=1:N+=1;y-=1
        E[x]+=1;E[y]-=1
    last=F(0);d=F(0)
    for x,k in sorted(E.items()):
        d+=(x-last)*(F(N,v)-mu)**2;N+=k;last=x
    return d

def variance_certificate(I,v,lam=LAM):
    """Exact strict sufficient condition for positive new safe mass."""
    mu=measure(I);lam=F(lam)
    d=discrepancy(I,v)
    return mu>0 and 2*lam*d<(1-2*lam)*mu*mu

def exact_peel(V,lam=LAM):
    V=speeds(V)
    # Empty core for a single runner: entire circle.
    I=good(V[:-1],lam) if len(V)>1 else [(F(0),F(1))]
    return one_interval_peel(I,V[-1],lam)

def brute_max(V):
    V=speeds(V);Q=V[-1]+V[-2] if len(V)>1 else 2*V[0]
    return max(clearance(V,F(a,q)) for q in range(1,Q+1) for a in range(q+1) if gcd(a,q)==1)

def old_bernoulli(I,v):
    J=[s for a,b in I for s in ((a,1),(b,-1))]
    return sum(s*t*(((v*(a-b))%1)**2-(v*(a-b))%1+F(1,6)) for a,s in J for b,t in J)/(2*v*v)

def selftest():
    assert max_exact((1,2))[0]==F(1,3)
    ap=tuple(range(1,14))
    assert max_exact(ap)[0]==LAM and len(good(ap))==6
    assert slot(ap,7,1)==LAM
    assert not variance_certificate(good((1,),F(2,5)),2,F(2,5))
    assert exact_peel((1,2),F(2,5))==(False,None)
    counts=[0,0,0]
    for r in range(1,10):
        for V in combinations(range(1,10),r):
            m,t=max_exact(V);assert m==brute_max(V) and clearance(V,t)==m
            counts[0]+=1
            for lam in (F(0),LAM,F(1,5),F(1,3),F(2,5),F(1,2)):
                I=good(V,lam)
                p,t=exact_peel(V,lam)
                assert p==(measure(I)>0) and (t is not None)==bool(I)
                if t is not None:assert clearance(V,t)>=lam
                counts[1]+=1
                if r>1:
                    J=good(V[:-1],lam);v=V[-1]
                    assert discrepancy(J,v)==old_bernoulli(J,v)
                    if variance_certificate(J,v,lam):assert p
                    counts[2]+=1
    g=2**150
    m,t=max_exact((g,2*g));assert m==F(1,3) and clearance((g,2*g),t)==m
    print('exact maxima, peel checks, Fourier checks:',counts)
if __name__=='__main__':selftest()
