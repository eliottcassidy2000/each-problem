# Pass 483 — exact outsider-capacity criterion for the ×14 gate

Read [Boxeph S134](https://github.com/eliottcassidy2000/math/commit/600361154b06466573f4f7d0a0a7172fd84c2f23), including the explicitly withdrawn min-zero claims. The [next correction S135](https://github.com/eliottcassidy2000/math/commit/a3d56ed2b01ee0a45cce070fcd6d92de428473a7) already demonstrates sampled upper bounds 1–4; the following results are exact on a different restricted channel. Atlas [paid boundary slots and shared exponent lifts](https://github.com/eliottcassidy2000/abstract-structures/commit/4a8d51880507e31741f2059f3c057e927f121e07). S134 deprecated the previous q55 B&B direction; also [Klein S319](https://github.com/eliottcassidy2000/math/commit/d529d5ae09a9b833f28269b2c9f0305d9d549939) independently reported full (1/14,3/41) window exclusion at height55, beyond our pass482 scoped q55 window. Pass482's additional exact minima, complete first two levels and small hitting certificate concern the specified marked slices; do not claim novelty for general height55 exclusion.

## General fiber capacity theorem

Let Q=dM and declare a list improper when every b modQ has at least one v with dist_Q(vb)<=T, 0<=T<Q/2. Separate the core C of speeds divisible by d from outsiders O. For a fixed b mod M the d lifts b+Mj have the same core residues modulo Q. An outsider v, g=gcd(v,d), traverses d/g residues spaced Mg with multiplicity g. It can cover at most

    min(d, g(1+floor(2T/(Mg))))

of the lifts, since the closed danger arc has length 2T. Therefore if the sum of these capacities over O is strictly less than d, the whole list is improper **iff the core alone is improper**, namely every b modM has some u=v/d with dist_M(ub)<=floor(T/d). The reverse implication requires no capacity assumption. This is a genuinely uniform equivalence, not a node cap or sampled assertion.

For Q=14p,T=p:
- d=7, M=2p: every outsider has capacity at most2. With at most THREE nonmultiples of7 the core must already cover the entire q=2p grid at threshold floor(p/7). Outsider choices are completely free given the core. With exactly four or more outsiders the count argument no longer suffices. If all speeds are p-units, at b not divisible by p each outsider covers exactly one lift (endpoint equality cannot happen), so up to six outsiders cannot help the core on those fibers. At b divisible by p, the endpoint double can occur, and must be kept.
- d=2, M=7p: one odd outsider cannot help at all; the even core must cover q7p at threshold floor(p/2).
- d=14, M=p: outsider types gcd(v,14)=1,2,7 have capacities 3,4,7 respectively. A single free slot cannot help the zero core; many small banks, e.g. four unit outsiders, likewise cannot help. This exposes the exact redundancy of the archival 12-zero one-killer channel: the twelve zero rows already do all the work.

## Exact p43 level-one census

Fold antipodal residues to 1..21. Each row covers three unit scales by distance≤3. Among all 2^21 supports there are 271,562 covers and 2,702 inclusion-minimal covers, of sizes 9,10,11 with counts 308,2226,168. Multiplicative folded C21 acts: orbit counts (size, orbit length)=(9,21):14, (9,7):2, (10,21):106, (11,21):8. Thus the 168 largest minimal covers comprise eight free orbits (not an assertion of PSL(2,7) action).

For each support size 9..13, counts by least covering sub-support size 9,10,11:
```
308 0 0
2772 2226 0
11235 11340 168
26992 23751 252
42462 26103 84
```
For each support of size k, assigning positive multiplicities summing to thirteen gives binom(12,k-1) multisets. Exact histogram of least zero-core size across 3,433,647 thirteen-slot multisets is 1,870,176 / 1,549,275 / 14,196. Thus every level-one improper 13-slot base admits a primitive ×14 lift with at most **11** zeros: choose a least cover and set those lift residues mod14 to 0, rest to 1. This is a universal bound on this restricted construction, not a claim that 11 is necessary among all primitive lifts. The exact 14,196 count equals 21*26².

## Exact sparse-outsider counts in the three S134 example bases

Fix each mod43 residue to the displayed positive folded representative (per-row signs are immaterial for improperness). Choose exactly s=1,2,3 non-7 slots, all others 0 or7 mod14. By the theorem test just the core at q86 and threshold6; every outsider then has twelve arbitrary mod14 choices other than 0,7. To count primitive 14-lifts excluding all-even, multiply each fixed core count by 12^s, except when it has no odd core slots, when the factor is 12^s−6^s. Distinct physical integer speeds can always be recovered by independent lifts by Q. These are *named residue assignments*, not unlabeled tournament classes.

Base 1, 2, 6, 8, 10, 11, 13, 14, 16, 16, 19, 20, 21
- s=1: minimum zero-core count 3, primitive named assignments 10764; core counts by z=0..13 0,0,0,17,76,174,222,183,107,56,37,22,6,0; witness 1,217,350,567,483,441,357,315,231,231,406,364,21
- s=2: minimum zero-core count 3, primitive named assignments 52020; core counts by z=0..13 0,0,0,20,65,96,76,38,22,18,18,11,0,0; witness 1,217,350,567,483,441,357,315,575,231,406,364,21
- s=3: minimum zero-core count 3, primitive named assignments 40176; core counts by z=0..13 0,0,0,4,12,2,0,0,0,0,6,0,0,0; witness 1,217,350,567,182,441,357,315,575,231,406,63,365

Base 1, 3, 4, 6, 9, 10, 12, 13, 16, 18, 19, 19, 21
- s=1: minimum zero-core count 2, primitive named assignments 10194; core counts by z=0..13 0,0,19,75,141,163,141,121,99,52,22,14,5,0; witness 259,175,477,49,224,483,399,56,231,147,105,105,21
- s=2: minimum zero-core count 2, primitive named assignments 33876; core counts by z=0..13 0,0,14,36,46,40,33,31,20,4,6,7,0,0; witness 259,175,477,49,224,483,399,56,231,147,449,105,21
- s=3: minimum zero-core count 5, primitive named assignments 16848; core counts by z=0..13 0,0,0,0,0,2,2,4,0,0,2,0,0,0; witness 560,175,434,393,224,182,141,357,231,147,449,406,21

Base 2, 3, 3, 5, 8, 9, 14, 15, 17, 18, 19, 20, 21
- s=1: minimum zero-core count 2, primitive named assignments 10650; core counts by z=0..13 0,0,8,49,121,176,178,144,98,59,34,18,5,0; witness 217,519,175,91,567,525,315,273,189,147,406,364,21
- s=2: minimum zero-core count 2, primitive named assignments 60876; core counts by z=0..13 0,0,12,55,92,85,66,46,27,15,18,9,0,0; witness 217,519,519,91,567,525,315,273,189,147,406,364,21
- s=3: minimum zero-core count 2, primitive named assignments 111024; core counts by z=0..13 0,0,6,17,15,10,7,4,0,0,6,0,0,0; witness 217,519,519,91,567,525,315,15,189,147,406,364,21

The first example on the one-outsider rail has exact min-z=3, not twelve; with up to three outsiders it still needs at least three. The other two attain two. These are exact **within the named sparse-outsider rail**; unrestricted min-z is not solved. Every reported witness was checked by reduction and the first s=1 census also by literal enumeration of the 301 reflected q602 phases. No lower bound is inferred from a failed randomized search.

## Replay

```python
from math import gcd,comb
from collections import Counter
def d(x,m): return min(x%m,-x%m)
F=(1<<21)-1
masks=[sum(1<<(b-1) for b in range(1,22) if d(v*b,43)<=3) for v in range(1,22)]
cov=[0]*(1<<21); cost=bytearray(1<<21); mini=set(); hist=Counter(); count=0
for x in range(1,1<<21):
    y=x&-x
    cov[x]=cov[x^y]|masks[y.bit_length()-1]
    if cov[x]!=F: continue
    count+=1;k=x.bit_count(); c=k; z=x; essential=True
    while z:
        y=z&-z;z^=y
        if cov[x^y]==F: essential=False
        if cost[x^y]:c=min(c,cost[x^y])
    if essential:mini.add(x)
    if k<=13:cost[x]=c;hist[k,c]+=1
assert count==271562 and Counter(x.bit_count() for x in mini)=={9:308,10:2226,11:168}
assert [sum(hist[k,c]*comb(12,k-1) for k in range(9,14)) for c in range(9,12)]==[1870176,1549275,14196]
orb=Counter()
while mini:
    x=next(iter(mini))
    A={sum(1<<(d(a*v,43)-1) for v in range(1,22) if x>>(v-1)&1) for a in range(1,22)}
    orb[x.bit_count(),len(A)]+=1
    mini.difference_update(A)
assert orb=={(9,21):14,(9,7):2,(10,21):106,(11,21):8}
from itertools import combinations,product
bases=[[1,2,6,8,10,11,13,14,16,16,19,20,21],[1,3,4,6,9,10,12,13,16,18,19,19,21],[2,3,3,5,8,9,14,15,17,18,19,20,21]]
for base in bases:
    opt=[[(r+43*((c-r)%14))//7 for c in (0,7)] for r in base]
    for s in (1,2,3):
        h=Counter()
        for O in combinations(range(13),s):
            I=[i for i in range(13) if i not in O]
            for w in product((0,1),repeat=len(I)):
                C=[opt[i][j] for i,j in zip(I,w)]
                if all(any(d(v*b,86)<=6 for v in C) for b in range(1,44)):
                    h[len(I)-sum(w)]+=1
        total=sum(c*(12**s-(6**s if z==13-s else 0)) for z,c in h.items())
        print(base,s,min(h),total,sorted(h.items()))
```

JS exact integer subset enumeration executed; Python replay given for audit. Note 602=2·7·43, midpoint301=7·43 and 21=(43−1)/2. The [independent span-602 cubic prime packet](https://github.com/eliottcassidy2000/math/commit/31f9392b454ad786be3cfc19fd4bf4eb167f366e) uses a different physical 301-half-offset carrier; its prime divisor cap181 is not a runner implication. The [older 7,21 binary append/F21 chart](https://github.com/eliottcassidy2000/math/commit/427adb74eebedb07f9aa9f8a8bb3b8d500c82662) gives a separate group-order echo; [odd Farey frontier](https://github.com/eliottcassidy2000/each-problem/commit/b9748f526277d3993b7480f7df31c48009825eb0) keeps the exact shared divisor marks. Peer [comparison bank matching criterion](https://github.com/eliottcassidy2000/each-problem/commit/a36148dab5de62041589c92810e9763c6883d3b2) likewise proves whole named classes of added data are intrinsically inert. 
