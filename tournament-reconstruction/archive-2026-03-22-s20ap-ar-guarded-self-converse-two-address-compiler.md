# Transfers 806–808: guarded self-converse compiler and an exponential same-score discrepancy

## Source scope

- 806, [S20ap: comparison, triangles and Hamilton insertion](https://github.com/eliottcassidy2000/math/commit/d674becc8282ccae4ac5691794c49a1f30360f63). The score formula counts triangles with O(n) arithmetic **given the degree list**; reading a dense adjacency matrix to compute it is not O(n). Rédei insertion finds a path, not its count.
- 807, [S20aq: local-gradient collisions and quadratic fit](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197). Its n=5 energy split is about an ensemble, not a worst-case compression ratio.
- 808, [S20ar: score-only codec](https://github.com/eliottcassidy2000/math/commit/c4ade2325553e55869944dab778d03643cba1efb). A named score vector does not take n−1 bits in general: the n! permutations of the transitive order already give n! distinct named vectors, so a fixed-width injective encoding needs ceil(log₂(n!)) bits. Sorting is a different observer. Even keeping the entire named vector loses exact H on a guarded self-converse family below.

## A canonical two-address family

This sharpens the [two-feedback 36-state compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798271436011689) and [one-feedback diagonal obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798271378865379). Use a transitive spine of even length 2h, with apices b→a. On the left half write p_i=[a→v_i] and q_i=[b→v_i]; on the right the respective words are complemented reversals of q,p. Fix p prefix 1010 and q prefix 0000, then allow any m=h−4 bits in each. Swapping the apices and reversing the spine is an anti-involution. The board has a Hamilton cycle a→v_1→...→v_(2h)→b→a, so it is strong. Two directed triangles through a on disjoint left spine pairs force either deletion of a or deletion of two distinct left vertices. Their reflected images through b force the corresponding choice on the right. The only size-two deletion making the board transitive is therefore {a,b}; no one vertex suffices. Its arc orders a,b intrinsically, and the transitive order of the remaining spine is unique. Thus every one of the 4^m address pairs is a distinct isomorphism class, not just a choice of marks.

Within these classes, the counts of distinct H for m=0,...,8 are 1,4,16,63,256,1024,4096,16383,65534 (finite, no general injectivity claim).

## Exact count and score collision

For k≥0 take p=1010 0^k 01 and q=0000 0^k 10; the second board switches just the last two bits on both shores, i.e. p=1010 0^k 10 and q=0000 0^k 01. All named spine scores agree because p_i+q_i is unchanged; both apex scores agree because the two register totals are unchanged. At k=0 their respective Hamilton counts are 7593 and 6337, independently checked by subset/endpoint DP. The common score vector with apices a,b last is (12,12,10,10,8,7,6,5,3,3,1,1,8,5). For every k their signed count difference is

    ΔH_k = 1300·4^k − 40·2^k − 4.

Proof: split a path at its apices into three increasing runs on the spine. For a fixed apex order A,B, scan the spine in increasing index. State (s,t,w) in {0,1,2}²×{0,1} retains empty / endpoint beats apex / endpoint loses to apex for the first and middle runs, and whether the third has started. The first two endpoints refer to A and B respectively. Assigned to the middle or third run, its first site must be beaten by A or B respectively. At the end s,t cannot be 2 and t=0 is permitted only for A→B. Sum over both orders.

For an input column where both apex-out bits are 0, its three run-assignment operators commute and are idempotent: reset s to 1; reset t to 1 but kill if t=0; keep only w=1. For column 11 they again commute and are idempotent: reset s to 2, t to 2, w to 1 respectively. Hence each full column transfer has spectrum among {0,1,2,3} and is diagonalizable. The two repeated blocks are 00^k in the left half and 11^k in the right. Their scalar count has, for k≥1, only the six possible exponential bases 1,2,3,4,6,9, since the spectral decompositions multiply. This applies separately to each apex order and each board. The six consecutive k=1,...,6 values in the replay determine the expansion by a nonsingular Vandermonde; k=0 is checked separately. No conditioning on random scores is used.

```python
from collections import defaultdict

def H(p,q):
    P=p+[1-x for x in q[::-1]]
    Q=q+[1-x for x in p[::-1]]
    def one(a,b,empty):
        d={(0,0,0):1}
        for x,y in zip(a,b):
            z=defaultdict(int)
            for (s,t,w),v in d.items():
                z[1+x,t,w]+=v
                if t or x: z[s,1+y,w]+=v
                if w or y: z[s,t,1]+=v
            d=z
        return sum(v for (s,t,w),v in d.items()
                   if s!=2 and t!=2 and (empty or t))
    return one(P,Q,False)+one(Q,P,True)

for k in range(7):
    p=[1,0,1,0]+[0]*k
    q=[0,0,0,0]+[0]*k
    assert H(p+[0,1],q+[1,0])-H(p+[1,0],q+[0,1])==1300*4**k-40*2**k-4

for m,c in enumerate([1,4,16,63,256,1024,4096,16383,65534]):
    bits=lambda i: [(i>>k)&1 for k in reversed(range(m))]
    assert len({H([1,0,1,0]+bits(i),[0]*4+bits(j))
                for i in range(2**m) for j in range(2**m)}) == c
```

## Adjacent atlas moves

- [Harmonic corner resolution](https://github.com/eliottcassidy2000/math/commit/9ff2b90aa25721226ce314eb7008d005c62bb3ec) motivates keeping the two directions that the single diagonal chart identifies: here p,q are independent after the anti-involution is imposed.
- [Square-run winding at excess 26](https://github.com/eliottcassidy2000/math/commit/b896e8727c3d142f5e7a33cdd21cd2554cf0f24f) separates equal coarse data from different named support. The two boards have the same scores and triangle count but different ordered run contacts.
- [Sparse rooted quartic reads](https://github.com/eliottcassidy2000/math/commit/0938d0b769de9b230c2a98d1054c1881bb30e7a6) motivate the intrinsic two-port guard: fixing named support is stronger than just observing a scalar invariant.

The original Chan–Pak attainment problem does not follow. The unresolved test is whether some address rectangle or recursively structured subfamily has dense **distinct** counts in an integer interval, as opposed to near injectivity on a finite alphabet.
