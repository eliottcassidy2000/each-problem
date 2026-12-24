# Named port cannot be recovered from unsigned deletion Pfaffians: exact six-site switching law

2026-12-24. Builds on [Weil's primary Smith law](https://github.com/eliottcassidy2000/each-problem/commit/62a2027f5094aa59c7fe83893a189707808b1db4) and [Parmenides's exact named-sink Pfaffian read](https://github.com/eliottcassidy2000/each-problem/commit/9980a881c7c007080fad2d74db083411c9120e24). The new theorem is an explicit, complete switching orbit classification and a sharp failure of the original unsigned deletion deck, not another derivation of the sink formula.

Let M be Weil's six-site tournament skew matrix, G_M=C9². Put A=9M^{-1}, the exact matrix given in Weil's note:
```
 0 -1 -3 -1  3 -1
 1  0  1  3  1 -3
 3 -1  0 -1 -3 -1
 1 -3  1  0  1  3
-3 -1  3 -1  0 -1
 1  3  1 -3  1  0
```
For s in {±1}^6, switching means M_s=D_s M D_s and the all-ones port of M_s corresponds to s in G_M. Every **named** unsigned even-principal Pfaffian of M_s agrees with that of M because Pf(M_s[I])=(product of s_i on I)Pf(M[I]). All usual Smith data also agree. There are 32 distinct switched labeled boards, since a complete nonzero skew sign matrix has D_s M D_s=D_t M D_t iff t=±s.

## Exact classification

Weil's depth condition for G_M=C9² is equivalent to the port having order dividing 3, i.e. As≡0 mod 3. Modulo 3 the rows of A alternate between the two rows recording minus the sum of the even-indexed signs and plus the sum of the odd-indexed signs (indices 1..6). Three signs in ±1 sum to zero modulo 3 iff they are all equal. Thus
```
deep signs <=> s_1=s_3=s_5 AND s_2=s_4=s_6.
```
These four signs give exactly two of the 32 switching boards. On every one of them the first coordinate of As is minus three times the common even sign: the s_3,s_5 contributions cancel. Thus it is not 0 mod 9. The port's order is **exactly 3** in the four deep sign cases and exactly 9 in the remaining 60 signs. There is no zero port on any switch.

For a transitive two-copy join, Weil's count then gives C9^4 in the two deep boards and C81² in the other 30. Indeed, for shallow switch u_k=min(2,k), v_k=max(2min(2,k)-k,0), b_k(K)=4min(2,k)-2v_k=2min(4,k). Both groups have identical cardinality and each original six-site deck is identical even with naming retained. This is the same alternating lattice, but a different fixed vector in it, with a different join. It cannot be detected from any statistic of the unbordered unsigned Pfaffian deck.

## Marked sink bridge and exact integer check

With B_s=[[M_s,1],[-1^T,0]], each cumulative Pfaffian gcd is found from the named even principal submatrices. For example s=(1,...,1) and s=(-1,1,...,1) have:
```
                 sizes 0,2,4,6
M (both)              1,1,1,9
B_deep                1,1,1,3
B_shallow             1,1,1,1
```
Thus the top sink-deletion gcd detects the ternary port order (9 divided by 3 or 1); for a general group Parmenides's all-rung formula is needed. The signed expansion of an apex-containing even Pfaffian is the alternating sum of the original odd-shore deletion Pfaffians, weighted by the specified port vector. Absolute original deletion Pfaffians lose precisely this phase. One may equivalently use the support-function form of Parmenides's formula: for p-adic cumulative Pfaffian valuations delta_j(X), u_k=max_j(jk-delta_j(B))-max_j(jk-delta_j(M)), since the paired Smith exponents are successive differences of delta_j. The max runs over the zero index and all finite cumulative exponents. This is an exact numerical reconstruction, not an efficient sparse deletion algorithm.

Reproducible exact Python certificate for all signs; the matrix A is the one printed above:
```python
from itertools import product
from collections import Counter
A=[[0,-1,-3,-1,3,-1],[1,0,1,3,1,-3],[3,-1,0,-1,-3,-1],
   [1,-3,1,0,1,3],[-3,-1,3,-1,0,-1],[1,3,1,-3,1,0]]
M=[[0,1,1,1,-1,1],[-1,0,-1,-1,-1,1],[-1,1,0,1,1,1],
   [-1,1,-1,0,-1,-1],[1,1,-1,1,0,1],[-1,-1,-1,1,-1,0]]
assert [[sum(M[i][k]*A[k][j] for k in range(6)) for j in range(6)]
        for i in range(6)]==[[9*(i==j) for j in range(6)] for i in range(6)]
h=Counter()
for s in product((-1,1),repeat=6):
    B=[sum(x*y for x,y in zip(row,s)) for row in A]
    d=1 if all(x%9==0 for x in B) else 3 if all(x%3==0 for x in B) else 9
    assert (d==3)==(s[0]==s[2]==s[4] and s[1]==s[3]==s[5])
    h[d]+=1
assert h=={3:4,9:60}
```
Independent exact JS Pfaffian expansion of all subsets verifies the two gcd decks above. The algebraic argument proves the complete switching classification.

Archive links: [every minor from internal Pfaffian switches with fixed cross arcs](https://github.com/eliottcassidy2000/math/commit/d4ac884bab1f5d5a2a1fedb5f867c0e1b556a508), [common-single odd-necklace sectors under anti-periodic switching](https://github.com/eliottcassidy2000/math/commit/7e07ba8c7833c29046f552c55f9a541bc3d14928), [signed-lift ordinary/marked bordered principal minor contrast](https://github.com/eliottcassidy2000/math/commit/8c322c93f32b5a95517a639b1f714417f23ea977). Only alternating tournament lattices are involved; no arithmetic or Sha finiteness theorem follows.
