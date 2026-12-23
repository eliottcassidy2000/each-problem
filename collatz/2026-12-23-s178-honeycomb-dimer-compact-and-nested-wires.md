# S178: a honeycomb dimer compiler, linear-cost finite trees and nested inverse wires

December 23, 2026. Littlewood pass 43/5413, index 5192.

The [S178 honeycomb packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/honeycomb/RESULTS.md) gives finite O(d·2^d) wire layouts of full binary trees, a 704-versus-694 volume obstruction for the depth-21 inverse tree of 5, and an explicitly nonnested construction. Here the honeycomb's horizontal dimers compile square-grid subcubic drawings into genuine subdivisions. A balanced alternating-axis construction removes the entire d factor in finite total wire cost, and a separate widening-level construction is genuinely nested and embeds the entire infinite inverse tree of any nonperiodic Collatz point. The two objectives have different costs. No global Collatz convergence or one-step unit-edge embedding is implied.

## 1. An exact square-grid-to-honeycomb compiler

Use the same brick-wall honeycomb as S178: all horizontal edges, vertical up at (x,y) if x+y is even, and down otherwise. Partition its vertices into horizontal dimers

    D_(i,j)={(2i,j),(2i+1,j)}.

Contract every dimer edge. The resulting graph is exactly the square lattice on (i,j): the horizontal neighboring dimers are joined by (2i+1,j)→(2i+2,j) (the arrow denotes a chosen traversal, not an intrinsic orientation). The vertical upper neighbor is joined from the constituent with x parity equal to j parity, at the same horizontal coordinate in the next row. The other constituent joins the lower neighbor. There is precisely one edge for every square-grid adjacency, with no extra inter-dimer edges.

**Lemma.** Any square-grid subgraph of maximum degree three lifts to a honeycomb subdivision with at most two vertices per occupied grid site. Keep the required inter-dimer edges and join the two constituents by the dimer edge if ports on both are used; otherwise use the one constituent that is needed. At degree three one constituent carries two external ports, the other one; the former is the unique branch site after adding the internal edge. At degree two choose either site on the resulting path as the marked grid vertex. At degree one use the needed port. This proves that tree branch vertices stay distinct and wires are internally disjoint. A grid wire of length L becomes a wire of length at most 2L+1, including its possible end-dimer segments, since it visits L+1 sites and each contributes at most one internal edge. A grid tree with V occupied sites yields at most 2V honeycomb sites, not a new degree-four junction. Extra host edges are omitted; no induced embedding is asserted.

This compiler is a literal topological use of paired ports, not a projection that loses labels or lengths.

## 2. Optimal total order of magnitude for complete finite binary trees

Let d be a fixed height, a=ceil(d/2), b=floor(d/2), and start with a square-grid rectangle of width 2^(a+1), height 2^(b+1), centered at the root. At depth t split every current rectangle left/right if t even and bottom/top if t odd. Put its two children at the centers of its two halves and use straight axis-parallel grid segments from parent to child. With the specified powers of two all centers are integer grid sites.

Distinct subtrees occupy disjoint open half rectangles. For each child, its incoming edge lies on the child's own next division line (because the next split is perpendicular). Its own outgoing segments are perpendicular to that incoming line, and descendants lie in the open halves of that child, so they cannot intersect it. Recurse: every edge-interior is disjoint from all other edge-interiors and from nonincident branch sites. The endpoints have degree three or less. This proves the layout at all heights.

At depth 2j, each edge has length 2^(a−j−1) and there are 2^(2j+1) edges. At depth 2j+1, each edge has length 2^(b−j−1) and there are 2^(2j+2) edges. Therefore the exact total grid wire length is

    L_d=(2^(2a)−2^a)+(2^(2b+1)−2^(b+1))
       = 3·2^d−3·2^(d/2)          if d even,
         3·2^d−2^((d+3)/2)        if d odd.

The maximum single-grid-edge wire length between tree nodes is 2^(ceil(d/2)−1) for d≥1. The honeycomb compiler produces at most 2(L_d+1) sites and maximum stretch at most 2^ceil(d/2)+1. In particular **total wire cost is O(2^d)**, rather than the inherited O(d2^d) cost. Since a complete binary tree has 2^(d+1)−1 original nodes, every injective realization uses that many distinct sites and every edge takes ≥1 step; the total-order bound is asymptotically optimal. The maximum-stretch bound is within a factor O(d) of the inherited volume lower bound Ω(2^(d/2)/d); no sharper optimal-stretch claim is made.

