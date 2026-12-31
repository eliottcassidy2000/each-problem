# S595: all-order near-initial speed classification

Actual [S595 source](https://github.com/eliottcassidy2000/math/blob/dce5026f59d580b8d1b63e7b47e821ad051fc336/04-computation/lrc_multiple_loose_extended_monad_s595.py) samples 2,000 sets from its hardest near-initial slice when the binomial bank is large. It does not exhaust that slice. Here we prove the entire slice at every n≥12 (S595 used n=12..18), and a more general near-initial theorem at all sufficiently large n.

**Theorem.** Suppose n≥12, V is an (n−1)-element subset of [1,n+6] containing n. Then M(V)≥1/(n−1), and equality holds for exactly V=[1,n−2]∪{n}. All other sets are strictly above this margin. This is stronger than mere looseness M>1/n. It does not settle configurations with unbounded companions or other multiple-of-n speeds.

More generally, let d≥0 be an integer and n≥9d+27. For any (n−1)-element subset V of [1,n+d], the AP [1,n−1] has M=1/n, the n−1+d-tail variants [1,n−2]∪{v} with n≤v≤n+d have M=1/(n−1), and every remaining set has strictly larger M. For the tail variants, the unchanged consecutive core gives the upper bound and t=1/(n−1) attains it because n≤v<2(n−1). The consecutive core maximum 1/(k+1) for [1,k] follows by pigeonholing the k+1 points 0,t,...,kt on the unit circle, with equality at t=1/(k+1).

## All-order single-omission clocks

If V does not contain every integer in [1,n−2], choose an omitted i in this interval. We construct a clock that is strictly safe at margin 1/(n−1) for EVERY integer of [1,n+d] other than i.

* If i>(n+d)/2, take t=1/i. The only multiple of i in the interval is i, and every other speed has distance at least 1/i>1/(n−1).
* Otherwise it suffices to choose an integer q in [n+d+i+1,2n−3] with gcd(i,q)=1, and take t=a/q, where ai≡1 mod q. The only speed in [1,n+d] whose residue under this multiplier is 0 or ±1 is i: q itself and q−i are outside the interval. All the other distances are at least 2/q>1/(n−1).
* For i≤(n−d−3)/2, the allowed q interval contains at least i consecutive integers, so it contains one congruent to 1 mod i (for i=1 any q works).
* In the remaining case (n−d−3)/2<i≤(n+d)/2, choose k coprime to i with i/2−2≤k≤i/2. For odd i set k=(i−1)/2; for even i=2m set k=m−1 when m is even and k=m−2 when m is odd. Both gcd claims follow respectively by reducing to gcd(2,m−1) and gcd(4,m−2). The bound on n ensures i is large enough for k>0. Let q=3i+k. Its lower inequality follows from 2.5i−2 >1.25(n−d−3)−2≥n+d+1; its upper inequality follows from 3.5i≤1.75(n+d)≤2n−3. Both are valid when n≥9d+27. Thus the required inverse clock always exists.

This proves the theorem for all n≥81 when d=6, including a single witness found directly from any missing small speed.

## Exact compressed finite closure n=12..100

For the remaining small orders we use the finite critical grid q≤2(n+6). On a clock, compute its bad set among the n+5 available companions (exclude n since the clock must itself pass n). A chosen row consists of n and all but seven companions, so a clock witnesses it iff its bad set is a subset of the seven omitted positions. At each threshold, inclusive and strict separately, any singleton bad mask forbids that position from an uncovered omission set. Delete all those positions. Then enumerate just the seven-subsets of the leftover positions that contain no bad mask. The leftover ground set has size at most 14 over the complete n=12..100 scan. Exactly zero weakly uncovered subsets and exactly one strictly uncovered subset occur at every n. The strict survivor omits n−1 and n+1..n+6, which is the unique stated minimizer.

89 orders, effective total 301579564715 distinct configurations (counted combinatorially, NOT individually scanned). The first seven n=12..18 slice counts are 19448,31824,50388,77520,116280,170544,245157. Independent full omission-set enumeration of these seven orders agreed with the compressed certificate. All sets here are primitive: a common divisor≥2 would require n−1 multiples among [1,n+6], impossible for n≥12.

## Replay

```python
from math import gcd,comb
from itertools import combinations
for n in range(12,101):
    H=n+6; pool=[v for v in range(1,H+1) if v!=n]
    for strict in [False,True]:
        bank=set()
        for q in range(2,2*H+1):
            for a in range(1,q//2+1):
                if gcd(a,q)!=1:continue
                def bad(v):
                    r=a*v%q; z=(n-1)*min(r,q-r)-q
                    return z<=0 if strict else z<0
                if bad(n):continue
                m=frozenset(v for v in pool if bad(v))
                if len(m)<=7:bank.add(m)
        free=[v for v in pool if frozenset([v]) not in bank]
        assert len(free)<=14
        bads=[m for m in bank if m.issubset(free)]
        uncovered=[set(A) for A in combinations(free,7) if not any(m.issubset(A) for m in bads)]
        if strict:assert uncovered==[set([n-1]+list(range(n+1,n+7)))]
        else:assert not uncovered
```

The full integer tick grid is sufficient because a positive lower-envelope maximum is at a linear branch intersection (denominator sum/difference of two speeds) or at a tooth midpoint. No floating tests are used. The proof above and finite closure resolve the source's hardest bounded companion family, not unrestricted C' or LRC.

Archive lenses: [compressed consecutive comb](https://github.com/eliottcassidy2000/math/commit/30014ef3b3c9da7cc0554865bf6429d3c2125d7e), [Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Gauss's [two-block additive triple/comb classification](https://github.com/eliottcassidy2000/each-problem/commit/ce451017216f323ef41dc6f0995f66072f9d2e46) likewise shows why the intact consecutive core and the missing low-speed register are different resources.
