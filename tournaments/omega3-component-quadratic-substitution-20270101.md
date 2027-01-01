# The missing-component correction of Omega3 is a quadratic lexicographic invariant

Transfer 914, source [Opus S44](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375), actual beta2_omega3_formula.py diff. The archive's proposed |A3|-|bad faces| formula misses dependencies among forbidden rows, and distinguishes neither repeated endpoints nor the marked component structure. Standard regular GLMY throughout.

## 1. All-order exact dimension
Let T be a tournament on n sites. Put d_u=outdegree(u), e_u=n-1-d_u and call u->v cyclic if v->w->u for some w. Let W3 be the number of allowed regular three-paths, J3 the number of occurring regular forbidden faces of these paths. Then
```
W3 = sum_{u->v} e_u d_v,
J3 = sum_{cyclic arcs u->v} (d_u + e_v).
```
The first identity counts the middle arc. For the left forbidden-face type (a,c,d) one must have c->a and c->d. There exists a parent a,b,c,d precisely when the arc c->a lies in a cyclic triangle, irrespective of the end d: the required b is a common intermediary on a->b->c, automatically different from d since c->d and b->c. This allows d=a. For each cyclic arc c->a there are d_c such rows. The right-forbidden type (a,b,d) gives e_b rows for each cyclic arc d->b. Types are disjoint. This proves J3 exactly (including repeated endpoints, but never consecutive equal rows).

