# S596: all-order proof for the two/three-multiple wider companion family

Actual [S596 source](https://github.com/eliottcassidy2000/math/blob/c489eeee854f501faeee974c4e7c3321e3f77836/04-computation/lrc_multiple_loose_extended_monad_s596.py) adds random sampled v=nw, w in {1,2,3}, companions in [1,n+11] excluding multiples of n. The [S595 transfer](https://github.com/eliottcassidy2000/each-problem/commit/4d381c5f9ce103dc80da50e99728f8a5e34cc289) closed the narrower v=n slice. Here is the entire wider w=2,3 slice at all orders n≥12.

**Theorem.** If w∈{2,3}, n≥12 and V consists of wn and n−2 distinct positive companions in [1,n+11] excluding n, then M(V)≥1/(n−1)>1/n. For n≥61 the equality class is uniquely [1,n−2]∪{wn}. In fact the same uniqueness holds at all n≥12 except n=13,15, where there are the additional families below. We classify the unnormalized rows, so the source's primitive subfamily inherits the bound (discard nonprimitive rows or normalize them without altering M).

Exceptional complete equality lists (including the usual core):
```
[{"n":13,"w":2,"eq":[[2,4,6,8,10,12,14,16,18,20,22,26],[1,2,3,4,5,6,7,8,9,10,11,26]]},{"n":13,"w":3,"eq":[[2,4,6,8,10,12,14,16,18,20,22,39],[1,2,3,4,5,6,7,8,9,10,11,39]]},{"n":15,"w":2,"eq":[[2,4,6,8,10,12,14,16,18,20,22,24,26,30],[1,2,3,4,5,6,7,8,9,10,11,13,24,30],[1,2,3,4,5,6,7,8,9,10,11,12,13,30]]},{"n":15,"w":3,"eq":[[2,4,6,8,10,12,14,16,18,20,22,24,26,45],[1,2,3,4,5,6,7,8,9,10,11,13,24,45],[1,2,3,4,5,6,7,8,9,10,11,12,13,45]]}]
```
The intact core has upper margin 1/(n−1) by the consecutive-runner pigeonhole argument, and attains it at t=1/(n−1) since wn≡w mod(n−1), w≤3.

## Single missing speed certificate

For a row other than the intact core, choose a missing i≤n−2. Let H=n+11, v=wn. If i>H/2 and i∤v, t=1/i is strictly safe for all other companions and v. Otherwise seek a q in [H+i+1,2n−3] with gcd(q,i)=1 and q dividing none of v,v−i,v+i. Then ai≡1 mod q is a clock strictly safe for every companion except i, and also for v. Indeed the only bad residues at that clock are 0 and ±1 and their possible preimages among bounded companions are excluded by q>H+i. This is a literal single-omission witness.

**All n≥1000.** In the remaining case i≤3n/4: if i≤H/2 use n≥22, and if i divides v and i<n then i≤wn/(w+1)≤3n/4. Thus the permitted q interval has at least n/4−14 integers. Since q>n and each of v,v±i is <4n, at most three positive cofactors are possible for each; at most nine q values are excluded by the distant speed. Let omega denote the number of distinct primes of i. Inclusion-exclusion bounds the number of unit q in an interval of length ell below by ell·phi(i)/i−2^omega(i). For 1000≤n<25000 we have i<30030, so omega≤5 and phi(i)/i≥240/1155. Therefore at least (n/4−14)·240/1155−32>9 units remain before the distant-speed exclusions. For n≥25000 use phi(i)/i≥1/(omega+1) (jth prime≥j+1), 2^omega≤2 sqrt(i) (only factors 2 and 3 can exceed sqrt(p)), and omega+1≤1+log₂n≤sqrt(n)/10. The last inequality holds at 25000 and is preserved thereafter by differentiating. Hence the unit count is at least sqrt(n)/2−140/sqrt(n)>9. Some permissible q survives. This proves the full strict uniqueness claim for n≥1000 without numerical sampling.

## Finite closure

For 61≤n≤999 the single-missing-speed compiler above succeeds for every i,w, directly checked by integer search. The last n at which that particular compiler fails for some missing i is 60 (failure is not a row obstruction).

For 12≤n≤60 use the whole critical clock grid (q≤2wn) and bad-companion masks. The omitted companion bank has size 12; a clock passes every row whose omitted set contains its bad mask. Remove singleton masks first, then enumerate the remaining possible 12-subsets that contain no bad mask. At most 25 free positions ever remain. All 98 banks (49 orders, two multiples) have zero weakly uncovered omission sets at 1/(n−1); strict uncovered sets give exactly the usual core, except the four banks n=13,15 with complete lists above. This checks all companion choices, not a random sample.

```python
from math import gcd
from itertools import combinations
for n in range(61,1000):
    for w in (2,3):
        for i in range(1,n-1):
            v=w*n
            if 2*i>n+11 and v%i:continue
            assert any(gcd(i,q)==1 and all(x%q for x in (v,v-i,v+i))
                       for q in range(n+i+12,2*n-2))
for n in range(12,61):
    P=[v for v in range(1,n+12) if v!=n]
    for w in (2,3):
        for strict in (False,True):
            bank=set()
            for q in range(2,2*w*n+1):
                for a in range(1,q//2+1):
                    if gcd(a,q)!=1:continue
                    def bad(v):
                        r=a*v%q; z=(n-1)*min(r,q-r)-q
                        return z<=0 if strict else z<0
                    if bad(w*n):continue
                    m=frozenset(x for x in P if bad(x))
                    if len(m)<=12:bank.add(m)
            free=[x for x in P if frozenset([x]) not in bank]
            assert len(free)<=25
            # Prune as soon as a forbidden complete subset is chosen.
            bads=[m for m in bank if m.issubset(free)]
            def visit(start,k,A):
                if any(m.issubset(A) for m in bads):return
                if k==0:
                    yield A
                    return
                for j in range(start,len(free)-k+1):
                    yield from visit(j+1,k-1,A|{free[j]})
            survivors=list(visit(0,12,set()))
            if not strict:assert not survivors
            else:
                expected={13:2,15:3}.get(n,1)
                assert len(survivors)==expected
                rows=[sorted((set(P)-A)|{w*n}) for A in survivors]
                print(n,w,rows)
```

The critical grid reasoning is identical to the prior S595 transfer. No floating comparison, no sampling assumption, and no proof of the unrestricted C' conjecture with arbitrary companions or arbitrary w is implied. Archive lenses: [spare gap walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [divisor-sensitive finite read](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [order-sensitive capacity](https://github.com/eliottcassidy2000/math/commit/d6df1502ecc2536daf37a83456277beb0a74d2bb). Ramanujan's spare-tick divisor criterion and the [S2 uncapped owner-clock proof](https://github.com/eliottcassidy2000/each-problem/commit/ac82ee7c0751b8de050c52f9288b30ab4797e850) motivate separating the distant speed's list of genuinely bad divisors from an artificial height cutoff.
