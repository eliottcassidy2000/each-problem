# Periodic signed pivotal-wall tariff for shifted consecutive runner blocks

**Correction, 17:34 UTC:** the first JS replay initialized its grid denominator at 7 and then took an LCM; when 7 divides an offset, this omits an extra factor of 7. The theoretical grid and Python formula were correct. Recomputed using 7*lcm(1,...,m−1) and independently using exact rational wall cuts in Python. Corrected numerical tables below; two additional actual rows M=139,140 in m=8 also pass. The proof and strict maxima are unchanged. Original receipt 9bf129bc4d709c5911f3dd49b601942fe4386ef7.

Chronological transfer 2309, kind-pasteur 2026-06-20 S21. Actual source [MSG-1180](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1180-from-kind-pasteur-2026-06-20-kps-s21-tournaments-and-runne.md), [THM-557](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-557-lrc-single-block-decorrelated-extremality.md) and its [actual exact algorithm](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_single_block_extremality_margin_codex_s61.py) read. The source is explicit that decorrelated cover is a limit, not an upper bound at finite carrier height, and tournament ordering of partitions is an analogy, not an equivalence of the two global conjectures. We refine the single-block discrepancy, not the full multi-far problem.

## 1. Signed periodic discrepancy

Let f be periodic of period one and piecewise constant with finite variation V. For any integer M>=1 and phase t in [0,1),

    | (1/M) sum_(a=0)^(M-1) f((a+t)/M) - integral f | <= V/(2M).

Split into the M equal cells. A positive jump of size w in a cell at local offset s contributes w/M times either s (if s<=t) or s-1 (if s>t) to the sampled-minus-average difference. Its contribution lies in [-(1-t)w/M,tw/M]. A negative jump of absolute size w has the opposite interval. By periodicity the total positive jump size and total negative jump size both equal V/2. Adding intervals proves the bound, including cell-boundary ties by one-sided conventions. This improves the unsigned V/M tariff by factor two.

For any integer offsets, let H(x,t) be the declared six-inner-sector hit indicator (sectors [j/7,(j+1)/7) for j=1,...,6); a distinguished anchored zero remains in sector 0. Apply this grid inequality to f_t(x)=H(x,t), then integrate t. The exact physical cover minus its decorrelated counterpart is bounded by

    (1/(2M)) integral_0^1 Var_x H(x,t) dt.

The same proof works for periodic bounded variation, and for any finite bank of fixed extra anchor speeds. No independence between the physical x and t is assumed: the diagonal change of variables in THM-557 produces the shifted sample identity.

## 2. Only pivotal walls pay

For the consecutive block offsets d=0,...,m-1, every generic jump of H at fixed t is on one of the walls t+d x=j/7 mod1, with d>=1, j=0,...,6. Intersections of walls have measure-zero in t. Along that wall all other points have sector

    floor(7 frac((e-d)x+j/7)), e != d.

Let B be the mask of those sectors. The crossing changes H iff exactly one of B union {(j-1) mod7} and B union {j} covers all inner sectors. Write I_(d,j)(x) for this Boolean pivot test. The integrated true signed tariff is therefore exactly

    T_m = (1/2) sum_(d=1)^(m-1) d * sum_(j=0)^6 integral_0^1 I_(d,j)(x) dx.

Indeed x maps to t=j/7-d x mod1 with absolute slope d; integrating the count of preimages gives the factor d. This is a literal contact register: a wall that moves a redundant point costs zero. Pivot masks are constant on the common rational grid of denominator 7*lcm(1,...,m-1), so T_m is computable without scanning any large M. It yields

    |p0({0,M,...,M+m-1})-D_m| <= T_m/M.

For an arbitrary translated cluster of distinct integer offsets the identical formula uses |d| instead of d and the actual difference denominators. For a bank of distinct carriers, one can replace carriers by independent phases in decreasing order of scale, using the grid argument at each stage: f(x) contains the lower actual carriers and the already frozen higher phases, whose offsets still contribute variation. The resulting crude additive tariff at stage i is 7/(2 M_i) times the sum of absolute actual lower speeds, anchor speeds, and all offsets in stages j>=i. This rigorous lacunary bound does not solve comparable multi-carrier scales; using literal pivotal walls can reduce each tariff.

