# First prime tournament failure of the excess-two connectivity law

This extends the [three-shore excess-two separation](https://github.com/eliottcassidy2000/each-problem/blob/213e8deab09b163079ca70fcb7c2ac48dbd7d6f3/research/ferrers-excess-two-first-vertex-arc-separation.md) and independently confirms [Lagrange's 13-site prime witness](https://github.com/eliottcassidy2000/each-problem/commit/49ca1d4c54b4f1ff98b75d15ab8b1f5f706714a7). It answers the minimal-order question for the exact fixed-order Ferrers budget.

On the carousel of n=2k+1 reverse a set E of arcs so every vertex stays regular and the number of backward arcs exceeds k(k+1)/2 by exactly two. For a cycle of length l and winding w, its contribution is l−2w≥1 because its clockwise steps are at most k. The regularity condition makes E Eulerian; a simple-cycle decomposition therefore consists of a single cost-two cycle or two edge-disjoint cost-one cycles. Conversely any such union gives a regular excess-two board. This proves the enumeration is exhaustive, independent of how many decompositions a union has.

**Theorem (finite exhaustive classification).** For k=1,2,3 regular tournaments cannot lose k-vertex connectivity. If A→B is a cut after deletion of d sites, regularity gives |A|,|B|≤d by summed cut balances, hence d≥ceil(n/3)≥k. For k=4,5,6 the exact counts are:

| n | labelled excess-two boards | rotation orbits | fail k-vertex-connectivity | failing rotation orbits | prime failing boards |
|---|---:|---:|---:|---:|---:|
|9|1,197|135|3|1|0|
|11|8,250|750|33|3|0|
|13|50,960|3,920|221|17|78|

In particular 13 is the first possible order of a *prime* (indecomposable) regular excess-two board failing full vertex connectivity. There are exactly six rotation orbits of prime failures at order 13. This does not assert six isomorphism types.

**Named witness.** With vertices 0,...,12, reverse the 6-cycle 0→6→9→2→5→10→0. It has winding 2, cost 2. Delete D={0,1,10,11,12}; all arcs point from A={2,3,4,5} to B={6,7,8,9}. Each vertex still has indegree and outdegree six, so arc connectivity is six, vertex connectivity is five by ceil(13/3). The outgoing row masks in ordinary vertex order are
1086,252,984,1008,2016,3012,7553,7937,7683,7235,6190,4127,63,
where bit j marks an arc to j. Every one of its 78 unordered pairs closes to the whole vertex set in at most three strict enlargement rounds under adjoining any distinguishing vertex: the closure is the least module containing the pair. Thus no proper nonsingleton module exists. This gives a one-cycle example and an independent route to the same onset as the peer.

The six prime rotation representatives at order 13 are recorded here as base-13 directed arc codes 13u+v, with cut bitmasks A and D:
```
[
  {
    "E": [
      6,
      31,
      75,
      87,
      119,
      130
    ],
    "A": 60,
    "D": 7171,
    "multiplicity": 13
  },
  {
    "E": [
      6,
      18,
      75,
      87,
      118,
      130
    ],
    "A": 960,
    "D": 62,
    "multiplicity": 13
  },
  {
    "E": [
      6,
      17,
      62,
      74,
      90,
      118,
      130,
      161
    ],
    "A": 7169,
    "D": 992,
    "multiplicity": 13
  },
  {
    "E": [
      6,
      17,
      62,
      73,
      90,
      105,
      130,
      161
    ],
    "A": 30,
    "D": 7681,
    "multiplicity": 13
  },
  {
    "E": [
      6,
      17,
      61,
      73,
      90,
      105,
      117,
      161
    ],
    "A": 30,
    "D": 7681,
    "multiplicity": 13
  },
  {
    "E": [
      6,
      17,
      34,
      62,
      74,
      90,
      105,
      119,
      130,
      161
    ],
    "A": 7169,
    "D": 992,
    "multiplicity": 13
  }
]
```

**Replay algorithm.** For each cost c∈{1,2}, every winding w≥1 with l=2w+c≤n is represented by all weak compositions of kc−w into l slots of size at most k−1, giving steps k−d_i. Reject repeated residues and deduplicate sorted actual edge sets. Union the two cost-one sets only when they are disjoint; deduplicate those unions together with the cost-two cycles. Rotate each union and keep exactly one representative with its actual orbit size. For each representative, test A of sizes 3 through k−1. Let D(A) be the union of all external vertices sending an arc into A. Then the board fails k-connectivity iff some |D(A)|<k: any cut after fewer than k deletions has shores of size at least 3 and at most k−1 by regularity, and all such external incoming neighbors must be deleted. Conversely D(A) itself leaves a nonempty opposite shore. For every failing representative, compute closures of pairs. The following standalone Python implements the replay (the reported counts were obtained by the equivalent bitmask implementation):
```python
from itertools import combinations

def comps(s,l,k):
    if l==1:
        if 0<=s<k: yield (s,)
        return
    for a in range(min(k-1,s)+1):
        for b in comps(s-a,l-1,k): yield (a,)+b

def cycles(k,c):
    n=2*k+1; out=set()
    for w in range(1,(n-c)//2+1):
        l=2*w+c
        for ds in comps(k*c-w,l,k):
            verts=[0]
            for d in ds[:-1]: verts.append((verts[-1]+k-d)%n)
            if len(set(verts))!=l: continue
            assert (verts[-1]+k-ds[-1])%n==0
            for shift in range(n):
                vv=[(v+shift)%n for v in verts]
                out.add(frozenset(n*a+b for a,b in zip(vv,vv[1:]+vv[:1])))
    return out

def census(k):
    n=2*k+1; full=(1<<n)-1
    base=[sum(1<<((i+j)%n) for j in range(1,k+1)) for i in range(n)]
    seen=set(); lab=orb=bad=borb=prime=0
    one=cycles(k,1); two=cycles(k,2)
    def all_unions():
        yield from two
        for E,F in combinations(one,2):
            if not E&F: yield E|F
    masks=[m for m in range(1,full) if 3<=m.bit_count()<=k-1]
    for E in all_unions():
        if E in seen: continue
        rots={frozenset(n*((e//n+z)%n)+(e%n+z)%n for e in E) for z in range(n)}
        seen.update(rots); size=len(rots); lab+=size; orb+=1
        rows=base[:]
        for e in E:
            a,b=divmod(e,n)
            rows[a]^=1<<b; rows[b]^=1<<a
        assert all(r.bit_count()==k for r in rows)
        def incoming(A):
            D=0
            for i in range(n):
                if A>>i&1: D |= full^(rows[i]|1<<i)
            return D & (full^A)
        if not any(incoming(A).bit_count()<k for A in masks):continue
        bad+=size; borb+=1
        def closure(a,b):
            M=(1<<a)|(1<<b)
            while True:
                old=M
                for i in range(n):
                    if M>>i&1: M |= rows[i]^rows[a]
                if old==M:return M
        if all(closure(a,b)==full for a,b in combinations(range(n),2)):
            prime+=size
    return lab,orb,bad,borb,prime

for k in (4,5,6):
    print(k,census(k))
```

Three archive lenses: [forbidden 2-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md), [flip-rank criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76), and [named endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The cut retains vertex names, while the [two-sheet counting quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798579043508079) concerns counting the entire defect support: these are different observers. No claim is made about general second-budget connectivity beyond this exhaustive range or a global Chan–Pak proof.