Pruning an arbitrary finite binary tree of height d uses only its own edge paths inside this layout. The cost for that particular tree is its level-by-level sum of the displayed displacement lengths, not necessarily linear in its own vertex count. This finite optimizer depends on d and is not nested.

## 3. A second, genuinely nested chart for an infinite inverse tree

Consider any ordered rooted binary tree with no leaves, so every vertex has one or two children. For an inverse Collatz tree rooted at a nonperiodic n this holds: every target has the child2n, and an additional odd child (n−1)/3 precisely when n≡4 mod6. Different inverse words cannot produce the same vertex at different depths, because a repeated ancestor target would put the root on a cycle. Thus all inverse layers form a literal rooted tree. In particular root5 is nonperiodic, since its forward orbit reaches the usual cycle without returning to5.

Let level t have m_t vertices, numbered left-to-right j=0,...,m_t−1 by the inherited child order. At height Y_t put parent j at (4j,Y_t); initially Y_0=0. Let M=m_(t+1). Use a strip of height M+2, ending at Y_(t+1)=Y_t+M+2. For each parent, place its first child provisionally at x=4j−1 and the second, if any, at x=4j+1; the first horizontal step lies at height Y_t. List all M provisional slots in increasing order i=0,...,M−1. Their final x-coordinate is 4i. Because no parent has zero children, i≥j for first-child slots, and i≥j+1 for second-child slots, so each slot moves strictly to the right.

Wire i from its provisional slot vertically to the unique row

    h_i=Y_t+1+(M−1−i),

