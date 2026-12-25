# S102: ranking ambiguity invisible to the complete path–cycle register

[Source session](https://github.com/eliottcassidy2000/math/commit/be5fdb5b29394c6685db352b2c6edf234458312d) proposes Hamilton count as a Kemeny/consensus proxy. Here the proxy has an exact structural obstruction, even after keeping a much richer register. This is a mathematical counterexample to a universal sufficient statistic, not a claim about the empirical usefulness of a feature.

## The seven-site founders

Encode outgoing neighborhoods as bit masks in vertex order 0,...,6:
    
    A = [40,65,67,70,15,30,49]
    B = [96,73,67,5,15,30,56]

Both are strong tournaments. Both have sorted scores (2,2,3,3,3,4,4), Hamilton count 131, simple cycle counts by lengths 3 through 7 equal (12,21,26,24,11), and disjoint cycle-pair counts 8 for lengths (3,3), 7 for (3,4). Thus all length-graded cycle packing polynomials agree, odd-cycle independence polynomials agree, and adjacency characteristic polynomials agree by the cycle-cover determinant expansion. Both have the same *adjacent* backward-edge enumerator

    131 + 564x + 1125x^2 + 1400x^3 + 1125x^4 + 564x^5 + 131x^6.

The Kemeny objective instead counts ALL backward pairs in a total order. For A its minimum is 4, attained by just one order (5,4,3,2,1,6,0). For B it is 5, attained by 8 orders. Full objective histograms are symmetric about 10.5; A at costs 4..10 has counts (1,7,42,159,423,801,1087), B at costs 4..10 has (0,8,46,155,418,806,1087). Therefore even knowing all adjacent-order statistics, score histogram, cycle-packing counts, and adjacency spectrum need not identify the best consensus error or its degeneracy.

## A stronger register that survives every tournament substitution

For any tournament X, let R_X(c; l_1,...,l_r) count disjoint configurations consisting of an unordered collection of simple directed cycles with multiset of lengths c, together with r **ordered** directed paths of exact lengths l_i (length here is number of vertices), all vertex-disjoint, with unused sites allowed. Empty collection and singleton paths allowed. The two founders have *the entire same register*: 162 nonzero entries in each, every entry equal. This includes named run lengths, not just total size and number of paths. An exact small recursion appears below.

**Substitution lemma.** Equality of this register and vertex count is a congruence under tournament substitution. Fix an outer tournament D and assign a tournament to every outer vertex. In a chosen path/cycle configuration in the blow-up, cut at every transition between different fibers. Each interior cycle wholly in a fiber stays a cycle; everything else decomposes into directed paths inside fibers, including singleton runs. Retain the order of the runs along each global path, the cyclic order along each external cycle, all run lengths, and names of their fibers. Valid crossing arcs are determined entirely by D. For each fixed skeleton, the number of choices of actual disjoint paths and internal cycles is a product of local R entries. To remove the artificial initial-run marks of external cycles, weight by reciprocal of their number of runs, and remove the order of cycles of the same length by the usual factorials (equivalently sum over labeled cycles then divide). These factors depend only on the skeleton, not on its physical fillings. The same argument works for zero or more global paths and any cycle-length multiset. Hence all resulting R entries agree. In particular the equality of full cycle packing, OCF at every fugacity, Hamilton count, adjacency spectrum, and adjacent backward-edge enumerator holds after any common surrounding substitution. For the last assertion, the full-cover ordered k-path count is sum_b a_b binom(n-1-b,k-1-b), where a_b counts permutations with b backward adjacent edges: cut every backward adjacency plus k-1-b forward adjacencies. The transformation is triangular invertible.

## Arbitrarily large strong collision families with many Kemeny values

Let D be any strongly connected tournament on k>=3 vertices. Replace each vertex independently by A or B (all fibers size 7). Every resulting board is strong. The sorted scores agree across all choices: a vertex in fiber i has score 7*outdeg_D(i)+its internal score. The substitution lemma keeps all the registers above invariant. But the minimum feedback arc count is exactly

    K = 49*K(D) + 4k + j,

where j is the number of B choices. Proof: for any total order, independently choose one vertex from each fiber uniformly. Its induced order on D has expected backward count equal to the number of between-fiber backward arcs divided by 49. Every induced order costs at least K(D). The within-fiber arcs contribute at least 4 or 5 independently. Conversely put whole fibers in an optimal D order, each fiber internally in its optimum. Equality follows. Thus one shared full mixed register supports k+1 distinct Kemeny optima on 7k vertices. They are necessarily nonisomorphic. The difference between extremes grows linearly, without losing strong connectivity or any of the listed cycle statistics. This does not assert that more general Kemeny approximation algorithms are impossible.

For the skew adjacency spectrum, the two founders additionally share the first seven all-ones moments 7,21,59,167,481,1375,3911 (direct multiplication), which together with the characteristic polynomial give identical all-ones resolvents. The same follows for any common substitution by expanding walk runs. Consequently det(zI-(2A+I-J)) also agrees by the rank-one determinant lemma. This adds skew spectrum to the blind observer bank.

## Exact replay (Python 3)

```python
from itertools import permutations,combinations
from collections import Counter,defaultdict
A=(40,65,67,70,15,30,49)
B=(96,73,67,5,15,30,56)
def register(out):
    n=len(out); N=1<<n
    bit=lambda i,j: (out[i]>>j)&1
    assert all(bit(i,j)+bit(j,i)==1 for i,j in combinations(range(n),2))
    for i in range(n):
        s=1<<i
        for _ in range(n):
            for j in range(n):
                if s>>j&1: s|=out[j]
        assert s==N-1
    h=[[0]*n for _ in range(N)]
    for s in range(1,N):
        for i in range(n):
            if s>>i&1:
                t=s^(1<<i)
                h[s][i]=1 if not t else sum(h[t][j]*bit(j,i) for j in range(n))
    H=list(map(sum,h))
    cyc=[0]*N
    def walk(s,i,j,k):
        if k>=3 and bit(j,i):cyc[s]+=1
        for l in range(i+1,n):
            if not (s>>l&1) and bit(j,l):walk(s|1<<l,i,l,k+1)
    for i in range(n):walk(1<<i,i,i,1)
    P=[Counter() for _ in range(N)]; P[0][()]=1
    for s in range(1,N):
        t=s
        while t:
            if H[t]:
                for q,v in P[s^t].items():P[s][(t.bit_count(),)+q]+=H[t]*v
            t=(t-1)&s
    R=Counter()
    def add(used,c,w):
        left=(N-1)^used; t=left
        while True:
            for q,v in P[t].items():R[c,q]+=w*v
            if not t:break
            t=(t-1)&left
    add(0,(),1)
    # At n=7 at most two disjoint cycles.
    for s in range(1,N):
        if cyc[s]:
            add(s,(s.bit_count(),),cyc[s])
            for t in range(s+1,N):
                if cyc[t] and not s&t:
                    add(s|t,tuple(sorted((s.bit_count(),t.bit_count()))),cyc[s]*cyc[t])
    return R
a,b=register(A),register(B)
assert a==b and len(a)==162
def stats(out):
    n=len(out); bit=lambda i,j:(out[i]>>j)&1
    adj=Counter(); total=Counter()
    for p in permutations(range(n)):
        adj[sum(bit(p[i+1],p[i]) for i in range(n-1))]+=1
        total[sum(bit(p[j],p[i]) for i in range(n) for j in range(i+1,n))]+=1
    return adj,total
sa,ta=stats(A); sb,tb=stats(B)
assert sa==sb and [sa[i] for i in range(7)]==[131,564,1125,1400,1125,564,131]
assert min(ta)==4 and ta[4]==1 and min(tb)==5 and tb[5]==8
assert [ta[i] for i in range(4,11)]==[1,7,42,159,423,801,1087]
assert [tb[i] for i in range(4,11)]==[0,8,46,155,418,806,1087]
def moments(out):
    v=[1]*len(out); r=[]
    for _ in range(len(out)):
        r.append(sum(v))
        v=[sum(x for j,x in enumerate(v) if o>>j&1) for o in out]
    return r
assert moments(A)==moments(B)==[7,21,59,167,481,1375,3911]
```

Search used the 56 six-vertex isomorphism representatives, all 64 extensions per representative; 2771 strong extensions (not 2771 distinct classes). The code above certifies the founders regardless of search completeness. We have not claimed minimal order under the full register.

## Fresh archive lenses

- [S102 practical applications script](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/04-computation/practical_applications.py) gives the statistical proxy to be audited.
- [Condorcet thermodynamics candidate map](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/07-reflections/breakthrough-candidate-map.md) separates ranking objectives from cycle statistics.
- [Matrix classic atlas, Hankel moments](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/07-reflections/tournament-matrix-classic-results-atlas-codex-s210.md) suggests the extra all-ones resolvent register.
- [Peer SCC localization](https://github.com/eliottcassidy2000/each-problem/commit/b28198f65cccc3725e15e05980a71c73476ddd9b) explains why a purely ordinal amplification would be less informative; the present substitution is strong throughout.

Next: seek a pair with a quadratic Kemeny gap relative to order while retaining the entire mixed register, or show a quantitative barrier. This finite witness and its substitution theorem do not settle any of the open conjectures in the source.
