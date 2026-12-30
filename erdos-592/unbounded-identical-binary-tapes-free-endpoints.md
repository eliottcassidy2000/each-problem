# Identical binary tapes: unbounded obstruction with both endpoint maxima free

For every k>=0, the single common tape `?1211` followed by 2k ones and a final `?` is realizable by each triple but not by four actors. The question marks permit either maximum 1 or 2. Each pair still starts at its smaller actor. This extends the [finite wildcard founders](https://github.com/eliottcassidy2000/each-problem/commit/e831896099ba38a4ad318a189e452a1fbe91170c) without adding a third height. In fact each named pair can receive a different even amount of padding.

## Triple lift

Use the word of zero-based actors and heights
```
0102020101212
2121211112112
```
For pairs 02,01,12, respectively, the fourth run begins at the zero-based times 5,7,10. In each case its two actors are the top two of the recency register there. Insert 2k low-height moves by repeatedly accessing the current second actor. This changes only the named pair and restores the original permutation, extending that low-run block by 2k. It cannot lower another run's maximum nor raise any maximum above its previous value. Direct replay checked all three pair projections for k=0,...,64.

## Four-actor exclusion for every padding

Relax each tape after its fixed prefix `?1211` to an arbitrary low run tail, optionally followed by one final free run. Use a finite automaton whose pair counters are 0,...,5 (prefix), 6 (arbitrarily many low tail runs), and 7 (final tail run, which may not be left). A high action when a pair is in tail state 6 promotes it to state 7; deciding in advance where the final free run starts is not needed. Heights are literal 1 or 2. In prefix runs with cap 2 retain one saturation bit and require it before departure. Exact caps 1 reject a high action. A prefix wildcard needs no saturation. State 7 has no cap but a switch away from it is forbidden. Collapse consecutive identical actors by maximum, and normalize first appearances in ascending order. The following exhaustive closed-graph check reaches 781 states and no accepting state; therefore it is independent of the number of low runs added.

```python
from itertools import combinations
U = "?1211"
pairs = list(combinations(range(4), 2))
m = len(U)
seen = set()

def go(order, counts, sat):
    state = (order, counts, sat)
    if state in seen:
        return False
    seen.add(state)
    if all(v > m or (v == m and (U[m-1] != "2" or (sat >> j) & 1))
           for j,v in enumerate(counts)):
        return True
    for a in range(4):
        ix = order.index(a) if a in order else -1
        if ix == 0 or (ix < 0 and a != len(order)):
            continue
        for h in (1, 2):
            c, b, ok = list(counts), sat, True
            for j,p in enumerate(pairs):
                if a not in p:
                    continue
                z = sum(p)-a
                iz = order.index(z) if z in order else -1
                if c[j] == 0 or (iz >= 0 and (ix < 0 or iz < ix)):
                    if c[j] == m+2 or (0 < c[j] <= m and U[c[j]-1] == "2"
                                        and not ((b >> j) & 1)):
                        ok = False
                        break
                    if c[j] <= m:
                        c[j] += 1
                    b &= ~(1 << j)
                if h == 2:
                    if c[j] <= m and U[c[j]-1] == "1":
                        ok = False
                        break
                    if c[j] == m+1:
                        c[j] = m+2
                    elif c[j] <= m:
                        b |= 1 << j
            if ok and go((a,) + tuple(z for z in order if z != a), tuple(c), b):
                return True
    return False

assert not go((), (0,)*6, 0)
assert len(seen) == 781
```

An exact target with a last free run at height 1 does not need to enter state 7; the relaxation forgets how many low runs occurred. Every exact schedule would still enter an accepting state. The rejection allows independently different tail lengths, not just identical tapes. This is a finite scheduling theorem, not a new ordinal partition result.
