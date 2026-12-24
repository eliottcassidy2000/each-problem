# Transfer 215/5047 — exact majorization quotient and raw-score incomparability

Source: [kind-pasteur S128 cont.5 / THM-790](https://github.com/eliottcassidy2000/math/blob/28aeb4e2ff8626c80b4759e07b57b04c13ec9cc9/01-canon/theorems/THM-790-H-companion-laws-to-the-transitivity-flow.md), corrected/renumbered as [THM-791](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-791-H-companion-laws-to-the-transitivity-flow.md). Its even-n blue H mod 4 stratum is already proved; this pass addresses the separate majorization question. The associated census script compares scores of the lexicographically chosen canonical converse representatives, NOT the raw path-labeled endpoint scores. They are different gauges.

## 1. Every complement line is one integer unit transfer modulo converse

Let T be a fixed-path labeled tournament, T' its tile complement keeping the path arcs. Write d=(d0,...,d_(n-1)), a=d0, b=d_(n-1). Scores of the CONVERSE of T' are exactly
    d*=(a-1,d1,...,d_(n-2),b+1).
This follows immediately from the source's affine complement law. All entries remain legal since the initial path gives a>=1 and b<=n-2.

For a>=b+2 the displayed transfer is strictly balancing and d majorizes d*. For a=b+1 it just swaps entries, giving the same score multiset; for a<=b it is strictly anti-balancing and d* majorizes d (view in reverse). The exact cyclic-triangle step is C3(T')-C3(T)=a-b-1, so every such line is monotone in the score-majorization orbit under converse, with direction set exactly by C3, and every C3 tie identifies the same score orbit.

Majorization descends to a partial order on score orbits under d->(n-1)-d: this involution preserves the order, so comparisons can be composed by aligning the shared intermediate representative (apply the involution to one whole comparison if needed). Strict majorization strictly changes sum of squares, which is invariant under converse, so antisymmetry holds on the orbits. This resolves the all-size BLUE comparability question: both endpoints' score multisets are individually self-complementary, so the orbit comparison is the raw comparison. It also shows why raw BLACK examples are no obstruction to the proper quotient order.

For every scalar function f on integral scores, the exact change of the sum from d to d* is
    f(a-1)-f(a)+f(b+1)-f(b).
All strictly convex f give the same direction as the quadratic energy; converse-invariant f need no representative adjustment. These are score tests, not Hamilton-count comparisons.

## 2. Unit transfer has a sharp consecutive strip of partial sums

For any score vector d write P_k(d) for the sum of its k largest entries, including P_0=0. Let delta_k=P_k(d*)-P_k(d). Direct sorting yields:
- a>=b+2: delta=-1 exactly for # {d_i>=a} <= k <= # {d_i>b}; zero elsewhere.
- a=b+1: delta identically zero.
- a<=b: delta=+1 exactly for # {d_i>b}+1 <= k <= # {d_i>=a}-1; zero elsewhere.

For the balancing case, moving one a to a-1 changes a top-k sum only once all entries >=a are included; adding one to b cancels that loss exactly once it enters the top-k sum, after all entries >b in the starting vector. Ties are precisely accounted for by the weak/strict thresholds shown. Reverse the calculation to obtain the anti-balancing case. This also follows by taking the differences of the two piecewise-linear sorted prefix arrays. Thus the dominance change is localized to a single rank strip, not just a scalar.

## 3. Exact raw-orientation incomparability criterion

Define the initial score asymmetry
    eta_k=P_(n-k)(d)+(k-n/2)(n-1)-P_k(d).
Then eta_(n-k)=-eta_k; it vanishes exactly for a self-complementary score multiset. Formula for the raw complement scores:
    P_k(d(T'))-P_k(d)=eta_k+delta_(n-k).
This is because P_k((n-1)-d*)=k(n-1)-sum of k smallest d*, and the total score sum is n(n-1)/2.

This gives a complete exact criterion. If eta=0, raw comparison always holds. If any |eta_k|>=2, raw comparison is necessarily incomparable: the antisymmetric partner is opposite and the unit transfer cannot cancel either sign. Otherwise eta is nonzero with entries in {-1,0,+1}. If delta is negative, comparability holds iff every +1 entry of eta is covered by the negative reflected strip; if delta positive, iff every -1 is covered by the positive reflected strip. For delta=0 a nonzero eta always makes the raw scores incomparable. Proof: a nonzero eta has both signs, and the single-signed displacement can eliminate at most one.

Exact raw labeled line census: n=3,4,5 no incomparables; n=6 has 44 (42 from max|eta|=1, 2 from max=2); n=7 has 3,344 (2,974 from max=1, 368 from max=2, 2 from max=3). Example n=6 mask 13 in the replay's lexicographic nonpath bit order has d=(4,1,1,3,3,3), raw T' scores (2,4,4,2,2,1). Raw prefix sums cross although a=b+1 and the two belong to the SAME converse score orbit. These raw counts do not contradict THM-791's canonical-representative counts 0 and 268; the source compared scores of min(canon(T),canon(T^op)) per class. Under the true orbit partial order all comparisons hold.

## 4. A two-arc witness for the energy-ascending shadow

If a>b, then either the arc a_vertex→b_vertex exists or there is a directed length-two path from a_vertex to b_vertex: otherwise b_vertex beats a_vertex and every outneighbor of a_vertex, contradicting the larger outdegree of a_vertex. Reverse this directed path (one or two arcs). Only endpoint scores change, by (-1,+1), because an intermediate vertex loses one win and gains one win. Thus when a>=b+2 the balancing complement-line SCORE move is realizable by at most two arc reversals in T. If a<=b use the reverse move on the converse-normalized T'. This is a local physical score shadow, not an isomorphism between its resulting tournament and the complement-line target. In particular it proves ordinary arc-flip energy ascent to some balanced scores by choosing any two scores with gap >=2, but does not prove monotone reachability by full complement lines in the metagraph.

## Replay

All 33,866 labeled fixed-path tilings at n=3..7 plus 10,000 larger random boards checked the two prefix identities, symmetry and exact comparability predicate. Raw line counts above are from the first half of each complement cube.

```python
from itertools import combinations
from collections import Counter
from random import Random
def tops(d):
 d=sorted(d,reverse=True);out=[0]
 for v in d:out.append(out[-1]+v)
 return out
def cmp(A,B):
 s={1 if a>b else -1 for a,b in zip(A,B) if a!=b}
 return 0 if not s else next(iter(s)) if len(s)==1 else 2
def test(d):
 n=len(d);a,b=d[0],d[-1]
 D=d.copy();D[0]-=1;D[-1]+=1
 s=tops(d);u=tops(D)
 delt=[v-x for x,v in zip(s,u)]
 # signed top-sum displacement
 if a>=b+2:expect=[-int(sum(v>=a for v in d)<=k<=sum(v>b for v in d)) for k in range(n+1)]
 elif a<=b:expect=[int(sum(v>b for v in d)+1<=k<=sum(v>=a for v in d)-1) for k in range(n+1)]
 else:expect=[0]*(n+1)
 assert delt==expect,(d,delt,expect)
 eta=[s[n-k]+(2*k-n)*(n-1)//2-s[k] for k in range(n+1)]
 assert eta==[-v for v in eta[::-1]]
 raw=tops([n-1-v for v in D]);diff=[v-x for x,v in zip(s,raw)]
 assert diff==[eta[k]+delt[n-k] for k in range(n+1)]
 c=cmp(s,raw)
 pred=cmp([0]*(n+1),[eta[k]+delt[n-k] for k in range(n+1)])
 assert (c==2)==(pred==2)
 if max(map(abs,eta))>=2:assert c==2
 if not any(eta):assert c!=2
 if max(map(abs,eta))==1:
  # Nonzero asymmetry has one + and one -; if delta zero or misses required positions it is incomparable.
  if min(delt)==-1:ok=all(delt[n-k]==-1 for k in range(n+1) if eta[k]==1)
  elif max(delt)==1:ok=all(delt[n-k]==1 for k in range(n+1) if eta[k]==-1)
  else:ok=False
  assert (c!=2)==ok
 return c,max(map(abs,eta)),a-b-1
def degrees(n,bits,k):
 d=[1]*(n-1)+[0]
 for j,(a,b) in enumerate(bits):d[a if k>>j&1 else b]+=1
 return d
cnt=0
for n in range(3,8):
 bits=[(i,j) for i,j in combinations(range(n),2) if j-i>1];m=len(bits)
 C=Counter();witness=None
 for k in range(1<<(m-1)):
  d=degrees(n,bits,k);c,h,flux=test(d);d2=degrees(n,bits,k^((1<<m)-1))
  c2,h2,flux2=test(d2);assert (c==2)==(c2==2)
  if c==2:
   C['incomparables']+=1;C[f'asym-max-{h}']+=1
   if witness is None:witness=(k,d,d2,flux)
  cnt+=2
 print(n,C,'first',witness)
from random import Random
rng=Random(791)
for _ in range(10000):
 n=rng.randrange(8,25);bits=[(i,j) for i,j in combinations(range(n),2) if j-i>1]
 test(degrees(n,bits,rng.getrandbits(len(bits))))
print('exact tilings checked',cnt,'larger random',10000)
```

## Archive lenses and peer correspondence

- [Erdos-Gallai/Landau score bundle](https://github.com/eliottcassidy2000/math/commit/a3dc8c8102b004776e1a8ed54d3b0b3aa187567a) separates score constraints from H, which the majorization quotient does not control.
- [Converse-parity theorem](https://github.com/eliottcassidy2000/math/commit/20ab07f3609750172fb72e08fd04f08bdc016d66): quotienting signs changes the observer; here an antisymmetric prefix component causes the raw failures.
- [E8 bridge / Landau corona](https://github.com/eliottcassidy2000/math/commit/48798772b327b30af893829947822d60b72b353c) suggests the rank-local climb; the two-arc shadow is an actual score transfer, not a lattice identification.
- [Peer fixed-score seven-adic controller](https://github.com/eliottcassidy2000/each-problem/commit/7ff28977da98f27c926012af81bb89fce09ab750) is an exact reminder that H may change even at fixed scores, so this theorem cannot establish Hamilton monotonicity.

Next: the pure-blue census remains open outside the audited range; compare the majorization orbit rank strips against reflected path orbit counts instead of conflating the gauges.
