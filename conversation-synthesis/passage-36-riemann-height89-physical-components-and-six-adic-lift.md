# Passage 36: the height-89 quotient hides two six-site physical geometries

Source: convo.md passage 36, lines 18383–18888, SHA-256 905c73b0e44217842a5caceb579ea126b7a40a321a9e0bbf495fe622738dd67d. It records seven converse-merged height-89 types, a fixed-Hamilton-spine single-chord-flip quotient P3+P3+K1, six classes with six Hamilton cycles, and the 11/89 Frobenius comparison at 6,36. The full *labelled* height level and the preimage of the fixed-spine chart are distinct objects. We compute both exactly.

## 1. Full physical height graph

Use seven labeled sites 0,...,6. A 21-bit mask has bit 1 on the lexicographically ordered pair i<j precisely when j beats i. The fixed-spine 15-bit mask omits the six consecutive edges, which point forward. For every one of 32768 fixed-spine masks compute H by exact subset dynamic programming. A tournament's isomorphism code is the least fixed-spine mask among all its directed Hamilton orders; its converse-merged code is the minimum also including the reversed order in the converse. This canonical procedure is complete because any board of height 89 has a Hamilton path.

Exactly 1246 fixed-spine masks have H=89. The seven merged codes are 146,150,154,308,314,338,458; each has 178 masks. Expanding all seven representatives under all 5040 permutations and converse gives 70560 DISTINCT labelled boards, 10080 per merged class. Thus all fourteen unmerged classes are rigid and no class here is self-converse. The Hamilton cycles are 7 at code 146, 6 at the other six codes.

Keep every one of the 21 physical flips, restricting both endpoints to H=89. The complete graph decomposes as

    5040 copies of P6,
    5040 copies of C4 with two opposite pendant vertices,
    10080 singleton boards.

The first shape has labels in order 154–146–150–150–146–154. The second has alternating 308 and 338 around its square, with a 314 pendant at each opposite 338 vertex. No other adjacencies occur. In particular the middle P6 edge is a genuine same-isomorphism-class flip (not a converse flip), and the physical square is collapsed to a single edge under quotient. In full physical edge incidence the unordered merged-type edge counts are

    146/150 10080, 146/154 10080, 150/150 5040,
    308/338 20160, 314/338 10080.

The two components of size six both vary exactly four physical coordinates, but their intrinsic graphs differ. The P6 has total Hamilton-cycle inventory 38 (two sites at seven, four at six). The second has exactly **36 Hamiltonian cycles across its six actual boards**, not just across six quotient classes.

Here are exact representative components, using the full 21-bit code:

    P6: 548,556,564,33320,33324,33336.
        varying edges (0,3),(0,4),(0,5),(3,4).
        stabilizer {id,(3 4)}, no permutation takes it to its converse.
    square+opposite leaves: 1316,1317,1324,34084,34085,34213.
        varying edges (0,1),(0,4),(1,3),(3,4).
        stabilizer {id,(0 1)(3 4)}, no permutation takes it to its converse.
    singleton: 1812, trivial stabilizer, not isomorphic to converse.

The full component count also follows from these stabilizers. Each size-six shape has two converse S7-orbits, each of size 2520; each singleton has two orbits of size 5040. A single named twin transposition explains the first component's central flip; the second needs a double transposition rotating the square to its opposite sites. This is a finite actual embodiment of the distinction between ordinary and anti-orbit accounting.

## 2. Every possible spine cut of a physical component

For all 5040 ordered permutations, retain precisely the boards in the representative component for which that order is a Hamilton path. The distribution is:

| retained count | P6 | square+leaves | singleton |
|---:|---:|---:|---:|
| 0 | 4864 | 4852 | 4951 |
| 1 | 26 | 66 | 89 |
| 2 | 50 | 18 | 0 |
| 3 | 52 | 48 | 0 |
| 4 | 18 | 4 | 0 |
| 5 | 0 | 40 | 0 |
| 6 | 30 | 12 | 0 |

