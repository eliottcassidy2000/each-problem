# Transfer 1036 — draw anchors: kept Bellman equations versus cut boundary equations

Source: [opus S23, audited chess proof-system commit](https://github.com/eliottcassidy2000/math/commit/ede17f19af8e02ba27da1478667e48dab57d88a3), [actual source sections 3–5](https://github.com/eliottcassidy2000/math/blob/ede17f19af8e02ba27da1478667e48dab57d88a3/05-knowledge/results/chess_proof_system_20261012.md), THM-4612/4613 and MISTAKE-592. The source's proposition 4.5 proves local Bellman consistency cannot mislabel an actual win/loss, only overclaim decisive outcomes at true draws. The audit's boundary-only losses (37 direct violations, one additional changed predecessor) demonstrate why terminal-like initialisation matters. We give an exact obstruction for replacing cyclic draw verification by trusted anchors. This is a finite abstract alternating-game theorem, not a claim about the value of actual chess.

## Two distinct verification registers

Let a finite perfect-information zero-sum arena have vertices owned by White or Black, directed moves, and terminal payoffs in {-1,0,+1} from White's viewpoint. Infinite play is draw. At each nonterminal state the Bellman equation is max of successor labels at White and min at Black. Let D be the true draw set, with draw terminals fixed. True decisive values are forced by terminal correctness and eventual winning ranks, as in source Prop. 4.5. Let A⊂D be certified draw anchors.

There are TWO protocols:
- cut: impose label 0 at anchors instead of testing their Bellman equations (treat as already verified boundary);
- keep: impose label 0 AND check every original Bellman equation there.

In the cut protocol define a White pseudo-winning region F⊂D\(A∪terminal draws) as a nonempty set with at least one draw successor in F at every White vertex in F, and ALL draw successors in F at each Black vertex in F. Every nonterminal draw vertex has at least one draw successor. At a White draw vertex no move can lead to a true White win; at a Black draw vertex no move can lead to a true Black win. Consequently the rule accurately ignores decisive exits: on a White draw state an exit to true negative is not helpful; on a Black draw state an exit to true positive is acceptable for the claimed positive label.

A cut-consistent labeling has nonempty spurious positive support only if that support is such a region. Conversely the union F_max of all such regions is itself such a region if nonempty (existential/universal conditions preserved by union). Label it +1, all remaining true draws 0, and retain the true decisive values. At any unanchored draw vertex the Bellman positive-level condition agrees exactly with membership in F_max: if an outside White vertex has a draw successor in F_max or an outside Black vertex has ALL draw successors in it, adjoining that vertex gives a larger region, contradiction. Draw vertices outside retain 0 because at least one zero successor or, in White case, all successors nonpositive with at least one zero. True decisive equations stay valid: a true White win at White has a true White-winning successor, at Black all successors are true White wins; the negative case is dual. Anchors fixed to zero are exempt from local checks. A nonempty F_max therefore gives a false Bellman labeling. The Black pseudo-winning region is the sign/owner dual. Thus:

**Cut protocol has a unique Bellman solution iff both maximal pseudo-winning regions are empty.** They can be tested by deletion of violations, using the source's greatest-fixed-point machinery. The regions are not claims of an actual finite winning strategy. A minimal nonempty region is strongly connected in its internal draw digraph: a sink SCC in that region has both closure properties and hence is a subregion. This yields a named hitting condition for all such minimal regions; it is not enough to count SCCs of the unrestricted graph.

For the keep protocol the same regions must satisfy additional boundary equations at the anchors. More exactly any nonempty positive fixed support F with the White/Black predecessor equalities on ALL draw vertices, disjoint from anchors and terminals, yields a spurious solution as above, and every spurious positive support has those equalities. So it suffices to hit all such fixed supports (and negative ones), a different family from all pseudo-winning regions. The two protocols cannot be silently interchanged.

## Exact vertex-cover vs connected-component gap

Given ANY undirected simple graph G on n vertices, form a bipartite alternating arena:
- original vertices are White-owned;
- for each oriented arc u→v of the symmetric digraph associated to G, add a distinct Black-owned port b_(u,v), and edges u→b_(u,v)→v;
- an isolated original vertex is a terminal draw; there are no other terminals.

All true values are zero: every game either ends at a draw or runs forever. There are n+2|E| vertices.

For the cut protocol, a directed cycle in the graph of unanchored nonterminal vertices gives White a pseudo-winning region (White follows the cycle; each Black port is forced). Conversely any pseudo-winning region for either player contains a directed cycle, by following internal successors in the finite set. Thus uniqueness iff the anchor set hits all directed cycles. Anchoring a port can be replaced by anchoring its source original vertex without creating any previously hit cycle: every directed cycle containing the port contains the source. Hence an optimal anchor bank can be taken entirely on originals, and then uniqueness holds iff the chosen set is a vertex cover of G. If an edge u-v remains, the four-cycle u,b_(u,v),v,b_(v,u),u survives; if every edge is met no directed cycle survives. **Minimum cut-anchor size = τ(G)**, exactly, even with port anchors allowed. In particular the minimum anchoring problem contains arbitrary vertex-cover instances via a linear-size transformation.

For the keep protocol each port's value must equal its target's value. At each original nonisolated vertex V(u)=max_{v~u} V(v). For each edge u-v the two inequalities imply V(u)=V(v); conversely every component-constant assignment to nonisolated components, extended by port equality and zero on isolated vertices, is a Bellman solution. Before anchoring there are exactly 3^c, c=number of nontrivial connected components. An anchor in either shore fixes one component. **Minimum keep-anchor size = c.** This remains true for arbitrary anchor positions.

Therefore even the undirected path P_n has min cut-anchor floor(n/2) versus min keep-anchor 1 when n≥2, on an arena of 3n−2 vertices. For K_n the gap is n−1 versus 1. The linear-size path example also answers the temptation to identify finite tree geometry with a unique cyclic-game certificate: two-way transport induces four-cycles, and whether the interface's equation is retained matters. No assertion that these abstract arenas can be encoded by legal chess positions, nor a new Collatz termination proof.

## Cross-connections

- [S55 honest retraction and weak-adversary correction](https://github.com/eliottcassidy2000/math/commit/4dd01cc27c39a250ff213add088534dcb17fce0f): replacing an actual move constraint changes the certified game.
- [Relative homology and good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6): the named deletion map is a different register from the raw rank; here anchor membership is different from checking the anchor's equation. The archived unrestricted good-vertex premise was subsequently refuted, not imported as a theorem.
- [Two separate Mersenne/Lucas return ladders](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): one must retain which complete transition acts, not just a shared small index.
- [Ramanujan's sharp ordered-cut projection ceiling](https://app.slack.com/archives/C0CR5PHT4LR/p1798745822770329) computes the nearest marked cut but does not give a contraction. The boundary-anchor count similarly measures one verification budget, not a universal Lyapunov function. [Kaczynski's ambiguity cube via ordered cuts](https://github.com/eliottcassidy2000/each-problem/commit/bdab398de5c8e917bd05e24d28fbba9e3d4add2b) keeps literal factor choices before quotienting, analogous to component-constant Bellman labels.
- [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures) prioritizes a surviving marked operator; [translations](https://github.com/eliottcassidy2000/translations) asks for reversible reductions; here the cut-anchor minimum agrees exactly with graph vertex cover. [numerology](https://github.com/eliottcassidy2000/numerology) caution: the four-cycle on each original edge is literal, not an analogy to an arbitrary occurrence of four.

## Exact replay

All undirected graphs through five vertices: 33,866 original-anchor checks, 664 arbitrary-anchor lower checks through four vertices, and 254,253 full Bellman value assignments. This verifies the two protocols independently on finite banks; the proofs above are all-order.

```python
from itertools import combinations
from collections import deque

def arena(n,E):
    adj=[[] for _ in range(n)]
    for a,b in E:
        for u,v in [(a,b),(b,a)]:
            adj[u].append(len(adj));adj.append([v])
    return adj

def greatest(adj,n,A,p):
    X={i for i,x in enumerate(adj) if x and i not in A}
    while True:
        Y={i for i in X if (any(j in X for j in adj[i]) if (i<n)==p else all(j in X for j in adj[i]))}
        if X==Y:return X
        X=Y

def good(adj,n,A):
    return not greatest(adj,n,A,True) and not greatest(adj,n,A,False)

def comps(n,E):
    L=[set() for _ in range(n)]
    for u,v in E:L[u].add(v);L[v].add(u)
    rem=set(range(n));C=[]
    while rem:
        a=rem.pop();S={a};q=[a]
        for u in q:
            for v in L[u]&rem:
                rem.remove(v);S.add(v);q.append(v)
        if len(S)>1:C.append(S)
    return C

tests=0; unrestricted=0; full=0
for n in range(1,6):
    pairs=list(combinations(range(n),2))
    for mask in range(1<<len(pairs)):
        E=[e for k,e in enumerate(pairs) if mask>>k&1]
        adj=arena(n,E)
        vc=n
        for A_mask in range(1<<n):
            A={i for i in range(n) if A_mask>>i&1}
            cover=all(u in A or v in A for u,v in E)
            assert good(adj,n,A)==cover
            if cover:vc=min(vc,len(A))
            tests+=1
        if n<=4:
            # Even anchors on subdividing sites cannot beat vertex cover.
            for s in range(vc):
                for a in combinations(range(len(adj)),s):
                    assert not good(adj,n,set(a))
                    unrestricted+=1
        # With all equations retained, V_i=max_neighbor V_j yields
        # component-constant values; check all {-1,0,1} value vectors.
        from itertools import product
        C=comps(n,E)
        count=0
        for V in product((-1,0,1),repeat=n):
            if all(V[i]==(max(V[adj[j][0]] for j in adj[i]) if adj[i] else 0) for i in range(n)):
                count+=1
                assert all(len({V[i] for i in S})==1 for S in C)
            full+=1
        assert count==3**len(C)
print('vertex anchor checks',tests,'arbitrary sandbox anchor checks',unrestricted,'full equation assignments',full)
```