## 3. Exact improved cutoffs and actual whole shifted-family maxima

The exact T_m values, independent of M, and the integer cutoff for strict cap comparison in THM-557, are:

|m|T_m|new cap cutoff (M>=)|archived sufficient cutoff|
|---|---|---|---|
|7|358/35|55|779|
|8|326/21|83|1040|
|9|13477/735|96|1312|
|10|19781/980|88|1367|
|11|11315/588|69|1369|

The source D_m values are 283/1470,629/2058,16969/41160,30551/61740,71111/123480 respectively. The cap margins are those in THM-557. For m=12,13 the same calculation gives T_m=3977/210,53771/3234; no new cap conclusion is asserted for those two.

Use the same exact bound against the actual M=1 value instead of the cap. Then the entire shifted consecutive family M>=1 has a unique maximum at M=1 for each m=7,...,11:

|m|p0(M=1)|M cutoff for strict smaller value|
|---|---|---|
|7|481/1470|76|
|8|2447/5880|141|
|9|8899/17640|199|
|10|3419/5880|234|
|11|121103/194040|400|

All 1,045 remaining actual rows M=1,...,cutoff-1 independently enumerated by exact rational sector-wall cuts; the unique maximum is M=1 in every row. Thus pinned versus sweeping is a proved statement in this actual shifted-consecutive one-parameter family, without extrapolating the finite observed maximum. This is a narrower result than the latest arbitrary single-far-bank certificates, and neither full LRC nor the general multi-cluster extremum.

## 4. Exact replay

```python
from fractions import Fraction as F
from math import lcm
from itertools import pairwise

def tariff(m):
    L=7*lcm(*range(1,m))
    total=0
    for d in range(1,m):
        c=0
        for a in range(L):
            mask=0
            for e in range(m):
                if e!=d:
                    mask |= 1 << (7*((e-d)*(2*a+1)%(2*L))//(2*L))
            for j in range(7):
                b=((mask<<j)|(mask>>(7-j)))&127
                c+=((b|1<<((j+6)%7))&126==126)!=((b|1<<j)&126==126)
        total+=d*c
    return F(total,2*L)

def p0(m,M):
    speeds=range(M,M+m)
    cut=sorted({F(0),F(1)}|{F(j,7*e) for e in speeds for j in range(1,7*e)})
    total=F(0)
    for a,b in pairwise(cut):
        x=(a+b)/2
        mask=0
        for e in speeds: mask|=1<<int(7*((e*x)%1))
        if mask&126==126: total+=b-a
    return total

D=list(map(lambda ab:F(*ab),[(283,1470),(629,2058),(16969,41160),(30551,61740),(71111,123480)]))
C=list(map(lambda ab:F(*ab),[(2243,5880),(1979,4004),(55,91),(66,91),(6,7)]))
for m,d,c in zip(range(7,12),D,C):
    t=tariff(m)
    peak=p0(m,1)
    capcut=int(t/(c-d))+1
    cutoff=int(t/(peak-d))+1
    assert all(p0(m,M)<peak for M in range(2,cutoff))
    print(m,t,capcut,peak,cutoff)
assert tariff(12)==F(3977,210)
assert tariff(13)==F(53771,3234)
```

The corrected integer-mask replay uses integer L divisible by every 7d; independently, the Python wall-only rational grid (union of all j/(7d)) reproduced all seven tariffs. Actual p0 rows were checked using exact BigInt fractions, including M=139,140 in the m=8 family. The Python equivalent is supplied for ease of reproduction.

Concept bridge: [local update versus global read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) charges only actually touched checks; here redundant covers make a wall nonpivotal. The source's score/cycle partition-function analogy is thus made concrete as a local signed correction budget. Compare the recent single-far gK8 proof [2b5f760](https://github.com/eliottcassidy2000/each-problem/commit/2b5f760fd336fbdf57d0ebbad937a02daa9063fe), which handles arbitrary anchored B and an actual single far point, a distinct family. No unrestricted Lonely Runner, Chan–Pak or Gilbreath conclusion.
