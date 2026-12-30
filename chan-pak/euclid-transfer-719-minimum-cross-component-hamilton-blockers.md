# Exact minimum cross-component arc blockers of Hamilton paths

Transfer 719, index4430, Klein S336. Source [THM-1430](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1430-the-tiling-class-metagraph-dictionary-and-which-tricks-pay.md) asks when a single arc can be avoided. Later [Boxeph S158](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/forced_arc_descent_boxeph_S158.py) already identifies forced arcs with consecutive singleton SCCs. We credit this, and extend it from individual edges to the exact minimum cross-component hitting sets and their entire equality family.

Let T have strong components C_1,...,C_l in their unique transitive order, sizes s_i, l>=2. A Hamilton path concatenates Hamilton paths of the components in order. Its cross-component arcs are precisely one arc at each consecutive boundary. Nonconsecutive cross arcs never occur. Let M=min_i s_i s_{i+1}. A cross blocker is a set of cross-component arcs meeting every Hamilton path.

**Theorem.** Minimum blocker size is M. Every minimum blocker has exactly one of these forms:
1. The complete cross rectangle C_i -> C_{i+1}, where s_i s_{i+1}=M.
2. Two consecutive minimum-product boundaries i and i+1. Their outer sizes are equal, say s_i=s_{i+2}=a, middle size b=s_{i+1}, M=ab. Choose nontrivial minimum vertex cover (A,B) of the middle component's bipartite Hamilton endpoint graph (starts on left, ends on right, edge iff an actual Hamilton path with those endpoints exists). Block all a incoming arcs at every start in A, and all a outgoing arcs at every end in B. Here |A|+|B|=b. Both A and B are nonempty; empty-shore cases reduce to type 1.

In particular, if k minimum-product boundaries exist, and p(C) denotes the number of minimum endpoint vertex covers of C, the exact number of minimum labeled blockers is
k + sum_{i: s_i s_{i+1}=s_{i+1}s_{i+2}=M} (p(C_{i+1})-2).
All sets counted are distinct. This is a named physical arc blocker, not a Hamilton-count extremum.

## Proof

Every strong tournament of size >=3 has a Hamilton cycle (Camion). For completeness, take a longest directed cycle. An outside vertex with mixed directions to it inserts into it at some adjacent two vertices; hence all outside vertices either dominate it or are dominated by it. Strong connectivity forces both kinds and an arc from the dominated class to the dominating class, letting both endpoints be inserted in place of one cycle arc. Thus the longest cycle is spanning. Singletons have one trivial path. Fix one such cycle per nontrivial component. Independently choose a uniform rotation start in each; the end is its predecessor on that cycle. Concatenating gives a family of exactly product s_i distinct actual Hamilton paths.

For any fixed cross arc at boundary i its inclusion probability is 1/(s_i s_{i+1}). For a forbidden set F with F_i at boundary i the fraction avoiding F in this explicit family is at least 1-sum_i |F_i|/(s_i s_{i+1}). In particular fewer than M forbidden cross arcs cannot hit all paths. A whole minimum cross rectangle hits all paths, so equality is attained.

Suppose |F|=M and every path is hit. The union bound must be an equality on the chosen rotation family: every forbidden arc lies at a minimum-product boundary, and all its inclusion events are mutually disjoint. Two nonadjacent boundaries involve disjoint component variables and have independent positive-probability events, so they cannot both be used. Hence support is one boundary, or two consecutive tied boundaries. If one then the full rectangle is necessary.

At two boundaries let middle start and end vary over the fixed cycle rotations. For any fixed middle rotation, independently choose the left end and right start. To avoid an uncovered combination, either every incoming arc to its start must be forbidden, or every outgoing arc from its end must be forbidden. They cannot both hold owing to disjoint events. Moreover if one holds no forbidden arc can be placed in the other direction for that rotation, also by event disjointness. Thus the left rectangle's columns and right rectangle's rows are each entirely present or absent. The saturated columns form A, rows form B, and M=a(|A|+|B|) gives |A|+|B|=b. Each actual middle Hamilton path must have start in A or end in B, because otherwise any two neighboring paths concatenate without hitting F. Conversely that vertex-cover condition is sufficient. A cycle's b rotations supply a perfect matching in the endpoint graph, so every vertex cover has size at least b, and the all-left/all-right covers attain b. This proves the full equality description.

