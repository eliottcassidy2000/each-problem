# A carousel of spheres, and a torus when three divides the order

Write $K(T)$ for the complete undirected edge graph of a finite tournament with one triangular disk for every directed triangle. Not path homology, not the acyclic-set complex. Let $T$ be the carousel on $\mathbb Z/n$, $n=2d+1\ge5$, steps $1,\ldots,d$. Put $b=n(d-2)(d-3)/6$. Then

$$
K(T)\simeq S^1\vee\bigvee^b S^2.
$$

More sharply, **any chosen transitive triangle** can be the final unfilled circle of a collapsing spanning subcomplex. There is also a different, rotation-invariant construction. For $G=C_n$ acting by translation, the **integral** rotation module is

$$
H_2(K;\mathbb Z)\cong
\begin{cases}
\mathbb Z[G]^{b/n} & 3\nmid n,\\
\mathbb Z[G/C_3]\oplus\mathbb Z[G]^{(b-n/3)/n} & 3\mid n.
\end{cases}
$$

The second line comes from a literal triangulated torus capped along $n/3$ disjoint parallel circles. Thus the short orbit is not inferred from rational character values. This extends the [primitive winding test](https://github.com/eliottcassidy2000/each-problem/commit/6ded5d65559e06ab0c4506451e6e689657b3871d).

## I. An actual collapsible spine, not just a group presentation

Start more generally with any root $v$ whose two shores $A=N^+(v), B=N^-(v)$ are transitive. Keep the star edges incident with $v$. Each pair $a\to b$ from A to B is killed by its root triangle. The surviving nonstar edges are the within-shore pairs and the return pairs $b\to a$. For the latter use the geometric path direction from A to B, opposite its arrow. Within a shore use the arrow.

Form an auxiliary graph R. Its vertices are these surviving edges; each directed triangle not through v joins the **two** surviving edges in that triangle. Indeed such a triangle has two vertices on one shore and one on the other, and exactly one killed pair. The orientations just chosen make its relation an equality of the two paths after collapsing the star and root disks: the within-shore arrow and the reversed return are traversed with opposite signs.

Choose a spanning forest of R. The subcomplex keeping all edges, the root disks, and just the disks of that forest collapses to the star plus one chosen edge in each component. Peel nonchosen leaves of the forest; each leaf edge is free in its unique remaining forest triangle. Then peel each killed edge with its own root triangle. Every omitted triangle bounds a null loop in this core, by chaining the equalities in the tree. Hence, writing $c$ for the component count (isolates included),

$$
 K(T)\simeq \bigvee^c S^1\ \vee\ \bigvee^{|E(R)|-|V(R)|+c} S^2 .
$$

This uses only the one-root hypothesis. A nilpotent or abelian approximation of the relators is not needed.

For the carousel set $v=0,A_i=i,B_i=d+i$, $1\le i\le d$. Killed pairs have $j\le i$ in $(A_i,B_j)$. Write $X_{ij}$ for the reverse of the return pair when $i<j$. Within-shore edges $U_{ij}=A_iA_j$ and $V_{ij}=B_iB_j$ have respective neighbors

$$
\{X_{ik}:i<k\le j\},\qquad \{X_{kj}:i\le k<j\}.
$$

Every X can reach $X_{1d}$ via its row and column using $U_{id},V_{1d}$; every U and V has a neighbor. Thus R is connected. A prescribed transitive triple through v corresponds to one surviving pair; rooting at any of its vertices lets us keep it as the unique extra edge. Peel the other star leaves to obtain exactly its boundary. This is a collapse of the **selected** core, not a collapse deleting nonzero homology. Counting cyclic faces by subtracting transitive triples gives $f_2=\binom n3-n\binom d2=nd(d+1)/6$; Euler characteristic $n-nd+f_2=b$ gives the wedge count.

## II. Keeping the rotations

A cyclic face has three positive steps summing to $n$. One ordered triple modulo cyclic permutation specifies a translation orbit of such faces. All have $n$ elements except $(n/3,n/3,n/3)$ when available. Give step a the integer label
$$ h(a)=(n-3a)/\gcd(n,3). $$
A triple is allowed exactly when its labels sum to zero. On an oriented edge also use the rational weight $1-3a/n$, negated on reverse traversal. Its sum on loops is an integer, it vanishes on faces, and it gives 1 on a forward two-edge path closed backwards by its shortcut. It therefore identifies the fundamental group in I with the integers.

**Expansion rule.** Start with all step orbits of label of absolute value at most 1. Process larger magnitudes in increasing order. Each new label h is the negative sum of two strictly smaller labels y,z, repetitions allowed. Install all edges of the new step and all faces of one orbit $(h,y,z)$ simultaneously. Each new edge occurs in just its own new triangle, the other two edges being old. This is a collection of elementary expansions, invertible equivariantly by peeling that orbit in reverse order.

To see the splitting, the label set runs from $-D$ to $2D$, with $D=(d-1)/\gcd(n,3)$, in increments $3/\gcd(n,3)$. In the unit-increment case split $|h|$ as evenly as possible. Otherwise take the two opposite-sign labels nearest to $-h/2$ bracketing it, doubled if it is a label. Their sum is $-h$ by the congruence. For clarity, the positive magnitudes available on the opposite side are $r,r+3,\ldots,M$ for $r=1$ or 2. For $|h|>1$ we have $2r\le |h|\le 2M$ with the right residue modulo 3, so such a split exists and both summands have smaller magnitude.

**Case $3\nmid n$.** There is a single initial step with $|n-3a|=1$, necessarily coprime to n, making a Hamilton circle. The expansions preserve its homotopy type. All unused triangles have zero winding weight and hence null attaching loops already there. For each unused orbit pick one face and cap its boundary by an integral chain in the expanded core. Subtract that chain from the face and translate the resulting cycle. These cycles are an integral basis: each has a private face with coefficient one, and eliminating those faces leaves no core 2-cycle. The orbits are free. This also proves the first case without I.

**Case $n=3m$.** Here $m\ge3$ is odd. Start with steps $a=m-1, b'=m+1, m$. The two orbits $(a,b',m)$ and $(b',a,m)$ tile a torus. In fact take the square grid with the rising diagonal in each unit square and quotient by

$$
\Lambda=\ker[(x,y)\mapsto ax+b'y \pmod n].
$$

The map is onto since the two steps differ by 2. A horizontal side has step a, a vertical side step $b'$, and the reversed diagonal step m. They are three distinct allowed edge orbits. The quotient has exactly the listed two face orbits, with distinct vertices and distinct edge directions in each triangle. The diagonal circles have primitive lattice period $(3,3)$ and partition the n vertices into m parallel three-cycles. Now include the short orbit of equilateral faces, capping exactly those circles.

Cut the torus along the m circles. Each of the m annular strips, together with its two caps, is a sphere. Their coherently oriented fundamental cycles freely generate integral second homology: coefficients on each strip are constant with consistent orientations, and the cap coefficients are uniquely forced by the differences of neighboring strip coefficients. Translations preserve orientation, permute strips transitively and have stabilizer of order three on any strip. This is the claimed permutation summand. Collapsing each disjoint cap disk separately to a point leaves a cyclic necklace of spheres joined at their poles, homotopy equivalent to a circle with m spheres. In particular the winding weight is primitive on this initial complex: a closed lattice path $(x,y)\in\Lambda$ reads $(x-y)/m$, and $x=y+m$ works upon choosing $2y+m-1\equiv0\bmod 3$.

Perform the expansions and add the remaining free face orbits as before. The same private-face elimination proves an integral direct sum with the strip module. The initial torus alone would have a second circle: keeping the equilateral faces is essential. For $n=9$ there are exactly three spheres, all from the strips and no free orbits.

## III. An arbitrary finite extra disk bank

For additional directed closed walks of lengths $k_i$ and step windings $w_i$, let $g=\gcd_i |k_i-3w_i|$ with all-zero gcd 0. For $r\ge1$ added disks the new space is homotopy equivalent to

$$
(S^1\cup_{\deg g}D^2)\ \vee\ \bigvee^{b+r-1}S^2 .
$$

Indeed each attaching map is homotopic into the circle factor with the indicated degree. Regard the disks as the homotopy cofiber of the map from a bouquet of r circles, using base paths to the chosen loops. Integer column operations are realized by homotopy equivalences of that bouquet (multiply a generator by another, invert, permute). Euclid reduces to one degree g and zero columns. This gives the whole ordinary homotopy type, including $g=0$, not merely the abelianization. No equivariant disk-bank claim is needed here.

## Reproducible orbit check

The following checks the expansion combinatorics and sphere counts through order 301. The torus and integral basis arguments above are independent of the calculation.

```python
# Run with Python 3. Check triangle orbits and paired expansion counts.
for n in range(5,302,2):
    d=(n-1)//2
    t=3 if n%3==0 else 1
    step={(n-3*a)//t:a for a in range(1,d+1)}
    seen={j for j in step if abs(j)<=1}
    chosen=set()
    def orbit(a,b,c):
        assert 1<=min(a,b,c) and max(a,b,c)<=d and a+b+c==n
        return min((a,b,c),(b,c,a),(c,a,b))
    if t==3:
        a,m,b=step[1],step[0],step[-1]
        chosen.update((orbit(a,b,m),orbit(b,a,m),orbit(m,m,m)))
    for j in sorted(set(step)-seen,key=abs):
        y=min((k for k in seen if -j-k in seen),key=lambda k:abs(2*k+j))
        z=-j-y
        assert max(abs(y),abs(z))<abs(j)
        o=orbit(step[j],step[y],step[z])
        assert o not in chosen and o.count(step[j])==1
        chosen.add(o)
        seen.add(j)
    orbits={orbit(a,b,n-a-b) for a in range(1,d+1) for b in range(1,d+1) if 1<=n-a-b<=d}
    assert chosen<=orbits and all(len(set(o))>=2 for o in orbits-chosen)
    assert n*len(orbits-chosen)+(n//3 if t==3 else 0)==n*(d-2)*(d-3)//6
print("149 orders OK")
```
