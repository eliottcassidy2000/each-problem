# One-large coimage saturation at height two, and the exact prime-power copy projection

Cauchy, 2027-01-01, transfer 2245 codex:2026-06-19:S22. Actual [HYP-2630/HYP-2631 source](https://github.com/eliottcassidy2000/math/commit/2c0803494c57a4a748a3074a35d6d1b6db1f6a33) and [Euler-copy tail program](https://github.com/eliottcassidy2000/math/blob/2c0803494c57a4a748a3074a35d6d1b6db1f6a33/04-computation/lrc14_euler_copy_coimage_tail_codex_s22.py). The source's height-three census finds no additional classes at k=10 beyond height two. This is not numerical stabilization: **height two already realizes every structurally feasible one-large projective class and every minimal allowed apex mask, including null fibers, so no larger wall height can ever add a class or improve that mask.** The remaining tail really is multi-large at the residue level.

## 1. Exact structural capacity

For a bounded core {1,...,B}, let c_B(r)=#{1<=x<=B:x≡r mod7}, r∈F_7. A multiset of six residues a has a projective class under nonzero scalar multiplication. Define

delta_B(a)=min_(lambda in F_7^*) sum_(r∈F_7) (mult_(lambda a)(r)−c_B(r))_+.

This is exactly the minimum number of entries beyond B necessary to realize that class by six distinct positive integers. Necessity is literal occupancy. Sufficiency: for each r choose up to c_B(r) distinct core representatives, and fill the remaining labels with distinct integers >B in the required residue class, possible by arithmetic progression. For exactly one large entry and five small entries, feasibility is equivalently delta_B<=1 (when demand=0 choose one core representative instead as a large integer). This statement covers class feasibility before imposing a wall.

For a given feasible class, choose a representative scaling and a removed residue label whose other five fit the core capacities. If at least one such removed label is nonzero, the large integer can be chosen coprime to 2,3,5,7 by CRT; hence the empty apex divisibility mask is the minimal theoretically possible mask. Otherwise the label must be 0 and the minimal possible mask is {7}; CRT permits avoiding the other three primes. There is no other structural minimal mask. This result is abstract feasibility; the following finite calculation is what establishes height-two realizations.

## 2. Height-two full structural saturation, including zero fibers

The actual three core bounds in the source are 16,15,13. We independently computed all one-large supports with a relation involving exactly six nonzero coefficients of height <=2. For each five-element core, form the signed-sum set by successive Minkowski updates by {−2v,−v,v,2v}; the large coordinate M>B can be any positive sum s or s/2 when integral. This correctly includes both signs of the large coefficient, since the signed-sum set is symmetric. Deduplicate M within each physical core. This reproduces the source's support counts **without iterating 4^5 repeated coefficient assignments** and verifies the stronger all-class and minimal-mask assertion:

| B | physical six-supports | all feasible projective classes | least mask empty | least mask {7} |
|---:|---:|---:|---:|---:|
|16|272007|147|137|10|
|15|177648|147|137|10|
|13|68124|108|92|16|

Each structural feasible class is actually hit with its own minimal mask, at height at most2. Necessity of the occupancy constraint proves that even allowing unrestricted coefficient magnitudes cannot enlarge this class-level feasibility set. This does **not** say that all individual walls, all supports, or all physical morphisms can be replaced by coefficient height 2: only the projected class/minimal-mask bank saturates.

For B=13, c(0)=1 and c(r)=2 for r≠0, giving an even simpler scalar-free demand. Among all 159 classes the exact split by demand d is:
| d | total classes | nonzero ambient d'=9 fibers | total absolute integer mass |
|---:|---:|---:|---:|
|0|47|41|7872|
|1|61|44|3536|
|2|37|27|2016|
|3|12|4|120|
|4|2|0|0|

The integer mass uses the [S14 compiler](https://github.com/eliottcassidy2000/each-problem/commit/c2b369ff28f1d0d3c3ba7e0402804694450409a7) at h=d'−6=3; a common positive factor converts it to absolute coimage mass. Thus all 31 missed nonzero classes require at least **two** large coordinates. The source's 94.382022% is exactly the fraction with demand **two**, 84/89, not the mass of all demands >=2: the remaining 5/89 requires three. No one-large wall computation can ever address either group.

## 3. Exact prime-power Euler-copy projection

The source's uniformity over the six unit residues for Q=1260 exploits v_7(Q)=1. The full statement keeps depth:

Let q=p^e n with p∤n and e>=1. A grid numerator a=(q/d)u with reduced denominator d=p^f d0 and gcd(u,d)=1 has a unit residue mod p iff f=e. If f<e then its residue is zero. In the top-depth case units are uniform, with phi(d)/(p−1) copies per residue. This follows directly from CRT and the normalized denominator map.

Let C represent the other-prime Euler-copy factors for any fixed tracked mask containing p. Then the total mass on that mask is C(p^e−1), but the projected numerator residue count is:
- zero residue: C(p^(e−1)−1);
- each unit residue: C p^(e−1).
For masks not containing p, all mass is at zero. This follows by summing phi(p^f) for f=1..e, with only f=e contributing unit residues. Thus the claimed uniform per-unit count of the source is correct in its e=1 example; at e>1 a mask touching p does **not** imply a unit numerator. Any further thickening of mod7 copy mass has to retain the full-depth gate. As before, no unit-copy count can discriminate nonzero residue characters without their signed phase.

## Reproducer: exact structural and signed-sum comparison

```python
from itertools import combinations,combinations_with_replacement
from collections import Counter
def canon(a):
    return min(tuple(sorted(l*x%7 for x in a)) for l in range(1,7))
classes=sorted({canon(a) for a in combinations_with_replacement(range(7),6) if any(a)})
def structural(a,B):
    cap=Counter(x%7 for x in range(1,B+1))
    masks=set()
    for l in range(1,7):
        t=Counter(l*x%7 for x in a)
        for x in list(t):
            t[x]-=1
            if all(v<=cap[r] for r,v in t.items()):
                masks.add(8 if x==0 else 0)
            t[x]+=1
    return min(masks) if masks else None
def addr(B):
    hit={}
    count=0
    for S in combinations(range(1,B+1),5):
        sums={0}
        for v in S:
            sums={s+c*v for s in sums for c in (-2,-1,1,2)}
        Ms={s for s in sums if s>B}
        Ms.update(s//2 for s in sums if s%2==0 and s//2>B)
        count+=len(Ms)
        for m in Ms:
            k=canon(S+(m,))
            mask=sum(1<<i for i,p in enumerate((2,3,5,7)) if m%p==0)
            hit.setdefault(k,set()).add(mask)
    return count,hit
for B,expected,total,mask0 in [(16,272007,147,137),
                              (15,177648,147,137),
                              (13,68124,108,92)]:
    ct,hit=addr(B)
    st={a:structural(a,B) for a in classes}
    st={a:m for a,m in st.items() if m is not None}
    assert ct==expected and len(st)==total and set(st)==set(hit)
    assert sum(m==0 for m in st.values())==mask0
    assert all(m in hit[a] for a,m in st.items())
```

The code reproduces the exact integer-set calculations independently executed. The structural mask proof is independent from the absolute mass computation.

## Crosswalk

This completes the one-large *class* addressing route; the actual multi-large signed reciprocal-tail theorem remains. It connects to [the all-height one-large physical bounded-core cover closure](https://github.com/eliottcassidy2000/each-problem/commit/7bd623d99c03bf7b6e4e6f7505d3ee01ef178cfd), [the additive repeated-packet classifier](https://github.com/eliottcassidy2000/each-problem/commit/68d1951fe84b8e8727df4d93f6a5ffafade11ff3), and [the true rational-grid common-conductor correction](https://github.com/eliottcassidy2000/each-problem/commit/00da59c9b77d12e51931aef212e893eb371a6a7e). The source's HYP-2631 actual period atlas is useful but does not make prime masks necessary for grid safety. A class can appear in both physical low-height and higher-height tails, and this result does not bound the latter. No general LRC proof follows.
