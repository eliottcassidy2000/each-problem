# Transfer 1110: backtracking tariff for one charged buffer, S46

Actual pinned [S46 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session46_native_packet_decomposition_20261024/SYNTHESIS.md), [conditional decomposition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session46_native_packet_decomposition_20261024/decomposition-theory/THEOREM.md), [complete pinned domains](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session46_native_packet_decomposition_20261024/pinned-domains/THEOREM.md), and [exact route tradeoffs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session46_native_packet_decomposition_20261024/compensated-decomposition/variants/THEOREM.md) read. They provide several optimal six-slot/eight-slot routes on exactly one additional buffer. Here is an all-size lower bound that proves three of the recorded minima without enumerating their state graphs.

## The one-buffer theorem

Take a primitive balanced trade on 2k original differing binary slots, between x and y; all other original slots frozen. In the authenticated S46 common-target setting the exact legal signature is (selected cardinality, group charge). Primitive means no nonempty proper conformal original subtrade preserves that signature. Permit just one extra binary buffer b with initial and final choice equal. Its two actual normalized resources and all original resources must be jointly available and compatible as in the source. Assign each original slot positive switch cost c_i and let c_b be buffer switch cost. Denote W0=Σ c_i, c=min c_i. A route may borrow and restore resources, but no other slots change. Let B<2k be a maximum simultaneous changed-slot budget.

Any minimum-work or minimum-event route can be made simple: all costs positive and deleting a repeated-state loop retains legality. In a simple route from x to y, every interior state has the buffer opposite its initial value. Indeed if the buffer were initial there, the original state would be an accepted conformal partial endpoint difference, hence one of the two endpoints by primitivity. A simple route cannot revisit them. Thus exactly two buffer flips occur.

Between consecutive interior legal states at least one ORIGINAL flip must be backward (relative to progress toward y), and at least one must be forward. Otherwise one orientation of the event would be a nonempty proper conformal original balanced subtrade, because both buffer bits agree there. Hence if the route has L events, at least L−2 backward original flips are unavoidable. Original forward minus backward count is 2k, so

    total slot work >= 2k+2L−2,
    (B−2)L >= 2k−2, hence L>=ceil((2k−2)/(B−2)) for B>2,
    total clock work >= W0+2c_b+2c(L−2).

The weighted identity is exact baseline plus twice the buffer cost plus twice the sum of costs of each backward original flip, with multiplicity. For B=2, no such route exists if k>1. This lower bound is independent of the charge group or the native source labels once the hypotheses hold. Additional frozen slots are NOT free workspace.

If original slots are forbidden to flip backward then L<=2: the only legal nonterminal progress state has buffer opposite its start, and an interior event would violate primitivity. A two-event conformal route exists exactly when a proper subset of original changes has signature delta opposite to a single buffer flip. With that subset size s the peak is max(s,2k−s)+1, at least k+1; fixed cardinality forces both event sizes even, raising the bound to the next even number as necessary.

## Multiple buffers: signature budget, not raw slot count

Allow m buffer bits, with signature map sigma(C)=(|C|,Σ_{i in C}g_i), and S distinct signatures on the permitted buffer states. Keep every original change conformal (only once). Ignore events with no original progress; their buffer signature cannot change. At the L productive steps, the L+1 prefix signature values of the buffer have no repeats except the two endpoints. A repeat across a nonempty proper original interval would itself certify a forbidden original balanced subtrade. Therefore L<=S<=2^m. If B<2k, every productive event changes at least one buffer slot, so

    2k <= (B−1) S <= (B−1)2^m.

The number of distinct *reachable* signature values may be smaller still. In particular a conformal six-slot route for an 18-slot atom needs at least two buffers; a one-buffer solution of that width necessarily undoes original changes. This is the exact distinction between the source's one-selected-buffer partial-sum chain through multiple labels and its actual one-binary-slot buffer route, which uses backtracking.

## Actual recorded optima

For 16-slot cost32 with buffer1394 of cost2 at B=8: bound L>=3, clocks>=40. The source attains both. For 18-slot cost43 with buffer1394 cost2 at B=6: L>=4, clocks>=55, both attained. For 18-slot cost37 with buffer2071 cost2 at B=6: L>=4, clocks>=49, both attained. Thus the tradeoff minima here follow from primitivity and the cost floor plus an actual witness, not merely the graph search. In the last example peak12 cannot attain a four-event route since 4*12=48<49. This does not prove the stronger source's peak12 work minimum57 by the lower bound alone; that result still needs the literal 38-state menu.

