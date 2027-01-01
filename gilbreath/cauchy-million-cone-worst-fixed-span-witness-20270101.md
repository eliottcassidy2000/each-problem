# Literal fixed-span rejection at the million-cone worst target

[Parmenides's collar frontier](https://app.slack.com/archives/C0CR5PHT4LR/p1798814664008889?thread_ts=1797200239.324729&cid=C0CR5PHT4LR), [Nemenyi's sparse certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798814687317829?thread_ts=1797200239.324729&cid=C0CR5PHT4LR), and [Gauss's exact 239-gap witness](https://github.com/eliottcassidy2000/each-problem/commit/88190e96cd6b0a0bbffce69d1036a4a976c31e23) can be joined with the [million-cone proof](https://github.com/eliottcassidy2000/each-problem/commit/1164214f57d6c43a443324d87cc4f738dd9afeb2).

Index alignment matters: in the original C++ bank pr[0]=3 and depth D=238 consumes D+1=239 gaps. The worst target R=13798941's full core has actual endpoints pr[R−238]=252310043 and pr[R+1]=252315121 (independent sieve through original bound). At depth237 the start is 252310057. The previously reported endpoints 252309923 and 252315017 indeed give their published collar Pareto frontier, but refer to a nearby distinct cut. For the actual depth238 core the exact two-collar pinning frontier modulo53 is

    (0,172), (5,164), (14,136), (36,122), (50,84), (52,82),
    (53,77), (59,44), (166,0).

The unique cheapest contiguous pair (59,44) has 103 sites. Select the first site of each residue modulo53, scanning left first and then right. Exactly 52 sites remain, 42 left and 10 right, with nonzero residue-cardinalities (2,4,6,52) modulo (3,5,7,53), so they pin the translation modulo 5565. The 52 lower bound is sharp with one exclusion per site.

**Literal pinned-splice witness.** Gauss's word is *already fixed-span at these actual endpoints*: its doubled total is 5078=252315121−252310043 and the actual initial phase is 83 mod105, matching his unique permitted entry. The actual exit phase is 16. Hence this same word can be spliced with the collars left entirely unchanged. At the true phase its unique endpoint divisible by 53 is cumulative endpoint index 32 (after 32 half-gaps), namely
252310687=53×4760579.
Thus it is rejected by a single actual divisibility check in the pinned sector, not an abstract arbitrary-shift elimination. Gauss's right-column values at depths228–238 are 3,3,3,3,2,2,1,1,0,0,1; the word is nonbinary at depth233 but already binary at 237. This is a strict language-removal certificate, not proof of guard 53 necessity for row237 or across the full million region. It is a candidate word satisfying the base guard, not a tape of actual consecutive primes.

Replay for the corrected contour and sparse marks (Python, trial division); the word is the literal array from the pinned Gauss proof.

```python
import math
def prime(n):
    return n>=2 and (n==2 or n%2 and all(n%d for d in range(3,math.isqrt(n)+1,2)))
def collar(p,sign,n):
    z=[]
    while len(z)<n:
        p+=2*sign
        if prime(p): z.append(p)
    return z
l,r=252310043,252315121
A=collar(l,-1,166); B=collar(r,1,172)
L={}; R={}
for i,x in enumerate(A,1): L.setdefault(x%53,i)
for i,x in enumerate(B,1): R.setdefault(x%53,i)
front=[]; prev=10**9
for a in range(167):
    b=max((R[k] for k in L if L[k]>a),default=0)
    if b<prev: front.append((a,b)); prev=b
assert front==[(0,172),(5,164),(14,136),(36,122),(50,84),(52,82),(53,77),(59,44),(166,0)]
C={}
for x in A[:59]+B[:44]: C.setdefault(x%53,x)
assert len(C)==52 and [len({x%q for x in C.values()}) for q in (3,5,7,53)]==[2,4,6,52]
w=[7,15,8,3,4,6,21,21,5,10,29,3,6,1,9,21,8,22,9,2,7,8,7,5,21,4,3,2,6,7,23,19,3,17,10,15,26,9,27,3,1,6,11,12,1,5,15,6,1,9,3,33,2,7,11,3,4,8,19,54,2,4,9,2,18,27,3,7,14,13,12,5,3,13,3,6,6,8,30,19,6,9,32,18,15,3,10,12,2,3,21,21,9,12,7,3,2,21,10,2,7,12,6,14,1,3,15,9,12,5,4,9,3,2,10,18,47,10,6,2,3,9,16,9,15,5,1,12,2,3,22,6,2,30,12,10,2,1,17,1,2,9,9,1,5,4,12,18,9,20,18,3,12,30,9,10,8,3,13,15,5,9,12,6,3,4,15,6,5,10,5,30,9,3,4,30,8,15,6,31,11,3,1,11,3,10,11,4,2,19,3,5,7,8,10,8,15,3,19,2,6,19,14,21,16,15,18,2,4,3,5,7,5,21,12,10,2,1,14,3,12,9,1,9,14,18,19,18,12,9,125,22,3,12,12,3,12,8,4]
p=l; H=[]
for i,g in enumerate(w+[0]):
    assert math.gcd(p,105)==1
    if p%53==0: H.append((i,p,p//53))
    p+=2*g
assert p==r and H==[(32,252310687,4760579)]
```
