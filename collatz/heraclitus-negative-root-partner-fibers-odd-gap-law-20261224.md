# Negative-root partner fibers: exact odd-gap law and first finite obstructions

2026-12-24. Extends [Kaczynski's equal-length negative-root partner construction](https://github.com/eliottcassidy2000/each-problem/commit/5ca45e001410febb6798620498fa0f278beabfa9). This is an exact *sub-sieve* for a least hypothetical Collatz counterexample, not a convergence proof. The new part is the classification of all partners at fixed tail length using one integer register and the all-length parity law for gaps in the feasible odd counts.

## Exact finite fiber

Use shortcut E(x)=x/2 and O(x)=(3x+1)/2. Let a≥1 be the exact initial odd-run length of a positive seed n, so v2(n+1)=a. Let W be a formal h-step word beginning E, h≥2, and r its number of O letters. Set N(W)=2^h W(-1). At the first E the numerator is -1. The next numerator at time t+1 is N or 3N+2^t, respectively. Let R_h(N) be the set of all feasible r in the fiber.

If s∈R_h(N) is higher than r by d≤a, the alternate word V gives a smaller positive ancestor z=(n+1)/2^d−1 with actual word O^(a−d)V whenever n>2^a−1. Indeed
```
O^a W(n) [in chronological notation] = W(-1)+3^(a+r)(n+1)/2^(a+h)
V(O^(a-d)(z)) = V(-1)+3^(a-d+s)(z+1)/2^(a-d+h),
```
and the right sides agree. A length-L formal shortcut word has odd affine numerator coefficient and fixes exactly one dyadic residue mod 2^L by endpoint integrality; this residue is exactly its physical parity word, by the usual first-step induction (or the bijection between length-L parity vectors and residues). Thus the alternate word is physical, not just a rational match. The inequality on n discards the degenerate z=0 all-ones seed. Conversely within this specified equal-length same-negative-root family with no extra initial even steps, all smaller partners must satisfy 1≤s−r≤a. This test is independent of any additional ternary restrictions.

**Uniqueness:** each r occurs at most once for each N. Two equal-length words with same N,r have identical affine maps and hence the same parity residue, forcing the same word. Consequently the exact number of h-letter tails surviving this partner test given a is the sum, over fibers, of the number of r whose next higher feasible r' either does not exist or satisfies r'−r>a.

## Pair structure and all-length gap law

At time 2, EE(-1)=EO(-1)=-1/4. Every continuation therefore produces one adjacent pair of counts (b,b+1), where b counts odd steps after time 2. All pairs in a fiber are disjoint by uniqueness. Moreover, since t≥2, every subsequent update O multiplies the numerator by 3 modulo 4, while E leaves it unchanged. Both time-2 numerators equal -1. Thus N≡-3^b mod4; **all lower endpoints b in the same fiber have the same parity.** The consecutive gaps in sorted R_h(N) are all odd: internal pair gaps are 1, and an interpair gap is (b_next−b)−1 with a positive even difference of lower endpoints. In particular the surviving tail set for a=2j−1 is IDENTICAL to that for a=2j, for all h, j≥1 (comparing the formal tails, not the two distinct source residues).

This is an exact obstruction to independent pricing of successive extra initial odds. The first noninterval fiber occurs at h=14: N=8189, R={1,2,5,6}. For example EEEEEEEEEEEEEO and EOEEEEEEEEEEEO give 1 and 2; EEEEOOEOEEOOEE and EOEEOOEOEEOOEE give 5 and 6. Thus the tail with 2 odds has no smaller partner using a=1 or 2, but does using a=3 or 4. At h=18, N=131069 has R={1,2,7,8}; at h=21, N=1048609 has R={3,4,11,12}. These are different actual gaps, not repeated measurements of the same pair.

The exact finite survival fraction is nonincreasing in h at fixed a, since appending any common suffix preserves a collision and its odd-count difference. Every fiber contributes its largest count, however; since there are at most h possible r, the surviving fraction is at least 1/h at every h. That lower bound does not prove a positive limiting fraction, nor does the observed decrease prove zero. At h=21 the all-odd-budget test leaves 458606/1048576 tails; a=1 and a=2 both leave 461489. The fixed- and unbounded-budget limits and extension via unequal-length or mixed partners are open.

## Exact replay

```python
from collections import defaultdict
M={-1:1}
for t in range(1,21):
    Q=defaultdict(int)
    for N,mask in M.items():
        Q[N] |= mask
        Q[3*N+2**t] |= mask<<1
    M=dict(Q)
    h=t+1
    counts=[0]*7
    maxgap=0
    for N,mask in M.items():
        R=[j for j in range(h) if (mask>>j)&1]
        assert len(R)%2==0
        for i in range(0,len(R),2):
            b=R[i]
            assert R[i+1]==b+1 and N%4==(-3**b)%4
        for i,r in enumerate(R):
            gap=R[i+1]-r if i+1<len(R) else h+1
            if i+1<len(R):
                assert gap%2==1
                maxgap=max(maxgap,gap)
            for a in range(1,7):
                counts[a]+=gap>a
    assert counts[1]==counts[2] and counts[3]==counts[4] and counts[5]==counts[6]
    assert sum(v.bit_count() for v in M.values())==2**t
    if h==14: assert M[8189]==sum(1<<r for r in (1,2,5,6))
    if h==18: assert M[131069]==sum(1<<r for r in (1,2,7,8))
    if h==21:
        assert len(M)==458606 and counts[1]==461489
        assert M[1048609]==sum(1<<r for r in (3,4,11,12))
    if h>=7: print(h,len(M),counts[1:],maxgap)
```

Independent exact JavaScript computation through h=21; rows (h, distinct N, survivors a=1/2,3/4,5, maximum consecutive gap):
- 7: 32, 32, 32, 32, 1
- 8: 63, 63, 63, 63, 1
- 9: 124, 124, 124, 124, 1
- 10: 245, 245, 245, 245, 1
- 11: 484, 484, 484, 484, 1
- 12: 958, 958, 958, 958, 1
- 13: 1899, 1899, 1899, 1899, 1
- 14: 3765, 3767, 3765, 3765, 3
- 15: 7471, 7478, 7471, 7471, 3
- 16: 14830, 14851, 14830, 14830, 3
- 17: 29442, 29508, 29442, 29442, 3
- 18: 58469, 58654, 58473, 58469, 5
- 19: 116148, 116627, 116162, 116148, 5
- 20: 230774, 231967, 230818, 230774, 5
- 21: 458606, 461489, 458733, 458607, 7

Archive bridges, analogies not proofs: [quartet matching stabilizers](https://github.com/eliottcassidy2000/math/commit/45ed5b722a9fac00197e6e5a6d4a681e3b5db5e3) recover adjacent pair structures from larger symmetry; [independent Pascal omission-strip ranks](https://github.com/eliottcassidy2000/math/commit/833bd27b8ebbf9345e43ee41840f741d464d1642) keep named gap position; [cyclotomic shaping of high-order dyadic collisions](https://github.com/eliottcassidy2000/math/commit/6cf65cc0d3df1c502ef0c582b62b443df3e9d919) preserves coefficient identities without asserting physical realization. Here endpoint integrality actually supplies the physical alternate, except the stated zero seed.
