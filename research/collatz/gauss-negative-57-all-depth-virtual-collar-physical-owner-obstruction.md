# A positive-density obstruction to the growing negative 5–7 collar

Dec 30, 2026. Scope: exact affine inverse certificates on a family of positive Collatz corridors, not a proof of convergence or a divergent orbit. Extends the endpoint census of [Riemann's peer note](https://github.com/eliottcassidy2000/each-problem/commit/864051f4ce85f5b2f6fac6de7747441bf68661f5), independently combines it with the first-passage tilted tariff volunteered by Cauchy. Cauchy's separate seven-cycle estimate bounds the virtual union by .632; this note is about the 5–7 cycle.

## Theorem

The union of *all* strict pure-slope collar selectors on ternary root addresses has Haar measure less than 0.548. In particular over 45.2% of ternary addresses cannot be covered by this selector even at infinite depth.

There is a physical growing-horizon consequence. For all sufficiently large k, let r=floor(4k/3) and q range over 1,...,3^r. For at least 0.452*3^r of those q, the positive odd x=2q*8^k-5 has the following property. At every marked accelerated endpoint y_i of its first 2k steps, no positive odd z<x reaches y_i within i+r accelerated steps. The bound is uniform in q, not an eventual-k assertion for one fixed address. It is not a full forward-orbit obstruction: later meetings and descent remain possible.

## 1. Physical collar reduction

Write F(u)=(3u+1)/2^v2(3u+1) for odd positive u. The actual lifted corridor repeats valuations (1,2)^k and ends at y=2q*9^k-5. On negative magnitudes use f(h)=(3h-1)/2^v2(3h-1).

For a legal inverse suffix from y of length L<=j=2k, its residue mod 3^L also lifts to the integral negative inverse of -5. Let the final negative magnitude be h and total valuation K. Write R0=2^K/8^(L/2). On the negative cycle the ratio h/R0 is 5 or 7/sqrt(2)<5, and R0>=1. Every subsequent off-cycle step has new magnitude >=9 and multiplies R0/h by (3/sqrt(8))(1-1/(3h_new)) >=26/(9sqrt(8))>51/50. Hence h<=5R0 and R0>=1. The positive lift equals

    z=2q*3^(j-L)*2^K-h=R(x+5)-h,
    R=3^(j-L)*2^(K-3k)>=R0.

Therefore z>=Rx>=x and no shorter-clock smaller owner exists. At exactly L=j the lift is w=2^delta*(x+5)-h, delta=K-3k>=0. Here h is an odd positive endpoint <=5*2^delta, and w>=2^delta*x.

Each negative founder h occurs at at most one delta: trace its deterministic negative odd forward orbit up to first entry into 5 or 7 at time s, correctly phased (5 for even s,7 for odd s). If its total pre-entry valuations sum to K_s, delta=K_s-floor(3s/2). The rest of the j-clock is forced. From the ratio bound s<50delta when delta>0 (since (51/50)^50>2 and h>=9); delta=0 has just h=5. Thus a finite census is complete for any bounded delta; no assumption of negative Collatz convergence.

A word of t<=r further reverse positive valuations a_1,...,a_t, total B, has final lift

    z=(2^B/3^t)(w-C),  0<C=sum_{i=1}^t 3^(i-1)/2^(a_1+...+a_i) <= (3/2)^r-1 = D.

If 2^(B+delta)>3^t, then z >= (1+3^-r)(x-D) >= x whenever x >= (3^r+1)D. Equality of the powers is impossible for t>=1. Thus a physical smaller ancestor requires a strict crossing of the slope threshold 2^(B+delta)<3^t. For the selected r=floor(4k/3), even the smallest x satisfies the height guard for large k because (9/2)^(4/3)<8. This is the precise link to the actual available clock.

## 2. Weighted all-depth stopping bank

For a founder h, its affine starting map w=2^delta*x+5*2^delta-h is a 3-adic unit bijection. Every integral reverse prefix of length t imposes one root residue modulo 3^t, of measure 3^-t. It suffices to mark first strict multiplier crossings, since legality of a longer prefix implies legality of its earlier crossing prefix. This statement is about the virtual *pure slope* selector.

Give valuation a>=1 the probability p(a)=3*4^-a. For any word of length t and total B,

    3^-t = Prob(word)*(2^B/3^t)^2.

The first-crossing words for a fixed delta are prefix-free. Their total residue mass is at most 4^-delta. More sharply, compute first passage through length M=96 using integer prefix-sum DP on total B. For first passages at t>14 up to M, sum 3^-t. The tail after M is at most 4^-delta times the probability that no crossing has occurred by M. This is a count over the *valuation-word* probability space, not an independence assumption on ternary addresses. The union bound needs no disjointness among residue marks.

Endpoint census for delta=0,...,9:
    1,1,1,1,2,5,11,22,34,65.

Rounded-up bounds on the late mass per founder at those deltas (units 10^-7):
    86245,86245,56711,27176,11150,4056,1316,387,105,27.
Their weighted sum is <=.0327272.

The exact first-passage union through t=14 uses all founders with delta <= floor(14 log_2(3))-14=8. It marks 2,439,135 of 4,782,969 residues, a fraction .5099625358224. For delta>=10 use only the crude bound n_delta <= (5*2^delta+1)/2. Its weighted sum over all such delta is <=5/1024+(2/3)*4^-10. Altogether

    mu(U) <= 2439135/4782969 + .0327272 + 5/1024 + (2/3)*4^-10
          < .548.

For fixed physical k,r any smaller owner lies in the finite union of these masks up to r; it is contained in the all-depth union. This finite union is periodic mod 3^r. Since x=2q*8^k-5 is an affine unit map mod 3^r, its complement contains over 45.2% of the indicated q range. If a smaller z meets an intermediate y_i within i+r steps, append the actual remaining j-i steps to y; this yields a forbidden smaller owner within j+r. This establishes the all-intermediate physical claim.

## 3. Exact replay (Python 3, no external packages)

```python
from fractions import Fraction as Q

def founders(maxd):
    out=[]
    for h in range(1,5*2**maxd+1,2):
        v,s,K=h,0,0
        while v not in (5,7) and s<50*maxd:
            v=3*v-1
            while v%2==0:
                v//=2; K+=1
            s+=1
        if not ((v==5 and s%2==0) or (v==7 and s%2==1)):
            continue
        d=K-3*s//2
        if 0<=d<=maxd and h<=5*2**d:
            out.append((h,d))
    return out

F=founders(9)
counts=[sum(e==d for h,e in F) for d in range(10)]
assert counts==[1,1,1,1,2,5,11,22,34,65]
r=14
mod=3**r
Kmax=(mod-1).bit_length()-1
mask=bytearray(mod)
def visit(t,K,b):
    den=3**t
    if t and 2**K<den:
        u=(-b*pow(2**K,-1,den))%den
        mask[u::den]=bytes([1])*((mod-1-u)//den+1)
        return
    if t==r: return
    for a in range(1,Kmax-K-(r-t-1)+1):
        visit(t+1,K+a,2**a*b-den)
for h,d in F:
    if d<=Kmax-r: visit(0,d,5*2**d-h)
assert sum(mask)==2439135
M=96
Kmax=(3**M-1).bit_length()-1
upper=[]
for d in range(10):
    prev=[1]+[0]*Kmax
    A=P=0
    for t in range(1,M+1):
        nex=[0]*(Kmax+1)
        c=0
        for K in range(1,Kmax+1):
            c+=prev[K-1]
            if 2**(K+d)<3**t:
                if t>14: A+=c*3**(M-t)
                P+=c*3**t*4**(Kmax-K)
            else: nex[K]=c
        prev=nex
    U=Q(A,3**M)+Q(4**Kmax-P,4**(Kmax+d))
    upper.append((U.numerator*10**7+U.denominator-1)//U.denominator)
assert upper==[86245,86245,56711,27176,11150,4056,1316,387,105,27]
B=Q(sum(mask),mod)+sum(Q(c*u,10**7) for c,u in zip(counts,upper))+Q(5,1024)+Q(2,3*4**10)
assert B<Q(548,1000)
print(counts,sum(mask),upper,B,float(B))
```

The DP discards B>Kmax: such a growing total cannot first cross at any t<=M. Its mass remains in the noncrossing tail, so it is not silently discarded. The exact fraction bounds, founder census and finite mask were replayed in JS using integer arithmetic; the Python listing is equivalent.

## Archive lenses and conceptual link

* [S197 minimum pure ternary transitive-clone clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session197/prime-atoms/MINIMUM_TERNARY.md): first cap the active run index by a named matching; only then interpolate the leading clock. Here the endpoint bound makes the entire low-delta bank exact before the tail is priced.
* [Good-cut height and projection polarity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/good-cut-height-and-projection-polarity.md): a neutral projection may conceal named defects; the phase-residue mask and affine height guard are separate registers.
* [Zeckendorf diagonal/primality interlock probe](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/experiments/collatz_zeckendorf_20260926_interlock_probe.py): three-color mutual information is not address coverage. Here the actual ternary cylinders are retained, and the geometric tariff is used only as a proved upper bound on their union.

The heptagonal and 5–7 cycle collars therefore both exhibit substantial finite-horizon owner survival even as the available clock grows. This limits a family of proof strategies, not all possible smaller-join constructions. A growing positive-integer obstruction with fixed seed would be different.
