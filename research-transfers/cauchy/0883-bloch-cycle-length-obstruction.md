# Transfer 883 — the length-only Bloch invariant loses the first packing interaction

Source: [opus S92e](https://github.com/eliottcassidy2000/math/commit/ac6accfb60037a302384a81b32ce427321e63c8a), including its definition BW(T)=sum of D(omega^|C|) over odd directed simple cycles, and conjecture that the corresponding sum of Bloch symbols determines the whole conflict-graph independence polynomial.

**Two independent corrections.** The real adjacency matrix of a tournament need not have real eigenvalues: a directed triangle has eigenvalues 1, omega, conjugate(omega). The signed Bloch–Wigner sum over the *whole* spectrum of any real matrix is zero by conjugate pairing, not because every eigenvalue is real. A nonzero contribution from an individual upper-half-plane eigenvalue thus does not produce an additive real spectral invariant without retaining orientation. Also the usual pre-Bloch symbol [z] is defined for z≠0,1 and the Bloch group requires a further kernel condition. The proposed term [omega^3]=[1] therefore needs a convention before it even defines a group element. The obstruction below survives *every* fixed convention for these degenerate terms.

**Theorem.** No additive length-only read of the odd simple cycles, even valued in an arbitrary abelian group or keeping the full integer length histogram, can recover the odd-cycle packing polynomial. The first failure for a full histogram is at order six, and there is a strongly connected pair.

Use vertices 0,...,5, and encode each out-neighbor set by the corresponding binary mask. Boards A and B have row masks
```
A = (40,1,3,6,15,30)
B = (34,8,3,5,15,30)
```
The complete directed simple odd-cycle lists (starting each at its minimum label; directions never identified by reversal) are:
```
A triangles: 031,032,051,052,054
A pentagons: 05321,05421,05431,05432
B triangles: 013,052,053,054,132
B pentagons: 05132,05213,05413,05432
```
Both have (c3,c5)=(5,4). A has no disjoint odd-cycle pair since its triangles all touch 0. B has exactly one: 054 and 132. There are no other possible packings of two cycles on six vertices, hence I_A(z)=1+9z and I_B(z)=1+9z+z². Hamilton counts are 19 and 23 (direct path enumeration also confirms). Both are strong: directed Hamilton cycles 054321 and 054132 respectively. For n≤5 there can be no two disjoint odd cycles, so the entire length histogram determines I=1+(c3+c5)z (with absent lengths set to zero). This proves minimality. Ordinal padding by any number of singleton vertices preserves all named odd cycles and the packing gap, extending the failure to every order ≥6, although the padded boards need not be strong.

Thus no choice of root of unity, collection of polylogarithm levels, or target abelian group repairs an observer that sums a fixed mark per cycle length. The missing datum is a *joint* overlap/disjointness relation. It is not the analytic evaluation of an individual cycle symbol.

Exact reproduction:
```python
from itertools import combinations,permutations
for A in ((40,1,3,6,15,30),(34,8,3,5,15,30)):
    def arc(i,j): return (A[i]>>j)&1
    C=[]
    for k in (3,5):
        for S in combinations(range(6),k):
            for P in permutations(S[1:]):
                c=(S[0],)+P
                if all(arc(c[i],c[(i+1)%k]) for i in range(k)):
                    C.append(c)
    print(C, sum(not(set(u)&set(v)) for u,v in combinations(C,2)),
          sum(all(arc(p[i],p[i+1]) for i in range(5)) for p in permutations(range(6))))
```

Three historical mechanisms:
- [OCF first non-complete conflict graph](https://github.com/eliottcassidy2000/math/commit/bf51ab7e2f657e18423980d4aa6b769415222470): the onset n=6 is a literal packing interaction, not an analytic singularity.
- [Alcuin number of the OCF conflict graph](https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859): the independent gases separate only with empty mutual overlap; our pair has same individual cycle inventory and unequal overlap.
- [Full versus induced conflict-graph universality](https://github.com/eliottcassidy2000/math/commit/b33134f59d8f60425dca52eeb17dfb5f02793f2a): use actual physical directed cycles rather than an arbitrary abstract overlap graph.
- Peer [all-deletion component register](https://github.com/eliottcassidy2000/each-problem/commit/a96005ede7a7b06cfda457b17715adc190e6db4b) retains exactly a second kind of physical support information hidden by scalar totals. A viable arrangement invariant must at least distinguish the one named disjoint pair above.

No assertion about Euclidean or hyperbolic scissors congruence, chromatic homotopy, or unrestricted Hamilton-count spectrum follows from this counterexample.
