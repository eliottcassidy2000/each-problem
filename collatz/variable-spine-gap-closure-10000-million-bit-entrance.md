# Finite gap closure for the variable-spine Collatz renewal: 10,459 states, one recurrent component

2026-12-24. Extend [the variable-spine decoder and million-bit bound](https://github.com/eliottcassidy2000/each-problem/commit/faf72630c3753139529c4b29829d2ba6b2ea789c). This addresses a finite-controller counterpart to [Hadamard's reversible scalar rail](https://github.com/eliottcassidy2000/each-problem/commit/4cc804eb8c7495f44e6f6b442da15da8d07e991d): a finite gap control can have arbitrary path choices without realizing an infinite ordinary scalar. Gauss's [cardinality-profile decomposition](https://github.com/eliottcassidy2000/each-problem/commit/711f0f02e6c630a3d3cbe5df064235c51c6a3b58) likewise computes an exact observable over a decomposed structure rather than recovering every physical state.

## Result

For the variable macro words 00 E 11 and 11 E 00 with gap 32u+3, let H=(x+36u+4)/12 be an integral positive scalar at a macro boundary. From any 0<=u<=10000, an infinite physical renewal must enter the two-state component {16,36} in at most eleven macros. Exactly 4,208 of these 10,001 initial gap values even admit infinite paths in the enlarged gap-only graph (not necessarily physical). All remaining 5,793 cannot renew indefinitely for any scalar.

Moreover EVERY initially integral positive H for these starting gaps that supports infinite renewal must obey

    H+1 > 2^1015726.

This is a finite-gap exclusion plus a conditional lower bound, not a proof of Collatz or of exclusion of all large scalar sources.

## Exact graph construction

At each u, run the positive minus orbit from Z=9u+1 until its first repeat. At time n with j odd departures, the eight exits in the preceding proof give (A_exit,C_exit,w_exit) in the table below; an exit produces v=(A_exit Z-C_exit)/128. Record a labelled edge (v,n,a) where a=2+j+w_exit, provided v>=0. For an actual macro n=nu_2(H) and H'=(3^a/2^(n+7))H+5/128. The graph deliberately forgets the scalar check, hence is a rigorous supergraph of the possible renewals.

Start the worklist with every u from 0 through 10000; add every new edge target until closed. The resulting graph has 10,459 vertices, 40,159 labelled edges, maximum gap 23,458,851, maximum visited Z=211,129,660, and maximum minus preperiod-plus-period last index 198. No orbit cutoff is used: every visited orbit closes. Their cycle counts are 3467 for 1, 3389 for (5,7,10), 3603 for (17,25,37,55,82,41,61,91,136,68,34). As proved in the preceding note, every exit on any of these three cycles goes to 0, which has no exit. Thus later visits to the same cycle cannot create a productive target; the finite graph covers every infinite path even if n is arbitrarily large on dead exits.

Remove all sinks iteratively, including vertices whose entire outgoing edge bank becomes removed. Exactly 4458 vertices survive; 4208 of them are in the initial interval. Any infinite path remains in this set. Now repeatedly remove indegree-zero vertices within that set, leaving exactly {16,36}. These two vertices have no other surviving outgoing targets. Hence all other surviving vertices form an acyclic transient graph, and longest-path dynamic programming gives entry time at most eleven. This is an exact reachable closure, not an assertion about every possible large gap.

Furthermore, write m_e=3^a/2^(n+7) for an edge's scalar multiplier. Since H'+1=m_e H+133/128, we have H'+1<=max(m_e,133/128)(H+1). Assign core weight 1, and compute the maximum product of these rational factors over transient paths to the core in reverse topological order. The worst of the initial interval is u=6593, with maximum rational product
10100089087901971990356710664448854426980697648249 / 178405961588244985132285746181186892047843328,
which is strictly less than 2^16. (This is an upper envelope, not a realized scalar trajectory.) At core entry H_*+1<2^16(H+1), unless already in the core, where the same inequality is immediate.

The preceding core theorem takes K=144H_*/(4096u_*) and F=7153K+20; because u_*>=16, F+25<16H_*+45<=32(H_*+1) for integral H_*>=1. Its million-bit result F+25>2^1015747 therefore gives H+1>2^(1015747-21)=2^1015726. All future activity in the core is a bounded binary deposit at slope 3^12/2^19, not a free reversible counter. This is not an upper bound on the first macro length before the integral H register exists.

## Reproducible integer certificate

The graph counts, cycle classification, sink/core deletion, maximum depth and rational weight envelope were computed using exact integer arithmetic (the graph coordinates are below 2^53; the rational comparison used arbitrary precision). The following independent Python replay builds the entire certificate without external data:

```python
from fractions import Fraction
from collections import Counter, deque
T={17:(1,17,0),7:(3,21,1),49:(3,19,1),3:(9,27,2),
   6:(3,18,1),88:(9,24,2),102:(9,22,2),44:(27,36,3)}
Q=list(range(10001)); seen=set(Q); G={}; cycles=Counter()
maxz=maxn=0
for u in Q:
    z=9*u+1; hist=[]; visit={}; n=j=0; es=[]
    while z not in visit:
        visit[z]=n; hist.append(z)
        maxz=max(maxz,z);maxn=max(maxn,n)
        if z%128 in T:
            b,c,w=T[z%128]; v=(b*z-c)//128
            assert (b*z-c)%128==0
            if v>=0:
                es.append((v,n,2+j+w))
                if v not in seen: seen.add(v);Q.append(v)
        j+=z%2; z=(3*z-1)//2 if z%2 else z//2; n+=1
    cyc=hist[visit[z]:]; k=cyc.index(min(cyc))
    cycles[tuple(cyc[k:]+cyc[:k])]+=1
    G[u]=es
assert cycles=={(1,):3467,(5,7,10):3389,
 (17,25,37,55,82,41,61,91,136,68,34):3603}
assert (len(G),sum(map(len,G.values())),max(G),maxz,maxn)==(
 10459,40159,23458851,211129660,198)
rev={u:[] for u in G}
for u,es in G.items():
  for v,n,a in es: rev[v].append(u)
out={u:len(G[u]) for u in G}; active=set(G)
dead=deque(u for u in G if out[u]==0)
while dead:
  u=dead.popleft();active.remove(u)
  for v in rev[u]:
    out[v]-=1
    if out[v]==0: dead.append(v)
assert (len(active),sum(u<=10000 for u in active))==(4458,4208)
ind={u:sum(v in active for v in rev[u]) for u in active}
top=[u for u in active if not ind[u]];core=set(active)
for u in top:
  core.remove(u)
  for v,n,a in G[u]:
    if v in active:
      ind[v]-=1
      if not ind[v]:top.append(v)
assert core=={16,36}
assert all(v in core for u in core for v,n,a in G[u] if v in active)
D={u:0 for u in core}; W={u:Fraction(1) for u in core}
for u in reversed(top):
  es=[(v,n,a) for v,n,a in G[u] if v in active]
  D[u]=1+max(D[v] for v,n,a in es)
  W[u]=max(max(Fraction(3**a,2**(n+7)),Fraction(133,128))*W[v]
           for v,n,a in es)
assert max(D.values())==11
M=max(w for u,w in W.items() if u<=10000)
assert M==Fraction(10100089087901971990356710664448854426980697648249,
                   178405961588244985132285746181186892047843328)
assert M<2**16
```

## Three archive lenses

- [Endpoint-protection graphs](https://github.com/eliottcassidy2000/math/commit/3c49d52fccd892bccd49c50c0c283e8a4c43e5f9) distinguish endpoint incidences from a scalar speed-list gap; the sink elimination here prices actual permissible exit endpoints before attaching H.
- [Formal dominant/compressed endgame](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1677-from-kind-pasteur-2026-07-04-kps-2026-07-04-s6-formal-endg.md) motivates isolating a finite confinement core after transient branches are discharged. Here the core genuinely reduces to two named gaps, with an exact entrance budget.
- [Marked-root etale map with missing locus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2664-from-death-star-2026-07-20-death-star-s74-consultation.md) cautions against upgrading local lifts to a global bijection. The gap graph likewise has legal paths whose scalar congruences may lack a common ordinary source.

Next: enlarge the starting-gap range or prove a uniform decreasing potential outside the recurrent core. For the distinct divisible-by-five reversible scalar rail, the exact future cylinders still do not force one bounded source: the graph obstruction here uses additional gap information, absent in that scalar-only model.