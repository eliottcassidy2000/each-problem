# S90ah transfer 741: exact Cayley–Farey quadrilateral chart and natural-number path

Source [S90ah](https://github.com/eliottcassidy2000/math/commit/f47efe93ebe87629f73cad0d5a1a8c7effec40db) identifies odd/even reduced Cayley fractions and their mediants. We prove the full projective graph rule and exact induced natural-number path.

## Parity-pruned Farey graph

Represent a projective rational by a primitive integer pair v=(a,b), unique up to sign; Farey adjacency is |det(v,w)|=1. Its parity type is one of A=(1,0), B=(0,1), C=(1,1) modulo 2. Let Cmap(r)=(r−1)/(r+1) with projective integer matrix [[1,−1],[1,1]], determinant two. For each primitive v, the two coordinates of Cmap(v) before normalization have gcd g(v)=2 if type C, and gcd 1 otherwise: any common divisor divides 2a,2b. Moreover Cmap exchanges the middle parity C with the union of A and B, since when both coordinates are odd normalization gives a pair with odd sum, and when they are mixed both new coordinates are odd.

For all projective pairs,
|det(Cmap(v),Cmap(w))| = 2|det(v,w)|/(g(v)g(w)).
A Farey edge cannot connect two C vertices (their determinant is even). If one endpoint is C, the image is still a Farey edge and again one endpoint is C. If the edge connects A and B, the image connects two C vertices and has determinant two. Those image endpoints have exactly two common Farey neighbors: with primitive representatives u,v of determinant ±2, they are represented by (u+v)/2 and (u−v)/2, both integral primitive and having determinant ±1 with each endpoint. Conversely such a neighbor must solve two determinant equations equal to ±1, giving these two up to sign. The intermediate vertices have mixed parity.

Thus deleting all A–B edges yields a bipartite quadrilateral graph on which Cmap is an exact graph automorphism, exchanging its two shores. Its fourth projective power is the identity, and it has no fixed rational projective point (real fixed points would require r²=−1). In the full Farey graph, Cmap expands each edge to a path of length at most two; the inverse matrix has the same determinant-normalization behavior, so it gives a sharp factor-two bi-Lipschitz graph metric map. On restricted positive arcs (r∈[1,∞] mapped to [0,1]), a mediant supplies the intermediate point inside the arc.

## Exact natural-number induced graph and Stern–Brocot comb

Write x_n=(n−1)/(n+1) reduced, n≥1. Then

|det(x_n,x_m)| =
2|m−n|/[gcd(n−1,n+1) gcd(m−1,m+1)].

Hence Farey adjacency between different natural addresses holds exactly in two cases:
* neighboring indices of opposite parity (|n−m|=1);
* neighboring odd indices (|n−m|=2).

The even addresses are type C, odd addresses mixed. The second kind is deleted in the parity-pruned chart; the first kind survives. Thus the induced parity-pruned graph on the entire natural Cayley bank is **exactly the one-way infinite path** 1–2–3–4–… . Retaining the unpruned edges gives a chain of triangles on {2k−1,2k,2k+1}. Each even address is exactly the mediant of its neighboring odd addresses: (k−1)/k and k/(k+1) give (2k−1)/(2k+1). This is a literal adjacency result, not a claim that mediant multiplication is Collatz.

The ordinary rooted Stern–Brocot tree's path from 1/1 to k/(k+1), k≥1, is L R^(k−1): induction on k using consecutive neighboring fractions. The even address (2k−1)/(2k+1) is its left child, with word L R^(k−1) L. Thus the odd addresses n=2k+1 form a spine (depth k) and even n=2k are a single leaf per spine position (depth k+1). The n=1 address 0/1 is the left boundary, not an interior tree node. Note that this rooted-tree parent relation differs from the Farey graph, where the even leaf also touches the preceding odd spine vertex.

## Exact replay

Primitive representatives with −20≤a≤20, 0≤b≤20 and the unique infinity representative give 512 vertices, 1,021 adjacent pairs. Check normalization and the two common neighbors for all 345 type-A/B edges (690 determinant checks). Reproducible code:

```python
from math import gcd
from itertools import combinations
V=[(a,b) for a in range(-20,21) for b in range(21) if gcd(a,b)==1 and (b or a==1)]
def D(v,w):return abs(v[0]*w[1]-v[1]*w[0])
def C(v):return v[0]%2==v[1]%2==1
def Q(v):
    a,b=v[0]-v[1],v[0]+v[1];g=gcd(a,b)
    if b<0 or (b==0 and a<0):g=-g
    return a//g,b//g
for v,w in combinations(V,2):
    if D(v,w)!=1:continue
    a,b=Q(v),Q(w)
    assert D(a,b)==(1 if C(v) or C(w) else 2)
    if D(a,b)==2:
        for s in (1,-1):
            z=((a[0]+s*b[0])//2,(a[1]+s*b[1])//2)
            assert D(a,z)==D(b,z)==1
```

Three archive lenses: [Pythagorean and Stern–Brocot tree parity](https://github.com/eliottcassidy2000/math/commit/74ad21607a5376c2b6d9c6ec403df42356b7b2e7) retains the branch mark; [marked Farey quadrilateral/Fermat spine](https://github.com/eliottcassidy2000/math/commit/987edde18115b1eefa3fae8f2d2780a0ca32ed32) supplies the deletion of a parity side, here preserved by the literal Cayley determinant-two map; [cross-n mediant](https://github.com/eliottcassidy2000/math/commit/91ff3a3252b29f2139e7fee647cb1ef607476964) concerns a different LRC marked fraction. The peer's [two-winding Cayley cover](https://github.com/eliottcassidy2000/each-problem/commit/709cf209e2f5b6ac504223a0fca0983d8d88ef0a) gives a distinct complex-topological chart; ours transports the rational pair graph exactly after deleting one named parity edge family. No conclusion about ordinary Collatz, Fermat prime finitude, or the LRC follows.