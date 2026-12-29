# Vertical half-region mirror: exact geometric fixed count and a literal quotient obstruction
Archive: opus 2026-07-01 S21, https://github.com/eliottcassidy2000/math/commit/f0e80b4ac42f71af7b7bff0ca01db32bdc3fb1e4 .

Use half coordinates (x,y) with 1<=y, y+2<=x<=n+1-y. Each row has length n-2y, giving D=floor((n-1)^2/4). Its geometric involution V(x,y)=(n+3-x,y) preserves the row. For n even there are NO fixed cells, for n odd exactly (n-1)/2. Thus the number of half-tilings fixed by V is 2^((D+f_V)/2), and the number of V/complement-compatible fixed lines is zero at odd n (fixed cells prohibit opposite bits) and 2^(D/2-1) at even n. More precisely lines {t,bar t} fixed by V comprise both Vt=t (2^((D+f_V)/2-1) lines) and Vt=bar t (the previous count). This is a second type of fold at the raw chart level only.

At n=5 order the half coordinates (3,1),(4,1),(5,1),(4,2), low bit first. Unfold by the anti-diagonal mirror, orient consecutive arcs forward and each remaining arc from n-x to n-y iff bit=0. Half masks 1 and 10 give isomorphic tournaments, with the explicit map [3,0,2,4,1] from the first labelled board to the second. V sends them to masks 4 and 10. These are nonisomorphic: their canonical upper-triangular bit integers in lexicographic i<j order (first bit most significant) are 64 and 66, respectively, minimized over all 120 permutations. All three have H=9 and equal score multiset, so even the score and Hamilton count cannot repair the lost name.

Reproduction:
```python
from itertools import permutations
n=5
pts=[(3,1),(4,1),(5,1),(4,2)]
def board(z):
    A=[[0]*n for _ in range(n)]
    for i in range(n-1): A[i][i+1]=1
    for y in range(1,n-1):
        for x in range(y+2,n+1):
            u,v=(x,y) if x+y<=n+1 else (n+1-y,n+1-x)
            b=(z>>pts.index((u,v)))&1
            A[n-x][n-y]=1-b
            A[n-y][n-x]=b
    return A
def canon(A):
    return min(int(''.join(str(A[p[i]][p[j]]) for i in range(n) for j in range(i+1,n)),2) for p in permutations(range(n)))
assert [canon(board(z)) for z in (1,10,4)]==[66,66,64]
p=[3,0,2,4,1]
assert all(board(1)[i][j]==board(10)[p[i]][p[j]] for i in range(n) for j in range(n))
```
The literal half-coordinate permutation is applied BEFORE unfolding, avoiding conflation with a reflection of the entire staircase. This geometric mirror does not descend to the isomorphism quotient.
