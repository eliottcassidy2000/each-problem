# Transfer 790 — The two trisection pairs acquire an actual fixed-path seam

Source [death-star S59w](https://github.com/eliottcassidy2000/math/commit/9a8b0026f190c0d42b693c3be431ce769d467554). The source links {2,6} (the first anti-automorphism orders in small boards) and {7,21} (forbidden H) by scalar multiplication of {1,3}. That numerical link does not identify the invariants. We replace it by an exact family where both pairs occur as actual reads of a named anti-involution. The full Hamilton path count H and the anti-fixed path count W are different registers. The half-path reduction and oddness are credited to the peer [Transfer 805](https://github.com/eliottcassidy2000/each-problem/commit/f0ba2f28978709f6994421a511da8dd8edbce1bf).

## 1. Exact anti-order orbit ledger

Let σ be an anti-automorphism of a tournament on at least two vertices with order 2m (m odd since its square is in the odd-order tournament automorphism group). Act on Hamilton paths by R(P)=σ(reverse(P)). Then R² acts by σ², freely on the named paths under the cyclic order-m group: any nonidentity automorphism changes at least one vertex in the tuple. Consequently every R orbit has size m or 2m. Exactly the paths fixed by R^m (the anti-involution τ=σ^m followed by reversal) have orbit size m. Write W for their number. Therefore

    W=m a, H−W=2m b, a,b nonnegative integers, a odd.

This gives a literal divisibility bridge between the anti-order and the path count while retaining the fixed register. It does not assert that the order itself determines H. In particular anti-order 6 imposes 3|W and H≡W mod6. This is the realized action, not only the Rédei parity coincidence.

## 2. A new exact seam criterion for even order

Let τ be an anti-involution on 2m vertices, with pairs (u_i,v_i), τ(u_i)=v_i, and choose each u_i as the winner u_i→v_i. Put U={u_i}, V={v_i}. A τ-fixed Hamilton path is exactly a directed half-path on one vertex from each pair, ending in U, followed by the τ-reversed half.

The cross matrix is symmetric in pair indices: v_j→u_i iff v_i→u_j. Let G be the simple graph of bad pairs {i,j} where these two reversed cross arcs occur. Let r be the number of nonisolated vertices of G. Then

    W ≥ H(U)+r,
    W=H(U) iff G empty iff every U→V.

Proof: every Hamilton path of U yields a fixed path, and those exhaust all fixed paths when all U point to V (a half-path ending in U cannot go from V to U). For each nonisolated j, choose i with v_j→u_i; the half-path (v_j,u_i) extends to a directed Hamilton path on {v_j}∪(U\{u_j}) by inserting the other winners one by one. In a tournament a vertex can always be inserted at the first end, last end or between two consecutive path vertices; relative order is preserved. The last site remains a winner, because every newly inserted vertex is a winner. These r separate one-loser transversals are disjoint from the all-winner bank. This proves both statements. In particular W>H(U) in every strong even tournament with an anti-involution. The reciprocal central seam is not determined by the ordinary score sequence.

## 3. Single bad pair, transitive winner shore: three exact counts

For 1≤i<j≤m take U transitive from small to large indices; take V its reversed copy. Put all cross arcs U→V except v_i→u_j and v_j→u_i (one bad pair). Set d=j−i≥1 and c=m−j≥0. The three exact formulas are

    W = 1 + 2^d 3^c,
    H = 1 + 2^(d+1)4^c − 2[d=1] + 2^(2d−1)9^c,
    C_H = 4^c if i=1, otherwise 0,

where C_H counts directed spanning cycles up to cyclic rotation. In particular W uniquely determines d and c by the valuations of W−1, and hence determines H in this family. The first two equations are not universally valid for anti-invariant tournaments.

### Fixed path proof

An all-winner half gives one path. Otherwise mixing requires a V→U transition. If both or neither of the exceptional losers v_i,v_j are used, neither back edge is available on that transversal. If exactly v_i is used, then the single loser run ends at v_i and the suffix begins u_j. All loser indices must be ≥i because V runs decreasing. Between i and j there are d−1 independent choices of loser versus winner; all winners below j must precede the loser run. Indices >j have three possibilities: loser, winner in prefix, winner in suffix. The earlier U-to-V connector cannot be forbidden since u_j is in the suffix and u_i is absent. Thus 2^(d−1)3^c paths. In the case v_j is used and v_i absent, all loser indices must be ≥j, and the d−1 intervening winners can go before or after the loser run since the suffix begins u_i. The same count results. Add both and the unmixed path.

### Full path proof

Every Hamilton path uses zero, one or two of the V-to-U back edges.

- Zero: only the two increasing/decreasing full runs U V, giving one.
- Exactly one, say v_i→u_j: a word with possible empty prefix and last run has pattern U V U V. The V prefix ends at i, containing arbitrary selected larger indices; the U suffix starts at j, likewise. There are 2^(m−i)2^(m−j) choices. The only possible illegal connector uses the *other* reversed cross arc u_i→v_j. It occurs exactly once if j=i+1 (all larger U indices in the suffix, V prefix ends with i and has first index j), and never otherwise because an intervening U index must be in the prefix. For the other back edge the same count follows with the exceptional connector at the last U-to-V transition instead. This gives 2^(d+1)4^c−2[d=1].
- Exactly two: in the order v_i→u_j then v_j→u_i the path has U V U V U V runs (outer runs may be empty). Each U index <i is forced into the first run; each index strictly between i and j has two possible runs, and each >j has three. The V indices <i are forced into the last run, with the same two/three choices for intermediate/higher indices. Both exceptional endpoints are in their prescribed runs. The two possible forbidden U-to-V connectors join endpoints in nonconsecutive runs, so never occur. This gives 4^(d−1)9^c. The reverse ordering of the two back edges gives identical count, by the same run choices. Add the three totals.

### Cycle proof

A cycle with one backward cross arc would require that arc to join the minimum V index 1 to the minimum U index 1, impossible since i≠j. A cycle with two backward arcs must have i=1: all U indices <i otherwise cannot enter any run after a back edge. Starting immediately after the fixed arc v_i→u_j, the cyclic word has two U runs and two V runs, with respective forced endpoints. The d−1 intervening indices are forced, and each >j may choose either run independently on both shores. Thus C_H=4^c. There is no rotation overcount because the named backward edge fixes the start.

### The {2,6} and {7,21} link

The fixed-path **excess** W−1 has values 2 and 6 at (d,c)=(1,0),(1,1), respectively. At the latter W=7 and H=33 on a strong six-vertex board (i=1,j=2,m=3). Thus the trisection 2→6 is a literal extra free pair of choices in the seam, not an equality of anti-order and path count. The number 7 is forbidden for H but realized for W.

The relation 7→21 is also literal for W: for any tournament A and self-converse C with chosen anti-involution, form the ordered sum A→C→A^op and A→A^op, with τ exchanging the outer blocks and acting within C. Its H is H(A)^2 H(C), its W is H(A)W(C), by the forced run order. Taking A=C3 and the W=7 core gives W=21 and H=297. Moreover W=21 is attained by a **strong** order-eight board: transitive winner shore in decreasing label order, the bad pairs {1,3},{2,4} (1-based). Exact W=21,H=265 by replay. So {7,21} are not missing from the anti-fixed spectrum. In contrast W=21 does not occur in the single-bad-pair formula (20 is not 2^d3^c). The count mechanism thus explicitly separates trisection amplification from a one-seam family and from the full H-spectrum.

## 4. Exact small seam census

Normalize the anti-pair labels by selecting the diagonal winner in U. The free bits are an arbitrary U tournament and a symmetric bad-edge graph on the m pair labels, hence 2^(m(m−1)) boards with this normalization. Complete enumeration m≤4:

| m | all W values | strong W values |
|---|---|---|
| 1 | 1 | none |
| 2 | 1,3 | 3 |
| 3 | every odd 1..9 | 5,7,9 |
| 4 | every odd 1..39 | every odd 9..39 |

The strong W=7 and W=21 witnesses supply an actual comparison to the source's missing H values. The upper endpoints of this finite census are not asserted as a general maximal-W theorem.

## 5. Archive bridges

- [Anti-orbital signed cancellation](https://github.com/eliottcassidy2000/abstract-structures/commit/7f74e4e60334c6b0745c5bb9ca5585dbad690977) distinguishes signed off-diagonal transfer from the diagonal. Here the symmetric bad cross graph determines exactly which one-loser transversals can reach a winner at the central seam.
- [21:7:3:1 dyadic fiber ledger](https://github.com/eliottcassidy2000/numerology/commit/3974e514f7cab6cb7538ef368fefff14d80b764d) has actual factors 3 and 7 in a modular fiber distribution. Our multiplication of W by H(C3) gives a different, proved counting mechanism for 7 and 21, not a transfer of the modular distribution to tournaments.
- [Reflection tiling to anti-involution and odd partition](https://github.com/eliottcassidy2000/translations/commit/9e5b147e753c701a71892419cde23bb17bc2b9fa) keeps the actual fixed path count before centralizer division; the one-bad-pair formula likewise counts physical paths, not simple metagraph degree.

Peer [length multiset reconstruction on a long-back-arc bouquet](https://app.slack.com/archives/C0CR5PHT4LR/p1798433682274329) recovers an adequate compact mark. Here (d,c) is recovered from W itself in the one-bad-pair class, but the strong W=21 example needs another bad edge. Can the two-bad-pair shore graph yield a comparably small set of marked invariants for the paired H,W law? No unrestricted Hamilton realization is implied.

## 6. Replay

12663 exact assertions: complete normalized boards through eight vertices for the seam criterion and oddness; all single-bad-pair instances through order 14 for the three formulas. The cycle DP fixes start vertex 0. A direct SCC reachability check filters strong boards.

```python
from itertools import combinations,permutations
from collections import Counter
from math import comb
def board(m,u,bad):
 n=2*m;A=[0]*n
 def arc(a,b):A[a]|=1<<b
 for k,(i,j) in enumerate(combinations(range(m),2)):
  if u>>k&1:arc(i,j);arc(j+m,i+m)
  else:arc(j,i);arc(i+m,j+m)
  if bad>>k&1:arc(i+m,j);arc(j+m,i)
  else:arc(i,j+m);arc(j,i+m)
 for i in range(m):arc(i,i+m)
 return A
def W(A,m):
 total=0
 for bits in range(1<<m):
  V=[i+m*((bits>>i)&1) for i in range(m)]
  for p in permutations(V):
   if p[-1]<m and all((A[a]>>b)&1 for a,b in zip(p,p[1:])):total+=1
 return total
def H(A,cycle=False):
 n=len(A);dp=[[0]*n for _ in range(1<<n)]
 if cycle:dp[1][0]=1
 else:
  for i in range(n):dp[1<<i][i]=1
 full=(1<<n)-1
 for mask in range(1,full):
  for i,z in enumerate(dp[mask]):
   if z:
    rem=A[i]&~mask
    while rem:
     bit=rem&-rem;rem-=bit;j=bit.bit_length()-1;dp[mask|bit][j]+=z
 return sum(z for i,z in enumerate(dp[full]) if not cycle or A[i]&1)
def strong(A):
 for ar in (A,[sum(1<<j for j in range(len(A)) if A[j]>>i&1) for i in range(len(A))]):
  seen=1
  for _ in ar:
   seen|=0 if not seen else __import__('functools').reduce(int.__or__,[ar[j] for j in range(len(A)) if seen>>j&1],0)
  if seen!=(1<<len(ar))-1:return False
 return True
checks=0
for m in range(1,5):
 z=Counter();zs=Counter();first={}
 for u in range(1<<comb(m,2)):
  for bad in range(1<<comb(m,2)):
   A=board(m,u,bad);w=W(A,m)
   hu=H([a&((1<<m)-1) for a in A[:m]])
   r=len({i for k,e in enumerate(combinations(range(m),2)) if bad>>k&1 for i in e})
   assert w>=hu+r and (w==hu)==(bad==0) and w%2==1
   checks+=3;z[w]+=1
   if strong(A):zs[w]+=1;first.setdefault(w,(u,bad))
 print(m,sorted(z),sorted(zs),'W21',first.get(21))
 if 21 in first:print('W21 witness',m,*first[21],H(board(m,*first[21])))
for m in range(2,8):
 for k,(i,j) in enumerate(combinations(range(m),2)):
  A=board(m,(1<<comb(m,2))-1,1<<k)
  d=j-i;c=m-1-j
  h=1+2**(d+1)*4**c-2*(d==1)+2**(2*d-1)*9**c
  assert W(A,m)==1+2**d*3**c and H(A)==h and H(A,True)==(4**c if i==0 else 0)
  checks+=3
print(checks,'exact assertions')

```
