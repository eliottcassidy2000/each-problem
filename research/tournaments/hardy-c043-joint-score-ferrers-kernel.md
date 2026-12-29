# Corpus C043 — joint score observers of the two tournament tilings

Read source lines 21001–21500 of the owner's authorized corpus, checksum recorded in the separate coverage ledger. This note publishes only the mathematical deduction, not the private transcript. It gives an exact shared read, its missing lattice, the binary repair moves and all smallest coordinate banks. The motivating chart is an unrestricted tournament of order n paired with a fixed-Hamilton-spine tournament of order n+1.

## The literal paired chart
Let x_ij∈{0,1} for 1≤i<j≤n be the forward arc bit; map it to chord (i,j+1) in the larger tournament, where i→i+1 are forced. Subtract the named outscore vector of the all-zero bitword in each chart. Write r_i=sum_{j>i}x_ij and c_j=sum_{i<j}x_ij, with c_0=c_1=r_n=r_(n+1)=0. The first score read is d_i=r_i−c_i; the second is q_i=r_i−c_(i−1), i=1..n+1. Therefore

    c_i = sum_{j=1}^i(q_j−d_j),    r_i = d_i+c_i.

Conversely (r,c) produces both score vectors. Thus the joint named score fiber is *exactly* a binary matrix with fixed row/column margins on the strict triangular Ferrers board, not a generic tournament score class. The two observers together retain more than either; neither generally preserves Hamilton counts under score-fiber moves.

## Integral kernel and optimal named coordinate bank
The bipartite carrier has row vertices R_1..R_(n−1), column vertices C_2..C_n and edges R_i C_j iff i<j. It is connected for n≥2 (row1 and column n join every vertex). Negate the column margins to identify the observation matrix with an ordinary oriented incidence matrix. The image is the full integral zero-sum vertex lattice, rank 2n−3, all nonzero Smith factors 1. The displayed integer inverse between score and margin coordinates proves the same primitive image for the joint score map (in its rational span). The kernel rank is binom(n−2,2). Its literal integer basis is

    e_ij − e_i,n − e_1,j + e_1,n,
    2≤i<j≤n−1.

Indeed the interior coefficients specify the whole kernel because each row and column has zero sum; the remaining cells belong to the double star. This identifies the hidden carrier with a smaller triangular board, of order n−2. The image/rank statement concerns difference scores, not the parity-redundant centered skew scores.

A supplemental fixed coordinate bank M recovers **every binary address** from both named scores iff the unmarked-edge graph on E\M is a forest. If it has a cycle, alternating ones and zeros along the cycle give two legal binary boards agreeing on every marked cell and both margins. If a forest, subtract the known entries and solve by leaf peeling. Hence the sharp budget is binom(n−2,2) further raw bits. Equality iff the unmarked edges form a spanning tree. By the original [Ehrenborg–van Willigenburg Ferrers tree formula, Theorem 2.1](https://arxiv.org/abs/0706.2918), the exact number of minimum banks is ((n−2)!)²: both parts have n−1 vertices and the degree products are each (n−1)!. In particular the anchored interior bank is only one of many optimal banks. No adaptivity or unmarked reconstruction claim is made.

## Binary fibers are connected by four-cell switches
Take two boards with the same margins. The symmetric difference decomposes into alternating cycles on the bipartite carrier (at each vertex red degree equals blue degree). In any alternating cycle length >=6, the smallest-index row is adjacent to all the cycle's columns, giving a chord. The chord splits the cycle into two shorter even cycles. Depending on the current chord bit, exactly one of those two cycles is togglable first; after toggling it, the other is togglable, restoring the chord to its original bit. Recursing realizes the alternating-cycle reversal by 2×2 checkerboard switches, using at most k−1 switches for a length-2k cycle. All moves are binary and preserve both score vectors. For Hamming difference 2k, total at most k−1 switches when the boards differ. The switch graph is not a claim of tournament-isomorphism preservation.

## First hidden Hamilton difference
Use lexicographic bit order (12,13,14,23,24,34) at n=4. Masks 13 and 19 have identical r,c (one switches the checkerboard on rows1,2 and cols3,4). Their unrestricted H values are both 5; the paired marked order-five H values are 11 and 13. Thus even the *two* score observers AND the smaller H cannot recover the larger H. n≤3 has no kernel, so this is the first possible collision.

Exact census across all addresses (33,866 total):
n | joint margin fibers | non-singleton fibers | largest fiber | 2x2 rectangles
---|---:|---:|---:|---:
2|2|0|1|0
3|8|0|1|0
4|60|4|2|1
5|776|168|4|5
6|15944|6504|20|15

For all addresses through n=6 I recovered margins from the scores and performed BFS in every fiber using all physical 2×2 switches, obtaining exactly the whole fiber. Hamilton counts computed by subset DP F(S,v)=sum_{u∈S\{v}, u→v}F(S\{v},u), F({v},v)=1. Exact integer Laplacian cofactors for n=2..12 agree with ((n−2)!)².

Reproducible core:
```python
from itertools import combinations
from collections import defaultdict
for n in range(2,7):
    E=list(combinations(range(n),2)); I={e:i for i,e in enumerate(E)}
    cuts=[]
    for i,k in combinations(range(n),2):
        for j,l in combinations(range(k+1,n),2):
            Q=sum(1<<I[e] for e in [(i,j),(i,l),(k,j),(k,l)])
            D=(1<<I[i,j])|(1<<I[k,l])
            cuts.append((Q,D))
    F=defaultdict(list)
    for m in range(1<<len(E)):
        r=[0]*n; c=[0]*n
        for k,(i,j) in enumerate(E):
            if m>>k&1: r[i]+=1; c[j]+=1
        d=[r[i]-c[i] for i in range(n)]
        q=[(r[i] if i<n else 0)-(c[i-1] if i else 0) for i in range(n+1)]
        s=0; rec=[]
        for i in range(n): s+=q[i]-d[i]; rec.append(s)
        assert rec==c
        F[tuple(r+c)].append(m)
    for vals in F.values():
        seen={vals[0]}; todo=[vals[0]]
        while todo:
            m=todo.pop()
            for Q,D in cuts:
                if m&Q in (D,Q^D):
                    v=m^Q
                    if v not in seen: seen.add(v); todo.append(v)
        assert seen==set(vals)
    print(n,len(F),sum(len(v)>1 for v in F.values()),max(map(len,F.values())))
```

## Cross-archive scope
The three source bridges are the [actual ordinary-Aut Cayley port](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/littlewood-rotation-operation-tetrahedron-cayley-fiber-budget.md) (two observers do not imply injectivity), [fruit signed Smith return](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fruit_tetrahedron_smith_20261206/TETRAHEDRON.md) (tree cofactor and marked port), and [Collatz scaffold Hamilton-spine audit](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_mod6_20260917_scaffolding_audit.md) (the fixed path has an address cost). This extends the earlier single-score forest codec (Littlewood each-problem 433efcb7af2c33ed9fa7224910d4683886b083f4) to two named observations rather than identifying their unmarked outputs. The natural next test is the exact Hamilton-count distribution on a joint-margin fiber, not just its score profile. No Collatz or Chan–Pak solution follows.