# S312: first noncoprime physical self-loop has a prime witness at nine vertices

Source: [March 24 S312](https://github.com/eliottcassidy2000/math/commit/e9304565bfc868a2629a8f846db18bdeb56bd2cf), concerning residual self-loop decay and quotient spectral arguments. The [pair-orbit self-loop classification](https://github.com/eliottcassidy2000/each-problem/commit/ab4ee0120b553d462929045b4faadad78770b02e) identifies the first potentially nonmodular case at n=9: a six-cycle and a three-cycle. We resolve that specific register exactly, not the full n=9 self-loop census.

Let π=(0 1 2 3 4 5)(6 7 8), and e={0,3}. We seek physical labeled tournaments with πT=T^e. Use bit 1 for arc reversal from the natural smaller→larger orientation. For each unordered pair (i,j), put a=min(πi,πj), b=max(πi,πj). Its sign equation is

x_ab=x_ij XOR [πi>πj] XOR [{a,b}=e].

The unordered-pair orbit system has precisely seven free bits, with lexicographically first representative pairs 01,02,03,06,07,08,67. Call those bits b0,…,b6. All 128 choices satisfy the consistency equations (the antipodal orbit is the unique twisted orbit and contains e).

## Exact module condition by physical closure

The smallest module containing e is obtained by starting with its two endpoints and repeatedly adding every outside vertex whose contacts to the current set are not uniform. Every module containing the endpoints must include those distinguishers. Conversely a stabilized set is a module by definition.

For this seven-bit system the following trichotomy is exact:

* If b0≠b1, endpoints 0 and 3 are twins and their closure has size 2. There are 64 such assignments.

* If b0=b1 and b3=b4=b5, the closure is the entire six-cycle and has size 6. There are 16 such assignments.

* If b0=b1 and the three cross-contact bits b3,b4,b5 are not all equal, the closure is the full nine-vertex board. There are 48 such assignments.

The argument can be read from the signed orbit table: the adjacency-orbit values on 01,12,23,34,45 are b0 and on 05 are 1−b0. The length-two orbit has 02,13,24,35 equal to b1, while 04,15 equal 1−b1. The antipodal orbit 03,14,25 is constant b2. Therefore each of 1,2,4,5 distinguishes 0 and 3 exactly when b0=b1. Every site in {6,7,8} sees 0 and 3 identically, because the cross-orbits are periodic mod3. Once the six-cycle enters the closure, each of the exterior three distinguishes its vertices precisely when the three cross-contact bits are mixed, since its contact pattern is a cyclic rotation of those bits. The internal 67,78,68 orbit does not affect this argument.

## Explicit prime witness

Take b=(0,0,0,1,0,0,0), integer free word 8. The nine out-neighbor bitsets in natural vertex order are

[398,348,248,432,353,195,137,274,100].

Equivalently the physical lex upper-triangle reverse-bit integer is 21752719416. Its closure from {0,3} proceeds through {0,…,5} then the full set. Thus this flip has no proper module containing its endpoints, irrespective of which isomorphism witnesses the flip. The displayed permutation explicitly maps T to its single-reversed tournament. In fact, exhaustive check of the 501 proper nonsingleton subsets of the nine vertices finds no module at all. All 48 assignments in the third branch are prime by that same finite check. This provides a genuine nonmodular self-loop even on a prime tournament; it cannot be reduced to a smaller even-orbit module witness.

## Transparent finite replay

```python
from itertools import combinations
n=9; P=[1,2,3,4,5,0,7,8,6]; E=list(combinations(range(n),2)); ix={e:k for k,e in enumerate(E)}
step=[]
for i,j in E:
    a,b=P[i],P[j]; pair=tuple(sorted((a,b)))
    step.append((ix[pair],(a>b) ^ (pair==(0,3))))
seen=set(); orbs=[]
for i in range(len(E)):
    if i in seen: continue
    o=[]; k=i; z=0
    while k not in seen:
        seen.add(k); o.append((k,z)); k,v=step[k]; z^=v
    assert k==i and z==0
    orbs.append(o)
assert len(orbs)==7
for x in range(128):
    r=[0]*n
    for j,o in enumerate(orbs):
        for k,z in o:
            a,b=E[k]
            if (x>>j&1)^z: a,b=b,a
            r[a]|=1<<b
    modules=[]
    for s in range(1,(1<<n)-1):
        if s.bit_count()<2: continue
        if all((r[i]&s) in (0,s) for i in range(n) if not(s>>i&1)):
            modules.append(s)
    prime=(x&1)==(x>>1&1) and (x>>3&7) not in (0,7)
    assert (not modules)==prime
    assert (not any((s&9)==9 for s in modules))==prime
```

The trichotomy is analytically established by closure; the finite code verifies the additional primeness claim. The [pinned class nonlumpability theorem](https://github.com/eliottcassidy2000/each-problem/commit/61b7d3fbcb40cefeb0f5c7da0a0ccacac121402f) remains a separate objection to naive spectral gap transfer. This example also reinforces the [composite marked multiplier/deck failure](https://github.com/eliottcassidy2000/each-problem/commit/99269acfd3201c4f956f182743391b18e227999f): a scalar orbit-size or score read does not retain cross-orbit congruence contacts. It does not classify all order-nine self-loops or prove any β₂ assertion.

Independent signed-orbit replay checks all 128 assignments, all proper nonsingleton subsets, and the exact permutation witness.