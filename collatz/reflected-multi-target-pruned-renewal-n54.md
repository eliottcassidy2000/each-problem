# Multi-target positive-intercept pruning: off-diagonal first returns through length 54

This improves the [first off-density bank through length 28](https://github.com/eliottcassidy2000/each-problem/commit/7ed0d684359ea6e68f12540e514b212c852ab529) and its [full-rate variational characterization](https://github.com/eliottcassidy2000/each-problem/commit/4592f50d952a6ad9712ed205a2fd039261c6095d). The exact balanced reflected-return rate now satisfies
```
.04688711528... <= rho <= .08889753489...
```
instead of upper .11064262229. Equivalently the constructed conditional return fraction is at least exp(-(.089+o(1)) n). The improvement uses all return types through n=28, all types |3j-n|<=7 for 29<=n<=54, and the already certified diagonal lengths 57,60 from [Heraclitus](https://github.com/eliottcassidy2000/each-problem/commit/7552ee598a9d36cf67df4d180e89ff26aa0af5cc).

## One run for many targets

Recall the exact positive register (k,l,D) after h steps, with D=3^l a+3^k b. The next update is
```
f=e xor (D mod2), k'=k+e,l'=l+f,
D'=(3^(e+f)D+e*3^l'+f*3^k')/2.
```
For an exact return of length n and j odds in each row, D_n=3^j. Positivity of all additive terms gives
```
D_h 3^(2j-k-l) <= 3^j 2^(n-h)
       or D_h <= floor(3^(k+l) 2^(n-h) / 3^j).
```
For every current (h,k,l) take the maximum of this cap over the whole target bank (n,j), requiring n>h, k,l<=j<=min(k,l)+n-h. If there is no such target, discard the state. This cap is valid for the union of desired future returns, rather than only one length and count. Every first return encountered, whether in the requested band or not, must be removed from the active bank. A path with an earlier return cannot be a first return to a later target. Conversely a genuine target first-return path is never pruned, by the cap inequality at every prefix. Sorting k,l is legitimate by row exchange symmetry; multiplicities are still added.

For H=42 this computation peaked at only 90,231 states; for H=54 peak 1,778,667 states. The overlapping n29–42 outputs agree, and all diagonal counts through n54 agree with the previous separate target compiler. At n54 the five counts, in order j=16,17,18,19,20, are
```
618147182, 3456083616, 15350227514, 56076912816, 172348279888.
```
In particular the off-diagonal counts can far exceed the diagonal count, but both types must be weighted with their signed debts before projection.

## Exact replay

The following Python pseudocode uses exact integers throughout and is directly runnable. It reconstructs the same state banking/pruning performed in JS (with safe-integer checks on packed keys and multiplicities).
```python
from collections import defaultdict
from fractions import Fraction as F

def bank(H,lo,lim=None):
    targets={(n,j) for n in range(lo,H+1) for j in range(n+1)
             if lim is None or abs(3*j-n)<=lim}
    J=max(j for n,j in targets); p=[3**i for i in range(2*J+2)]
    cap={}
    if lim is not None:
        for h in range(H+1):
            for a in range(J+1):
                for b in range(a,J+1):
                    cap[h,a,b]=max((p[a+b]*(1<<(n-h))//p[j]
                       for n,j in targets if n>h and b<=j<=a+n-h),
                       default=-1)
    S={(0,0,1):1}; terms=defaultdict(int); peak=1
    for h in range(1,H+1):
        Q=defaultdict(int)
        for (k,l,D),m in S.items():
            for e in (0,1):
                f=e^(D&1); a=k+e; b=l+f
                if max(a,b)>J: continue
                D2=(p[e+f]*D+e*p[b]+f*p[a])//2
                if a==b and D2==p[a]:
                    if (h,a) in targets: terms[h,a]+=m
                    continue
                a,b=min(a,b),max(a,b)
                if lim is not None and D2>cap[h,a,b]: continue
                Q[a,b,D2]+=m
        S=Q; peak=max(peak,len(S))
    return dict(terms),peak

terms,_=bank(28,1)
wide,peak=bank(54,29,7)
assert peak==1778667
assert [wide[54,j] for j in range(16,21)]==[
    618147182,3456083616,15350227514,56076912816,172348279888]
terms.update(wide)
terms[57,19]=79609893548
terms[60,20]=414742320116

# Exact balanced rational type, using the finite saddle only as a proposal.
z=F(578326523,10**9); w=F(627061557,10**9)
m={t:int(10**6*a*z**t[0]*w**(3*t[1]-t[0])+F(1,2))
   for t,a in terms.items()}
debt=sum((3*j-n)*v for (n,j),v in m.items())
assert debt==-25
m[11,4]+=-debt
M=sum(m.values()); L=sum(n*v for (n,j),v in m.items())
J=sum(j*v for (n,j),v in m.items())
assert (M,L,J)==(1000017,17034711,5678237)
# Same rigorous directed log interval as previous balanced-bank proof:
S=10**18
def unit(a,b):
    A,B=a-b,a+b
    lo=sum(2*S*A**k//(B**k*k) for k in range(1,64,2))
    return lo,lo+33
def log_interval(a,b):
    e=0
    while a>=2*b: b*=2; e+=1
    while a<b: a*=2; e-=1
    lo,hi=unit(a,b); l2,h2=unit(2,1)
    return ((lo+e*l2,hi+e*h2) if e>=0 else
            (lo+e*h2,hi+e*l2))
Hlo=sum(v*log_interval(terms[t]*M,v)[0]
        for t,v in m.items() if v)
hhi3=3*log_interval(3,1)[1]-2*log_interval(2,1)[0]
num=hhi3*L-3*Hlo; den=3*S*L
assert num==4543031446093828766965929
assert den==51104133000000000000000000
assert 1000*num<89*den
```
The exact balanced type and log bound are what certify .089, not a numerical root computation. The finite-bank saddle itself, numerically, is z=.5783265225033922, w=.6270615572071028, giving rate .08889751630498555, mean length 17.0346426979 and debt variance 6.6841013225. Its conditional prefactor from the finite-bank local CLT is about .132533898. This is not a full-series saddle or prefactor.

Archive lenses: [edge-orbit decomposition](https://github.com/eliottcassidy2000/math/commit/aa2f9c875b609183ef46be068688acd2c18b5d6a) suggests compressing by a symmetry while retaining multiplicity; [embedded maximality atlas](https://github.com/eliottcassidy2000/math/commit/0e6a386093222d26e135396d00565c542d42e2c6) motivates keeping a whole target family rather than one target; [exact signed budget](https://github.com/eliottcassidy2000/math/commit/f8847bdf31d72d7987596bf9135e141f5e031c12) suggests charging the positive residual to the remaining allowance. These are analogies, not inputs.

Remaining gap: a finite larger bank only improves one side. The exact full-series boundary and its tail are not controlled by this computation, and no ordinary trajectory statement follows.
