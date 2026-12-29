# Exact self-contained replay for the window-mask certificate
Source correction https://github.com/eliottcassidy2000/math/commit/6894312811c6e51f293a281011fb641b2981d102 (S108b): the generator itself did not receive the claimed KernelGate patch; the converted rows did. Preserve that distinction.

The following Python replay uses only integers for the witness predicate, rational arithmetic for ordering, and literal bitsets for coverage. It does not import the original generator. It also demonstrates precisely why a generator's output format or successful syntax conversion does not certify completeness: the coverage iteration remains a separate executable statement.

```python
from fractions import Fraction as Q
from collections import Counter
from itertools import combinations
M,k=24,13
T={Q(0),Q(1,2)}
for v in range(1,M+1):
    for a in range(v):
        for b in (1,13):
            t=Q(14*a+b,14*v)
            if t<=Q(1,2): T.add(t)
T=sorted(T)
def bank(times, strict=False):
    out=set()
    for t in times:
        n,d=t.numerator,t.denominator
        mask=0
        for v in range(1,M+1):
            r=v*n%d
            z=14*min(r,d-r)
            if (z>d if strict else z>=d):
                mask |= 1<<(v-1)
        if mask.bit_count()>=k: out.add(mask)
    return out
def maximal(s):
    return [x for x in s if not any(x!=y and x&y==x for y in s)]
E=bank(T)
I=bank([(a+b)/2 for a,b in zip(T,T[1:])],True)
assert (len(E),len(I))==(161,239)
E,I=maximal(E),maximal(I)
assert (len(E),len(I))==(42,50)
counts=Counter(); tight=[]
for a in combinations(range(1,M+1),k):
    mask=sum(1<<(v-1) for v in a)
    counts[a[-1]]+=1
    assert any(mask&g==mask for g in E)
    if not any(mask&g==mask for g in I):
        tight.append(a)
assert sum(counts.values())==2496144
assert tight==[tuple(range(1,14)),tuple(range(1,12))+(13,24)]
```

Execution in a separate exact JS bitmask implementation gave 0 endpoint failures and exactly the two tight sets above. Python listing is transparent replay, not a claim of a separate Python or Lean run. Complement hypergraph transversal number is 14 for closed masks: no 13-set hits all, but {1,...,14} does by pigeonhole on 15 circle points 0,t,...,14t. For strict masks it is 13: the two tight sets hit all; if a <=12 set hit all, its 13-element extensions in [1,24] would give at least 12 distinct tight/failing 13-sets, contradicting the complete count. This is a useful compact exact diagnostic of the difference between equality and strict slack. 