For the singleton middle component, its bipartite graph is just one edge and p=2. For a directed triangle the endpoint graph is a perfect matching, so p=8. E.g. singleton -> directed triangle -> singleton has M=3, two tied boundaries, eight distinct size-three blockers, six of them split rather than an entire boundary. The d=1 avoidable-arc lemma is the special M=1 or internal-edge case: strong component cycle rotations avoid any individual interior arc, and a cross edge is forced iff consecutive SCCs are singletons. Flipping a forced arc merely swaps those adjacent identical exterior profiles, yielding an isomorphic tournament. Thus the old d=1 wiggly quotient equality is unconditional as already implied by the later Boxeph classification. The archive's global span/intersection of all path-star groups also has a direct all-order proof: every edge belongs to some path, hence the intersection is zero; take a vertex u as endpoint with neighbor v versus interior with neighbors v,w, two star vectors then differ exactly on uw. This spans each coordinate.

## Exact endpoint cover compilation

Fix a Hamilton cycle in the middle component and identify right endpoint pred(j) with left label j. Any minimum cover chooses one from each matched pair, so specifies a set A of chosen starts and right choices pred(j) for j not in A. A is legal iff no feasible endpoint edge goes from i outside A to pred(j) with j in A. Thus p(C) counts predecessor-closed sets of the directed relation i->j defined by endpoint feasibility. Equivalently count order ideals of its SCC condensation. This is a finite 2^b algorithm instead of enumerating 2^{2b} cover subsets. It also explains why the named two-endpoint observer is stronger than mere H.

Independent labeled census of every strong tournament with sizes b=3..6, counting endpoint covers (p: number of boards):
3: 8:2.
4: 12:24.
5: 2:24, 4:160, 10:120, 14:120, 16:120.
6: 2:2640, 3:4320, 4:5760, 5:480, 6:3360, 12:1440, 14:1440, 16:720, 18:1440, 20:720.
Here p can be odd (first at b=6), so the middle endpoint relation is not merely an independent uniform matching. At b=5 the first strong boards with only the two boundary blockers appear. This is a finite census, no higher-order classification asserted.

Python replay:
```python
from itertools import permutations
from collections import Counter
for n in range(3,7):
    E=[(i,j) for i in range(n) for j in range(i+1,n)]
    hist=Counter()
    for mask in range(1<<len(E)):
        out=[0]*n
        for e,(i,j) in enumerate(E):
            if mask>>e&1: out[i]|=1<<j
            else: out[j]|=1<<i
        ep=[0]*n; cycle=None
        def visit(path,used):
            global cycle
            v=path[-1]
            if len(path)==n:
                ep[path[0]]|=1<<v
                if out[v]>>path[0]&1: cycle=tuple(path)
                return
            for u in range(n):
                if out[v]>>u&1 and not used>>u&1: visit(path+[u],used|1<<u)
        for s in range(n): visit([s],1<<s)
        if cycle is None: continue
        pred={cycle[i]:cycle[i-1] for i in range(n)}
        p=sum(all(not (ep[i]>>pred[j]&1) for i in range(n) if not A>>i&1 for j in range(n) if A>>j&1) for A in range(1<<n))
        hist[p]+=1
    print(n,sorted(hist.items()))
```

This complements [Shannon's marked two-shore symmetric path embedding](https://github.com/eliottcassidy2000/each-problem/commit/c445a7dde659dd350491700133c0501131caf2a2): both separate feasibility with named endpoints from the scalar Hamilton count. Our cross blockers rely on strong-component decomposition, not symmetry of the doubled construction. Next target: minimum blockers when internal arcs are also permitted; a cycle rotation protects one internal arc but does not make all internal flags independent.
