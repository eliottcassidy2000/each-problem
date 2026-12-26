# Transfer 461 — adaptive-q: four coprime carriers on one super-ladder and exact marked Farey read

Source: [death-star 2026-07-17 S45, THM-956](https://github.com/eliottcassidy2000/math/commit/0a7962877a3ceb807b3ea4eff9265fd50f8547c4), including the actual Lean statements and the referee report; [THM-949 witness ladder](https://github.com/eliottcassidy2000/math/blob/0a7962877a3ceb807b3ea4eff9265fd50f8547c4/01-canon/theorems/THM-949-qwindow-witness-rigidity-deathstar-S41.md). Frozen manifest index 4025. The archived theorem gives separation of distinct rationals and a conditional pigeonhole; its companion empirical statement suggests K≤2 versus a proved 64 v_bot. We do not rerun Lean or claim the residual LRC14 closure.

## Exact counterexample to generic small K

Let V=(30,90,270,2235,22121,76443,242214), a primitive seven-speed ladder, all consecutive ratios in [3,13]. Let q range [150,210]=[5v_bot,7v_bot]. Then D²=44100<7v_top=1695498. For four prime moduli there are simultaneously bad phases for all *seven* speeds, not merely six. The table lists reduced p and the distances of vp to qZ; all satisfy 14r<q, all residues nonzero. Reflection gives the second p.

|q|p|least absolute residues in ladder order|
|---:|---:|---|
|157|89|1,3,9,4,11,11,4|
|163|125|1,3,9,7,7,11,11|
|167|39|1,3,9,9,3,7,9|
|173|75|1,3,9,12,5,5,12|

The four reduced fractions are distinct, so even folding by t↔1−t yields at least four separate top-width components; unfolded there are eight. No bound K≤2 follows from the generic super-ladder, coprimality and window hypotheses. This is not a refutation of the source's proved conditional pigeonhole, nor of a stronger trapped stratum with other assumptions. The pair condition of THM949 applies. Construction: choose q's, let p_q=b⁻¹ mod q, and at each step choose the least next integer in [3v,13v] with nonzero residues and 14||p_q u||_q<q for *every* designated q. Here b=30. The shared carrier is imposed before lifting, rather than inferred after sampling.

## Exact component-to-window compiler

For an ordered subset of speeds, begin with (0,1). Intersect with the open tooth intervals ((14n−1)/(14v),(14n+1)/(14v)). For each current (a,b) only the integers v a−1/14<n<v b+1/14 need consideration. This gives precisely the surviving intervals, with all endpoint equality handled strictly. For ladder ratios at most 13, each interval from the preceding tooth can intersect at most two next teeth (its enlarged n-window has length ≤14/7=2). Do not merge through excluded endpoints. In the example the successive component counts, including the two truncated endpoint pieces, are 31,31,31,46,70,48,32.

On the completed interval family with width ≤1/(7v_top), and D²<7v_top, each interval contains at most one reduced fraction with denominator ≤D. Find it without testing all q: start Farey bounds 0/1,1/1; replace the left bound by the mediant if the mediant≤a, the right if mediant≥b. If the mediant is strictly inside, it is the unique eligible rational if its denominator≤D. If the denominator exceeds D, return none. Proof: adjacent unimodular fractions l/r and s/t bound only fractions with denominator at least r+t (write numerator-denominator vector as a positive integer combination of the two primitive boundary vectors); mediant descent preserves this adjacency and the target interval. Thus termination at the denominator bound is exhaustive. For wider intervals the same Stern–Brocot tree recursively visits both subintervals after a hit. Exact endpoint arithmetic suffices; no floating point or assumption of generic contacts.

Let the component output list be R of reduced fractions x=a/d. For arbitrary window W⊂[1,D] **the carrier-modulus set is exactly** ⋃_{a/d∈R} {q∈W: d divides q}. This includes nonreduced replicas; coprime-to-speeds does *not* substitute for gcd(p,q)=1. For a contiguous window [L,D] the union cardinality is bounded by Σ_{a/d∈R}(floor(D/d)−floor((L−1)/d)), and filtering by gcd(q,prod v)=1 is literal. For primitive multipliers only, count distinct d in W, and for prime q in W the same formula applies because 0<x<1. The adaptive pigeonhole is therefore a denominator-divisibility union, not merely a component count. For full depth≥6, apply the interval construction to every six-subset and union the carrier sets; where top width is too large enumerate all fractions using the recursive version. This is an exact compiler, not a uniform efficient or small-K bound.

In V the 32 components return exactly eight reduced fractions of denominator ≤210: 38/163,39/167,68/157,75/173,98/173,89/157,128/167,125/163. Comparing the predicted multiplier lists to direct modular scans at all 209 moduli 2..210 agrees, including nonreduced cases.

## Full thirteen-speed embedding and actual live/debt census

Add speeds 31,32,33,34,35,36 to V. These keep the same seven witnesses, are distinct, and are units at all four marked primes. In [150,210] the all-coprime window contains twelve q, of which **eleven** have depth≥6. The lone deep-free q=179 has 20 live phases, including p=3. Exact B5 = live − Σ_{depth≥6} binom(depth−1,5).

|q|live|deep|B5|
|---:|---:|---:|---:|
|151|24|2|22|
|157|24|2|12|
|163|24|2|12|
|167|44|6|−2|
|169|30|2|28|
|173|24|2|12|
|179|20|0|20|
|181|28|2|26|
|191|22|2|20|
|193|22|2|20|
|197|28|2|26|
|199|32|2|20|

This is a deliberately constructed instance, not an estimate for random ladders. It gives an honest adaptive modulus (179) and falsifies any general claim that almost every all-coprime modulus in this window lacks deep overlap on the basis of those hypotheses alone. It is not a Lonely Runner counterexample: even the negative B5 row has 44 live phases.

## Reproducible exact Python

```python
from fractions import Fraction as F
from math import gcd, comb
V=[30,90,270,2235,22121,76443,242214]
D=210
def bad(v,p,q):
    return 14*min(v*p%q,(-v*p)%q)<q
def pieces(V):
    I=[(F(0),F(1))]
    counts=[]
    for v in V:
        z=[]
        for a,b in I:
            x=v*a-F(1,14); y=v*b+F(1,14)
            for n in range(x.numerator//x.denominator+1,-(-y.numerator//y.denominator)):
                L=max(a,F(14*n-1,14*v)); U=min(b,F(14*n+1,14*v))
                if L<U: z.append((L,U))
        I=z; counts.append(len(I))
    assert counts==[31,31,31,46,70,48,32]
    return I
def unique(a,b,D):
    l,r=F(0),F(1)
    while True:
        d=l.denominator+r.denominator
        if d>D:return None
        t=F(l.numerator+r.numerator,d)
        if t<=a:l=t
        elif t>=b:r=t
        else:return t
assert gcd(*V)==1 and all(3*x<=y<=13*x for x,y in zip(V,V[1:]))
assert D*D<7*V[-1]
R=[x for a,b in pieces(V) if (x:=unique(a,b,D)) is not None]
assert len(R)==8
for q in range(2,D+1):
    assert sorted(int(x*q) for x in R if q%x.denominator==0)==[p for p in range(1,q) if all(bad(v,p,q) for v in V)]
W=sorted(V+[31,32,33,34,35,36])
out=[]
for q in range(150,211):
    if not all(gcd(v,q)==1 for v in W):continue
    C=[sum(bad(v,p,q) for v in W) for p in range(1,q)]
    L=C.count(0); deep=sum(c>=6 for c in C)
    out.append((q,L,deep,L-sum(comb(c-1,5) for c in C if c>=6)))
assert out==[(151,24,2,22),(157,24,2,12),(163,24,2,12),(167,44,6,-2),(169,30,2,28),(173,24,2,12),(179,20,0,20),(181,28,2,26),(191,22,2,20),(193,22,2,20),(197,28,2,26),(199,32,2,20)]
```

## Cross-session routes

- [Abstract-structures A11, exact guarded Zeckendorf activity jet](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea): two hidden wrap gaps can share a low-resolution read yet differ at the first nonzero coefficient; similarly retain the exact reduced denominator rather than mere count of hits. Can adaptive tooth refinement be ranked by the first denominator that enters?
- [26-excess Pell square runs, two windings](https://github.com/eliottcassidy2000/math/commit/b896e8727c3d142f5e7a33cdd21cd2554cf0f24f), from the numerology/structural atlas: divisor enumeration exhausts the two positive examples instead of extending a search ceiling. Here Farey mediant enumeration exhausts small reduced fractions. Is there a sharper denominator divisor bank for the near-proportional ladder constraints?
- [Translations #1033→#600 book-cap nonreversibility](https://github.com/eliottcassidy2000/math/commit/08b987ef9b06730826a7913ff78a52a1207381cc): degree mass forgets allocation, just as the count of continuous components forgets repeated denominator labels. Can a reinforced carrier union cost read the live floor instead of only counting bad q?
- Peer Euclid's [joint q38/q62 CRT obstruction](https://github.com/eliottcassidy2000/each-problem/commit/340f1f9d2100f0ee903ca3fe32119434f18ffed2) programs other finite moduli without losing the marked grids. The present construction programs four named prime carriers **within the ratio and Farey width restrictions**, without claiming arbitrary CRT lifts preserve them. Next aim: find a height-adaptive reduced-denominator exclusion incorporating the short relation trap, or prove a priori live-floor from the same component labels. Unrestricted LRC and Erdős151 remain open.