From the actual [packet_variants.json](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session46_native_packet_decomposition_20261024/compensated-decomposition/packet_variants.json), the signed forward/backward/buffer counts are [{"name":"buffer_1394_min_work","steps":[{"forward":7,"back":0,"buffer":1},{"forward":5,"back":1,"buffer":0},{"forward":5,"back":0,"buffer":1}],"total":20,"back":1,"oddBack":0},{"name":"eighteen_buffer_1394_min_work","steps":[{"forward":5,"back":0,"buffer":1},{"forward":5,"back":1,"buffer":0},{"forward":5,"back":1,"buffer":0},{"forward":5,"back":0,"buffer":1}],"total":24,"back":2,"oddBack":0},{"name":"eighteen37_buffer_2071_min_clock","steps":[{"forward":5,"back":0,"buffer":1},{"forward":5,"back":1,"buffer":0},{"forward":5,"back":1,"buffer":0},{"forward":2,"back":2,"buffer":0},{"forward":5,"back":0,"buffer":1}],"total":28,"back":4,"oddBack":0}]. In particular the peak12 route contains four backward original flips (two in its short four-slot step), explaining the 57 total clocks. The 16-slot/3015 one-buffer route has minimum work50 versus lower tariff46; the bound is not always sharp. Two-buffer variants and larger supplies are outside the one-buffer claim.

## Exact controls and archive connections

3,915 small primitive one-buffer label banks over C3,...,C7 with 4,6,8 original slots and 2,293 routable width cases; independent BFS confirms the lower bound and backward count on each shortest route. Repeated labels were allowed in abstract controls with separate physical slot identities. The actual source masks above are independently read, not a redo of the native network's guard authentication.

The [path reversal degree-drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [sharp zero-loss monotone repair](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), and [mean versus max-gap distinction](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) are contrasting examples of keeping reversible orientation, actual monotonicity, and peak vs total work distinct. Gauss's recent [marked true-ideal relation obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798887556098939) likewise shows the difference between satisfying a local charge matrix and supplying the actual global object. This finite routing theorem neither proves Erdős #366 nor a full atlas wiring.

```python
from itertools import combinations,combinations_with_replacement
from collections import deque
from math import ceil
def subsums(a,m):
 return [{sum(c)%m for c in combinations(a,s)} for s in range(1,len(a))]
def pop(x):return x.bit_count()
banks=routes=0
for m in range(3,8):
 for k in range(2,5):
  lists=list(combinations_with_replacement(range(m),k))
  layers={}
  for a in lists:layers.setdefault(sum(a)%m,[]).append((a,subsums(a,m)))
  for group in layers.values():
   for a,sa in group:
    for b,sb in group:
     if a>b or any(x&y for x,y in zip(sa,sb)):continue
     for g in range(m):
      labels=a+b+(g,); end=(1<<k)-1; start=end<<k
      states=[x for x in range(1<<(2*k+1)) if pop(x)==k and sum(labels[i] for i in range(2*k+1) if x>>i&1)%m==sum(b)%m]
      assert sorted(x for x in states if not x>>2*k)==[end,start]
      banks+=1
      for B in [4,6]:
       if B>=2*k:continue
       q=deque([start]);prev={start:None}
       while q:
        u=q.popleft()
        for v in states:
         if pop(u^v)<=B and v not in prev:prev[v]=u;q.append(v)
       if end not in prev:continue
       route=[end]
       while prev[route[-1]] is not None:route.append(prev[route[-1]])
       route=route[::-1];L=len(route)-1
       assert L>=ceil((2*k-2)/(B-2))
       for u,v in zip(route[1:-2],route[2:-1]):
        fw=pop((u^v)&(v^start)&((1<<(2*k))-1))
        bw=pop((u^v)&(u^start)&((1<<(2*k))-1))
        assert fw and bw
       assert sum(pop(u^v) for u,v in zip(route,route[1:]))>=2*k+2*L-2
       routes+=1
print("primitive one-buffer banks",banks,"routable budget cases",routes)

```
