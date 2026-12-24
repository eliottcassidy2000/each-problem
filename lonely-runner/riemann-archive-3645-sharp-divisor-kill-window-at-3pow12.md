# S231: a sharp 133-denominator zero-owner window at the archive height cap

Rotation 81/5047, index 3645, [Opus July 11 S231](https://github.com/eliottcassidy2000/math/commit/f52e8646a93abdba36e7f8760e26157f4d67040e). The archive's adversarial search suggested a clean ruler <=60, tested to height 56000, and invoked the historical LEM-010 cap 3^12. We do not assume the latter is a valid bound for all covering families. We take it as a literal imposed cap and disprove the proposed small-window sufficiency even there. This is a sharp result for the zero-owner mechanism, not a global modulus optimum or refutation of LRC.

**Theorem (finite divisor-cover threshold).** For 13 distinct positive primitive speeds at most H=3^12=531441, the largest Q such that each 1<=q<=Q divides at least one speed is exactly 133. The extremizer below has no three-term AP, spread <2, and a strict lonely time. Thus the prime-rich and short-AP screens of S231, even with its quoted height cap, do not make the suggested small window valid.

Lower certificate:
```
271320,379500,414909,461384,463884,491508,510326,
513421,519082,523483,524160,526227,529631
```
Each 67..133 divides one of these numbers (hence every smaller q also does: largest multiple of q <=133 exceeds 133/2). GCD=1, no 3-term AP (286 triple checks), all speeds <=H. Divisibility forces a dangerous zero at every multiplier of every q<=133. Strict real witness: t=1/(2*529631), minimum distance 271320/1059262 >1/14. Direct integer scan beyond the killed window:
- first live q=134: 8 live multipliers, fifth ledger -13, max danger8;
- first positive fifth ledger q=135: 22 live, ledger10, max danger7;
- first clean q=137: 36 live, ledger36, max danger5.

These are three genuinely different thresholds. No claim that this example maximizes the first live, signed or clean threshold over all vectors in the cap; only direct zero-owner coverage through 133 is optimal.

## Upper certificate: 67 weighted requirements, seven exact search states

To cover 1..134 it suffices and is necessary to cover 68..134. For each potential speed v<=H form its 67-bit divisor mask M_v. There are 19,935 distinct nonempty masks. Put nonnegative integer weights on q=68..134 in ascending order:
```
685,1250,0,2500,112,2500,1440,1475,1067,1475,0,
3750,451,2500,833,3750,0,1145,833,1440,868,3750,0,
1319,1666,1440,2690,937,112,5000,2083,1284,0,5000,
685,5000,1440,173,2309,5000,833,5000,607,1892,833,
5000,894,1666,1892,1319,3333,2230,269,3524,3107,2500,
1892,3107,95,5000,3107,2500,763,5000,0,1848,3559
```
Their sum is 129732; every speed mask weighs at most 10000 (exact sieve check). A hypothetical cover of <=13 masks needs each mask weight >=9732, since twelve other masks contribute at most120000. If a cover uses fewer masks, pad with repeats; thus that restriction loses no cover. Replace eligible dominated masks by supersets; 272 maximal eligible masks remain. This also allows repeated speeds, so the exclusion is stronger than required.

Given uncovered mask U and remaining k slots, any next chosen mask must cover a weight >= w(U)-10000(k-1) within U. Choose an uncovered bit with the fewest eligible masks meeting this bound, branch exactly on those masks, recur on U minus its mask. The empty uncovered mask returns success. All seven reached states return false; no floating-point bound part of the certificate.

Independent standard-library replay, using only the integer weights above:
```python
from functools import lru_cache
H=3**12
qs=list(range(68,135))
# w is the displayed list of 67 weights
assert len(w)==len(qs) and sum(w)==129732
a=[0]*(H+1)
for i,q in enumerate(qs):
    for v in range(q,H+1,q): a[v] |= 1<<i
@lru_cache(None)
def weight(m):
    return sum(w[i] for i in range(len(w)) if m>>i&1)
ms=set(a)-{0}
assert len(ms)==19935 and max(map(weight,ms))==10000
ms=sorted(m for m in ms if weight(m)>=9732)
ms=[m for m in ms if not any(m!=x and m&x==m for x in ms)]
assert len(ms)==272
by=[[m for m in ms if m>>i&1] for i in range(len(qs))]
@lru_cache(None)
def rec(U,k):
    if not U: return True
    if not k or weight(U)>10000*k: return False
    cut=weight(U)-10000*(k-1)
    C=min(([m for m in by[i] if weight(m&U)>=cut]
           for i in range(len(qs)) if U>>i&1),key=len)
    return any(rec(U&~m,k-1) for m in C)
assert not rec((1<<len(qs))-1,13)
assert rec.cache_info().misses==7
```
The solver was used to discover weights and the lower witness; the actual proof is exclusively the displayed divisor sieve, integer inequalities and finite seven-state branching. For the lower witness, use:
```python
from math import gcd,comb
from functools import reduce
from itertools import combinations
v=[271320,379500,414909,461384,463884,491508,510326,
   513421,519082,523483,524160,526227,529631]
assert reduce(gcd,v)==1 and max(v)<=3**12
assert all(a+c!=2*b for a,b,c in combinations(v,3))
assert all(any(x%q==0 for x in v) for q in range(1,134))
for q in range(134,138):
    c=[sum(not q<=14*((t*x)%q)<=13*q for x in v)
       for t in range(1,q)]
    L=c.count(0)
    print(q,L,L-sum(comb(n-1,5) for n in c if n>=6),max(c))
```

## Why the result is useful

A purely combinatorial bounded search is not automatically small. The exact threshold 133 identifies how far a trivial but adversarial divisor mechanism already defeats small plates; the next frontier is nonzero residue killing beyond this threshold. It is compatible with [S230's unrestricted CRT separation](https://github.com/eliottcassidy2000/each-problem/commit/a7f1a8931e29790f455a75eb4b63931f0794ea78). At imposed finite height, the zero-owner resource does have a sharp cutoff, but a missing live multiplier can involve several nonzero residue fibers instead. No claim about genuinely covering families or all-height diameter bounds is made.

## Structural dictionary

- [Divisor-killing to lcm-partition resource](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/divisor-killing-to-lcm-partition-resource.md): extends the old 8..14 seven-required-divisor resource to 67 requirements, with height and owner budget jointly fixed. Weighted near-saturation furnishes a tiny exact branch instead of enumerating 13-tuples.
- [Mixed residue-tree determinant budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-mixed-residue-tree-determinant-budget.md): both problems assign an exact price to marked divisibility information; retaining the unselected requirements is essential. Here the dual weight is a cover cost, not a Smith valuation.
- [17-degree versus spine Hankel rank](https://github.com/eliottcassidy2000/numerology/blob/main/17/20261214-euclid-tree-degree-vs-spine-hankel-rank.md): the sharp degree in a least-residue test differs from a grammar's state rank. Here 272 possible maximal masks collapse to seven actual decision states under a near-capacity condition; neither count alone controls the other. This is a new connection by observer-budget logic.
- [Erdős S184](https://github.com/eliottcassidy2000/each-problem/commit/ad01b1fc92274ed631616014f530e3d44e1b0c7f) has exact nonzero composite danger capacity stratified by gcd(v,q). The present cap is precisely the all-zero branch of that composite receiver. The next question is how much a second nonzero gcd layer can add beyond 133, preserving an actual common family of speeds.
