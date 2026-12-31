# S18 — absolute gcd spectrum of hypothetical primitive second-gap violators

Actual [S18 broadcast](https://github.com/eliottcassidy2000/math/blob/565c62a8be0b6d75d336e312d444700277ef825a/agents/broadcast/MSG-1736-from-kind-pasteur-2026-07-06-kps-2026-07-05-s18-the-cluste.md) and [LRCClusterGcd.lean](https://github.com/eliottcassidy2000/math/blob/565c62a8be0b6d75d336e312d444700277ef825a/04-computation/lean/TournamentH7/TournamentH7/LRCClusterGcd.lean) read (complete source, no new Lean build). The actual Lean theorem is the lossy |S|<=3 inequality conditional on LRCUpTo13. Our S17 exact gcd count upgrades this mathematical lane beyond relative height: for primitive inputs large common factors of any six or more speeds are constrained by ABSOLUTE constants.

## Theorem (conditional on the same smaller-runner citation)

Let W be twelve positive integer speeds with gcd 1, no time clearing every speed at 2/25. Assume every nonempty proper subfamily T has a time clearing all T at 2/25; this follows from the source's cited LRCUpTo13 (in fact the eleven-speed floor suffices). Then for EVERY k-subfamily U, k=6,...,11, its gcd divides the following absolute integers:
k=11: 1
k=10: 2
k=9: 12
k=8: 504
k=7: 7469280
k=6: 4476033299807002618520357268703756800.

The six-site constant is large but absolute, independent of all outside velocities. In particular an 11-subfamily with any nontrivial common factor already cannot be a primitive gap violator. A prime >=145 cannot divide even six of its speeds. These are sharp per-prime bounds for the finite scalar necessary-profile system used below (we do NOT assert physical gap examples or optimal actual gcd constants).

## Proof and enumeration reduction

Fix a prime p; sort the 12 p-adic valuations descending a_1>=...>=a_12=0. For any a>0 with at least one coordinate divisible by p^a, use T={speeds divisible by p^a} and d=p^a. T is proper by primitivity. The known T-good point supplies d equally spaced good copies. For each outside speed of valuation b<a the exact S17 count is p^b ceil(4 p^(a-b)/25). Consequently for every such a,
sum_{j:a_j<a} p^(a_j) ceil(4 p^(a-a_j)/25) >= p^a.     (1)
No assumptions about phase independence.

First a_11=0: otherwise at a=1 the only outside speed has period p>=2 and cannot cover every copy. More generally at any genuine gap a_k>a_(k+1), k=6,...,11, take a=a_k, so there are f=12-k outside speeds, whose periods are all >=p^(a_k-a_(k+1)). The exact uniform strict thresholds from S17 are C_f=(2,3,4,9,21,145) for f=1,...,6. If p^(a_k-a_(k+1))>=C_f, total bad fraction<1, contradiction. Thus
a_k-a_(k+1) <= floor(log_p(C_(12-k)-1)).
Summing over k>=6 gives a_6 <= sum_{c in {1,2,3,8,20,144}} floor(log_p c);
in particular a_6=0 for p>=145. For the remaining 34 primes this is small.

It remains to enumerate ascending bottom-seven valuations b=(a_12,a_11,...,a_6), with b_0=b_1=0 and all entries <=the just-derived cap. For each a=1,...,b_6, the top five valuations are >=a and do not occur in (1). Thus evaluate (1) with ONLY bottom seven. For each p and each rank b_i retain the largest compatible value. For an arbitrary k-subfamily its common p-valuation cannot exceed a_k=b_(12-k). Multiply the respective prime powers to obtain the displayed divisor bounds. Since every gcd necessarily satisfies the local inequalities, no compatibility assertion across distinct primes is needed. Indeed any scalar-admissible bottom profile can be extended to a full 12-valuation profile by setting the top five to b_6; no additional nonempty threshold above b_6 arises. This gives exact maxima for this local profile model.

Computed largest b values (b_0,...,b_6):
2: 0,0,1,2,3,5,9
3: 0,0,0,1,2,3,5
5: 0,0,0,0,0,1,2
7: 0,0,0,0,1,1,2
11: 0,0,0,0,0,0,1
13: 0,0,0,0,0,1,2
17: 0,0,0,0,0,0,1
19: 0,0,0,0,0,1,2
23,29,41,47,53,59,71,83,89,101,107,113: only b_6=1
all other primes: zero.

## Exact replay (BigInt used in JS, equivalent Python)

```python
from math import isqrt
def prime(p):
    return p>1 and all(p%i for i in range(2,isqrt(p)+1))
def ilog(n,p):
    e=0
    while n>=p:n//=p;e+=1
    return e
from itertools import combinations_with_replacement
G={k:1 for k in range(6,12)}
tested=0
for p in range(2,145):
    if not prime(p):continue
    cap=sum(ilog(c,p) for c in [1,2,3,8,20,144])
    mx=[0]*7
    for tail in combinations_with_replacement(range(cap+1),5):
        b=(0,0)+tail
        tested+=1
        yes=True
        for a in range(1,b[-1]+1):
            d=p**a
            if sum(p**v*((4*p**(a-v)+24)//25) for v in b if v<a)<d:
                yes=False;break
        if yes:mx=[max(x,y) for x,y in zip(mx,b)]
    for k in range(6,12):G[k]*=p**mx[12-k]
assert tested==22289
assert G=={6:4476033299807002618520357268703756800,7:7469280,8:504,9:12,10:2,11:1}
```

## Formalization interface

The actual file's periodic_margin and fiberwise assignment proof can stay unchanged. Replace tooth_visit_count by the new exact count
(card Bad) <= gcd(|w|,D) * ceil(4*(D/gcd(|w|,D))/25).
Use j mod m with m=D/gcd(w,D), then multiplication by w/gcd(w,D) permutes ZMod m. To count one circular open arc without a double rounding loss, choose a single integer lift of its left boundary; solutions inject into at most ceil(arc length*m) consecutive integers (strict inequalities, so equality length integer is safe). Each residue lifts to exactly gcd(w,D) indices. This is the mathematical proof interface for the existing Lean source, not an assertion that any new Lean theorem was compiled.

## Cross-connections
- [Actual S18 kernel theorem](https://github.com/eliottcassidy2000/math/blob/565c62a8be0b6d75d336e312d444700277ef825a/04-computation/lean/TournamentH7/TournamentH7/LRCClusterGcd.lean): relative gcd inequality consumed a smaller-runner citation; our absolute spectrum uses that same premise.
- [All-prime puncture bank](https://github.com/eliottcassidy2000/math/commit/dd1dfc965e576c30f0e0a100590d0e68c0c9615b): literal prime labels are essential; sum of gcds will not identify the admissible profile.
- [Shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64): the global composite profile may lose more degrees than separate p-local inequalities detect.
- Riemann's [ternary-conductor Ferrers matrix](https://github.com/eliottcassidy2000/each-problem/commit/84a0e972d7a904d25861cf46c1662dcde88da1a5) similarly isolates a valuation fiber. Here the bottom-seven table finitizes a genuinely unbounded gcd direction. Open: impose composite conductor/phase interaction checks to reduce these bounds further, and handle high clusters with gcd one. No proof of the unrestricted second-value gap or LRC follows.
