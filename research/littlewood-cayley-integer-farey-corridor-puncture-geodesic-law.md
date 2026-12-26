# The Cayley integer chain has an exact Farey-cusp distance law

Archive pass 785/5413, index 521/raw 522, [Opus S90ay](https://github.com/eliottcassidy2000/math/commit/ca6ff3dcadbccc91f4924b4af9889c0b61a2e0c6). The source's arithmetic translations become substantially more precise when hyperbolic distance is distinguished from the literal Farey adjacency graph. The two geometries privilege different operations.

Let x_n=(n−1)/(n+1) reduced, n≥1. On the full Farey graph with vertices Q∪{∞}, reduced primitive projective pairs [a:b] are adjacent iff |ad−bc|=1. Mark the cusp 1=[1:1]; let F° be the full graph with just this vertex removed. Write e_n=1[n even].

**Theorem.** For distinct positive m,n define
  
d°=(|m−n|+e_m+e_n)/2,   d_c=2+e_m+e_n.

1. In F° the distance between x_m and x_n is exactly d°, and the geodesic is unique, lies entirely in the positive integer address chain, and uses ordinary steps of 1 at even endpoints and steps of 2 between odd addresses.
2. In the full Farey graph the distance is min(d°,d_c). The number of distinct shortest paths is exactly 1 if d°<d_c, 1+2^(e_m+e_n) if d°=d_c, and 2^(e_m+e_n) if d°>d_c.
3. The induced graph on positive integer addresses has edges n↔n+1 and odd n↔n+2, i.e. an infinite chain of triangles meeting at alternating cut vertices. Deleting the cusp restores the exact metric of this chain even though all other Farey vertices remain available.

These are global graph assertions, not bounded-by-height searches. They do not infer prime distribution, a Collatz orbit, or an actual Moore-graph classification from visual adjacency.

## 1. The determinant gives a sharp step-length ceiling

For a primitive pair [a:b] other than the cusp 1 let Q=(a+b)/(b−a), finite and rational. An edge [a:b]↔[c:d] in F° satisfies

|Q(a/b)−Q(c/d)|=2/(|b−a|·|d−c|)≤2.

This follows by cross-multiplying its determinant. At x_n the primitive vector is ((n−1)/g_n,(n+1)/g_n), g_n=gcd(n−1,n+1)=2 if n is odd and 1 if even. Therefore |b−a|=1 at odd integer addresses and 2 at even ones. Any edge incident to an even integer address has Q length at most 1.

For a path of k edges between distinct x_m,x_n this gives |m−n|≤2k−e_m−e_n (if both endpoints are even, they cannot be adjacent; handle the one-edge mixed case directly). Hence k≥d°. The named path that first moves from an even start to its next odd neighbor toward the endpoint, steps by 2 through the odd addresses, and finally moves by 1 to an even endpoint attains the bound. Each of these is indeed a Farey edge by direct determinant, and the degenerate one-edge cases fit the same description.

Equality in the step budget forces every intermediate denominator difference |b−a|=1 and every Q step to point in the same direction (each interior edge uses the full length 2). Such vertices have Q an odd integer, even in the full projective graph, because a+b and b−a have the same parity. Hence there is no alternate shorter or equal path through rational spectators. All equality steps are forced, proving uniqueness and the induced graph description.

## 2. The two ways to use the deleted cusp

The cusp's adjacent odd addresses all have denominator difference 1, so their cusp distance is one. For an even address its cusp distance is exactly two, via either adjacent odd address. Those are its only intermediate possibilities: a cusp neighbor has Q an odd integer, and an edge from the even address changes Q by at most one. All paths that hit the cusp have length at least d_c; if equality holds, both subpaths to it have the just-described minimum lengths. So there are exactly 2^(e_m+e_n) paths of this type when they can be shortest (they are simple in the d_c≤d° cases). Combine with the unique punctured geodesic, and the stated distance and multiplicity follow.

A useful exact dilation consequence: for any fixed positive multiplier k, the full Farey graph keeps x_(km),x_(kn) within four steps of each other, while the punctured metric grows as k|m−n|/2 with only a bounded endpoint parity correction. The hyperbolic distance, by contrast, is exactly |log(n/m)| at all scales. The seemingly same geometric chart thus contains three genuinely different observations: logarithmic distance, literal cusp shortcut, and the unrolled integer chain.

## 3. The arithmetic map that really preserves this Farey graph

In the real disk, multiplication by positive k is the hyperbolic isometry x↦F(x,x_k). Addition by two, on the other hand, has the exact projective map

x↦1/(2−x),  matrix [[0,1],[-1,2]], determinant one.

It is a genuine Farey automorphism fixing the deleted cusp, and sends x_n to x_(n+2). Addition by one has projective matrix [[1,1],[-1,3]] of determinant four, not one. More generally a rational affine map Q↦A Q+B (A≠0) induces a Farey-graph automorphism fixing 1 **iff** A=±1 and B is an even integer.

To check this, any rational projective automorphism of the Farey graph lies in PGL₂(Z): images of the triangle ∞,0,1 determine it, and any Farey triangle is an integral projective image of that one (an adjacent pair is a primitive determinant-one basis, and the third coordinates in that basis are ±1). The change of coordinate y=1/(1−x) is integral projective and sends 1 to ∞; Q=2y−1. An integral projective map preserving ∞ is y↦±y+c with integer c. Substituting Q gives precisely the claimed affine form. The converse is immediate.

Thus the graph preserves a discrete additive operation, while the real metric preserves a multiplicative operation. They must not be identified. The sequence of unlabeled rooted Farey environments around odd x_n is identical under the parabolic shift +2. No property invariant under that shift can distinguish primality among the odd addresses. More broadly no periodic predicate in n can agree with primality on all positive integers: choose any prime p where it is positive, then p(1+jM) gives composites congruent to p modulo its period M. This is a precise limitation of a finite periodic chart, not a claim that all structural or arithmetic prime observers are impossible.

## 4. Source audit: distance, addition, density

The exact Euclidean gap between consecutive x_n values is 2/((n+1)(n+2)), not the formula in the source. The determinant to the cusp 1 equals one for every odd n, including all odd composites and prime powers. This cannot classify primes.

Both number operations are rational on their Cayley addresses. The group law F(x,y) is multiplication, while ordinary addition corresponds to the distinct law

x ⊞ y = (1+x+y−3xy)/(3−x−y−xy),

by applying Q to each and converting the sum back. The strip maps addition to log-sum-exp, as the source correctly observes. Primes are irreducible translations only after restricting the translation semigroup to positive integer factors; there is no irreducibility in all positive real translations.

The source also misreads the prime number theorem as uniform prime density in hyperbolic distance. In fact, using the PNT already invoked there, a fixed interval of logarithmic length c>0 starting at log X contains asymptotically (exp(c)−1)X/log X primes, not a constant. The fraction among the integer sites is ~1/log X; the count per logarithmic-length interval is different. Making the coordinates logarithmic does not prove new prime-spacing laws.

## 5. Exact graph replay

Enumerate the 1,261 Farey vertices in [0,1] with denominator≤64 and 2,519 determinant-one edges. Independently run BFS with path-count accumulation both with and without the cusp from each of the first 60 positive integer addresses. All 3,540 ordered distinct pairs in each graph agree with the global formulas (7,080 distance-and-count checks). The proof above, not the truncated graph, excludes shortcuts outside the finite denominator bank.

```python
from math import gcd
from collections import deque
V=[(a,b) for b in range(1,65) for a in range(b+1) if gcd(a,b)==1]
ix={v:i for i,v in enumerate(V)}
E=[[] for _ in V]
for i,(a,b) in enumerate(V):
    for j,(c,d) in enumerate(V[:i]):
        if abs(a*d-b*c)==1: E[i].append(j); E[j].append(i)
def addr(n):
    g=gcd(n-1,n+1)
    return ix[((n-1)//g,(n+1)//g)]
for n in range(1,61):
    for delete in (True,False):
        D=[-1]*len(V); C=[0]*len(V)
        s=addr(n); D[s]=0; C[s]=1; Q=deque([s])
        while Q:
            u=Q.popleft()
            for v in E[u]:
                if delete and V[v]==(1,1): continue
                if D[v]<0: D[v]=D[u]+1; Q.append(v)
                if D[v]==D[u]+1: C[v]+=C[u]
        for m in range(1,61):
            if m==n: continue
            e=int(n%2==0)+int(m%2==0)
            d0=(abs(m-n)+e)//2; dc=2+e
            dist=d0 if delete else min(d0,dc)
            ways=1 if delete or d0<dc else 1+2**e if d0==dc else 2**e
            assert (D[addr(m)],C[addr(m)])==(dist,ways)
```

## Three archive lenses

* [Berggren Farey four-port Fermat spine](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/berggren-farey-four-port-fermat-spine-platonic-curvature.md): the actual primitive parity class controls the named Farey cut, not an unmarked length statistic.
* [Integer decomposition geometry](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/integer_decomposition_geometry_20261203/OPERATIONS.md): addition and multiplication have different directed operation graphs, even when expressed in a common coordinate.
* [Gaussian multiplication and curved Farey triangulation](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/01-canon/theorems/THM-3336-primitive-gaussian-multiplication-content-curved-farey-triangulation.md): track primitive content before applying a determinant argument.

The peer [absolute-shtuka degree threshold](https://github.com/eliottcassidy2000/absolute-shtuka/commit/581ab69aa30a026c8e1c813af75a9bfced29fa97) has another distinction between a coarse residue and actual named monomials. Here deleting one named cusp changes distance and multiplicity from a bounded shortcut to an exact unrolled chain. The next question could refine the corridor with actual divisibility marks or named prime adjacency, which are not implicit in its unlabeled geometry.