For endpoint pair (a,d), define k_ad to be the number of nontrivial connected components not containing ground in the [endpoint network](https://github.com/eliottcassidy2000/each-problem/commit/433f2b1bdf7239d999747dd02d44672a4979af44). The graph contains only occurring forbidden rows, plus the ground vertex; a nontrivial component here means containing an edge, not an unused isolated row. Put K=sum_ad k_ad. Since rank F3=J3-K, the exact formula over Z and every field is
```
rank Omega3(T) = W3 - J3 + K.
```
The component correction is invariant under converse with endpoint reversal. It is not a sum of unmarked pair-degrees.

## 2. Marked quadratic composition law

Let T=Q[T_1,...,T_r] be an arbitrary lexicographic tournament substitution with nonempty modules of sizes s_i. Write k_ij(Q) for the above endpoint correction matrix of the quotient. Then
```
K(T) = sum_i K(T_i) + sum_{i,j} s_i s_j k_ij(Q).
```
More sharply, for a,d in distinct modules i,j, k_ad(T)=k_ij(Q). If both endpoints belong to module i, k_ad(T)=k_ii(Q)+k_ad(T_i), even for a=d.

Proof. Describe one endpoint network with common outshore R={b:a->b,d->b}, common inshore L={c:c->a,c->d}, and intermediate shore X={x:a->x->d}. Non-ground edges are precisely b->c from R to L. A row c in L is grounded iff some x in X beats c; a row b in R is grounded iff it beats some x in X. Multiple ground edges do not affect the ungrounded component count. Rows with neither non-ground edges nor ground edges are absent.

If a,d lie within the same module i, external L and R are exactly inflations of the inshore and outshore of i in Q; X lies entirely within module i. External R cannot beat internal L (the whole module beats external R), and internal R cannot beat external L (external L beats the whole module). External rows cannot be grounded via X for the same reasons. Thus the non-ground components separate into the literal internal endpoint graph and the external root graph of i, with each nonempty module inflated. A connected bipartite component with at least one edge stays connected under nonempty complete bipartite inflation. Grounding/absence is unchanged at the external level, yielding the stated sum.

If a lies in i and d in j, i!=j, external L,R,X are inflated versions of those in Q with endpoints i,j excluded. Internal candidates for common inshore or common outshore cannot attach to an external opposite-side vertex: an external common in-neighbor beats BOTH endpoint modules, and an external common out-neighbor loses to BOTH. Nor can they give a non-ground edge between endpoint modules: if i->j, internal L lies in i and internal R lies in j; if j->i, the positions reverse; in either case L beats R. No internal X grounds an external row, since external L beats both modules and external R loses to both. Hence all non-ground edges are exactly those from the inflated external quotient network; the existence of a ground edge to such a component is likewise determined by external X alone. Internal rows can attach to ground, but cannot create ungrounded edge components. This proves the marked law. Summing over all endpoints gives the quadratic composition, without assuming regularity, transitivity of fibers, or any homology conjecture.

In an ordinal sum Q is transitive, k(Q)=0, so K is additive. In a directed three-cycle Q, k_ii=1 and k_ij=0 for i!=j, so K(C3[A,B,C])=K(A)+K(B)+K(C)+a^2+b^2+c^2. Thus the marked correction grows quadratically for every equal-fiber inflation; it measures the concrete return shore, not just a spectral rank.

## 3. First collision and infinite inflation family
All 33,864 labeled tournaments at orders3..6 were checked against the J3 formula by literal forbidden-row enumeration and endpoint union-find. First equal (score multiset,W3,J3) collision with differing K is order6:
```
A outgoing masks [44,17,2,6,13,30]
B outgoing masks [34,20,1,7,13,30]
score multiset (1,2,2,3,3,4), W3=69, J3=65,
cyclic arc count=12, directed triangle count=6, both boards.
K(A)=13, K(B)=11; Omega3 ranks 17 and 15.
```
There were no such collisions through order5. Since A and B also match cyclic arc count, replace each vertex in both by ANY common nonempty b-site tournament F. Their new score multisets, W3 and J3 still tie, but K gap and Omega3 rank gap become exactly 2b^2. To verify preservation of W3, let r(x) be internal outdegree in F, B0=binom(b,2). In module i the outgoing degree is b d_i+r(x), incoming b e_i+(b-1-r(x)). Sum over external arcs i->j: the contribution is (b²e_i+B0)(b²d_j+B0). This depends only on original W3 and the score multiset, because sum over quotient arcs of e_i+d_j=2 sum_i e_i d_i. Sum over the internal arcs of each fiber: expanding (b e_i+internal indegree)(b d_i+internal outdegree) depends on d_i,e_i and fixed F statistics only. Thus W3 ties. An external arc is cyclic iff the underlying quotient arc is cyclic (two vertices from the same fiber cannot create a cross-module triangle). Each cyclic external bank contributes b³(d_i+e_j)+b²(b-1). An internal cyclic arc contributes the same b(n-1) offset plus its internal degree terms in every fiber. Therefore J3 ties. The composition law now supplies the exact gap independently of F.

## 4. Reproduction

For a literal tournament bitmask adjacency A, compute each graph with ground -1 and vertices indexed by their middle labels (left/right labels disjoint). Enumerate a->b->c->d and insert an edge from c if a->c is absent, else ground, to b if b->d is absent, else ground. For a regular tournament no consecutive repeat faces occur in length3 (no digons). The union-find component count excluding ground is k_ad; also record the number of non-ground labels, to check J3. Here is the equivalent Python:

```python
from itertools import combinations
def read(A):
    n=len(A); d=[z.bit_count() for z in A]; e=[n-1-x for x in d]
    def arc(a,b): return A[a]>>b&1
    W=sum(e[u]*d[v] for u in range(n) for v in range(n) if arc(u,v))
    C=[(u,v) for u in range(n) for v in range(n)
       if arc(u,v) and any(arc(v,w) and arc(w,u) for w in range(n))]
    J=sum(d[u]+e[v] for u,v in C)
    rawJ=0; K=[[0]*n for _ in range(n)]
    for a in range(n):
        for z in range(n):
            P={}
            def root(x):
                P.setdefault(x,x)
                while P[x]!=x: x=P[x]
                return x
            for b in range(n):
                if not arc(a,b): continue
                for c in range(n):
                    if arc(b,c) and arc(c,z):
                        x=-1 if arc(a,c) else c
                        y=-1 if arc(b,z) else b
                        P[root(x)]=root(y)
            rawJ+=len(P)-int(-1 in P)
            K[a][z]=len({root(x) for x in P})-int(-1 in P)
    assert rawJ==J
    return sorted(d), W, J, len(C), K
for A in ([44,17,2,6,13,30],[34,20,1,7,13,30]):
    d,W,J,C,K=read(A)
    print(d,W,J,C,sum(map(sum,K)))
```
Independent JS audit included 1500 reproducible deterministic-seed arbitrary nonempty module substitutions on quotient orders2..6, fiber sizes1..4, matching the quadratic law exactly, and another 2560 cyclic/ordinal three-module checks. The complete small-order census gave K frequency: at n3 {0:6,3:2}; n4 {0:24,3:16,6:24}; n5 {0:120,3:120,6:240,7:120,9:240,10:24,11:120,14:40}. This is an unconditional structural correction, not global H2 vanishing.

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [marked discriminant saturation](https://github.com/eliottcassidy2000/math/commit/b66cd5768d69e30f64059c0805d75e10eb4cb87d). The peers' large degree-four forbidden minors and whole cyclic-word tensor Smith saturation show why the next step must retain the connections between distinct endpoint-word blocks; degree three precisely admits the quadratic component register. No analogous degree-four global rank formula is asserted.
