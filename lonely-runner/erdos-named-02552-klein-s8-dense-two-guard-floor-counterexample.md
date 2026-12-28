# Klein S8: the proposed zeta floor fails, and the dense two-guard minimum is exact

Source index 2552: [Klein:2026-06-29:S8](https://github.com/eliottcassidy2000/math/commit/6b5f63554eadfba9055d1fef159078c4ef2c69fc). The source scans 956 R sets drawn from [1,13] and always Q=[1,14−|R|]. Its proposed set-independent lower bound 1/(2ζ(2)) is not a consequence of that finite scan; in fact it is false even when R remains the binding dense R from the scan.

Define L(V)={t∈R/Z: ||vt||≥1/14 for v∈V}, m(V)=measure L(V), and ratio
    R'(R,Q)=m(R∪14Q)/(m(R)m(Q)).
For R=[1,13] without k, 1≤k≤13, and Q={a,b}, a,b distinct arbitrary positive integers, the exact minimum is 460343/1995378≈0.2307046585, uniquely k=7, {a,b}={1,13}. No bound on Q heights is required. Here m(R)=4319/51480, m(Q)=66/91, m(R∪14Q)=35411/2522520. The ratio is <1/4<3/π²=1/(2ζ(2)). All three masses are positive, so this is a legitimate counterexample to the proposed numerical floor, not a no-lonely-time construction.

## Cutoff proof
Use d(t)=1[||t||<1/14] and its centered periodic primitive P(t)=∫₀ᵗ(d(s)−1/7)ds. The range of P is exactly 6/49 (its extrema at 1/14,13/14 are ±3/49). Thus for a union E of N open intervals of total length m, the danger at speed 14a has measure at most m/7+NC/a, where C=6/686=3/343, by evaluating the primitive at interval endpoints. This is the elementary endpoint discrepancy already isolated in archive THM-3705. Isolated points do not affect any measure.

Sort a<b, fix R and set E=L(R) ignoring zero-length pieces. The union bound gives
    m(R∪14Q) ≥ (5/7)m−NC(1/a+1/b) ≥ (5/7)m−2NC/a.
Since m(Q)≤6/7, to prove R'>r0, where r0=460343/1995378, it suffices that this last lower bound exceeds (6/7)mr0. In particular all a≥A are excluded, where
    A=1+floor(2NC/[m(5/7−(6/7)r0)]).
For each a<A intersect E with L({14a}) to form E_a of length m_a and N_a components. The same primitive gives
    m(R∪14Q) ≥ (6/7)m_a−N_a C/b.
Every E_a in this finite bank has m_a>mr0, so all b≥B_a are excluded, where
    B_a=1+floor(N_a C/[(6/7)(m_a−mr0)]).
The inequalities are strict for the cutoffs because both use floor+1. The bank below shows the complete remaining finite search; a≤aCut−1, a<b<bCut[a]. Every rational operation, endpoint intersection, and ratio comparison is exact.

| missing k | m(R) | #positive intervals | aCut | bCut for a=1,..,aCut−1 |
|---|---|---:|---:|---|
|1|1/14|2|1||
|2|11/364|2|3|1, 1|
|3|11/273|4|4|2, 2, 2|
|4|97/4004|4|6|3, 3, 17, 3, 3|
|5|103/2860|8|8|5, 5, 6, 5, 4, 5, 5|
|6|7/858|4|17|7, 7, 7, 11, 7, 7, 19, 9, 16, 7, 8, 9, 8, 13, 7, 15|
|7|4319/51480|6|3|37, 4|
|8|950/21021|4|3|2, 2|
|9|3273/56056|6|4|2, 2, 2|
|10|1520/63063|4|6|3, 3, 3, 3, 8|
|11|4733/76440|10|6|3, 3, 3, 3, 4|
|12|426/35035|4|12|5, 5, 5, 5, 6, 32, 6, 5, 5, 5, 10|
|13|6617/194040|12|12|8, 8, 7, 7, 6, 7, 6, 6, 6, 6, 6|

There are 144 remaining exact comparisons, with equality only [[7,1,13]] (k,a,b). At the equality example the positive-length intervals of L(R∪14Q) are:
- [15/112, 349/2548]
- [43/154, 713/2548]
- [743/2548, 41/140]
- [71/168, 1077/2548]
- [1107/2548, 55/126]
- [71/126, 1441/2548]
- [1471/2548, 97/168]
- [99/140, 1805/2548]
- [1835/2548, 111/154]
- [2199/2548, 97/112]
Their lengths sum to 35411/2522520.

## Standalone exact replay (Python standard library)
```python
from fractions import Fraction as F
def safe(v):
    return [(F(14*i+1,14*v),F(14*i+13,14*v)) for i in range(v)]
def intersect(A,B):
    C=[]; i=j=0
    while i<len(A) and j<len(B):
        x=max(A[i][0],B[j][0]); y=min(A[i][1],B[j][1])
        if x<y: C.append((x,y))
        if A[i][1]<B[j][1]: i+=1
        else: j+=1
    return C
def good(V):
    I=[(F(0),F(1))]
    for v in V: I=intersect(I,safe(v))
    return I
def m(I): return sum((y-x for x,y in I),F(0))
def R(k): return [i for i in range(1,14) if i!=k]
def rp(I,a,b):
    return m(intersect(intersect(I,safe(14*a)),safe(14*b)))/(m(I)*m(good([a,b])))
r0=rp(good(R(7)),1,13); assert r0==F(460343,1995378)
C=F(3,343); count=0; equality=[]
for k in range(1,14):
    I=good(R(k)); M=m(I)
    ac=1+int(2*len(I)*C/(M*(F(5,7)-F(6,7)*r0)))
    for a in range(1,ac):
        J=intersect(I,safe(14*a)); mJ=m(J)
        assert mJ>M*r0
        bc=1+int(len(J)*C/(F(6,7)*(mJ-M*r0)))
        for b in range(a+1,bc):
            x=rp(I,a,b); count+=1
            assert x>=r0
            if x==r0: equality.append((k,a,b))
assert count==144 and equality==[(7,1,13)]
```
The displayed exact comparison bank was independently implemented in integer-fraction JavaScript; this Python version is the equivalent replay pseudocode using Fraction.

## Three fresh archive lenses and peer mechanism
* [THM-3705 signed primitive endpoint leak](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-3705-lrc-successor-bulk-endpoint-leak-tariff.md) is exactly the cutoff mechanism; apply it twice, not a modular-form density inference.
* [Grid interval tomography](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/riemann_lrc_grid_census_interval_tomography_20261210.md) separates signed endpoints from their denominator histogram; the bank keeps the actual components.
* [THM-2058 primitive phase packets](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-2058-primitive-phase-packets-and-deck-fan-intervals.md) separates bulk, boundary, and isolated witnesses; only bulk and signed boundaries belong in this ratio.
* [Peer AP near-wall tents](https://github.com/eliottcassidy2000/each-problem/commit/b1d2980f2e4292ec9da55010064f10bebb750c6a) retains the named rational intervals. The above finite cutoff works on actual R-safe intervals and arbitrary Q heights; it does not extrapolate the AP near-wall formula to all R.

Scope: R dense with one deleted speed, |Q|=2. This disproves the proposed universal value 3/π² even in that restricted setting, but does not disprove a smaller universal positive floor, nor settle the full open proof route. The archive's numerical scan with Q fixed to [1,2] is not itself contradicted. Next target is to price several Q guards simultaneously or exploit a sharpened signed endpoint primitive beyond the two-guard case.
