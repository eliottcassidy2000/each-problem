# S251: the safe blow-up selector has at most one genuine binary conflict

Source: [S251 intersecting-cycle inflation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/cycles/README.md). Let R be intercyclic (no two disjoint directed triangles), and not one-apex (no vertex belongs to every directed triangle). Put M={vertices which occur as singleton intersection of two distinct directed triangles}. Let G on V(R)-M have edge uv when two distinct triangles have intersection exactly {u,v}. The archive's all-pair admissibility criterion says an expandable set E (vertices blown up to order>=2) must avoid M and contain no edge of G. Here we prove G has AT MOST ONE edge, and when an edge exists the entire cyclic support is an explicit five-vertex pattern. This classifies the safe expansion masks for any order, not all intercyclic tournaments.

## Selector equivalence

Every pair of distinct triangles has intersection size one or two. Its singleton intersection forces that vertex to stay unexpanded; its two-point intersection forbids expanding both unless already hitting M. Same-triangle tests are redundant since each triangle has a distinct partner and intersects that partner in a retained vertex. The criterion is thus exactly E subset V-M and independent in G. Points outside all triangles are freely expandable.

## Rigidity of a surviving conflict

Suppose uv survives, witnessed by cyclic uvx and uvy with x!=y. Since neither u nor v belongs to M, any triangle avoiding u must contain both x and y: otherwise its intersection with one of uvx,uvy would be empty or the forbidden singleton v. More explicitly if it contains v and just one of x,y the other intersection is {v}; if it omits v it needs both to meet the witnesses. It cannot contain vxy, since a tournament on four vertices has at most two cyclic triangles (the two already present on uvxy). Likewise any triangle avoiding v contains both x,y and neither u,v. Since the tournament is not one-apex, such a triangle xyz exists. Intersecting uvx and uvy with xyz forces x,y into M.

Therefore every triangle is either uvw or xyw. The old witnesses uvx and uvy have the same external orientation on u and v, say u->v, v->x,y and x,y->u. Relabel x,y so x->y->z->x. If u->z then u->z->x->u is a triangle avoiding v but not containing y, impossible. So z->u. If z->v then v->y->z->v is a triangle avoiding u but not containing x, impossible. Hence v->z, and uvz is cyclic. Any second triangle xyw with w distinct from z would be disjoint from uvz; any additional uvw with w outside x,y,z would be disjoint from xyz. Thus the entire triangle support consists EXACTLY of uvx, uvy, uvz, xyz, and their five vertices.

It follows M={x,y,z} (the triple xyz meets the three uv triangles in its named points) and G has precisely edge uv. No other edges survive. The five-site support is the archived template40 up to relabelling (its two independently expandable endpoints cannot both expand). Thus for all intercyclic non-one-apex templates either every nonmandatory vertex is freely expandable, or one pair has a single mutual exclusion and the remaining vertices do not enter any triangle.

## Exact expansion-mask count

There are 2^(n-|M|) masks in the zero-conflict case, or 3*2^(n-|M|-2) with the sole edge. This is literal combinatorial freedom of safe module sizes, not the count of distinct Hamilton values or unlabelled inflated types.

Finite controls: exhaustively scan labelled n=3..6 (8,64,1024,32768 boards), retain those with pairwise intersecting directed triangle supports but empty total intersection, compute singleton set and surviving conflict graph. Counts n5=184,n6=4128. Conflict survives for 40 and480 labelled boards respectively; every such board has exactly one edge and five-site cyclic support. Every other board in this class has zero surviving edges. Proof above gives all n. Archive roots: S251 safe cycle criterion, S244 forbidden degree cores, S232 unused-signature symmetry. KPS S251 bounded packing work is complementary beyond the safe class. No full Chan-Pak coverage follows.
