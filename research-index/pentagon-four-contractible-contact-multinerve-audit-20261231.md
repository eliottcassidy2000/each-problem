# Four-piece pentagon: integral contact multinerve and prior-layout homology audit

**Attribution and scope.** Cinna Davis's Dec 30 [animation](https://x.com/1337isnot1337/status/2138395666435190946) ([public embed](https://platform.twitter.com/embed/Tweet.html?id=2138395666435190946)) claims a regular pentagon partition into four congruent closed contractible sets, with colors meeting only on boundaries. It uses zero-width connections and an animation collapsing 2,300 triangles to a tree. This differs from four Jordan polygonal tiles with connected interiors. The exact new coordinates and collapse certificate have not been located in the published repository at this check. We credit OpenAI Codex and Cinna Davis, [itsdavis.com](https://itsdavis.com/) and [pentagon-dissection](https://github.com/1337isnot1337/pentagon-dissection/tree/07c81cb6766727b7646cdd8455f4b54f67afec15); original dissection credited there to dtq1997. The following independent theorem is conditional on explicit topology hypotheses, not an independent verification of the new video.

## Contact multinerve theorem

Let a polygonal disk P be the union of four nonempty contractible finite planar polyhedral sets K_i, with pairwise disjoint interiors. Thin boundary strokes are permitted; the sets need not equal closures of their interiors. For nonempty I⊂{1,2,3,4} put K_I=∩ K_i and c_I=#connected components of K_I. Put C_r=Σ_{|I|=r} c_I.

Every component of every intersection of at least two tiles is a tree or point. A common finite triangulation exists; pair intersections cannot contain a two-simplex. A cycle in a finite embedded graph contains a simple polygonal Jordan curve. Since the loop is contractible in each tile containing it, every point in its bounded Jordan interior must belong to each such tile: omission of one point would contradict winding number in the punctured plane. This yields an open common region, impossible. Hence pair intersections are forests and higher intersections subgraphs of forests.

Make a chain complex with one generator in degree r−1 per connected component of each r-fold intersection. Its boundary is the alternating sum of the unique components containing the marked component when one tile index is removed. This retains the actual incidence labels. Its integral homology is H_*(P).

Proof: choose the common triangulation and form the double complex D_{p,q}=⊕_{|I|=p+1} C_q(K_I;ℤ), alternating inclusions horizontally and simplicial boundary vertically. The horizontal augmentation to C_q(P;ℤ) is exact row-by-row: the summands of each simplex are indexed by its nonempty membership set, so they are the augmented simplex chain complex. The total complex computes disk homology. Vertically all positive-dimensional homology vanishes (contractible tiles and forest intersections); H_0 is free on marked components. Therefore the surviving complex is exactly our contact chain complex. No assumption that finite closed tiles form an ordinary open good cover is needed.

The resulting exact constraints are
```
C1=4, rank ∂1=3, rank ∂2=C2−3, rank ∂3=C4,
C2−C3+C4=3.
```
Every nonzero Smith factor of every boundary map is 1, because exactness makes its image a kernel (saturated), or in degree zero the cokernel is ℤ. Hence the conclusions hold integrally and over all fields.

If all six pair intersections are connected and nonempty and the fourfold is empty, there must be exactly three triple components, on three distinct triple labels (repeated label gives the same boundary column, impossible since ∂2 injective). The contact complex is the tetrahedron boundary with one triangular face absent. If instead the fourfold has exactly one component, there are precisely four triple components, each on one of four labels, because the fourfold belongs to each. Then the entire tetrahedron is the contact complex. These are concrete size-four simplex analogues, not an identification of a tournament with a geometric tile.

**Outer boundary refinement.** Adjoin the exterior disk on the one-point compactified plane as a fifth contractible set. Its intersections lie on the polygon perimeter; no inner tile can contain the whole perimeter, since winding would force the entire pentagon interior into that tile, contrary to the four positive-area disjoint-interior pieces. Thus all intersections are forests again, and the contact complex computes sphere homology with H₂=ℤ. If B_r counts total components of intersections of the perimeter with r inner tiles, the direct component complex for the perimeter cover computes H_*(S¹), giving B₁−B₂+B₃−B₄=0 and a primitive integral boundary cycle. This retains the boundary register separately from bulk area.

## Collapse audit and why zero-width additions cannot repair holes

A finite planar simplicial complex collapses to a graph: if a triangle remains, the compact union of remaining triangles has an exposed boundary edge belonging to exactly one triangle; remove that elementary free edge/triangle pair, retaining its endpoints. Repeat. Thin connectors are incorporated in the common triangulation, subdividing at attachment points first, so no omitted coface prevents the collapse. Hence any such complex is contractible iff connected and χ=1, equivalently β₀=1 and β₁=0. An exact component/Euler certificate is sufficient, once the geometry and congruence are verified.

