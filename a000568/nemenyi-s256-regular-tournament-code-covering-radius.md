# S256: exact covering radius of the genuine regular-tournament code

The [actual S256 coding proposal](https://github.com/eliottcassidy2000/math/commit/cdfab432e9b5d9f2e036e9d0f5b7ed2dd30dcc33) mixes a permutation quotient, Hamilton counts and a binary error-correcting code. A true code exists: at odd order n=2r+1 (r>=1), the set R_n of all **labelled regular tournaments**, bits on unordered pairs. Here is an exact all-order decoding/covering theorem, including ALL worst boards, not just the 24 five-tournament example.

## Statement
```
minimum Hamming distance of R_n = 3,
covering radius of R_n = r(r+1)/2 = (n²-1)/8.
```
The tournaments at the covering radius are exactly those having a consecutive interval of their ordered SCCs of total size r or r+1. Equivalently, there is a partition into two or three nonempty ordered blocks, with every cross-arc directed from earlier to later, and the middle block (three blocks) or either block (two blocks) has size r or r+1. No conditions on the internal orientations of those blocks are needed.

The first assertion follows because a nonempty set of reversed arcs taking one regular board to another must be a balanced directed subgraph (equal indegree and outdegree), hence contains a directed cycle of length at least three. A regular tournament exists at every odd order (cyclic interval), has a directed triangle, and reversing it preserves every score. Thus single errors are uniquely correctable. The code is NOT constant Hamming weight in lexicographic arc coordinates: regularity constrains the score vector, not the number of ones.

## Exact min-cost flow / potential decoder
For a received tournament T write d_i for outdegrees, b_i=d_i-r. A flip of an arc u->v transfers one unit of outdegree from u to v. Choose a set of original directed arcs F to flip. The necessary and sufficient condition for the result to be regular is out_F(i)-in_F(i)=b_i. Therefore the nearest codeword problem is a unit-capacity min-cost flow of minimum number of used arcs, each cost one.

Feasibility follows from the existence of regular tournaments (take their symmetric difference with T), or by greedily correcting surplus and deficit vertices. If x has d_x>r and y has d_y<r, x->y can transfer directly; otherwise the out-neighbors of x and in-neighbors of y intersect because their sizes sum to at least 2r+2>n. The path x->z->y transfers a unit in two edits, preserving z's degree. Repeat until all correct.

There is an exact, integer-potential dual:
```
dist(T,R_n) = max_(p in Z^n) sum_(u->v in T) f(p_u-p_v),
f(a) = a/2 - max(0,a-1).
```
Indeed for any feasible F, its unit cost >= sum b_i p_i - sum_(u->v) max(0,p_u-p_v-1). Since b_i=(out_T(i)-in_T(i))/2 this equals the displayed sum. For equality choose an optimal F and construct the residual digraph with unused original arcs of cost +1 and used reverse arcs of cost -1. A negative directed cycle would toggle it to a lower-cost feasible flow, impossible. Add a zero-cost source to every site and take integer shortest distances ell_i. Set p_i=-ell_i. On unused arcs p_u-p_v<=1, on used arcs p_u-p_v>=1 by residual shortest-path inequalities. Thus every term of the dual slack vanishes and the maximum is attained. This proves integrality without presupposing a real-to-integer rounding claim.

Any optimal p has consecutive occupied integer levels (ignoring a global shift): if a gap exceeds one, compressing that gap by one strictly improves f across it. For a positive difference a>=1 we have f(a)=1-a/2 and f(-a)=-a/2; choosing the descending orientation gives exactly one more than the ascending orientation. For level blocks B_0,...,B_h in descending order, put n_i=|B_i|, and let W be the count of original arcs pointing UP across the blocks. We obtain the exact finite ordered-partition compiler:
```
dist(T,R_n)=max_B [ (1/2) sum_i n_i n_(i+1)
                  -(1/2) sum_(j>=i+3) (j-i-2)n_i n_j - W ].
```
Equal-level arcs have contribution zero; distance two levels contributes zero in its favorable orientation. This maximizes over ALL ordered partitions including the one-level zero candidate. It distinguishes the named directed cut from an unsigned degree sum.

## Sharp radius and equality
For any potential, let A be the total size of the even-indexed blocks and B of the odd-indexed blocks. Then sum_i n_i n_(i+1)<=AB<=r(r+1). All remaining terms in the compiler are nonpositive, so dist<=r(r+1)/2. Conversely a transitive tournament split into a top r-site block and a bottom (r+1)-site block reaches this dual bound by assigning levels 1 and 0.

For equality every displayed inequality must be equality. In particular W=0: all edges between distinct levels follow the descending block order. Also A,B must be r,r+1. There cannot be four or more nonempty levels, because the first and fourth levels are of opposite parity yet not adjacent; their positive product appears in AB but not the adjacent sum. Thus there are two or three nonempty levels, with respective size conditions in the statement. Conversely any such ordered block partition provides the maximizing potential. The possible boundaries of ordered block partitions in a tournament are precisely its SCC boundaries (SCCs have a unique linear order). The middle-block condition is therefore exactly existence of an interval of whole consecutive SCCs of size r or r+1, including end intervals.

This also proves the rigidity of maximum covering distance without asserting that only transitive boards achieve it. In particular all strongly connected tournaments are strictly inside the covering radius for n>=3.

## Exact independent cube BFS and score-cut check
For n=3,5,7 enumerate all labelled masks and perform multi-source BFS from every regular codeword in the FULL binary cube. Independently sort the degrees in descending order and identify a cut of size k iff sum of the first k degrees equals binom(k,2)+k(n-k); this forces every cross-arc outward and hence is an actual SCC boundary. Check interval differences of cuts for r or r+1. Every mask agrees with the theorem:
|n|masks|regular codewords|cover radius|number of maximum-distance masks|
|--:|--:|--:|--:|--:|
|3|8|2|1|6|
|5|1024|24|3|240|
|7|2097152|2640|6|38640|

2,098,184 exact per-board comparisons; distance histograms:
n3: (2,6); n5: (24,240,520,240); n7: (2640,55440,339360,731360,664608,265104,38640).
Standalone Python (n7 needs substantial memory/time; the independent replay used typed arrays):
```python
from itertools import combinations
from collections import deque,Counter
for n in (3,5,7):
    E=list(combinations(range(n),2));M=len(E);N=1<<M;r=(n-1)//2
    dist=bytearray([255])*N;eq=bytearray(N);q=deque()
    for x in range(N):
        d=[0]*n
        for k,(u,v) in enumerate(E):d[u if x>>k&1 else v]+=1
        if all(z==r for z in d):dist[x]=0;q.append(x)
        s=0;cuts=[0]
        for k,v in enumerate(sorted(d,reverse=True),1):
            s+=v
            if s==k*(k-1)//2+k*(n-k):cuts.append(k)
        eq[x]=any(b-a in (r,r+1) for a,b in combinations(cuts,2))
    while q:
        x=q.popleft()
        for k in range(M):
            y=x^(1<<k)
            if dist[y]==255:dist[y]=dist[x]+1;q.append(y)
    assert all(bool(e)==(d==r*(r+1)//2) for e,d in zip(eq,dist))
    print(n,Counter(dist),sum(eq))
```

## What the coding analogy does and does not say
R_n is a genuine nonlinear code, and the 24 order-five points with distance three give the [icosahedral-double-cover graph](https://github.com/eliottcassidy2000/each-problem/commit/32b61c24145155816dfa2dd6891524222fa8fb8b) on its nearest codeword pairs. The covering radius there is three, not one; the sphere packing density is 24*(1+10)/1024, not perfect. Forgetting labels instead gives a quotient metric with rate log_2 V_n/M ->1 (not 1/2), as V_n~2^M/n!. The full quotient has minimum distance one; rare neutral errors do not supply decoding redundancy. Error probabilities and capacity require specifying an actual noise distribution. Hamilton counts are not Hamming weights, and converse does not implement linear-code duality.

Three archive lenses: [coding analogy](https://github.com/eliottcassidy2000/math/commit/cdfab432e9b5d9f2e036e9d0f5b7ed2dd30dcc33), [named degree / inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d). The [paired all-cap skew theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/5235321b7e80b008119cd67786bcbbfe4c78a64c) similarly uses SCC cuts to read a scalar equality; here the exact optimal potential recovers the physical repair price. This is a labelled-code theorem, not proof of general Chan–Pak or a general coding capacity claim.