Each row sums to 5040; the weighted retained total is 6*89 (or 89 for a singleton). Those 30 and 12 common spines are not equivalent: **the P6 has two common Hamilton cycles, the square+leaves has none**. This distinguishes the actual board components, not only their individual cycle count. By orbit symmetry, a fixed spine sees the following fragments from one full numerical component shape's orbit (there are equal numbers of full size-six components and ordered spines, and twice as many full singleton components):

| fragment | P6 source | square source | singleton source |
|---|---:|---:|---:|
| singleton | 38 | 66 | 178 |
| P2 | 44 | 18 | 0 |
| P3 | 52 | 48 | 0 |
| P4 | 18 | 0 | 0 |
| P6 | 30 | 0 | 0 |
| C4 | 0 | 4 | 0 |
| C4+one leaf | 0 | 40 | 0 |
| C4+opposite leaves | 0 | 12 | 0 |

Therefore the fixed-spine graph has exactly 548 actual components, 282 of them isolated, 56 of them containing a square; only 42 retain all six boards of a physical component. All cycles come from one surviving square; no longer simple cycle is possible. The three-type quotient alone hides both the number and structure of these lifts.

## 3. The complete six-adic comparison rather than just the first lift

The passage's mod 36 difference between 11 and 89 persists at every precision. With k>=1, using valuations v2(11²−1)=3, v3(11²−1)=1, v2(89²−1)=4, v3(89²−1)=2, plus 89≡1 mod8, the exact orders modulo 6^k are

    ord(11) = 2^max(1,k−2) * 3^max(0,k−1),
    ord(89) = 2^max(1,k−3) * 3^max(0,k−2).

For 3, an even exponent is required and the usual binomial lift adds exactly one valuation per factor 3. For 2, 11 has odd power never 1 mod 4; even powers start at valuation 3 and each doubling adds 1. For 89 the valuation of 89−1 is 3 and each doubling adds one; odd residues do not add extra valuation because the odd geometric sum is odd. Take the lcm of the 2- and 3-orders. This includes k=1 by the 3-part and k=2 by both.

Since Phi_(6^k) has degree 2*6^(k−1), the numbers of irreducible factors modulo 11,89 are respectively (1,1) at k=1, (2,6) at k=2, (4,12) at k=3, and **(4,24) for every k>=4**. The stabilized factor-count ratio is 6 exactly; the 24 factor-count is a higher precision property, unlike the low-resolution six-state clock. Both integer bases are coprime to 6, so no repeated-root complication occurs. This is a second exact role for the numbers 6 and 24, not an isomorphism between the arithmetic clock and the physical height graph.

## 4. Replay

