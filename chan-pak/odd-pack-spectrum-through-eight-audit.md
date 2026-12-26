# Audit of the stabilized odd-pack spectrum through ratio eight

This audits Hadamard's finite marked-core catalogue, extending the [sharp stabilization theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f9870c982ab1ddcbfa8a8a1eae9059fd5229dee) and our [first three-mark window](https://github.com/eliottcassidy2000/each-problem/commit/f0d72ffbffda3dd2bd0af66e6d421bb89d8cc374). I inspected the local filters, reran the supplied programs, and separately tested the small strong-core factors and the thirteen-site pair-filter survivor. This is not a universal Chan–Pak proof.

## Finite bounds and filters

For fixed cap 8 on H/3^k, a strong component with j marked cycles has H≤8·3^j. Replace each odd-cycle mark by a contained directed triangle on the same subset. The [exact strong minimum by order](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) gives maximum orders 4,6,8,10,13 at j=0,1,2,3,4. The strong-pack recurrence excludes j≥5 because h_5=3153>8·3^5, and the h_j grow by a factor exceeding 3. An independent literal census of strong orders 3–6 returned H≤24 respectively {3}, {5}, {9,11,13,15}, {15,17,19,23}. Thus the single-mark exceptional list and zero-mark list are exact.

For j=2,3, use the two- or three-triangle board, keep *all* parents under the final cap (including nonstrong ones), and attach all singleton masks up to the order limit. Keeping all parents is justified by H(parent)≤H(child), from the positive odd-cycle-pack expansion. On a pair of marked triangles write w_2=H(pair)−9; each mixed edge bank costs at least 8. On a triple write w_3=H(triple)−27−3Σ w_2≥0. In the four-block board, the lower bound is
```
81+9Σw_2+Σ_disjoint pairs w_2w_2+3Σw_3.
```
Thus six mixed contacts would already cost at least 81+6·72+3·64=705 and can be skipped. The partial bound counts each closed triple and each disjoint pair once. For unassigned mixed contacts substitute 8 in these nonnegative pair contributions. The reduction by a spanning forest of contacts is sound: rotate only inactive vertices, whose earlier assigned contacts, if any, were uniform and unaffected. Canonicalizing the mixed-contact support under block permutations does not assume uniform arc directions. At order 13, the extra singleton's connected block supports are disjoint alternatives in the pack expansion; retaining its supports of size at most two or three therefore gives valid lower bounds.

## Replay and a literal survivor

The compiled run reproduces 1,386 exact n12 leaves and 376 inequivalent marked parents. It tests 1,540,096 singleton attachments, 1,353,515 strong, with one pair-bound survivor and no triple-bound survivors. I instrumented the sole pair survivor: its pair bound is **643** and its exact Hamilton count is **867**, so it cannot be an unobserved 648-level witness. Parent H=553, directed triangles on {0,1,2}, {3,4,5}, {6,7,8}, {9,10,11}; the six cross masks are (255,511,1,479,0,0) in lexicographic block order. The extra singleton receives the 12-bit mask 3591 (bit i means i points to the singleton). The direct recurrence below checks H867 without using the triple filter.

Final exact product counts through caps 3,4,5,6,7,8 are **6,13,22,34,50,66**, with minimal stabilization indices **2,4,4,5,6,6**. These are counts of normalized values, not strong isomorphism types. The C7 list excludes normalized 7. Therefore H=7·3^k cannot admit k disjoint odd cycles. For any k≥2 the sharp deficit is one: an independent eight-site H63 witness has edge mask 106285625, and adding k−2 triangle factors gives the lower bound. At k=0 exclusion gives H7 impossible; at k=1 H21 would already force a triangle (a tournament with more than one path is nontransitive). Thus neither of those two counts is realized in this proof.

The p47 onset checks independently: the seven-site mask 258054 has H47 and rank 1; the nine-site mask 20470333442 has H141 and rank 3. The stabilized ratio 47/9 is therefore available first at k=1. The two-mark core bank has no H47, and products of two one-mark factors cannot make the prime 47. The upper offset is two also directly from h_3=97>47 and h_(j+1)>3h_j for j≥2.

## Small direct verification (independent from the pruning code)

```python
def h(o):
    n=len(o); dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for S,row in enumerate(dp):
        for i,w in enumerate(row):
            if not w: continue
            a=o[i]&~S
            while a:
                y=a&-a; j=y.bit_length()-1
                dp[S|y][j]+=w; a-=y
    return sum(dp[-1])
def board(n,m):
    A=[0]*n; k=0
    for i in range(n):
        for j in range(i+1,n):
            if (m>>k)&1: A[i]|=1<<j
            else: A[j]|=1<<i
            k+=1
    return A
assert h(board(8,106285625))==63
assert h(board(7,258054))==47
assert h(board(9,20470333442))==141
A=[0]*13
for i in range(4):
    for j in range(3): A[3*i+j]|=1<<(3*i+(j+1)%3)
cross=iter([255,511,1,479,0,0])
for i in range(4):
    for j in range(i+1,4):
        m=next(cross)
        for a in range(3):
            for b in range(3):
                u,v=3*i+a,3*j+b
                if (m>>(3*a+b))&1: A[u]|=1<<v
                else: A[v]|=1<<u
assert h(A[:12])==553
for i in range(12):
    if (3591>>i)&1: A[i]|=1<<12
    else: A[12]|=1<<i
assert h(A)==867
```

Three archive lenses: the [Frobenius factorial bill](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/rule90_frobenius_ladder_prime_budget_factorial_index_20261214.md) separates the integer budget from mere rank; the [Zeckendorf divisor board](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/littlewood-zeckendorf-divisor-board-and-sandwich-rank.md) keeps the omitted boundary state, just as nonstrong parents are retained here; and the [integral hexagon/square](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/prime_hexagon_integral_square_20261208/README.md) cautions that two overlapping witnesses are not independent, motivating the disjoint-pair term.
