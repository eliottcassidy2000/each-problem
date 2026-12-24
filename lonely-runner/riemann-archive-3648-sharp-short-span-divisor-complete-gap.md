# S234: sharp detuning gap for 25-site arithmetic progression supports

Rotation 84/5047; index 3648. [Opus July 11 S234](https://github.com/eliottcassidy2000/math/commit/93f2e066028c2975c918a67c570ffa0d6c91cb93) asks for quantified detuning of the divisor-complete class. Its claimed sample margin ~.087 is not a bound. We provide a sharp theorem for arbitrary-height primitive 13-speed sets supported on any arithmetic progression of at most 25 sites, and an infinite divisor-complete family at exactly 1/13. No claim on general LRC or the unrestricted divisor-complete gap.

**Theorem.** Suppose V is a primitive set of 13 distinct positive integer speeds, divisor-complete for 2..14, contained in an arithmetic progression of length <=25. Then M(V)=max_t min_v ||vt|| >=1/13. Equality holds exactly for {2,4,6,...,24,13}. In particular the sharp local improvement over 1/14 is 1/182.

Proof reduction:
- If the containing progression has step d>=2, write each speed a+jd; gcd(a,d)=1 by primitivity. Choose a^{-1} floor(d/2) mod d as multiplier at denominator d. All speeds give the same absolute norm floor(d/2)/d>=1/3. This strictly clears.
- Otherwise all speeds lie in a consecutive interval [a,a+24], with a their minimum. At t=1/(2a+24), every speed lies between a/(2a+24) and its complement. For a>=3 this is >=1/10>1/13.
- Only a=1,2 remain. These are complete finite censuses: all 13-subsets containing a in the 25-site interval, not a random near-AP search. To certify strict >1/13, at each rational t=p/q in [0,1/2], q<=2(a+24), form mask of speeds whose exact norm >1/13, keeping maximal such masks. Every local maximum of min_v ||vt|| occurs at a break of a piecewise-linear lower envelope, either a single triangular wave peak or an intersection of two opposite-slope affine pieces. Such a time has denominator dividing 2v or v+w (same-slope intersections do not create a positive maximum). Therefore this finite grid reads the exact optimum; using q up to 2*top also includes any other breakpoints. Time reflection covers [1/2,1]. Test every primitive divisor-complete subset for inclusion in one maximal mask.

a | checked subsets | primitive divisor-complete | maximal strict masks of size>=13 | strict failures
---|---:|---:|---:|---:
1 |2704156|119053|85|0
2 |2704156|195833|80|1

The lone failure is exactly {2,4,...,24,13}. Exact equality follows from the all-height construction below. Thus 5,408,312 anchored subsets covered by an elementary all-height reduction and exact integer finite replay.

## Infinite equality family, no uniform divisor-complete gap greater than 1/182

Take V_w={2,4,...,24} union {w}, with w any odd positive integer. The 12 even runners impose M<=1/13: the thirteen points 0,2t,...,24t on the circle have a consecutive circular gap <=1/13, yielding a difference of two indexed points of the form 2jt, 1<=j<=12, with norm <=1/13 (coincident points are even easier). At t=1/26, the core has minimum 1/13. At t+1/2 it is unchanged, while the odd runner switches by half a circle; at least one of the two choices gives the outsider norm >=1/4. Thus M=1/13 for every odd w. The family is primitive. Every d<=14 except 13 divides at least one even core speed; 13 divides none. Hence V_w is divisor-complete iff 13|w. So infinitely many divisor-complete equality examples exist, and a global detuning theorem of the form M>=1/14+epsilon cannot use epsilon>1/182. This disproves the source's informal detuning margin if interpreted as a universal bound, while remaining compatible with a weaker global gap.

General form: for k>=3, core g,2g,...,(k-1)g and one outsider w coprime to g>=2, the same k-point gap gives upper 1/k. The lifts t=1/(gk)+j/g keep the core optimum; because w is coprime to g their outsider phases form a complete g-grid, so one has distance at least 1/2-1/(2g) >=1/4. For k>=4 this proves exact M=1/k. A common residue-layer observer gives the lower bound even though the upper bound is an additive circular pigeonhole argument.

## Exact standalone replay (Python semantics; C++ used for the full sweep)

```python
from itertools import combinations
from math import gcd
from functools import reduce
maxrequired=(8,9,5,7,11,13,10,12,14)
for a in (1,2):
    L=25; top=a+24
    raw=set()
    for q in range(2,2*top+1):
        for p in range(1,q//2+1):
            if gcd(p,q)!=1:continue
            m=sum(1<<j for j in range(L)
              if 13*min((a+j)*p%q,(-(a+j)*p)%q)>q)
            if m.bit_count()>=13:raw.add(m)
    bank=[m for m in raw if not any(m!=z and m&z==m for z in raw)]
    dm=[sum(1<<j for j in range(L) if (a+j)%d==0)
        for d in maxrequired]
    dc=0; failures=[]
    for js in combinations(range(1,L),12):
        x=1+sum(1<<j for j in js)
        if not all(x&m for m in dm):continue
        v=[a]+[a+j for j in js]
        if reduce(gcd,v)!=1:continue
        dc+=1
        if not any(x&z==x for z in bank):failures.append(v)
    print(a,dc,len(bank),failures)
```
All arithmetic uses exact residue comparisons; there is no assumed interval discretization. The endpoint denominator argument is why this is a mathematical exhaustive certificate rather than heuristic sampling. Scope: primitive V; without primitivity, scale-invariance of M holds, but divisor-completeness itself is not invariant under division by a common factor.

## Archive bridges

- [Scarce witness, global certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/main/witness-budgets/README.md): a shared fixed-rank Vandermonde separator is harder than independent separators. Here one of g actual lifts suffices, and all core constraints must remain simultaneously fixed under the lift. Contrast with trying to choose unrelated t for each runner.
- [AP core with missing site -> five affine factors](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/ap-gap-core-to-five-affine-prime-divisors.md): a strict AP interval restricts bad prime denominators only for one outsider. Here a complete residue-grid lift supplies the outsider, while the core's circular packing certifies the matching upper bound.
- [27 exceptional split label and Heisenberg order](https://github.com/eliottcassidy2000/numerology/blob/main/27/20261213-riemann-exceptional-split-label-and-nonabelian-tournament-order.md): the single outside label can survive a coarse common view but change the full geometry. Our equality core's natural denominator26 is one below the old 27 pinch; the Gilbreath exceptional split and nonabelian tournament share a number, not a proof.
- [Peer S159 square-sum compiler](https://github.com/eliottcassidy2000/each-problem/commit/ba28394c19796b7adbce64eec47538f2df2966e5) keeps a common endpoint while reading the order via a distinct residue lane. Our core phase remains invariant while the marked outsider sees the half-turn. The same mark-retention principle here gives an exact extremum instead of an injection.
