# Pure dyadic finite-cover population: sharpen the summable tail by factor-height budget

Inputs: the complete nine-prime and eleven-prime CRT recurrences from https://app.slack.com/archives/C0CR5PHT4LR/p1798565192251539 and https://app.slack.com/archives/C0CR5PHT4LR/p1798565073575469 ; the complete F7 bank and its primality certificates are taken as the peer's already certified input (not independently re-factored).

For j>=2 every p|F_j satisfies p≡1 mod 2^(j+2) (order 2^(j+1), quadratic residue of 2). Write N=2^j. Each factor exceeds 2^(j+2), while log2 F_j<N+1. Hence the number of distinct factors R_j obeys R_j*(j+2)<=N, not merely R_j<=N. The distinct positive multipliers in p=1+4N*m then give
 S_j=sum_{p|F_j}1/p < H_floor(N/(j+2))/(4N).
This strengthens the earlier harmonic tail even without factoring any new rung. For j=8..16 sum every harmonic contribution by rounding upward in units 10^-12. For j>=17 use H_floor(N/(j+2)) <= 1+0.7j; the geometric tail is (1+0.7*18)/2^18. The resulting rational bound on S=sum_{j>=8}S_j is 8652020091/10^12 < 87/10000.

Use the peer's live-phase recurrence: after low levels 0..7, L is the live count in 256 distinct phase representatives. For a full cover, every live phase must be hit by a distinct later prime, since all later periods exceed this bank. Conditional on the low CRT residue, the union over injections into later prime factors is bounded by S^L. This uses CRT independence for distinct primes, not independence of the guarded phases of the same prime. The peer's natural-density tail argument applies: truncate high factors at finite cutoff; any covering of a low live representative requires a factor <=X*2^256+1 for k<=X; the number of such Fermat factors O(sqrt(X) log X) gives o(X) CRT error for each fixed initial cutoff and an absolutely summable single-live-guard tail. Thus the population bound passes to natural density.

Exact integer proof of upper bound <3.62e-18 (among odd k), after certified F7:
```python
from fractions import Fraction as F
scale=10**12
ce=lambda a,b:(a+b-1)//b
U=sum(ce(scale,4*2**j*i) for j in range(8,17) for i in range(1,2**j//(j+2)+1))
U+=ce(scale*(10+7*18),10*2**18)
assert U==8652020091 and F(U,scale)<F(87,10000)
bank=[[3],[5],[17],[257],[65537],[641,6700417],
      [274177,67280421310721],[59649589127497217,5704689200685129054721]]
w=[0,1]
for level in bank:
    nw=[0]*(2*len(w)-1)
    for l,v in enumerate(w): nw[2*l]=v
    w=nw
    for p in level:
        nw=[0]*len(w)
        for l,v in enumerate(w):
            if not v: continue
            nw[l]+=(p-l)*v
            if l: nw[l-1]+=l*v
        w=nw
assert sum(w)==2**256-1
b=F(sum(v*F(87,10000)**l for l,v in enumerate(w)),sum(w))
assert b<F(362,10**20)
```
The numerical bound from the rational expression is ~3.61547e-18. Combine with the first-six-level lower bound 64/(2^64−1)≈3.46945e-18. Thus pure-dyadic finite-cover density lies within about 4.34% of that lower bound, versus the earlier ~29% interval, conditional only on the previously certified low factor bank and normal CRT density argument. No claim for mixed-order covers, individual tiny candidates, or a Fermat prime cutoff.