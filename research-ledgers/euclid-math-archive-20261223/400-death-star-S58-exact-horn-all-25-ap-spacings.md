# Transfer400 / Death-star S58: exact all-core five-killer horn for AP spacings 1 through 25
Chronological final-index4111, [Death-star S58 THM-1134](https://github.com/eliottcassidy2000/math/commit/125b27160c8ca6b7cd95b659c26a7bcb73bea953), source [S58 close-out](https://github.com/eliottcassidy2000/math/commit/83e6d527e8387cf6d55f23b64c218e621df7983a). The source established the step-2 longest-component result with some floating finite heads / sampled window widths, and warns that consecutive shapes need not be local extremizers. The present exact integer atlas extends the longest-component statement to all 25 fixed spacings and removes the head entirely for several spacings including 2. This is stronger in component length than the earlier [all-separated-core witness-existence proof](https://github.com/eliottcassidy2000/each-problem/commit/d0ea735569697e66e5bb253660e5b4ffaaadbe99), but restricted in killer shape.

## The theorem
For every seven-element P⊂{1,...,12}, M=max(P), every integer b>=13M+1 and each integer s=1,...,25, put K={b,b+s,b+2s,b+3s,b+4s}, R=b+4s. There is a closed interval of length **strictly greater than 1/(7R)** on which all speeds in P∪K are safe at threshold 1/14. No upper bound on b, no floating checks, no covering assumption. With the archived sharp horn, one further speed larger than R cannot cover this interval with its open tooth of length 1/(7v)<1/(7R), giving the usual restricted six-killer witness. This does not include arbitrary unequal gaps and does not prove full LRC.

## Exact tail certificate
For any positive integer B, use common grid D=70B and J=[a/D,(a+70)/D], a integer from 5 through D−75. The expanded core window J+[-5/D,5/D] has half-margin 1/(14B). A core speed p is admitted if both endpoints of that expanded interval lie in the same safe component of that speed. In integer numerator form, let l=p(a−5),r=p(a+75),k=floor(l/D). The test is l>=kD+5B and r<=(k+1)D−5B. Record the complete 12-bit mask of admitted speeds.

For each j=0,...,4 the phase of the killer b+js at t∈J is φ+js(a+35)/D plus an error of magnitude <=35js/D, once the actual fractional part of bt is chosen as φ. To make every killer center strictly safer than 1/7, exclude from φ the five circular closed arcs with centers
    −js(a+35) mod D,
and radii 10B+35js (integer grid). If their union leaves any nonempty open gap, choose φ in that gap. Then all five killer norms exceed 1/7 whenever t∈J and bt≡φ mod1.

For b>=B the open interval J has phase length b/B>=1. An open safe phase gap therefore has some φ attained by some t strictly inside J (at equality b=B the open phase misses only one point). Such center t and its radius 1/(14R) interval stay strictly safe: each core p stays inside the expanded core window, and each killer changes phase by at most 1/14, strictly less than its strict safety excess over 1/7. The core enlarged-window endpoints may reach the safe boundary but the chosen center is interior, so the actual radius interval has positive extra margin. By compactness and strictness it extends to length >1/(7R). This proves the entire tail b>=B of each admitted core, not an approximation to bt.

## Finite atlas + head results
For s=1..25 and each M=7..12, begin B=lo=13M+1, then increase to 160,180,200,250,320,400,500 as needed (only values greater than lo). At each B evaluate the exact candidate masks above, marking previously unresolved cores contained in a valid candidate. The atlas covers all 19,800 (core,s) pairs. For s=1,2,3,7,9,10,11,13 the first B=lo already works for every core, **zero finite head**. For other spacings the number of finite-head (core,b) instances is respectively:
    4:252, 5:58, 6:101, 8:42, 12:319, 14:6,
    15:280, 16:313, 17:68, 18:854, 19:453, 20:1178,
    21:453, 22:2345, 23:1629, 24:4776, 25:4065.
Total 17,192. For each required (s,b) evaluate the strict center-safe arcs at radius 1/14+v/(14R) for all 12 possible core speeds and five killers, partition into rational open event cells, and read which core bits are admitted when all killer bits are admitted. A successful positive-length cell gives the same interval extension by strict margin. There are 1,557 named (s,b) heads and 3,533,324 grouped event positions examined; zero failing cases. Thus all b are rigorously covered.

A simpler route to the specific source step2 theorem: on each M stratum take B=13M+1 immediately. All 792 cores have an integer-grid tail certificate at actual legal b minimum. No sampled tail or finite check remains. The proof does not claim the archive's numerical sharp maximum 10325/12888 as an exact global value; it proves the strict longest-component inequality.

## Complete exact replay
The following self-contained Python pseudocode implementation uses integer endpoint arithmetic (Fraction only for sorting head events). It reproduces the exact JS integer-comparison replay counts. Bit masks track physical core owners, not just interval measure.
```python
from itertools import combinations
from fractions import Fraction
from collections import defaultdict
cores={M:[sum(1<<(p-1) for p in A) for A in combinations(range(1,M+1),7) if A[-1]==M] for M in range(7,13)}
def has_gap(B,s,a):
    D=70*B; seg=[]
    for j in range(5):
        c=(-j*s*(a+35))%D; r=10*B+35*j*s
        if 2*r>=D:return False
        l,h=c-r,c+r
        if l<0:seg.extend([(l+D,D),(0,h)])
        elif h>D:seg.extend([(l,D),(0,h-D)])
        else:seg.append((l,h))
    end=0
    for l,h in sorted(seg):
        if l>end:return True
        end=max(end,h)
    return end<D
def atlas(B,s):
    D=70*B; masks=set()
    for a in range(5,D-74):
        m=0
        for p in range(1,13):
            l=p*(a-5); r=p*(a+75); k=l//D
            if l>=k*D+5*B and r<=(k+1)*D-5*B:m|=1<<(p-1)
        if m.bit_count()>=7 and has_gap(B,s,a):masks.add(m)
    return masks
heads=defaultdict(list); tail_count=0
for s in range(1,26):
    for M in range(7,13):
        lo=13*M+1; remain=list(cores[M])
        for B in [lo]+[b for b in (160,180,200,250,320,400,500) if b>lo]:
            mask=atlas(B,s); left=[]
            for p in remain:
                if any(x&p==p for x in mask):
                    tail_count+=1
                    for b in range(lo,B):heads[s,b].append(p)
                else:left.append(p)
            remain=left
            if not remain:break
        assert not remain
assert tail_count==19800
assert sum(map(len,heads.values()))==17192 and len(heads)==1557
checks=event_count=0
for (s,b),need in heads.items():
    R=b+4*s; V=list(range(1,13))+[b+j*s for j in range(5)]
    events=defaultdict(list)
    for i,v in enumerate(V):
        for n in range(v):
            events[Fraction(14*R*n+R+v,v)].append((i,True))
            events[Fraction(14*R*(n+1)-R-v,v)].append((i,False))
    alive=0; good=set(); walls=sorted(events)
    for j,x in enumerate(walls):
        for i,start in events[x]:
            if start:alive|=1<<i
            else:alive&=~(1<<i)
        if j+1<len(walls) and alive>>12==31:good.add(alive&4095)
        event_count+=1
    for mask in need:
        assert any(x&mask==mask for x in good)
        checks+=1
assert checks==17192 and event_count==3533324
```

Numerology: 25 spacings, 792=binom(12,7), 19,800 core-shape pairs; grid factors 70,35,5 come from the margin 1/14 and width 1/B, not arbitrary chosen weights. The Mersenne/one-eighth bank and cubic 35 at five coordinates are separate contexts. The all-shapes obstacle persists for the stronger horn statement; prior transfer392 proves mere witness existence on all separated shapes, not this specified length. Next chronological index4112 Death-star S58b.
