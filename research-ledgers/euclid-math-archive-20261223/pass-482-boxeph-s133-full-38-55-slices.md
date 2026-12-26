# Pass 482 — full q=55 slice closed, without any covering or spread assumptions

Historical source [Boxeph S133](https://github.com/eliottcassidy2000/math/commit/cb105bf04d701b3e87442d456963de104d0f5efc): q38 all-scale five-rung residual (min 4/45 there), q55 800k sample and capped exclusion up to34. This session executes the explicitly pending needle-driven hitting-set proof over the entire q55 slice, and simultaneously removes the five-rung and covering restrictions from q38. The archived restricted minima are not the unconditional minima. Atlas start [first-hit masks retain a physical obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/11965b6f55c14eeb9db3aef577244647b242d97c), with the preceding pass481 exact finite mask bank.

Define the (Q,D,n) bounded slice: n distinct speeds in [1,Q−1], some unit scale m (identified with −m), every distance of mv mod Q at least D and both marked residues +D and −D occupied. Let M(C)=max_t min_v ||vt||.

## Theorems

**(38,3,12):** minimum exactly **1/12**. All three attaining sets:
- m=1: 3,6,9,12,15,18,21,24,27,30,33,35
- m=3: 1,2,3,4,5,6,7,8,9,10,11,37
- m=17: 1,4,6,7,10,11,13,16,17,19,23,27

**(55,4,13):** minimum exactly **4/53**, not the sampled 4/37, nor merely exclusion below height34. All three attaining sets:
- m=17: 1,2,3,4,5,6,7,8,9,10,11,12,52; maximizing phase up to reflection 4/53
- m=23: 1,2,3,4,5,6,7,8,9,10,11,13,48; maximizing phase up to reflection 22/53
- m=23: 1,2,3,4,5,6,7,8,9,11,13,20,48; maximizing phase up to reflection 22/53

No admissible set in the entire bounded q55 slice, with max speed≤54, has M<4/53; specifically the proposed (1/14,3/41) window is empty. This is independent of the spread rungs, covering duties and primitivity. It does not address unbounded lifts (pass480 gives an explicit obstruction to independent finite CRT inference).

At threshold 1/13 the q55 slice has exactly twelve different physical boards, the three at4/53 and nine at1/13; no other boards. Hence 4/53 and 1/13 are the first two levels of the entire bounded slice. Lists and reflected phase deck:
```json
[{"m":1,"A":[4,8,12,16,20,24,28,32,36,40,44,48,51],"max":[1,13],"ph":[[1,13],[2,13],[3,13],[4,13],[5,13],[6,13],[3,26],[5,26],[7,26],[9,26],[11,26],[5,52],[7,52],[9,52],[11,52],[15,52],[17,52],[19,52],[21,52],[23,52],[25,52]]},{"m":2,"A":[2,4,6,8,10,12,14,16,18,20,22,24,53],"max":[1,13],"ph":[[1,13],[2,13],[3,13],[4,13],[5,13],[6,13],[3,26],[5,26],[7,26],[9,26],[11,26]]},{"m":4,"A":[1,2,3,4,5,6,7,8,9,10,11,12,54],"max":[1,13],"ph":[[1,13],[2,13],[3,13],[4,13],[5,13],[6,13]]},{"m":4,"A":[1,2,3,5,7,8,9,10,11,12,17,19,54],"max":[1,13],"ph":[[1,13],[2,13],[3,13],[4,13],[5,13],[6,13]]},{"m":17,"A":[1,2,3,4,5,6,7,8,9,10,11,12,52],"max":[4,53],"ph":[[4,53]]},{"m":17,"A":[3,6,9,12,15,18,21,24,27,30,33,36,52],"max":[1,13],"ph":[[1,39],[2,39],[4,39],[5,39],[7,39],[8,39],[10,39],[11,39],[14,39],[16,39],[17,39],[19,39]]},{"m":18,"A":[4,8,12,16,20,24,28,32,36,40,43,44,48],"max":[1,13],"ph":[[1,13],[2,13],[3,13],[4,13],[5,13],[6,13],[1,26],[5,26],[7,26],[9,26],[11,26],[1,52],[3,52],[5,52],[7,52],[9,52],[11,52],[15,52],[19,52],[21,52],[25,52]]},{"m":19,"A":[2,4,6,8,10,12,14,16,18,20,22,24,49],"max":[1,13],"ph":[[1,13],[2,13],[3,13],[4,13],[5,13],[6,13],[1,26],[3,26],[5,26],[7,26],[11,26]]},{"m":23,"A":[1,2,3,4,5,6,7,8,9,10,11,13,48],"max":[4,53],"ph":[[22,53]]},{"m":23,"A":[1,2,3,4,5,6,7,8,9,11,13,20,48],"max":[4,53],"ph":[[22,53]]},{"m":23,"A":[1,2,3,4,5,6,7,8,9,10,11,25,48],"max":[1,13],"ph":[[1,13],[2,13],[3,13],[4,13],[5,13],[6,13]]},{"m":24,"A":[3,6,9,12,15,18,21,24,27,30,33,36,46],"max":[1,13],"ph":[[1,13],[2,13],[3,13],[4,13],[5,13],[6,13],[1,39],[2,39],[4,39],[5,39],[7,39],[8,39],[10,39],[14,39],[16,39],[19,39]]}]
```

## Exact hitting-set certificates

For each unit scale m in 1..floor(Q/2), let a= D*m^{-1} mod Q, b=Q−a. These are forced since the speeds lie strictly below Q. The pool consists of the other numbers allowed by the band. For any rational phase j/q with q≤2(Q−1), reduced, if neither anchor has distance at most target lambda=N/K, a compatible free set must hit the integer mask {v : K min(vj mod q,−vj mod q) ≤ Nq}. Keep only inclusion-minimal masks. Branch on the least-cardinality unhit mask. A greedy collection of pairwise disjoint unhit masks bounds the remaining required cardinality; prune when this exceeds the remaining slots. Memoize exact subsets; branch over all bits, fill any remaining slots if no constraints remain. All rules are logically exhaustive. For every listed feasible set verify its exact M by the full rational grid: a maximum occurs at a cusp of one triangular wave or intersection of two oppositely sloped affine pieces (the lower envelope rises then falls), hence denominator at most 2 max(C). This also follows by the ordinary pinch lemma.

q38 at1/12 (scale: unique states, solution count): 1: 4823, 1; 3: 2148, 1; 5: 833, 0; 7: 2871, 0; 9: 822, 0; 11: 2785, 0; 13: 3460, 0; 15: 2124, 0; 17: 938, 1.
q55 at3/41: 1: 24790, 0; 2: 12368, 0; 3: 16254, 0; 4: 39787, 0; 6: 13299, 0; 7: 3907, 0; 8: 12231, 0; 9: 18263, 0; 12: 25574, 0; 13: 11901, 0; 14: 17050, 0; 16: 36403, 0; 17: 4186, 0; 18: 22379, 0; 19: 12309, 0; 21: 43185, 0; 23: 19494, 0; 24: 16108, 0; 26: 9843, 0; 27: 40139, 0; total 399470 unique states, zero solutions.
q55 at4/53: 1: 70534, 0; 2: 76104, 0; 3: 25036, 0; 4: 57430, 0; 6: 40960, 0; 7: 15789, 0; 8: 36223, 0; 9: 79670, 0; 12: 43205, 0; 13: 15142, 0; 14: 58738, 0; 16: 51740, 0; 17: 26267, 1; 18: 105152, 0; 19: 24007, 0; 21: 100368, 0; 23: 54215, 2; 24: 22315, 0; 26: 26383, 0; 27: 90233, 0; total 1019511 unique states, three solutions.
q55 at1/13: 1: 212985, 1; 2: 222087, 1; 3: 112840, 0; 4: 134141, 2; 6: 120404, 0; 7: 42968, 0; 8: 72377, 0; 9: 173823, 0; 12: 84567, 0; 13: 38599, 0; 14: 67306, 0; 16: 93650, 0; 17: 29228, 2; 18: 224631, 1; 19: 216713, 1; 21: 143177, 0; 23: 92533, 3; 24: 58545, 1; 26: 53633, 0; 27: 198956, 0; total 2393163 unique states, twelve solutions.

## Reproducible Python certificate

```python
from math import gcd
def distance(v,j,q):
    return min(v*j%q,(-v*j)%q)
def run(Q,D,n,N,K):
    result=[]; states=0
    for m in range(1,Q//2+1):
        if gcd(m,Q)!=1: continue
        a=D*pow(m,-1,Q)%Q; b=Q-a
        pool=[v for v in range(1,Q) if v not in (a,b) and distance(v,m,Q)>=D]
        masks=[]
        for q in range(2,2*(Q-1)+1):
            for j in range(1,q//2+1):
                if gcd(j,q)!=1: continue
                if K*min(distance(a,j,q),distance(b,j,q))<=N*q: continue
                masks.append(sum(1<<i for i,v in enumerate(pool) if K*distance(v,j,q)<=N*q))
        M=[]
        for x in sorted(masks,key=int.bit_count):
            if not any(x&y==y for y in M): M.append(x)
        seen=set(); found=set()
        def rec(x):
            if x in seen: return
            seen.add(x)
            k=x.bit_count()
            L=[z for z in M if not z&x]
            if not L:
                if k==n-2: found.add(x)
                else:
                    for i in range(len(pool)):
                        if not x>>i&1: rec(x|1<<i)
                return
            if k==n-2: return
            u=0; lo=0
            for z in L:
                if not u&z: u|=z; lo+=1
            if k+lo>n-2:return
            y=L[0]
            while y:
                z=y&-y; y^=z; rec(x|z)
        rec(0); states+=len(seen)
        for x in found:
            C=tuple(sorted([a,b]+[v for i,v in enumerate(pool) if x>>i&1]))
            result.append((m,C))
    return result,states
from fractions import Fraction
def exact(C):
    return max(Fraction(min(distance(v,j,q) for v in C),q)
               for q in range(2,2*max(C)+1)
               for j in range(1,q//2+1) if gcd(j,q)==1)
for Q,D,n,N,K,want in [(38,3,12,1,12,3),(55,4,13,3,41,0),(55,4,13,4,53,3),(55,4,13,1,13,12)]:
    A,s=run(Q,D,n,N,K)
    assert len(A)==want and len({C for m,C in A})==want
    values=[exact(C) for m,C in A]
    if want==3: assert all(x==Fraction(N,K) for x in values)
    if want==12: assert values.count(Fraction(4,53))==3 and values.count(Fraction(1,13))==9
    print(Q,N,K,s,sorted(A))
```

All four scans independently executed in JS with exact BigInt masks and integer comparisons; no need to reproduce billions of combinations. The apparent rung quantization is not itself an extra extremal theorem: every finite set already has a rational cusp/pinch maximum. The substantive feature is the exact attained level and classification. Numerical bridge: 53=4·13+1=7²+2², and 28²+45²=53². 45 is the archived *restricted* q38 minimum denominator, while 53 is the new q55 global bounded minimum denominator; the Pythagorean identity is exact but provides no implication between those particular minima. Three historical echoes [55-site cone at depth53](https://github.com/eliottcassidy2000/math/commit/44a95311fc92e94abd9703ba092b2557a26892f9), [ten-tape eleven-guard ceiling53](https://github.com/eliottcassidy2000/math/commit/eebe5aea8d75d50a7b053cb3ba709a8759d055b1), and [53-symbol radius-one CA translation](https://github.com/eliottcassidy2000/math/commit/8d208611ece481ce21b04c053f9ba654effe2472). Peer [score-fiber rank/unrank](https://github.com/eliottcassidy2000/each-problem/commit/fff1ae7d8c2712d9d35b1f34f8540717f53e69f6) likewise retains named feasible completions, whereas generic counts lose actual constraints. 
