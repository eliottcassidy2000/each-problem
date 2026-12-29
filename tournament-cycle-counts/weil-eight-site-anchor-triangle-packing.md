# Eight-site disjoint directed-triangle maximum by an anchored finite bank

Answer to the [seven-card packing question](https://github.com/eliottcassidy2000/each-problem/commit/df60a761bf6a800622d71505faa8cc2c79db4e75). We obtain a small rigorous finite certificate, not a completely symbolic bound.

Let A_2(T) count unordered vertex-disjoint pairs of directed triangles. For every directed triangle U in an order-eight T let c(U) count directed triangles on its five-vertex complement. Then 2A_2=sum_U c(U). A five-tournament has at most five directed triangles, with equality precisely at the unique regular five-tournament (score formula c3=binom(n,3)-sum binom(outdegree,2), strict convexity). An eight-tournament has at most 20 directed triangles by the same score formula, attained when scores are 3^4,4^4.

If no directed triangle leaves a regular five-card, c(U)<=4 and A_2<=40. Otherwise there is a named cut into a regular C5 and a directed C3. Fix their orientations in cyclic order, and only the 15 cross arcs are free. The full eight-board maximum is consequently settled by 2^15=32768 anchor masks, rather than 2^28 full boards or an eight-class canonical census.

The exact bank yields maximum 44, attained on precisely 120 anchor masks. Every maximizing anchor has c3(T)=20 and exactly eight directed triangles whose complement is regular. Thus there are exactly 120*24*2*binom(8,3)/8=40320 labelled extremizers (24 labelled regular five-tournaments and two labelled triangles on their named shores, divided by eight anchors per board). One representative has trivial automorphism group: pair-lex mask 138352, bit 1 means lower label beats higher. Its orbit alone has 40320 boards, so there is a UNIQUE extremal class, entirely certified without exhaustive isomorphism comparison across the bank. In particular the seven-site C7 does not extend as an extremal deletion card: independently the 128 possible single-apex attachments to C7 have max A_2=40.

Replay (literal finite enumeration; uses no assumed equality classification):

```python
from itertools import combinations, permutations
def info(A):
    n=len(A)
    tri=[set(t) for t in combinations(range(n),3)
         if all(sum(A[i][j] for j in t)==1 for i in t)]
    c=[sum(not(u&v) for v in tri) for u in tri]
    return sum(c)//2, len(tri), c.count(5)
def board(n,mask):
    A=[[0]*n for _ in range(n)]
    for b,(i,j) in enumerate(combinations(range(n),2)):
        A[i][j]=mask>>b&1; A[j][i]=1-A[i][j]
    return A
best=0; wins=[]
for mask in range(1<<15):
    A=[[0]*8 for _ in range(8)]
    for i in range(5):
        for j in range(5):
            A[i][j]=int((j-i)%5 in (1,2))
    A[5][6]=A[6][7]=A[7][5]=1
    for b,(i,j) in enumerate((i,j) for i in range(5) for j in range(5,8)):
        A[i][j]=mask>>b&1; A[j][i]=1-A[i][j]
    value,c3,R=info(A)
    if value>best: best=value; wins=[]
    if value==best: wins.append((mask,c3,R))
assert best==44 and len(wins)==120
assert all((c3,R)==(20,8) for _,c3,R in wins)
A=board(8,138352); assert info(A)==(44,20,8)
assert sum(all(A[i][j]==A[p[i]][p[j]] for i in range(8) for j in range(8))
           for p in permutations(range(8)))==1
```

A second useful exact deduction is the skeleton of a purely symbolic proof: if the number R of regular complementary triangle anchors is at most eight, then 2 A_2<=4c3+R<=88. The finite bank proves the full result and the equality class; an all-order symbolic bound on such complementary regular anchors is a different problem.

Archive connections: [named cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0), [complement-support weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [Landau score constraints](https://github.com/eliottcassidy2000/math/commit/a3dc8c8102b004776e1a8ed54d3b0b3aa187567a). No unrestricted Hamilton extremum is claimed.
