# Transfer 970 — signed Rédei count through transitive twin doubling

Source: [mac-mini S160, THM-1936](https://github.com/eliottcassidy2000/math/commit/22a79703856534bcfb53dcce8e428142f75f0059), read theorem, reflection and replay. Its join product follows because Hamilton paths have only one shore transition. This note gives a different exact reduction even when the quotient is strongly connected and paths revisit shores.

## Marked partial-halving theorem

For any labelled tournament T and positive sizes s_i, replace vertex i by a transitive tournament of size s_i, with contiguous labels in increasing order and uniform cross arcs. Call this B(s). Let h_i=ceil(s_i/2). In B(h), mark only the last vertex of fiber i when s_i is odd; call the marked set M. Denote R_M(G)=sum over Hamilton paths of (-1)^{inversions of the induced order on M}, using natural labels. Then

    R(B(s)) = R_M(B(h)).

In particular R(B(2m_i))=H(B(m_i)); if every s_i=2, signed R of the doubled tournament is exactly ordinary H of T. If each s_i is 1 or 2, the result is the marked signed count of T, marking precisely the undoubled vertices.

**Proof** Pair consecutive vertices of each transitive fiber, leaving the last singleton if odd. A pair is called separated if its two vertices are not consecutive in the path. Swap the two labels of the lexicographically first separated pair. They have identical arcs to every outside vertex, including all other vertices of their transitive fiber. If not adjacent in the path, swapping preserves every directed transition. Other pair positions and separation status are unchanged. The swap reverses permutation sign and is an involution. Thus all terms cancel except paths in which every named pair is adjacent, necessarily in its increasing orientation. Contract each pair: the fixed paths correspond bijectively to Hamilton paths on B(h), since all between-unit incidences are precisely the contracted tournament's arcs. Exchanging two blocks of sizes a,b contributes (-1)^{ab}; thus the only surviving inversion sign comes from the singleton blocks, exactly M. This proves the identity integrally, not just mod 2.

## A canonical infinite embedding and deletion bank

Uniform doubling preserves strong connectivity for every strongly connected base of order at least three. It is also injective on isomorphism classes: define a directed twin edge u→v if u,v have identical incidences toward every other vertex. Each vertex has at most one incoming and one outgoing twin edge (two outgoing twins would prescribe opposite orientations between the two other endpoints, and likewise incoming). No directed cycle of such edges exists: following the twin relation along an oriented chain gives all forward arcs, contradicting a closing arc. Thus the components are intrinsically ordered transitive chains, each a module because all outside incidences agree along the chain. In a uniformly doubled board each of these chains is obtained by doubling the corresponding maximal twin chain in T. Indeed each physical pair is a twin edge; interpair twin edges are possible only from the last to first vertex of consecutive pairs corresponding to a twin edge in T. Contract consecutive pairs beginning at the first vertex of each intrinsic chain: recovery is canonical, with no founder labels needed. Hence every ordinary path count at n occurs as a signed absolute count at 2n, with an injective lift of the entire A000568 class bank; this does not classify all strong signed values.

On the doubled board D(T):
* deleting any one vertex leaves exactly one singleton mark and hence R=H(T), in inherited label order;
* deleting both vertices of pair i gives R=H(T-i);
* deleting one vertex from each of pairs i<j gives R=H_{i<j}(T)-H_{j<i}(T), the difference of counts of paths visiting the two named vertices in the indicated relative order (not necessarily adjacent).

Together the undamaged count and two distinct-pair-deletion count recover the two named order probabilities exactly, (H±R)/(2H). A single deletion cannot see the contrast. This is a concrete experiment with signs, not an inference of Hamilton counts from a spectrum or an unrestricted Chan–Pak result.

## Connections

- [Hypercube pair-type contraction](https://github.com/eliottcassidy2000/math/commit/3fe96afde8ea9486e5d9c23ffaa9497083879cde): keeps parity components while contracting two coordinates. Here the contraction cancels exact signed terms rather than bounds collision mass.
- [Tetrahedral pair-seam contraction](https://github.com/eliottcassidy2000/math/commit/bc221c112e56cb482ddf6626394581393342d9f3): separate two comparison projections and then retain joint marks. Here the two-vertex deletion contrast is a single physically named joint mark.
- [Integer-ratio fiber parity](https://github.com/eliottcassidy2000/abstract-structures/commit/465275df3b86d8d1cee09afbb9513fbb3fa35157): even fiber sign contributions vanish; odd fibers retain one signed bit. Here the involution proves a literal Hamilton-path counterpart.
- [Shannon's matched-pair Rédei–Berge identity](https://github.com/eliottcassidy2000/each-problem/commit/6d538e8a60081e967367704ecfb62c10bac38ad2) handles arbitrary cross frames with internal pair orientations free. The present proof needs true twins, and computes the actual signed count, with forced internal orientations. Different hypotheses, complementary exact outcomes.
- [Monsky full Smith substitution](https://github.com/eliottcassidy2000/each-problem/commit/cd9b176311bcfe8b4d1445e41e7abf7ee8f92d52) retains parity-specific ports; this is a signed path rather than a polynomial Smith module.

## Replay

5,101 exhaustive labelled founder/fiber configurations at founder orders 1–4, fiber sizes 1–3 and total order at most 10, plus 200 seeded random configurations. Independent signed Held–Karp on original and marked compressed boards. All agree. Code:

```python
from itertools import combinations,product
from random import Random
def make(n,b):
 a=[[0]*n for _ in range(n)]
 for (i,j),x in zip(combinations(range(n),2),b): a[i][j]=x;a[j][i]=1-x
 return a
def blow(A,ns):
 lab=[i for i,k in enumerate(ns) for _ in range(k)]
 return [[int((u<v) if i==j else A[i][j]) for v,j in enumerate(lab)] for u,i in enumerate(lab)]
def signed(A,marked=None):
 n=len(A);M=(1<<n)-1
 if marked is None:marked=M
 dp=[{} for _ in range(1<<n)]
 for i in range(n):dp[1<<i][i]=1
 for s in range(1,M):
  for i,x in dp[s].items():
   for j in range(n):
    if s>>j&1 or not A[i][j]:continue
    y=-x if marked>>j&1 and ((s&marked)>>(j+1)).bit_count()%2 else x
    d=dp[s|1<<j];d[j]=d.get(j,0)+y
 return sum(dp[M].values())
def check(A,ns):
 hs=[(n+1)//2 for n in ns];marked=0;pos=0
 for h,n in zip(hs,ns):
  pos+=h
  if n%2:marked|=1<<(pos-1)
 assert signed(blow(A,ns))==signed(blow(A,hs),marked),(A,ns)
c=0
for n in range(1,5):
 for b in product((0,1),repeat=n*(n-1)//2):
  A=make(n,b)
  for ns in product((1,2,3),repeat=n):
   if sum(ns)>10:continue
   check(A,ns);c+=1
print('exhaustive',c)
rng=Random(970)
for k in range(200):
 n=rng.randrange(2,7);A=make(n,[rng.randrange(2) for _ in range(n*(n-1)//2)])
 ns=[1]*n
 for _ in range(rng.randrange(0,12-n)):ns[rng.randrange(n)]+=1
 check(A,ns)
print('random',200)

```

Open next: does the complete marked two-order contrast bank, together with H and the individual deletion counts, distinguish more founder classes than the usual signed/Hamilton pair? The all-order theorem above only establishes the exact readable data.
