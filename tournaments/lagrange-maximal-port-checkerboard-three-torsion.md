# Maximal ports can create 3-torsion at every odd order from 15 on

Let $K(T)$ consist of the complete edge graph with a disk on each cyclic triangle. For every $n=2d+1\ge15$ there is a regular tournament with a [maximal triangle port](https://github.com/eliottcassidy2000/each-problem/commit/6ded5d65559e06ab0c4506451e6e689657b3871d) for which
$$
 K(T)\simeq S^1\vee (S^1\cup_{3}D^2)\vee\bigvee^{n(d-2)(d-3)/6} S^2.
$$
In particular $\pi_1=\mathbb Z*C_3$ and $H_1=\mathbb Z\oplus C_3$. Unlike the [carousel](https://github.com/eliottcassidy2000/each-problem/blob/0a129b8483a48fd33bc5b732c6f472a681ff23a8/tournaments/lagrange-carousel-sphere-basis-and-capped-torus.md), the directed-triangle lattice is not saturated. The free circle comes from a disconnected split link; it is the **other** factor that carries torsion. No vertex-transitivity or uniform triangle-conflict degree is claimed.

## Split-link test

For a port $u\to v$ set $A=N^+(v)=N^-(u)$, $B=N^+(u)\setminus\{v\}$. Thus $|A|=d, |B|=d-1$. The remaining board is regular since each remaining vertex loses one win. Split each $b\in B$ into two copies attached respectively to $\{a:b\to a\}$ and to its complement in A. For $d\ge2$ both parts are nonempty: b has $d-1$ wins on the remaining board and at most $d-2$ are in B. So too for losses. A single such bipartition already joins A into at most two components. Disconnection occurs exactly when **all** bipartitions are identical up to interchange, i.e. the A–B sign matrix has rank one over the reals.

Label the cells so that $B_1\to A_1\to B_2\to A_2\to B_1$, each displayed arrow complete. Summing signed scores over A gives
$$
 (|A_1|-|A_2|)(|B_1|-|B_2|)=0.
$$
The even shore is split equally; the odd shore is internally regular. With all four cells nonempty the split graph is the disjoint union of two complete bipartite graphs, one for each part of A with one copy of each b. This is a restriction on **actual** split-link components, not an abstract arbitrary mapping cone.

## Two-generator reduction

Suppose all four cells are nonempty and within each shore both directions occur between its two cells. Call an internal directed edge of a cell pinned if it lies on a cyclic triangle with the third vertex in the other cell of the same shore. Also allow closure: whenever two sides of an internal cyclic triangle have been pinned, pin the third. Assume all internal edges are eventually pinned, and there exists one entirely initially pinned cyclic triangle in a cell.

Contract the star tree at u. Words are read left to right along a path. The $v$–A paths become trivial by the port triangles. Write $t_b$ for the path $v$ to b, traversed backwards relative to its arc. The path from a to b is trivial if $b\to a$ (use the u-triangle), and equals $t_b$ if $a\to b$ (use the v-triangle).

* An arc $A_1\to A_2$ now reads $t_b^{-1}$ for **every** $b\in B_1$ by its triangle with b. Thus all these $t_b$ agree, say x. Reverse the roles to get y on $B_2$. Every oriented cross-cell edge of A from cell 1 to cell 2 therefore reads $x^{-1}$, and an edge pointing back reads $y^{-1}$ in its own direction.
* An arc $B_1\to B_2$ uses a triangle through $A_2$, so it too reads $x^{-1}$; reverse arrows read $y^{-1}$. These substitutions exhaust mixed triangles: two vertices of the same cell see the opposite shore uniformly.
* An initially pinned edge in cell 1 reads $yx$, since its face word is $e x^{-1}y^{-1}$. In cell 2 it reads $xy$, conjugate to $yx$. Thus an initially pinned cyclic triangle gives $(yx)^3=1$. An edge pinned by closure reads the same cell word, because $z^{-2}=z$ under $z^3=1$.

These are all the relations. In particular assigning the displayed words in $\langle x,y\mid(yx)^3=1\rangle$ satisfies every original triangle, so the order-three generator is not accidentally killed. Change generators to x and $z=yx$.

For the homotopy statement, each elimination of a generator by a defining relation is a homotopy equivalence after substituting its defining path in other attaching maps (slide across the defining disk then collapse the free edge). Keep the first cube relation. Every further relator after the eliminations is nullhomotopic already in the reduced two-generator complex; each therefore adds a two-sphere. A change of free basis is a homotopy equivalence on the bouquet, giving exactly the stated circle and degree-three disk complex. Since regularity gives $nd(d+1)/6$ cyclic triples by subtracting transitive triples, the Euler characteristic is $n-nd+nd(d+1)/6=n(d-2)(d-3)/6$; the reduced two-generator complex contributes zero.

Equivalently in the split-link mapping cone, contract $uv$ and use its bigons to identify the two A spokes. Each remaining A–B comparison gives one cone triangle using the indicated b copy. The exact sequence has free quotient $\widetilde H_0(L)=\mathbb Z$, so the cokernel of $H_1(L)\to H_1(K(T-\{u,v\}))$ is **precisely** $C_3$. This calculates the cokernel without assuming the target is free.

## Construction at every claimed order

Use $u\to v$, $v\to A\to u$, $u\to B\to v$. One shore has odd size $2s+1$, $s\ge3$, the other even size $2t$. On the odd shore take the carousel with labels $0,\ldots,2s$. Split by parity with even labels first. On the even shore delete vertex zero from the carousel of order $2t+1$, leaving first the block $1,\ldots,t$ of score t and then the block $t+1,\ldots,2t$ of score $t-1$. If A is odd, put the **low** block of B first; if B is odd, put the **high** block of A first. Orient the checkerboard as above. The larger outside cell gives one extra win to the lower-scoring block, so scores within the remaining board are all $d-1$. Reattaching the port makes every score d. Both directions occur between cells of each shore.

For an edge $i\to i+\ell$ of the odd carousel, the witnesses completing a directed triangle are exactly the consecutive vertices $i+s+1,\ldots,i+s+\ell$ modulo $2s+1$. A same-cell edge therefore has an opposite-cell witness except in one case:

* If s is even, the sole failure is $2s\to0$ (length one, witness s).
* If s is odd, it is $s-1\to s+1$ (length two, witnesses $2s,0$).

Indeed any interval of length at least three includes both parities, and only the wrap pair has adjacent equal parity. The exceptional edge closes using either available same-cell triangle and its two already pinned sides. In the odd-label cell take vertices $1,\,1+2\lfloor s/2\rfloor,\,2s-1$; the three steps are positive and at most s, so this is the required initially pinned triangle. On the even shore a within-block edge from i to j has witnesses $i+t+1,\ldots,j+t$ modulo $2t+1$, all in the opposite block and none at zero. This proves the hypotheses.

## Independent finite check

The code checks all witness conditions and scores for odd orders 15–63 and directly computes first Betti numbers mod 2,3,5 at orders 15–33, yielding $(1,2,1)$ each time. The proof, not the modular check, rules out higher prime powers and identifies the fundamental group.

```python
from itertools import combinations
def construct(d):
    O=set()
    def send(A,B):
        O.update((x,y) for x in A for y in B)
    def shore(labels):
        m=len(labels)//2
        if len(labels)%2:
            P,Q=labels[::2],labels[1::2]
        else:
            P,Q=labels[:m],labels[m:]
        for i,x in enumerate(labels):
            for j,y in enumerate(labels):
                if 0<(j-i)%(2*m+1)<=m: O.add((x,y))
        return P,Q
    V=range(2*d+1); A=V[2:2+d]; B=V[2+d:]
    send([0],[1]);send(A,[0]);send([1],A);send([0],B);send(B,[1])
    a,c=shore(A)
    b,e=shore(B)
    # For A odd: b high beats smaller A2. For B odd: a high beats smaller B2.
    if d%2:b,e=e,b
    send(b,a);send(a,e);send(e,c);send(c,b)
    assert all(sum((x,y) in O for y in V)==d for x in V)
    for P,Q in [(a,c),(b,e)]:
        assert all(any((x,y) in O for x in X for y in Y) for X,Y in [(P,Q),(Q,P)])
        for X,Y in [(P,Q),(Q,P)]:
            bad={(x,y) for x in X for y in X if (x,y) in O and not any(
                (y,z) in O and (z,x) in O for z in Y)}
            assert len(bad)==int(len(X)>len(Y)),(d,X,Y,bad)
            for x,y in bad: assert any((y,z) in O and (z,x) in O for z in X)
            if len(X)<len(Y): assert any((x,y) in O and (y,z) in O and (z,x) in O
                                         for x in X for y in X for z in X)
    return V,O
def corank(V,out,p):
    basis={}
    for i,j,k in combinations(V,3):
        if not ((i,j) in out)==((j,k) in out)==((k,i) in out):continue
        row={(i,j):1,(j,k):1,(i,k):p-1} if i else {(j,k):1}
        while row:
            a=min(row);v=row[a]
            if a not in basis:
                basis[a]={e:t*pow(v,-1,p)%p for e,t in row.items()}
                break
            for e,t in basis[a].items():
                row[e]=(row.get(e,0)-v*t)%p
                if not row[e]:del row[e]
    return (len(V)-1)*(len(V)-2)//2-len(basis)
for d in range(7,32):
    V,O=construct(d)
    if d<=16:
        dims=[corank(V,O,p) for p in (2,3,5)]
        print(len(V),dims)
        assert dims==[1,2,1]
```
