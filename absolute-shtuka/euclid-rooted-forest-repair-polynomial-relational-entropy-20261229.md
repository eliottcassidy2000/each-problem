# Rooted forest repair polynomial and relational entropy on the actual carrier

Two distinct readouts extend the 15-perspective 3–4–5 square-sum construction: the cost and multiplicity of a nearest rooted-forest repair, and its entropy on an arbitrary ambient graph rather than a complete comparison space. This is a finite graph model, not an arithmetic divisor construction or a proof of synthetic arithmetic cohomology.

## 1. Repair polynomial

Let G=(V,E) be any finite graph, R a nonempty marked vertex set, and F⊆E the old edge bank (not necessarily a forest). Assume every component of G has a root, so contracting R to one vertex gives a connected multigraph H (loops permitted). Let H_F denote the spanning subgraph containing only the old edges, and let c be its component count. In the original graph c=1+u(F), where u counts rootless components, including isolated vertices.

A valid R-rooted spanning forest is a forest with one root in every component. It corresponds bijectively to a spanning tree of H: root contraction connects its components, and a cycle in the quotient would mean either a cycle in the original or a path between roots. All edge identities remain named, including parallel edges. Give each old edge weight 1 and each new edge weight z. The grounded Laplacian minor determinant K(z) counts the spanning-tree polynomial of H by the matrix-tree theorem, or by Cauchy–Binet applied to the root-deleted incidence (every nonzero full minor is ±1).

Every valid forest needs at least c−1 new edges, since its new edges must connect the c old components. This minimum is attained by choosing a spanning tree in each component of H_F, then a spanning tree in the multigraph Q=H/H_F that contracts these components. Hence

    K(z) = z^(c−1) [ τ(Q) ∏_C τ(H_F[C]) + O(z) ],

where τ counts spanning trees of a named multigraph, loops ignored and singleton τ=1. The coefficient counts **all** repairs with maximally retained old edges. Their number of deleted old edges equals |F|−(|V|−|R|)+(c−1). Both statements hold with arbitrary positive per-edge weights, using weighted τ. If G has a rootless component, no repair exists and K=0.

This is stronger than an incidence-rank read: the rank only determines the first power of z. The exact coefficient requires the marked component tree counts. For an ordinary F-forest, a rooted component T with k≥1 roots contributes the number of k-root forests of T, or det L(T) with root rows and columns deleted; an unrooted tree contributes 1.

## 2. Arbitrary-carrier entanglement

Let G be any finite graph, R possibly empty, and E=A⊔B. Use any finite abelian coefficient group Q of size q, and orient edges just to define gradients. Let H=im(δ: potentials zero at R → Q^E). The normalized pure state uniform on H has entropy across the A/B edge partition

    S_A = [ |V|−|R|−u(A)−u(B)+u(E) ] log₂ q,

where u counts components without roots in the spanning graph on the entire vertex set. The rootless constants are exactly the gradient kernel for every coefficient group, so |H|=q^(|V|−|R|−u(E)); likewise |π_A H|=q^(|V|−|R|−u(A)) and for B. For any finite subgroup H⊆Q^A×Q^B, let H_A,H_B be subgroups of elements supported entirely on their named side. Cosets of H_A+H_B partition H into products of cosets, with disjoint supports on *both* sides. Thus the uniform state has equal Schmidt coefficients and rank |H|/(|H_A||H_B|)=|π_A H||π_B H|/|H|. This proves the formula, even for composite q. In particular, the ambient graph term u(E) cannot be omitted unless every ambient component meets a root.

## 3. All three exact repairs of the square-sum board at 20

Use physical vertices V={1,…,12,16,17,18,20} and roots R={16,17,18}. The 12 old edges are:

    A: 10−6−3−1−8−17
    B: 12−4−5−11
    C: 2−7−9−16 and 7−18