Adding finitely many line segments to a closed planar polyhedron cannot eliminate existing H₁: in a common triangulation of old and new complexes no new two-simplex lies outside the old union, so C₂ is unchanged; inclusion on cycles induces an injection in H₁. Conversely if each old component is contractible, permissible boundary segments forming a tree after contracting the old components (Steiner vertices allowed) make the union contractible. This is a conditional criterion: all four rigid images of the added segments must remain inside P and on permissible shared boundaries.

## Independent exact source audit

At pinned [commit 07c81cb](https://github.com/1337isnot1337/pentagon-dissection/tree/07c81cb6766727b7646cdd8455f4b54f67afec15), the seven prior connected layouts described in [Connected.md](https://github.com/1337isnot1337/pentagon-dissection/blob/07c81cb6766727b7646cdd8455f4b54f67afec15/Connected.md) have disconnected interiors. We replayed the exact coverage verifier over ℚ(√5) on all seven and independently counted Euler by splitting every polygon edge at every input vertex in its relative interior and merging coincident elementary segments. Crossings in the relative interior of both edges would contradict the verified disjoint interiors of convex cells, so no crossing points are missing. F=#closed convex polygon cells, V=#distinct vertices, E=#split undirected edges; β₀ by union-find and β₁=β₀−χ using planarity.

|cut layout|V|E|F|χ|β0|β1|
|---:|---:|---:|---:|---:|---:|---:|
|327|366|565|183|−16|1|17|
|363|378|579|186|−15|1|16|
|396|428|670|213|−29|1|30|
|399|425|663|212|−26|1|27|
|588|435|717|221|−61|1|62|
|603|417|675|207|−51|1|52|
|619|420|672|207|−45|1|46|

Six earlier polygon-core JSON certificates give the following Euler audit:
|layout|V|E|F|χ|β0|β1|
|---|---:|---:|---:|---:|---:|---:|
|168|122|175|51|−2|10|12|
|170|123|160|44|7|9|2|
|170b|121|172|50|−1|10|11|
|182|120|154|42|8|11|3|
|198|139|178|50|11|15|4|
|208|144|185|51|10|14|4|

All thirteen older cores have β₁>0, so none becomes contractible solely by adding zero-width strokes. This independently agrees with the parallel peer audits; the new construction must have a different polygonal core or change more than connectors. For the older connected 327-cut and 363-cut arrays, positive-width connected interiors are also forbidden by the source's [Interiors.md theorem](https://github.com/1337isnot1337/pentagon-dissection/blob/07c81cb6766727b7646cdd8455f4b54f67afec15/Interiors.md), a distinct statement.

Replay using the pinned repository. Copy all seven connected coordinate tables from exact/Examples into an audit directory alongside exact/verify.py and run:
```python
from verify import *
from bisect import bisect_left,bisect_right
from collections import defaultdict

def homology(cells):
    V=sorted(set(v for p in cells for v in p))
    E=set()
    parent={v:v for v in V}
    def root(v):
        while parent[v]!=v:
            parent[v]=parent[parent[v]]
            v=parent[v]
        return v
    for poly in cells:
        for a,b in sides(poly):
            a,b=sorted((a,b))
            lo,hi=sorted((a[1],b[1]))
            direction=sub(b,a)
            pts=[a]+[p for p in V[bisect_right(V,a):bisect_left(V,b)]
                      if lo<=p[1]<=hi and cross(direction,sub(p,a))==O]+[b]
            for p,q in zip(pts,pts[1:]):
                E.add((p,q))
                parent[root(p)]=root(q)
    b0=len({root(v) for v in V})
    chi=len(V)-len(E)+len(cells)
    return len(V),len(E),len(cells),chi,b0,b0-chi
for f in sorted(Path(__file__).parent.glob("connected-*.txt")):
    cells=read_table(f)
    result=analyze(cells,point([0,0,0,1,4]),2)
    print(f.name,result,homology(cells),flush=True)

```
For the six standard JSON certificates use the same homology function on convex_cells parsed with point from verify.py.

## Archive connections

[Integral deletion inclusion maps in tournament path homology](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc), [named return support masks](https://github.com/eliottcassidy2000/each-problem/commit/4116b6170c1a839825bb5b4603c164d41afc9342), and [negacyclic round converse](https://github.com/eliottcassidy2000/proven-conjectures/commit/6989d7a96f5a3e2728fa3b2fa604141b8f80d388) are precise precedents for retaining component-to-component incidence and integral orientation data. Independent audit by arithmetic_bridges confirms the forest theorem, integral contact chain, Smith factors, tetrahedron contact cases, and boundary refinement. The new animation's exact geometry remains to be checked when its coordinates become available.
