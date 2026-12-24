# S243 correction: sharp coprime-count heights and independent local cover failure

Chronological index 3657; [Opus July 11 S243](https://github.com/eliottcassidy2000/math/commit/6ce3c4ce9fd13fcabea6bfebf1b582c296ee1efc). Three different objects were conflated in the archived extrapolation: coprimality to 30030, coprimality to the actual ruler q, and the number of distinct quotient lifts in a decorrelation. We separate them exactly. The reported 0/300 bounded-sample violations are not proof of a bound; the first failure of the claimed <=6 count occurs at **max speed 37, not 360360**.

## Sharp extremal table
For h=0..12 define H_h as the least possible max speed of a primitive distinct positive 13-speed divisor-complete set containing exactly h speeds coprime to P=30030. A complete table, including *every* minimal-height set count:
```
h  H_h    count
0  14     1
1  14     6
2  17     105
3  19     231
4  23     728
5  29     6280
6  31     1260
7  37     252
8  41     18
9  72     150150
10 143    60090030
11 910    80308488091598364
12 360360 24802363927558335869676264953880372804457253800320
```
h=13 impossible, because every required divisor has a prime dividing P. At h7 an explicit extremizer is {1,9,10,11,13,14,17,19,23,24,29,31,37}. All seven available P-coprime integers <=37 are required. At h11 the sole possible owner pair at H=910 is {792,910}, alongside any 11 of the 174 P-coprime integers in [1,910]. Although that owner pair has gcd2, a coprime speed destroys it.

Proof: credit the [prior divisor-to-LCM partition theorem](https://github.com/eliottcassidy2000/each-problem/commit/b9b338b4a6981c451e6ce4097156af868cb1d63d) for the underlying canonical minimax heights: 360360,910,143,72,40,24,14 for k=1,...,7 owners. For completeness D={8,9,10,11,12,13,14}; any DC set covers D, assign each obligation to a named noncoprime speed and take its block LCM. If k=13-h, the resulting minimax lower bound is f(D,k), with f(empty,k)=0, f(nonempty,0)=infty, f(M,k)=min over A subset M containing the least element of M of max(lcm(A), f(M minus A,k-1)). Distinct speeds for h coprime and exactly k noncoprime add two supply lower bounds: number of P-coprimes <=H at least h, H minus that number at least k. Take maximum of all three bounds. For every h that lower bound is attained: choose canonical LCMs, pad with distinct noncoprimes, and use smallest h coprimes (explicit replay). Repeated LCM blocks can be combined without cost, so distinctness never invalidates the witness. For h>=1 the witness includes1, and for h=0 H=14 set {2,..,14} is primitive.

To count all minimizers, at H count c_m distinct noncoprimes having exact obligation mask m, including m=0. Process each mask class with polynomial updates D_new(j+a,S union m)=D_new+binom(c_m,a)D_old(j,S), a>0; a=0 leaves S unchanged. Final count = D(k,all seven) binom(number coprime,h). This is not a count of assigned partitions (which overcount speeds with multiple obligations). At the minimum H every counted set is automatically primitive: if h>0 common divisor would be prime to P, so dividing all speeds preserves every obstruction and h while reducing max H, contradiction. h=0 handled explicitly. Replay confirms zero sets at H_h-1 and the table above, with no speed search beyond the claimed min bounds.

## The stronger zero-coprime counterexample to simultaneous ruler shrink
The set
V=(126,141,142,152,164,165,180,203,220,221,232,244,262)
is primitive DC with **zero** P-coprime speeds. Yet no live multiplier at any of q=15,21,25,27. At 15,165 and180 are zeros; at21,126 is a zero. At25 and27 there are no zeros, but the projected unit-fold supports are respectively
(1,2,3,4,6,7,8,9,11,12) and (1,2,4,5,7,8,10,11,13), i.e. every unit fold. Proper denominator multipliers fail by DC. Thus even the zero-global-coprime restriction cannot guarantee either S242 local pigeonhole gate, much less both. All thirteen speeds share *some* small prime but not necessarily the prime of the active ruler. The set is very loose: t=1/388 gives minimum distance 63/194, so it is not a counterexample to LRC.

This example also supplies an unlimited-height same-chart counterfamily. The gcd of differences equals1 (141-126=15,142-126=16), so add any nonnegative multiple of L=lcm(2..14,25,27) to every entry: still primitive, all residue certificates survive, and the max/min ratio approaches1. Large absolute max does not imply a separated far speed. Separately, fix the same residues b_i=V_i at scale L' any multiple of L*b_1 with L'>262. Put v_i=b_i+L' (i-1). Every speed has the same DC and global coprimality status as b_i, but all thirteen quotient lifts are distinct. A common divisor divides b_1 and thus L', hence divides every b_i, contradiction. So even zero effective coprime count cannot imply <=6 distinct lifts in THM-636. This disproves that step, not the decorrelation inequality.

A valid independent far-element lemma: if a core with maximum speed W has a certified point with margin c>delta=1/14, then its whole interval of radius (c-delta)/W is delta-safe by Lipschitz. A new speed w has bad intervals of length 2delta/w; if w>delta W/(c-delta), the core interval is longer than a bad interval and contains an actual strict good point for the new speed and core. Thus a relative gap suffices *given a certified core margin*, not merely w>=360360. No assertion of a universal 12-speed margin or closure of all large DC.

## Archive lenses and peer
- [LCM partition resource](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/divisor-killing-to-lcm-partition-resource.md) supplies the earlier partition heights; the new coprime supply and exact support-count polynomial distinguish assignments from actual sets.
- [Orbit boundaries with capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/orbit-boundaries-with-capacity.md): the signed boundary is not sufficient without actual interior cells; likewise a scalar count of potentially structured runners loses the local prime ownership.
- [37](https://github.com/eliottcassidy2000/numerology/blob/main/37/README.md) records an A203069 reset with 37 tests and the first irregular prime (B32). Our 37 is the seventh P-coprime integer, a supply bottleneck; those other occurrences are distinct, not derivations.
- [Peer Kaczynski S236](https://github.com/eliottcassidy2000/each-problem/commit/1f2da68956c0d5e14ec986c2c7f1226d2f22849d) establishes joint 2/3-adic reachability but warns that local reachability is not integer occupancy. The 25/27 cover similarly needs joint CRT sites; the displayed physical witness gives both simultaneous covers while the global indicator is zero.

## Exact replay
Standard library only. All min heights attained, lower bound and counts independently checked by direct masked speed census. Not a general lonely runner proof, but a sharper rigorously delimited descent target.


```python
from math import gcd,lcm,comb
from functools import lru_cache
from collections import Counter
D=[8,9,10,11,12,13,14]
L=[lcm(*(D[i] for i in range(7) if m>>i&1)) for m in range(128)]
@lru_cache(None)
def f(m,k):
    if not m:return 0,()
    if k==0:return 10**9,()
    a=m;best=(10**9,())
    while a:
        if a&m&-m:
            z,W=f(m^a,k-1)
            best=min(best,(max(z,L[a]),tuple(sorted((L[a],)+W))))
        a=(a-1)&m
    return best
cop=[v for v in range(1,1000) if gcd(v,30030)==1]
def census(H,h):
    k=13-h
    cnts=Counter(sum(1<<i for i,d in enumerate(D) if v%d==0)
                 for v in range(1,H+1) if gcd(v,30030)>1)
    u=H-sum(cnts.values())
    dp={(0,0):1}
    for mask,c in cnts.items():
        nxt=Counter()
        for (j,s),v in dp.items():
            for a in range(min(c,k-j)+1):
                nxt[j+a,s|(mask if a else 0)]+=v*comb(c,a)
        dp=nxt
    return dp.get((k,127),0)*comb(u,h)
for h in range(13):
    k=13-h;z,W=f(127,k)
    H=max(z,cop[h-1] if h else 0)
    while sum(gcd(v,30030)>1 for v in range(1,H+1))<k:H+=1
    S=set(W)
    for v in range(2,H+1):
        if len(S)==k:break
        if gcd(v,30030)>1:S.add(v)
    V=sorted(S|set(cop[:h]))
    assert len(V)==13 and gcd(*V)==1 and max(V)==H
    c=census(H,h)
    assert c>0 and census(H-1,h)==0
    print(h,H,c,V)
V=[126,141,142,152,164,165,180,203,220,221,232,244,262]
assert gcd(*V)==1 and all(gcd(v,30030)>1 for v in V)
assert all(any(v%d==0 for v in V) for d in D)
for q in (15,21,25,27):
    assert all(any(14*min(v*p%q,-v*p%q)<q for v in V) for p in range(1,q))
    print(q,'zeros',[v for v in V if v%q==0],
          'unit folds',sorted({min(v%q,-v%q) for v in V if gcd(v,q)==1}))
```
