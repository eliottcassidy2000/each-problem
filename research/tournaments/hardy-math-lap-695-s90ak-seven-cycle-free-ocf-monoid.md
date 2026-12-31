# Transfer 695 — exact odd-cycle packing monoid with no directed 7-cycle

Source: [S90ak](https://github.com/eliottcassidy2000/math/commit/f32585feedba057dd61c32cd9781074454d72de0), full source and output audited. The archive's depth-width heuristic is not a realization theorem: pairwise intersecting triples need not have a common vertex; the claimed inequality alpha1 >= 2 alpha2 is false (three disjoint directed triangles, ordered between components: alpha1=3, alpha2=3). Its constraints do not exclude (alpha1,alpha2)=(10,0), hence do not prove the 21 gap. Here we use directed cycles, not mere cycle supports, and a specific geometric cutoff: exclude a directed cycle of length 7.

## Theorem

For any tournament T containing no directed 7-cycle, let P_T(x) enumerate vertex-disjoint families of actual odd directed cycles, counting each cycle up to cyclic rotation. Then the set of possible P_T is the free commutative monoid on 25 polynomials in Z[x], with minimal vertex cost of each generator as follows:

- cost 3: 1+x
- cost 4: 1+2x
- cost 5: 1+cx for c in {4,5,6,7}
- cost 6: 1+cx for c in {8,9,11,12,16}; and 1+cx+px^2 for (c,p) in {(6,1),(9,1),(10,2),(11,1),(12,2),(12,1),(13,1),(14,2),(14,1),(14,4),(16,1),(16,2),(19,1),(20,1)}.

In particular, if a_n counts distinct packing polynomials realizable at order n in this class (not isomorphism types), then
sum_{n>=0} a_n z^n = 1/[(1-z)(1-z^3)(1-z^4)(1-z^5)^4(1-z^6)^19].
Thus a_n ~ n^25/[25! 3*4*5^4*6^19]. The minimal order is read from the named irreducible factors, not from evaluation at 2.

## Proof

Every strong tournament on >=3 vertices contains a directed triangle: otherwise the tournament is transitive. Given a cycle of length k smaller than its strong component, any outside vertex with mixed incoming/outgoing arcs along the cycle can be inserted between consecutive vertices, yielding a (k+1)-cycle. If no such vertex exists, the outside vertices split into A (dominated by every cycle vertex) and B (dominating every cycle vertex). Strong connectivity forces both sets nonempty and a directed edge a->b with a in A, b in B; otherwise no path exits C to B. Replace any vertex of the k-cycle by the consecutive pair a,b (from its predecessor to its successor). This yields a k+1 cycle. Induction gives cycles of every length 3..component order. Therefore no directed 7-cycle iff all strong components have size <=6.

The condensation is transitively ordered; each odd directed cycle lies inside a single component, so P is the product of component polynomials. For sizes 3..6 independent subsets have size at most two. The following exhaustive finite table gives all (c,p) for strong tournaments; masks index pairs (i,j), i<j, in lexicographic order, bit 1 meaning i->j. A zero p means no disjoint pair.

- 3: (1,0; count 2, mask 2)
- 4: (2,0; count 24, mask 4)
- 5: (4,0; count 240, mask 8); (5,0; count 120, mask 12); (6,0; count 120, mask 41); (7,0; count 64, mask 40)
- 6: (6,1; count 720, mask 83); (7,0; count 1440, mask 18); (8,0; count 720, mask 16); (9,0; count 1440, mask 20); (9,1; count 1440, mask 81); (10,2; count 720, mask 153); (11,0; count 1440, mask 24); (11,1; count 480, mask 80); (12,0; count 1440, mask 89); (12,2; count 720, mask 145); (12,1; count 2160, mask 154); (13,1; count 1440, mask 146); (14,2; count 2160, mask 144); (14,1; count 1440, mask 156); (14,4; count 240, mask 408); (16,0; count 480, mask 88); (16,1; count 1440, mask 148); (16,2; count 720, mask 280); (19,1; count 1440, mask 344); (20,1; count 240, mask 1332)

Two separate exact enumeration methods agree on all 33,864 labelled boards of orders 3..6 and 22,890 strong boards; the Hamilton DP gives H(T)=P_T(2) on every board, zero mismatches. For each quadratic with p>0, its discriminant c^2-4p is positive and not a square (direct finite check), so all these distinct primitive polynomials are irreducible over Q, as are the distinct linear polynomials. Consequently unique factorization forces a unique multiset of the 25 factors. The one repeated factor, 1+7x, has minimal order 5 rather than 6. Any combination is realized by the ordered sum of minimum-size witnesses; arbitrary singleton padding gives all orders >= the minimum. This proves the generating function. Partial fractions: the pole at z=1 has order 26; any other root of unity has pole order <26 (the factor (1-z) is absent), so its coefficient contribution is O(n^24), establishing the asymptotic.

## Scalar evaluation and the exact restricted spectrum

Grinberg–Stanley odd-cycle identity (the same as in S90ak) gives H=P(2). The resulting factor values are {3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,41,43,45}. Their multiplicative monoid is exactly the integers whose prime divisors belong to {3,5,11,13,17,19,23,29,31,37,41,43}. Every listed prime is itself a factor evaluation; every other evaluation factors over them. This shows, for example, that H=47 cannot be realized without a directed 7-cycle. This is a restricted spectrum, NOT a new absolute Chan–Pak gap, nor proof of the full conjecture.

The no-5-cycle analogue is the free monoid on (1+x),(1+2x) with costs 3,4 and spectrum 3^a5^b.

## Replay (Python 3, no dependencies)

```python
from itertools import combinations, permutations
from collections import Counter
from math import isqrt
hist = {}
checks = 0
for n in range(3,7):
    pairs = list(combinations(range(n),2))
    Q = 1<<n
    H = Counter()
    for mask in range(1<<len(pairs)):
        A = [[False]*n for _ in range(n)]
        for k,(i,j) in enumerate(pairs):
            A[i][j] = bool(mask>>k&1)
            A[j][i] = not A[i][j]
        cyc = {}
        for k in (3,5):
            for v in combinations(range(n),k):
                c = sum(all(A[w[i]][w[(i+1)%k]] for i in range(k))
                        for w in ((v[0],)+u for u in permutations(v[1:])))
                if c: cyc[sum(1<<i for i in v)] = c
        c = sum(cyc.values())
        p = sum(cyc[s]*cyc[t] for s,t in combinations(cyc,2) if not s&t)
        dp = [[0]*n for _ in range(Q)]
        for i in range(n): dp[1<<i][i] = 1
        for s in range(1,Q):
            for i in range(n):
                if dp[s][i]:
                    for j in range(n):
                        if not (s>>j&1) and A[i][j]:
                            dp[s|1<<j][j] += dp[s][i]
        assert sum(dp[-1]) == 1+2*c+4*p
        checks += 1
        def reach(reverse):
            S={0}
            for _ in range(n):
                S |= {j for i in S for j in range(n) if (A[j][i] if reverse else A[i][j])}
            return len(S)==n
        if reach(False) and reach(True):
            H[c,p]+=1
            if p:
                D=c*c-4*p
                assert D>0 and isqrt(D)**2!=D
    hist[n]=H
assert checks==33864
assert sum(sum(h.values()) for h in hist.values())==22890
assert [len(h) for h in hist.values()]==[1,1,4,20]
print(hist)
```

## Cross-lane interpretation

[Archive S90aj](https://github.com/eliottcassidy2000/math/commit/16c66594011ca06e4b59d3c11b9d93b116f8b1a7) identifies depth collisions in scalar evaluations; [rooted permanent lift](https://github.com/eliottcassidy2000/each-problem/commit/02a4c1d42b6769826c00c6a707e7ff51dc480181) isolates complement cycles; [bounded-SCC Hamilton kernel](https://github.com/eliottcassidy2000/math/commit/f32585feedba057dd61c32cd9781074454d72de0) is the motivation, not a realization conclusion. The cutoff at 7 acts as a true finite geometric separation of cycles: compare Ramanujan's fixed-gap aggregate of Wang's jet boxes, where marked physical indices similarly survive before taking a scalar statistic. The numeric 25 here counts generators, not an isomorphism with 2000/80. Next cutoff 9: determine whether new cubics factor into existing linear/quadratic generators and whether unique minimal costs survive.
