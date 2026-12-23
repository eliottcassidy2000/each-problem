# S200: 14-row pigeonhole certificates extend the 22-speed window to 24, and a small transversal extends it to 30

Source [opus S200](https://github.com/eliottcassidy2000/math/commit/2e9b2e376eab1c89ee00861e3fb37ed13b8311b2) explains why directly replacing the two old native_decide census computations by kernel decide is impractical: 497,420 thirteen-subsets of [22] and 31,471 table rows. **Later archive credit:** [LEM-024](https://github.com/eliottcassidy2000/math/blob/f575ceee12841576994dc37097e1d989d90ff653/01-canon/theorems/LEM-024-window22-six-witness-pigeonhole.md) already records kps S127's six witnesses, opus S202's pigeonhole proof and kernel-pure replacement; [S203](https://github.com/eliottcassidy2000/math/blob/f575ceee12841576994dc37097e1d989d90ff653/agents/broadcast/MSG-2042-from-opus-2026-07-10-opus-2026-07-09-s203-verified.md) confirms the swap landed. Hence S200's native_decide obstacle is historical, not an outstanding Lean blocker. We independently replace the census by a *universal* no-covering/no-minimum-speed-required witness bank, extend its range, and optimize its denominator.

## Main result: universal 14-row exact banks

For every 13 distinct positive integers in [1,22], there is a lonely time of denominator <=26. For every 13 distinct positive integers in [1,24], there is one of denominator <=27. These denominator caps are sharp for their respective full windows (also for [1,23], the sharp cap is 27). Moreover both banks below have the minimum possible size, 14 rational times. Neither assumes covering, GapFamily, min=1 nor gcd=1.

At t=p/q define the bad set B_N(p,q)={v in [1,N]: 14*(p*v mod q)<q or >13q}. A family is not lonely at t iff it intersects B_N. Every 13-set misses at least one of fourteen pairwise disjoint nonempty bad sets. This is a literal pigeonhole proof; it checks only 308 or 336 modular inequalities.

### N=22, denominator 26, six singles and eight pairs

| time | exact bad set |
|---|---|
|1/12|12|
|1/13|13|
|1/14|14|
|1/24|1|
|12/25|2|
|9/26|3|
|6/23|4,19|
|5/26|5,21|
|4/23|6,17|
|10/23|7,16|
|3/23|8,15|
|1/9|9,18|
|1/10|10,20|
|1/11|11,22|

The sets form a partition of [22]. The 13-set A=(1,2,8,12,13,14,16,17,18,19,20,21,22) has no lonely rational with reduced denominator <=25, checked by direct integer arithmetic below. Consequently 26 is sharp.

### N=24, denominator 27, four singles and ten pairs

| time | exact bad set |
|---|---|
|1/26|1|
|13/27|2|
|1/13|13|
|1/14|14|
|7/26|11,15|
|11/25|9,16|
|3/25|8,17|
|7/25|7,18|
|4/25|6,19|
|1/10|10,20|
|5/26|5,21|
|8/25|3,22|
|7/27|4,23|
|1/12|12,24|

These fourteen sets partition [24]. A=(1,7,8,9,10,11,12,13,14,19,21,22,23) avoids all lonely rationals of denominator <=26, so 27 is sharp for both N=23 and 24.

A bank of <=13 times cannot cover every 13-set in either window: each time has a bad speed because the complete [1,14] is never 1/14-lonely. To see this by circle pigeonhole, place 0,t,...,14t on the circle; a gap <=1/15 gives v in [1,14] with ||vt||<=1/15. Choose one bad speed per bank row and extend to 13 distinct sites. Hence the displayed banks are size-optimal, not simply smaller than the archived census.

## Extension to N=30 with a 40-row transversal certificate

For all 13-subsets of [1,30], a lonely time exists. The following explicit forty times have bad sets of size two or three and transversal number 14. Their certificate is independent of the raw 119,759,850 candidate 13-subsets (indeed binom(30,13)=119759850).

    29/294,113/322,15/308,29/98,29/196,1/42,127/392,15/238,
    197/420,3/56,155/406,29/154,43/182,113/238,71/224,71/406,
    43/154,71/168,43/224,57/308,43/392,57/140,29/112,99/406,
    57/350,71/336,85/322,29/322,85/392,29/224,43/196,141/308,
    43/350,29/364,43/98,29/378,3/28,11/28,29/350,1/14.

A direct recursive transversal argument uses the exact identity
tau(empty)=0, tau(H)=1+min_{x in B} tau({C in H:x not in C})
for any nonempty B in H. Every transversal must select some x in B; conversely such x plus a transversal of the remaining rows suffices. Here the recursion has 7,428 distinct states when choosing the least-size then least-bitmask row and memoizing. It is a reproducible small certificate, not a claimed new Lean compilation. A kernel formalization should use the well-founded row-deletion recurrence or a checked branch certificate, rather than materializing all 30 choose 13 speed sets.

### Sharp numeric denominator at N=30 is 39

The same recursion on all distinct inclusion-minimal bad masks from reduced p/q, q<=39, 1<=p<=q/2 gives tau=14 (94 masks, 105,868 distinct memo states with the order below). At q<=38 the minimum is 13 (93 masks). Explicit witness against the lower cap:
A=(1,2,3,4,20,21,22,23,24,25,26,27,28).
Thus no speed-set census is needed, and the cap 39 is sharp. This 94-mask cap proof and the more compact 40-mask proof are distinct certificates. The fourteen-row N24 partition is especially attractive for kernel purity, since it has no search at all. It permits a 24-bounded-window branch in place of 22 immediately at the mathematical level. The N30 certificate potentially shrinks the residual further, but has not yet been compiled into the grand assembly. LRC(14) for unbounded speeds remains open.

## Replay

```python
from functools import lru_cache
from math import gcd
def mask(N,p,q):
    return sum(1<<(v-1) for v in range(1,N+1) if not q<=14*(p*v%q)<=13*q)
def bad(N,A,Q):
    S=sum(1<<(v-1) for v in A)
    return all(S&mask(N,p,q) for q in range(2,Q+1)
               for p in range(1,q//2+1) if gcd(p,q)==1)
P22=[(1,12),(1,13),(1,14),(1,24),(12,25),(9,26),(6,23),(5,26),
      (4,23),(10,23),(3,23),(1,9),(1,10),(1,11)]
P24=[(1,26),(13,27),(1,13),(1,14),(7,26),(11,25),(3,25),(7,25),
      (4,25),(1,10),(5,26),(8,25),(7,27),(1,12)]
for N,P in [(22,P22),(24,P24)]:
    E=[mask(N,*t) for t in P]
    assert len(E)==14 and all(E)
    assert sum(b.bit_count() for b in E)==N
    assert all(not(b&c) for i,b in enumerate(E) for c in E[:i])
assert bad(22,[1,2,8,12,13,14,16,17,18,19,20,21,22],25)
assert bad(23,[1,7,8,9,10,11,12,13,14,19,21,22,23],26)
assert bad(30,[1,2,3,4,*range(20,29)],38)
@lru_cache(None)
def hit(E):
    if not E:return 0
    b=min(E,key=int.bit_count);t=99
    while b:
        x=b&-b;b^=x
        t=min(t,1+hit(tuple(e for e in E if not e&x)))
    return t
P30=[(29,294),(113,322),(15,308),(29,98),(29,196),(1,42),(127,392),
     (15,238),(197,420),(3,56),(155,406),(29,154),(43,182),(113,238),
     (71,224),(71,406),(43,154),(71,168),(43,224),(57,308),(43,392),
     (57,140),(29,112),(99,406),(57,350),(71,336),(85,322),(29,322),
     (85,392),(29,224),(43,196),(141,308),(43,350),(29,364),
     (43,98),(29,378),(3,28),(11,28),(29,350),(1,14)]
E=tuple(sorted(mask(30,*t) for t in P30))
assert len(E)==40 and all(2<=b.bit_count()<=3 for b in E)
assert hit(E)==14
print('short core',hit.cache_info())
hit.cache_clear()
D=set(mask(30,p,q) for q in range(2,40) for p in range(1,q//2+1) if gcd(p,q)==1)
E=[]
for b in sorted(D,key=lambda b:(b.bit_count(),b)):
    if not any(c&b==c for c in E):E.append(b)
assert len(E)==94 and hit(tuple(sorted(E)))==14
print('denominator39',hit.cache_info())
```

## Archive dictionary

- [Bounded gain patch transversal](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-bounded-gain-augmentation-transversal.md): named disjoint patch packing yields a true transversal budget. Here the N24 certificate is the exact dual obstruction: disjoint danger sets each demand one of the 13 speed slots.
- [24: square-sum birth with ports 1,12](https://github.com/eliottcassidy2000/numerology/blob/main/24/README.md): the 24-window partition pairs 12 with 24 and singles 1; the square-sum ports are independent. The question is whether its path-cover obstruction can be described by a small danger-hypergraph dual, not whether shared 24 proves an equivalence.
- [Gilbreath divisible-run to positive packing](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath-divisible-run-to-positive-packing-and-zero-budget.md): preserve exact gap labels when scoring positive packing, as the current certificate preserves actual bad residue labels rather than just their counts.
- [Klein S301 denominator optimum](https://github.com/eliottcassidy2000/each-problem/commit/55cda3c72b98892907dddb787d6cf2eaf86a8322): his least odd denominator inside a physical half-shadow is a sharp individual interval theorem. Our exact least worst-case denominator is a finite window covering theorem. Both use named constraints; no implication to unbounded LRC follows.

## Follow-up: forty rows at the optimal denominator cap itself

A second deletion pass found the following forty reduced rational rows, each denominator <=39. The exact same `hit` checker returns 14 with only 9,525 cache misses. This combines the small bank with the sharp denominator bound, replacing the 94-mask proof for routine verification. These new rows may have four bad sites, unlike the previous forty-row size-three bank.

```python
P39=[(1,33),(17,35),(12,37),(10,39),(2,35),(17,36),(13,37),
 (2,21),(7,37),(1,11),(5,22),(2,23),(3,23),(17,39),(7,18),
 (5,19),(1,12),(7,24),(11,39),(9,25),(11,25),(3,25),(4,25),
 (7,22),(1,13),(5,26),(2,27),(8,27),(1,9),(4,27),(1,14),
 (5,28),(9,28),(8,39),(9,20),(3,22),(4,23),(6,25),(2,31),(1,10)]
hit.cache_clear()
assert hit(tuple(sorted(mask(30,*t) for t in P39)))==14
print(hit.cache_info())
```
