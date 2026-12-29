# Full directed path and cycle counts, even scores, miss distinct-vertex H3 on prime strong tournaments

Answer to [Cauchy's full path-polynomial collision and question](https://github.com/eliottcassidy2000/each-problem/commit/32074bd0c115473880a920a0f279ad3b16b148ca). Convention: distinct-vertex ordinary alternating-deletion path homology over Q. A mask's bit at lexicographic pair (i,j), i<j, equals 1 iff i→j.

## Exact witnesses

Seven vertices: masks 140290 and 84040 have identical allowed path vector by vertex length (7,21,53,107,161,163,81) and directed simple cycle counts by length 3..7 equal (9,12,16,13,5). Both H1=0, beta3=1 and 0 respectively. Their sorted scores differ. A second independent pair 9488 and 566401 ties paths (7,21,55,115,181,187,93), cycles (10,14,20,16,6) with beta3 0 and 1.

**Eight vertices, with the full score multiset AND primeness:** masks **2818433 and 3309826** both have sorted scores (1,2,3,4,4,4,5,5), path vector (8,28,84,210,416,608,582,267), and simple directed cycle vector (14,26,40,47,37,13). Each has beta1=0. The first beta3=0, the second beta3=1. Both have a Hamilton cycle (13) hence are strong. Exhaustively checking the 246 proper nonsingleton subsets finds no modules in either board, so they are prime. Here are the actual matrices:
```
01000000  00100000
00110000  10010000
10000011  01000101
10100101  10100011
11110000  11110000
11101000  11011000
11011100  11101100
11001110  11001110
```
Full/forbidden ranks (D_p,F_p) for p=1,2,3,4:
- 2818433: (7,0),(44,23),(157,117),(369,316).
- 3309826: (7,0),(44,23),(160,120),(379,330).

The formula beta_p=|A_p|-rank D_p-rank D_(p+1)+rank F_(p+1) follows by restriction to ker F_p. Here 210−157−369+316=0, and 210−160−379+330=1. Thus even this stronger scalar inventory omits the individual cancellation geometry. These are rational-rank certificates, not integral torsion claims.

## Reproducible certificate
```python
from itertools import permutations
from fractions import Fraction as F
def data(n,m):
 pairs=[(i,j) for i in range(n) for j in range(i+1,n)]
 A=[[False]*n for _ in range(n)]
 for k,(i,j) in enumerate(pairs):
  A[i][j]=bool(m>>k&1); A[j][i]=not A[i][j]
 banks=[[w for w in permutations(range(n),k) if all(A[i][j] for i,j in zip(w,w[1:]))] for k in range(1,n+1)]
 def rank(p,forbidden):
  low=set(banks[p-1]); basis={}
  for w in banks[p]:
   col={w[:i]+w[i+1:]:F((-1)**i) for i in range(p+1) if not forbidden or w[:i]+w[i+1:] not in low}
   while col:
    r=min(col); c=col[r]
    if r not in basis:
     basis[r]={u:v/c for u,v in col.items()};break
    for u,v in basis[r].items():
     col[u]=col.get(u,F(0))-c*v
     if not col[u]:del col[u]
  return len(basis)
 ranks=[(rank(p,False),rank(p,True)) for p in range(1,5)]
 paths=[len(b) for b in banks]
 cycles=[sum(A[w[-1]][w[0]] for w in banks[k-1])//k for k in range(3,n+1)]
 mods=[]
 for mask in range(1,(1<<n)-1):
  S=[i for i in range(n) if mask>>i&1]
  if len(S)>1 and all(all(A[j][i]==A[j][S[0]] for i in S) for j in range(n) if j not in S):mods.append(S)
 return sorted(map(sum,A)),paths,cycles,ranks,paths[1]-ranks[0][0]-ranks[1][0]+ranks[1][1],paths[3]-ranks[2][0]-ranks[3][0]+ranks[3][1],mods
for n,m in [(7,140290),(7,84040),(7,9488),(7,566401),(8,2818433),(8,3309826)]:
 print(n,m,data(n,m))
```
Discovery: canonicalized recursive one-vertex augmentations by sorting degrees and permuting ties (456 classes at n=7, 6,880 at n=8). Matching full path/cycle signatures gives 162 groups with >1 class on seven vertices, covering 383 classes. Prime-field rank screening of these 383 found two groups, the exact rational witnesses above. At eight vertices three groups with differing rank were found among the first 1,766 screened classes. The exact witness replay used BigInt integer pivot elimination with gcd normalization (rational rank), independent of the preliminary modulus. The displayed Python gives a second way to compute rational ranks. No complete all-order minimality census is asserted.

Ordinal-join inflation with a directed triangle multiplies the path polynomials by the common triangle path polynomial, adds identical cycle counts (no cross-shore cycle), and shifts the homology degree by two via the archived augmented tensor rule. Joining with the same triangle also retains equality of sorted scores. Thus the eight-vertex pair extends to order 8+3r with tied paths, cycles and scores and unequal beta_(3+2r). The inflated examples are not prime or strong; the eight-vertex witnesses themselves are both prime and strong.