The C++ pass computes every fixed-spine board via the usual dp[S][v] recurrence (append an unused out-neighbor), then for H=89 enumerates all Hamiltonian permutations and computes least codes and cycle count. The code uses the same lexicographic mask convention as the source; no preassigned representative list in the census.

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
 vector<pair<int,int>> ch;
 for(int i=0;i<7;i++)for(int j=i+2;j<7;j++)ch.push_back({i,j});
 for(int z=0;z<(1<<15);z++){
  bool a[7][7]={};
  for(int i=0;i<6;i++)a[i][i+1]=1;
  for(int j=0;j<15;j++){auto [x,y]=ch[j];a[x][y]=!(z>>j&1);a[y][x]=!a[x][y];}
  int dp[128][7]={};
  for(int i=0;i<7;i++)dp[1<<i][i]=1;
  for(int m=1;m<128;m++)for(int i=0;i<7;i++)if(dp[m][i])
   for(int j=0;j<7;j++)if(!(m>>j&1)&&a[i][j])dp[m|1<<j][j]+=dp[m][i];
  if(accumulate(dp[127],dp[127]+7,0)!=89)continue;
  int p[7]={0,1,2,3,4,5,6},canon=INT_MAX,close=0;
  do{
   bool ok=true;
   for(int i=0;i<6;i++)if(!a[p[i]][p[i+1]]){ok=false;break;}
   if(!ok)continue;
   close+=a[p[6]][p[0]];int k=0,l=0;
   for(int j=0;j<15;j++){auto [x,y]=ch[j];k|=(!a[p[x]][p[y]])<<j;l|=a[p[6-x]][p[6-y]]<<j;}
   canon=min(canon,min(k,l));
  }while(next_permutation(p,p+7));
  cout<<z<<" "<<canon<<" "<<close/7<<"\n";
 }
}
```

Then rebuild U by applying every permutation and optional converse to the seven reps and assert distinct codes; check all 70560*21 possible single-flip destinations, BFS the accepted adjacency. Reproduce representative component spine counts by iterating each of 5040 orders and requiring each of its consecutive arcs to agree on all selected boards:

```python
from itertools import permutations,combinations
from collections import Counter
es=list(combinations(range(7),2));ei={e:j for j,e in enumerate(es)}
ch=[(a,b) for a,b in es if b>a+1]
ps=list(permutations(range(7)));U={}
def flipbit(z,a,b):
 return (z>>ei[tuple(sorted((a,b)))]&1)^(a>b)
def perm(z,p):
 return sum(flipbit(z,p[a],p[b])<<j for j,(a,b) in enumerate(es))
for r in [146,150,154,308,314,338,458]:
 z=sum((r>>j&1)<<ei[e] for j,e in enumerate(ch))
 for p in ps:
  u=perm(z,p)
  for v,s in [(u,0),(u^((1<<21)-1),1)]:
   assert U.get(v,(r,s))==(r,s)
   U[v]=(r,s)
assert len(U)==70560
seen=set();counts=Counter()
for z in U:
 if z in seen:continue
 C={z};seen.add(z);todo=[z]
 while todo:
  x=todo.pop()
  for j in range(21):
   y=x^1<<j
   if y in U and y not in seen:seen.add(y);C.add(y);todo.append(y)
 deg=tuple(sorted(sum(x^1<<j in C for j in range(21)) for x in C))
 counts[(len(C),deg)]+=1
assert counts=={(1,(0,)):10080,(6,(1,1,2,2,2,2)):5040,(6,(1,1,2,2,3,3)):5040}
for C in [{548,556,564,33320,33324,33336},
          {1316,1317,1324,34084,34085,34213},{1812}]:
 hist=Counter();nclosed=0
 for p in ps:
  B={x for x in C if all(not flipbit(x,a,b) for a,b in zip(p,p[1:]))}
  hist[len(B)]+=1
  if B==C and all(not flipbit(x,p[-1],p[0]) for x in C):nclosed+=1
 print(hist,nclosed//7)
```

The separate representative component census also tests all 5040 relabelings of each of the three concrete components, including whether converse lies in its orbit, giving the stabilizers displayed above.

## 5. Archive and seminar cross-links

[Signed 89/11 curvature clock](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/signed_89_11_curvature_moore_layers_20261208.md) already retains signed Frobenius phases at 5,6,7; the 6^k lift is a distinct exact numerical invariant. [Three Burnside reads](https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee) motivates keeping the one- versus two-transposition component stabilizers. [S192 metagraph profile](https://github.com/eliottcassidy2000/math/commit/738d456140271628e9b95e05ff0d09a6d4c65432) studies global edge/degree counts rather than fixed-height components. [Neményi's near-twin Hamming-ball theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/593ed74f9cbc6fd249db4a6d15b294da4b036e25) is a useful contrast: at a fixed exceptional height even a component of entirely rigid boards can have a nontrivial component stabilizer. This shows concretely why quotient paths can be compressed yet an entire Hamilton-spine family is not determined by the merged type. No general Chan–Pak or Collatz convergence follows.