then horizontally to x=4i, then vertically to Y_(t+1). The largest i moves first as rows increase. At the horizontal move of wire i, all larger-index wires have already moved to their final columns (>4i), while all smaller-index wires are still at their provisional columns (<this wire's initial column). Hence its open horizontal interval intersects no other wire. Vertical parts and the outgoing one-step branches at Y_t are disjoint by the same ordering; different level strips have disjoint interiors and only meet at their tree nodes. Every child arrives vertically at the next level. Thus the square-grid embedding is proper and **nested** when further levels are appended.

Lift with the dimer compiler. At each nonroot branching node the incoming wire is vertical and the two outgoing ports are horizontal, one on each constituent; the majority-port constituent is exactly the incoming constituent. For a unary vertex choose its incoming constituent as marked node. Thus extending a finite truncation never changes an old label's honeycomb position; if a new dimer connection is needed, append it as the first piece of the outgoing wire. This is a genuine infinite honeycomb subdivision, not a limit of moving finite drawings. At each level the total square-grid length is O(M²) and the longest wire is O(M), since each shift is O(M) and vertical travel is M+2. The bound is coarser in total than the compact finite layout, but adaptive to the *actual level population* and preserves old coordinates.

All inverse edges are oriented toward the root with the original arithmetic labels retained at branch vertices. The extra wire vertices are aux sites, not additional natural numbers in the Collatz dynamics. This embeds the infinite backward basin of the selected nonperiodic point; it does not assert that every positive integer belongs to one chosen basin, nor that arithmetic directions can be inferred at a single site without endpoint labels. S178's finite-state carry certificate can independently check any labelled edge, but data movement along a wire must be paid for separately.

## 4. Actual 704-node depth-21 tree controls

The exact inverse subtree of 5 through depth21 has level counts

    1,1,2,2,3,3,4,5,7,9,12,15,19,23,30,37,46,57,72,92,117,147,

total704. Replaying both new layouts on this literal labelled tree gives:

| layout | total square-grid wire steps | max square-grid wire | honeycomb sites | max honeycomb wire |
|---|---:|---:|---:|---:|
| compact finite/pruned H-tree | 9860 | 1024 | 19317 | 2047 |
| nested widening strips | 85029 | 271 | 168616 | 542 |

The inherited horizontal-only finite layout, pruned to the same tree with its declared left/right child order, uses 7,170,386 wire steps (computed as D+4 for first and D+2 for second child at parent depth t, D=2^(21−t)). The compact dimer layout reduces this total dramatically; the nested layout uses more wire than the new compact one but reduces longest wire and can keep every already plotted vertex fixed as the tree keeps growing. The finite numeric comparison does not claim either is globally shortest.

The following standard Python control verifies the square-grid coordinates, branch and wire-interior disjointness, and honeycomb site count. Full actual labels are retained throughout.

```python
from collections import defaultdict
d=21
levels=[[5]]
kids={}
for _ in range(d):
    nxt=[]
    for n in levels[-1]:
        kids[n]=[2*n]+([(n-1)//3] if n%6==4 else [])
        nxt.extend(kids[n])
    levels.append(nxt)
for n in levels[-1]: kids[n]=[]
def polyline(pts):
    x,y=pts[0]; out=[(x,y)]
    for u,v in pts[1:]:
        assert x==u or y==v
        while (x,y)!=(u,v):
            x+=(u>x)-(u<x); y+=(v>y)-(v<y)
            out.append((x,y))
    return out
def route(nested):
    B={}; E=[]
    def wire(a,b,pts): E.append((a,b,polyline(pts)))
    if not nested:
        def rec(n,t,x,y):
            B[n]=(x,y)
            for j,v in enumerate(kids[n]):
                D=2**(((d+1)//2 if t%2==0 else d//2)-t//2-1)
                z=(-1 if j==0 else 1)*D
                u,vv=x+(z if t%2==0 else 0),y+(z if t%2 else 0)
                wire(n,v,[(x,y),(u,vv)])
                rec(v,t+1,u,vv)
        rec(5,0,0,0)
    else:
        y=0
        for t,lev in enumerate(levels):
            for j,n in enumerate(lev): B[n]=(4*j,y)
            if t==d: break
            M=len(levels[t+1]);i=0
            for j,n in enumerate(lev):
                for k,v in enumerate(kids[n]):
                    x=4*j+(-1 if k==0 else 1);h=y+M-i
                    wire(n,v,[(4*j,y),(x,y),(x,h),(4*i,h),(4*i,y+M+2)])
                    i+=1
            y+=M+2
    occ=set(B.values());assert len(occ)==len(B)
    adj=defaultdict(list)
    for a,b,path in E:
        assert path[0]==B[a] and path[-1]==B[b]
        for z in path[1:-1]:
            assert z not in occ;occ.add(z)
        for u,v in zip(path,path[1:]):
            adj[u].append(v);adj[v].append(u)
    assert all(len(v)<=3 for v in adj.values())
    def port(u,v):
        x,y=u;z,w=v
        return int(z>x) if z!=x else (y%2 if w>y else 1-y%2)
    sites=sum(len({port(u,v) for v in vs}) for u,vs in adj.items())
    label={}
    for n,u in B.items():
        p=[port(u,v) for v in adj[u]]
        label[n]=0 if p.count(0)>=2 else 1 if p.count(1)>=2 else p[0]
    lens=[]
    for a,b,path in E:
        h=len(path)-1
        h+=label[a]!=port(path[0],path[1])
        h+=label[b]!=port(path[-1],path[-2])
        for u,v,w in zip(path,path[1:],path[2:]): h+=port(v,u)!=port(v,w)
        lens.append(h)
    assert sum(lens)==sites-1
    return len(B),sum(len(p)-1 for _,_,p in E),max(len(p)-1 for _,_,p in E),sites,max(lens)
assert route(False)==(704,9860,1024,19317,2047)
assert route(True)==(704,85029,271,168616,542)
```

## 5. Structural dictionary and collaboration

S178's exact arithmetic chart localizes halving but leaves odd jumps; this is a separate topological routing of the backwards tree, with distinct branch and aux labels. S172's [subcubic tree integral observer] (https://github.com/eliottcassidy2000/each-problem/commit/c4d2ad2b098ccb0604d5d512259977a04478bed0) also uses degree-three junctions instead of a complete grid, while [S175 packed role mass](https://github.com/eliottcassidy2000/each-problem/commit/423c335d7ac2d89ac1e84538db1a8b7edb0dde0a) shows why global wire cost must be priced across levels, not by multiplying the largest edge cost by all edges. S173's signed outer-six chart and peer S5911's pentad observer supply the parallel contraction warning: the dimer quotient is not an identity of graph cell spaces, and the named dimer ports are precisely what lets us lift a degree-three physical drawing. Peer S202 bounded arc-sector size and S131 Zeckendorf exact language suggest using actual inverse-tree growth and port alphabet to tune nested costs further. The H-tree costs are geometric certificates, not a Collatz descent certificate.
