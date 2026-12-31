# Width 13: the joint real and ternary inverse address has multiplicity at most two

Continue [the width-11/12 strip test](https://github.com/eliottcassidy2000/each-problem/commit/aa9baa33f71a78ef27fb8d098f286043bcb6ae48). Use E(y)=2y and O(y)=(2y−1)/3 with debt steps −4,+3 inside [0,13]. Start at a marked debt 0 or 7 and read seven steps at a time. At block boundaries write debt 7i and X=3^i y for i=0 or 1. Every allowed block i→u is

    X'=(128X−c)/81.

Indeed its odd count is 4+u−i, and c=3^i times the ordinary affine offset. Every infinite word determines two addresses given by the **same** series

    Σ_{n≥0} (81/128)^n c_n/128

in the reals and in the 3-adics. The ternary one is the unique scaled starting point with the prescribed integral inverse letters: pull back the tail by (81X'+c)/128, noting that c is divisible by 3^i and reversing each individual step preserves ternary integrality. Conversely iteration gives the series. The real address is the unique scaled initial value giving bounded real scaled states. It need not coincide arithmetically with the ternary one.

**Claim.** Fix the initial debt. Each pair of addresses has at most two infinite words. The set of ternary addresses admitting a pair of distinct words with the *same real address* has exact ternary Hausdorff dimension log(1+√3)/log 81. This upgrades the two-state 4,7 example to a classification under the indicated extra mark. It is not an upper bound on ambiguity for the ternary coordinate alone.

## Exact pruning certificate

For words sharing the ternary address, D=X_B−X_A begins at zero and stays an ordinary integer: D'=(128D+c_A−c_B)/81 and ternary integrality enforces exact division. Equality of real addresses is equivalent to this integer difference staying bounded: expanding the recurrence gives the real difference as the limit of (81/128)^n D_n up to sign, and equal real addresses make D the difference of two bounded tails. Offsets range from 222 to 858, so |D|≤636/47<14 for every bounded pair. Conversely once |D|≥14, the excess over 636/47 grows by at least 128/81 per block.

Enumerate triples (i_A,i_B,D) reachable from either diagonal root, retaining this bound, integral differences, and 3|D' if both output levels are high. This is a necessary graph, so pruning it cannot discard any genuine infinite pair. It has 76 vertices and 385 edges counted with words. Synchronously deleting dead ends leaves 18,14,12,10,10 vertices. The only diagonal-to-diagonal edges are identical words (counts 5,8,13,21, the single-path counts). After a split, up to exchanging the arms, the only possible surviving path enters (1,0,2) or (1,0,5), with

    (1,0,2) → (1,0,5) → (0,1,7).

It then stays at levels (0,1), with differences 4 and 7 and adjacency [[0,2],[1,2]] in that order. Three distinct words sharing both coordinates are impossible: beyond the last first separation of the three pairs, all three levels must be pairwise different, but only two are available.

## Dimension

Each split prefix is finite, hence there are countably many. For a given prefix, k more core blocks give O((1+√3)^k) possibilities, each fixing at least 4k trits of the core input. This proves the upper bound by countable stability.

The complete core table with initial X_A modulo 243 is

    D D'  A        B        X_A
    4 7   OOOEEOE  EOEOEOO   80
    4 7   OOOEOEE  EOEOOEO  107
    7 7   OOEOEOE  OOEEEOO  125
    7 4   OOEOEOE  OOEOEOE  125
    7 7   OOEOOEE  OOEEOEO  152

Every edge maps its displayed cell bijectively to X'_A=2 mod 3, with X_B=X_A+D divisible by 3 on input and output. Thus every infinite edge path lifts. At the double cell 125 the first A word agrees but the next cells are disjoint (80,107 versus 125,152). A cylinder modulo 3^(4k+1) starting from a given core state meets at most two k-edge prefixes, since only the last edge can be undecided. Give edge s→t probability v_t/((1+√3)v_s) for a positive right Perron vector v. By telescoping the mass of each such cylinder is O((1+√3)^−k); bounding an arbitrary small ball by the preceding such cylinder yields the matching lower dimension.

To enter this core from root debt 7 take A: OOEOEEO | EOOEOEE and B: OEEOOEE | OOEOOEO. They give D=5 then D=7 and the indicated levels. Pulling back from any core input is legal by the reversed block formulas. For root debt 0 prepend OOOOEOE to both. These fixed affine similarities do not change dimension.

## Exhaustive replay (standard Python)

```python
from itertools import product
from collections import Counter,defaultdict
T=defaultdict(list)
for i in [0,1]:
 for w in product('EO',repeat=7):
  x=i*7;C=q=0
  for a in w:
   x+=3 if a=='O' else -4
   if not 0<=x<=13:break
   C=2*C+(3**q if a=='O' else 0);q+=a=='O'
  else:
   j=x//7;T[i].append((j,C*3**i, ''.join(w)))
def moves(i,j,D):
 for u,c,w in T[i]:
  for v,d,z in T[j]:
   b=128*D+c-d
   if b%81==0 and (u*v==0 or b%243==0):
    yield (u,v,b//81)

def graph(cap=13):
 Q={(0,0,0),(1,1,0)}; G={}
 while Q:
  u=Q.pop()
  G[u]=Counter(v for v in moves(*u) if abs(v[2])<=cap)
  Q.update(set(G[u])-set(G))
 return G
G=graph()

R=set(G)
assert (len(R),sum(sum(t.values()) for t in G.values()))==(76,385)
for n in (18,14,12,10,10):
 R={u for u in R if R & G[u].keys()}
 assert len(R)==n
for u in sorted(R):
 print(u, sorted((v,m) for v,m in G[u].items() if v in R))
for D in (4,7):
 for u,c,w in T[0]:
  for v,d,z in T[1]:
   b=128*D+c-d
   if (u,v)==(0,1) and b in (4*81,7*81):
    print(D,b//81,w,z,pow(128,-1,243)*(c-b)%243)
```

This argument is about paired formal addresses, not the existence of infinite inverse rays at one positive integer or forward descent. In particular the [Plasma window-law argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1637-L1732) controls selected distributions of letters; it does not force equality of the two real tails or the same ternary start.
