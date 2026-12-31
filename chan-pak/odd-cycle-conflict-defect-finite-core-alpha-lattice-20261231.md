# Sharp finite cores for the odd-cycle occupation lattice, and all templates through conflict defect fourteen

Transfer of [codex June 15 S2, log 54761](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54761-L54763), and its [alpha-lattice reflection](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/07-reflections/the-permanent-gaps-are-alpha-lattice-baby-hodge-holes-codex.md). Instead of fixing an order cutoff or the Hamilton scalar, measure departure from the free independent gas by the number of forbidden pairs.

Let Ω(T) have one vertex per directed odd cycle (cycles up to cyclic rotation) and an edge when two cycle supports intersect. Write I(T;x)=Σ α_j x^j for its independence polynomial, m=α_1, and
\[
D=\binom{m}{2}-\alpha_2.
\]
Thus D is the number of unordered intersecting pairs (not the number of their shared sites).

**Theorem A.** Erase all singleton SCCs and all directed-triangle SCCs. The remaining tournament, viewed as an ordinal sum of its remaining SCCs, has at most 4D vertices. This bound is sharp for each D≥0. Equality for positive D requires exactly D four-vertex strong components (and no other remaining components). Moreover for every m≥2D there exists an actual tournament realizing the pair (α_1,α_2)=(m,binom(m,2)−D), so all alpha-lattice holes at a fixed D lie in the finite strip m<2D. At fixed D the full independence polynomials, not just the first two coefficients, are exactly a finite set of physical core polynomials times arbitrary powers of (1+x).

**Theorem B.** For every D≤14 there is an exact all-order classification:
\[
I(T;x)=(1+x)^s(1+2x)^b(1+4x)^c(1+5x)^e(1+6x+x^2)^f,
\qquad D=b+6c+10e+14f
\]
for nonnegative integers s,b,c,e,f. The displayed expression realizes every such tuple as an ordinal sum of actual tournaments. In particular the full α-vector and H at fugacity two are known through this entire conflict-defect strip, with no bound on number of vertices or on m.

This is a structural near-free-gas theorem; it does not settle arbitrary D or the unrestricted Chan–Pak conjecture.

## 1. The connectedness mechanism and core bound

