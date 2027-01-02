# Transfer 1109: restricted pair-sum supply, S45

Actual pinned [S45 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session45_injective_multisource_moves_20261023/SYNTHESIS.md), [injective completion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session45_injective_multisource_moves_20261023/injective-completion/THEOREM.md), and [large circuits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session45_injective_multisource_moves_20261023/balanced-circuits/THEOREM.md) retain authenticated binary path options, distinct resources, equal target charge and the group Q=(Z/2)^4 + Z/128. S45 supplies four-source trade by binom(N,2)>2048, i.e. 65 distinct charge labels. Here that sufficient threshold drops to **48**, using the actual signed difference register rather than pair-sum volume alone.

## Proof

Let A have N distinct elements of a finite abelian 2-group G. Suppose no sums of two distinct elements collide between different unordered pairs. Such a collision would necessarily use four distinct elements and give exactly the balanced 2+2 exchange in the S45 compatible binary supply. For d != 0 write m(d)=# {(x,y) in A² : x-y=d}.

If d has order two, the translation by d partitions G into pairs. Two distinct undirected pairs in A would give equal restricted sums (x+w=y+z); thus m(d) is zero or two. Let T be the number of nonzero such d that occur.

Otherwise the translation graph consists of directed cycles of length at least four. Any two directed edges with distinct endpoints would give a restricted-sum collision; hence surviving edges must pairwise meet, which forces at most two edges, forming a length-two path and hence a three-term progression. A triangle in the directed translation graph is impossible in a 2-group. Conversely every nontrivial three-term progression x,y,z with x+z=2y corresponds to exactly two doubled directed differences d,-d. Let P count these unordered-endpoint progressions with marked midpoint. Each midpoint y supports at most one such pair because restricted sums are injective. Thus P<=N.

Writing D for the set of nonzero directed differences, we obtain the EXACT relation N(N-1)=|D|+T+2P. Consequently
N(N-1) <= |G|-1+(|G[2]|-1)+2N,
or N²-3N <= |G|+|G[2]|-2.

For Q, |G|=2048 and |G[2]|=32, so N=48 fails (2160>2078) and N=47 is not excluded by this bound. This is a sufficient theorem, not proof that 47 is attainable. All preconditions of S45's authenticated native supply remain necessary. Distinct labels must not be confused with distinct normalized physical resources. If charge labels repeat, the two-source exchange is already an algebraic possibility.

## Actual twenty-source supply

Read the frozen source [pool.json](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session45_injective_multisource_moves_20261023/balanced-circuits/pool.json). Its 190 restricted pair sums have exactly three collisions, each with exactly two pairs:
1425+1921=1477+2837 (charge (2,119));
1549+1691=2185+3000 (charge (2,51));
1638+2176=1974+2945 (charge (2,78)).
All three physical support sets are disjoint. (The plus sign means addition of their frozen labels, not addition of owner indices.)

Consequently the exact generating polynomial of subbanks with no FOUR-source algebraic trade is
(1+z)^8*((1+z)^4-z^4)^3.
Largest subbank size is 17, with exactly 64 such subbanks; every 18-element subbank contains one of these collisions. For the 18-source *signed* primitive relation problem it is still necessary to check that a smaller collision respects its prescribed positive/negative signs; mere containment cannot replace the original signed subrelation test. The source's independently checked maximum primitive support sixteen is unaffected.

Exact frozen labels: {"176":[6,69],"1394":[12,113],"1425":[13,30],"1457":[1,77],"1477":[9,24],"1480":[0,72],"1549":[12,65],"1638":[4,94],"1691":[14,114],"1921":[15,89],"1974":[2,81],"2071":[2,11],"2176":[6,112],"2185":[5,10],"2581":[10,26],"2837":[11,95],"2905":[4,88],"2945":[0,125],"3000":[7,41],"3369":[1,52]}
Exact subbank histogram sizes 0..20: [1,20,190,1140,4842,15456,38400,75840,120513,154892,160930,134300,88844,45568,17480,4720,800,64,0,0,0]; independent literal enumeration of all 2^20 masks using the three forbidden four-supports gives this polynomial.

## Connections and replay

Lagrange's actual [fixed-margin binary matrix clock](https://github.com/eliottcassidy2000/abstract-structures/blob/ea450320b4d407db93dbbd10303e0079667fba5b/abstract-concepts/binary-margins-as-unsigned-runner-clocks.md) also preserves the literal cells under a trade, rather than choosing a new arbitrary set of labels. The [named endpoint two-path cover](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735), [first cyclic support correction](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0), and [full pair histogram collision at 33](https://github.com/eliottcassidy2000/each-problem/commit/04ca6c488d6f5aa25cca3554c032b19fe22a6f9a) keep marked intersections rather than treating all pairs as unstructured samples.

All subsets of seven small 2-groups were replayed, 262672 subset checks, valid banks count 15+133+3305+141+3609+4265+5513=16981. The exact relation was checked on every valid bank.  No new network wiring, resource supply, or whole-atlas classification is asserted.

```python
from itertools import combinations
from collections import Counter
from math import isqrt
def check(a,b):
 m=2**b; G=list(range(2**a*m)); sub=lambda x,y:((x//m)^(y//m))*m+(x%m-y%m)%m
 add=lambda x,y:((x//m)^(y//m))*m+(x%m+y%m)%m
 n=valid=0; maxsz=0
 for k in range(len(G)+1):
  for A in combinations(G,k):
   ps=Counter(add(x,y) for x,y in combinations(A,2))
   n+=1
   if max(ps.values(),default=0)>1:continue
   valid+=1;maxsz=max(maxsz,k)
   ds=Counter(sub(x,y) for x in A for y in A if x!=y)
   assert max(ds.values(),default=0)<=2
   t=sum(d==sub(0,d) for d in ds)
   ap=sum(ps[add(x,x)] for x in A)
   assert k*(k-1)==len(ds)+t+2*ap
   assert k*(k-1)<=len(G)-1+(2**(a+1)-1)+2*k
 print((a,b),n,valid,maxsz)
for a,b in [(0,2),(0,3),(0,4),(1,2),(1,3),(2,2),(3,1)]:check(a,b)

```
