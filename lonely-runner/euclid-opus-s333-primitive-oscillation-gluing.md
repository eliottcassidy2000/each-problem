# S333 transfer: exact primitive oscillation and phase-uniform two-block certificate at every dilation >=2

Pass 207, final-index3918. [THM-932](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-932-block-gluing.md) and [source demo](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/block_gluing2_opus_S333.py). S333 tiles components with common sampling length and loses one tile per component. Exact signed primitive removes this sampling loss.

## The sharp uniform discrepancy constant

For a finite union W on the circle of mass m, define the periodic primitive F(t)=integral_0^t(1_W-m), and Delta(W)=max F-min F. For any arc I of length L,
```
mu(I intersect W)=mL+F(end)-F(start) >= mL-Delta(W).
```
The constant is sharp: choose the arc directed from a maximum to a minimum, using the periodic lift. For a union V of k components, summing yields mu(V intersect W)>=m mu(V)-k Delta. For specified lengths L_i the sharper bound is sum f_W(L_i), with f_W(L)=mL+min_t(F(t+L)-F(t)). The minimum follows from endpoints and their shifts, exactly as the source eta sweep. No assumption of independent or equal phase of components, and no assertion that all minima are simultaneously achieved.

For W_{dB}, Delta=Delta(W_B)/d and mass unchanged. For successive blocks scaled d_i, the lower bound is the product of masses minus sum of k_previous Delta(W_base)/d_i times suffix mass products. The same endpoint sweep gives Delta in linear time after sorting the arc endpoints. It is the exact constant for a single arbitrary interval and a valid sum over components; unlike the sampled floor this uses no choice of ell.

## Source 7+6 demo: mass and existence separated

A={300,406,511,652,862,963,1074}, B={862,963,1074,1357,1459,1571}; clearance lambda=1/13. Source chooses dilation300 (junction ratio240.8) and reports mass floor .047612. Exact values here:
```
m_A=73250915360519058/233295543604550700, k_A=1724
m_B=2204690066632139976/6008156835015567726
Delta_B=41185043186795759126323674513474336/(6008156835015567726^2)
      =.001140924757123558...
```
This gives mu(W_A intersect W_dB)>=m_A m_B-k_A Delta_B/d. The positivity threshold is d>17.0718807285...; exactly d>=18 for integer dilation. Lower bounds d18=.005940789755648, d30=.049650884895226, d300=.108659513333657. These are phase-uniform even if the second block is translated arbitrarily on the circle.

For **existence**, no need to bound the whole mass: the longest good component of A has length 11/13962, starting at 1379/13962. B's largest bad gap is 15/20423. Since 11/13962>15/20423, even d=1 ensures this one good component intersects every translate of B positively. In particular every integer d>=2 gives 13 distinct ordered speeds and a phase-uniform witness, not just the old dilation300. The exact lower mass from this single A-component at d=2 is 104070499218518/1001359472502594621 >0. This is an existence certificate for the *specified* base blocks, not all bounded-ratio families.

## Localization correction

For the entire X={300,406,511,652,862,963,1074,1357,1459,1571,1776,1991,2208}, source sampled a zero floor at 1/862 and positive at1/300. The exact cutoff is its largest gap 12925/4975464 ~.00259776, endpoints 721/11544 and 729/11206. Thus f_X(ell)=0 iff ell<=this gap, and positive strictly above; 1/862 was a sampled lower bound on the desert length, not the actual threshold. This follows just from finite interval geometry.

## Exact replay (Python)
```python
from fractions import Fraction as F
from collections import defaultdict
from math import lcm
from bisect import bisect_right
def W(V):
    D=13*lcm(*V); ev=defaultdict(int)
    for v in V:
        s=D//(13*v)
        for j in range(v):
            ev[(13*j+1)*s]-=1
            ev[(13*(j+1)-1)*s]+=1
    Q=[]; t=0; N=len(V)
    for u,delta in sorted(ev.items()):
        if N==0 and t<u:
            if Q and Q[-1][1]==t:
                Q[-1]=(Q[-1][0],u)
            else: Q.append((t,u))
        t=u;N+=delta
    M=sum(b-a for a,b in Q)
    V=0;lo=0;hi=0
    for a,b in Q:
        f=V-a*M
        lo=min(lo,f);hi=max(hi,f)
        V+=(b-a)*D
        f=V-b*M
        lo=min(lo,f);hi=max(hi,f)
    gap=max([Q[0][0]+D-Q[-1][1]]+[a-Q[i-1][1] for i,(a,b) in enumerate(Q) if i])
    longest=max(b-a for a,b in Q)
    return D,Q,F(M,D),F(hi-lo,D*D),F(gap,D),F(longest,D)
A=[300,406,511,652,862,963,1074]
B=[862,963,1074,1357,1459,1571]
X=A+[1357,1459,1571,1776,1991,2208]
DA,QA,ma,da,ga,la=W(A)
D,Q,mb,db,gb,lb=W(B)
assert len(QA)==1724 and la==F(11,13962) and gb==F(15,20423)
assert ma*mb-len(QA)*db/17<0<ma*mb-len(QA)*db/18
assert W(X)[4]==F(12925,4975464)
P=[0]
for a,b in Q: P.append(P[-1]+b-a)
S=[a for a,b in Q]
def cum(t):
    q,r=divmod(t,D);i=bisect_right(S,r)-1
    return q*P[-1]+(0 if i<0 else P[i]+min(r-Q[i][0],Q[i][1]-Q[i][0]))
length=2*la*D
assert length.denominator==1
length=int(length)
minimum=min(cum(t+length)-cum(t) for a,b in Q
            for e in (a,b) for t in (e,e-length))
assert F(minimum,2*D)==F(104070499218518,1001359472502594621)
```
All stated endpoints and masses are exact integer-event sweeps, not numerical quadrature. Roots S333 density floor, S332 interval gluing, S325 true erosion, S126 shortest-relation transverse primitive. Peer Klein S273's projected signed boundary jumps show why keeping the actual primitive, rather than a universal scale-only error constant, is essential. This is a restricted family certificate only.