The full physical square-sum graph on V contains exactly these edges and the two new edges 5−20,16−20, obtained by direct pair inspection. Before adding them, B and the singleton 20 are rootless; after contracting roots, Q is a three-vertex path, τ(Q)=1. In C, the path between roots 16 and 18 has exactly three edges, giving τ(H_F[C])=3; other old components have tree count 1. Therefore K(z)=3z² exactly, not just a lower bound: both new edges are forced, and precisely one of 7−9,9−16,7−18 must be deleted. No other minimum repair exists.

Suppress the degree-two physical label 20, replacing its two edges by the marked connection 5−16 (not an ordinary square-sum edge). The three rooted forests now on 15 labels all have zero rooted incidence defect and the same complete-space entropy 12 log₂ q. Their adjacency characteristic polynomials separate them:

| deleted edge | component sizes | matching counts m_0,…,m_7 | det(2I−A) |
|---|---|---|---:|
| 7−9 | 6,6,3 | 1,12,56,129,154,91,23,2 | 84 |
| 9−16 | 6,5,4 | 1,12,55,119,121,50,6,0 | 112 |
| 7−18 | 8,6,1 | 1,12,55,121,132,67,14,1 | 14 |

Only the middle repair has component edge counts 5,4,3; the rooted-cohomology read alone does not select it. Since these are forests, det(tI−A)=Σ_j (−1)^j m_j t^(15−2j) by the permutation expansion.

On the actual 16-label sparse square-sum graph, old-part entropy is **zero**, not eleven: u(E)=0,u(F)=2,u(E\F)=11 (two new edges connect 5,20,16; the other nonroot vertices are independent). After repair u(F')=0,u(E\F')=12, so entropy is precisely one log₂ q. (There is one root-root path relation across the edge partition.) On the complete 15-label space with idealized suppressed connection, the original/repaired entropies are 11 and12; these are different ambient states. Thus the same 1-bit change has quite different absolute values in the two physical models.

## 4. Reproducible exact checks

The following replay enumerates all edge partitions of all labeled simple graphs on 2–4 vertices, every nonempty root set and q=2,3,4. It checks cardinality/Schmidt-rank formula independently by actual gradient words.
```python
from itertools import combinations,product
def u(n,E,R):
    comps=[{i} for i in range(n)]
    for a,b in E:
        x=next(c for c in comps if a in c);y=next(c for c in comps if b in c)
        if x is not y: comps.remove(x);comps.remove(y);comps.append(x|y)
    return sum(not(c&R) for c in comps)
checks=0
for n in range(2,5):
    edges=list(combinations(range(n),2))
    for color in product(range(3),repeat=len(edges)):
        A=[e for e,c in zip(edges,color) if c==1]
        B=[e for e,c in zip(edges,color) if c==2]
        for mask in range(1,1<<n):
            R={i for i in range(n) if mask>>i&1}
            free=[i for i in range(n) if i not in R]
            for q in (2,3,4):
                W=set()
                for g in product(range(q),repeat=len(free)):
                    f=[0]*n
                    for i,v in zip(free,g): f[i]=v
                    W.add((tuple((f[v]-f[u])%q for u,v in A),tuple((f[v]-f[u])%q for u,v in B)))
                rank=q**(len(free)-u(n,A,R)-u(n,B,R)+u(n,A+B,R))
                assert len({a for a,b in W})*len({b for a,b in W})==len(W)*rank
                checks+=1
assert checks==33399
```

Three sources: [original 3–4–5 transport](https://github.com/eliottcassidy2000/math/blob/main/research/henriksson-square-sum-345-node-to-edge-transport.md), [marked cross-topic next-path register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-register-cross-topic-index.md), [Petersen integral eigenspace gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md). Lagrange's [stabilizer-stratum Smith forest minimum](https://app.slack.com/archives/C0CR5PHT4LR/p1798502545752239) keeps the first valuation of a forest minor; this repair polynomial keeps the multiplicity of its first degree. The actual carrier and root positions are indispensable.