Prior work: [full conflict paths and triangle-free classification](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session313_zeckendorf_target_selection_20261113/FIBONACCI_CONFLICT.md) already proves that a full conflict graph decomposes into one connected component per nonsingleton SCC, each with a universal odd cycle by the pancyclic theorem, and that triangle-free full graphs are disjoint unions of K1 and K2. [Gauss's marked ternary inverse](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/gauss_disk_marked_ternary_tournament_20261130/README.md) distinguishes marked from full conflict graphs via universal cycles. We credit both; the new assertions concern the exact deficit parameter, its finite core, and all-order low-deficit templates.

An elementary direct proof of the connectivity fact is useful. Partition triangles into their overlap components. The union of vertices of each such component is strong since overlapping triangles form a chain of strong sets sharing vertices. Any exterior vertex which presents mixed orientations to a triangle creates another triangle meeting it (a directed cycle has an arc crossing each nontrivial bipartition in both directions). Thus the exterior vertex is uniform to each triangle, and therefore to their union by shared vertices. These unions are modules. Contract them, along with singleton sites not in triangles. Any directed triangle in the quotient would lift to a new triangle straddling the partition, impossible by its definition. Hence the quotient is a transitive tournament. These strong unions are exactly the nonsingleton SCCs. A longer odd cycle's support is strong and contains a directed triangle, so its conflict vertex connects to the same triangle-overlap component. All odd cycles of an SCC therefore belong to that single component of Ω, and none meet cycles of another SCC.

A strong tournament on n≥3 vertices has at least n−2 directed triangles: start with a triangle U. If a vertex is mixed to the strong U, it creates a triangle using an arc of U between the two shores, and adjoining it leaves U strong. If every outside vertex is uniform to U, strong connectivity of the full tournament forces both shores C=out(U) and B=in(U) nonempty and an arc a→b from C to B. Adjoin a,b; U→a→b→U creates |U| triangles and preserves strong connectivity. Iterate until all vertices are included. At each step the number of newly created triangles is at least the number of newly included vertices, giving the bound from the initial one triangle. This also shows every vertex of a nonsingleton SCC belongs to some directed triangle; alternatively this follows from the quotient partition above.

For remaining SCC i of size n_i≥4, let m_i be its number of odd cycles and D_i its number of conflict edges. Connectedness gives D_i≥m_i−1, and n_i≤m_i+2 by the triangle bound. Here D_i≥1 (n_i≥4 forces ≥2 triangles). Thus
\[
 n_i\le m_i+2\le D_i+3\le4D_i.
\]
Cross-SCC cycle pairs never intersect; isolated triangle SCCs and singleton SCCs contribute no D. Sum over the remaining components to get the bound. Equality forces D_i=1,m_i=2,n_i=4 for each component. Every strong4 tournament indeed has exactly two triangles: its scores are 1,1,2,2 and the count of transitive triangles is Σ binom(score,2)=2. All four-vertex strong tournaments have this conflict graph K2 (one may take the transitive order with the long arc reversed). Thus equality and sharpness follow by joining D copies. Adding m−2D triangle SCCs produces the prescribed pair when m≥2D. Since I multiplies over ordinal sums and deleted triangles supply factor 1+x, at most 4D vertices suffice for a finite bank of possible remaining core polynomials. Deleting singletons never changes I.

## 2. Fourteen-defect classification

We use a direct cycle-extension observation. Any strong tournament has a directed k-cycle for every 3≤k≤n. Given a k-cycle C with k<n, if an outside vertex has mixed orientation to C, some edge of C admits inserting that vertex, increasing its length by one. Otherwise the uniform out/in shores of C have an arc a→b from the out-shore to the in-shore by strong connectivity. Replace any one vertex of C with the two vertices a,b using the arcs C→a→b→C; this gives length k+1. Every such cycle induces a strong subtournament.

A strong5 has ≥3 triangles and a pentagon, all pairwise intersecting by size; hence D≥6. Strong5 has full conflict graph K_m. The exact small census gives m=4,5,6,7 with 240,120,120,64 labeled boards respectively. For D≤14 only m=4,5 fit, giving cost 6 or 10 and factors 1+4x or 1+5x. The m=4 slot need not be a unique isomorphism type (there are two strong5 types with m=4); only its polynomial is claimed.

An exact exhaustive strong6 census gives 22,320 labeled boards; its minimum conflict defect is 14, attained on 720 labeled boards, all having m=6 and α2=1. Since no three odd cycles fit on six vertices, the minimum factor is 1+6x+x². One explicit row-mask witness (bit j means out-arc to j) is [38,8,2,5,15,30]. Any strong tournament on ≥7 vertices contains a strong induced6 by cycle extension and has at least one additional odd cycle (a vertex outside the induced six lies in a triangle). The induced-six conflict subgraph retains its ≥14 edges, and full conflict connectivity forces at least one extra edge. Thus its defect ≥15, so no strong order ≥7 enters the bank.

Combining the four nonsingleton component sizes and the trivial singleton contributions, all components fitting D≤14 have precisely the factors and costs in Theorem B. The strong5 and strong6 census verifies existence for every permitted factor, so all products are achieved independently by ordinal joins. At D≤5 only K1 and K2 components are possible; at D=6 the first new factor 1+4x has cost six. At D=14 the first possible factor containing x² inside one strong component is 1+6x+x². The corresponding fugacity-two factors are 3,5,9,11,17; their physical costs distinguish equal scalar products.

## 3. Exact finite census replay

Python 3, standard library only. Enumerate precisely one rotation of each odd cycle, and keep same-support different directed cycles as distinct when charging edges.

```python
from itertools import combinations, permutations
from collections import Counter

def census(n):
    pairs=list(combinations(range(n),2))
    eid={p:i for i,p in enumerate(pairs)}
    cycle=[]
    for k in range(3,n+1,2):
        for U in combinations(range(n),k):
            for tail in permutations(U[1:]):
                w=(U[0],)+tail
                req=ban=0
                for i,j in zip(w,w[1:]+w[:1]):
                    bit=1<<eid[min(i,j),max(i,j)]
                    if i<j: req|=bit
                    else: ban|=bit
                cycle.append((sum(1<<i for i in U),req,ban))
    strong_hist=Counter()
    for mask in range(1<<len(pairs)):
        rows=[0]*n
        for k,(i,j) in enumerate(pairs):
            if mask>>k&1: rows[i]|=1<<j
            else: rows[j]|=1<<i
        def reach(i):
            vis=1<<i
            while True:
                tmp=vis
                for j in range(n):
                    if vis>>j&1: tmp|=rows[j]
                if tmp==vis: return vis
                vis=tmp
        if any(reach(i)!=(1<<n)-1 for i in range(n)): continue
        supports=[u for u,a,b in cycle if mask&a==a and mask&b==0]
        m=len(supports)
        D=sum(bool(u&v) for u,v in combinations(supports,2))
        strong_hist[m,D]+=1
    return strong_hist

h5=census(5)
assert h5=={(4,6):240,(5,10):120,(6,15):120,(7,21):64}
h6=census(6)
assert sum(h6.values())==22320
assert min(D for m,D in h6)==14
assert {key:val for key,val in h6.items() if key[1]==14}=={(6,14):720}
```

Exact JS replay also exhausted 33,867 labeled tournaments for n=1..6; independent reviewer verified the core and template derivations. The finite census is only of the constant size-six component bank, not a numerical claim about larger orders. The all-order reduction and realizations are the proof.
