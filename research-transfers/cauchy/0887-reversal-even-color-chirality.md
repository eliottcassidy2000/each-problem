# Transfer 887 — chirality by a reversal-even color chart, and its obstruction

Source [S92i chirality reflection](https://github.com/eliottcassidy2000/math/commit/da54869067143b33b33cb60748be3f714db05069). Reversal of directed cycles preserves the entire *weighted* conflict graph and hence I(z). But that does not imply that I classifies tournaments modulo converse: already order five has 7 packing polynomials versus 10 converse-merged classes. Nor does converse preserve the sorted outdegree sequence in general (a source becomes a sink). The following gives a genuinely orientation-sensitive, relabel-invariant polynomial-time observer.

Color each vertex by the ordered pair of numbers of directed triangles and pentagons containing that vertex, counting distinct directed cycles rather than only supports. This color is unchanged under global converse. Order the distinct color pairs lexicographically. For each two colors a<b, form
    D_ab = #arcs from color a to color b − #arcs from color b to color a.
The named color set and skew contact totals are invariant under relabeling; global converse sends D to −D. Any nonzero D certifies chirality. Conversely self-converse forces D=0.

**Exact small-order result.** A complete labeled-mask/orbit enumeration gives:
```
order  iso classes   chiral classes   D≠0 classes
3        2              0                   0
4        4              2                   2
5       12              4                   4
6       56             44                  44
7      456            368                 368
```
Thus this fixed two-length color probe detects every chiral class through seven. Its first nonzero entry itself supplies a canonical sign of the orientation. This needs no canonical labels and is computable by enumerating O(n^5) short cycles and O(n²) contacts, plus sorting.

**Obstruction at higher order.** This is not a general chirality test. Take the two strong six-site tournaments A,B with row masks (34,16,3,7,13,30) and (52,17,2,7,12,30). They have H=33 and H=29 respectively, so are not isomorphic. They are each self-converse, with anti-permutations (4,5,3,2,0,1) and (1,0,5,4,3,2) in zero-based list form (i maps to the listed vertex). Both have exactly the same color multiset: two copies each of (2,4),(3,5),(4,6). Their ordinal join A→B is chiral because its two ordered strong components must reverse on taking converse and A is not isomorphic to B. All cycles lie in their original component. Each internal D vanishes by self-converseness and the cross-color nets cancel since the color multiplicities agree on both sides. Therefore this 12-site chiral tournament has D=0. Adding any equal number of singleton sources before both components and singleton sinks after both preserves D=0 and chirality, giving failures at every even order ≥12. No minimality claim for 12 is made.

The finite census can be replayed directly:
```python
from itertools import combinations, permutations
from collections import Counter
def count(n):
    edges=list(combinations(range(n),2))
    ps=list(permutations(range(n)))
    full=(1<<len(edges))-1
    seen=bytearray(full+1); iso=chiral=detected=0
    for m in range(full+1):
        if seen[m]:continue
        A=[0]*n
        for k,(i,j) in enumerate(edges):
            if m>>k&1:A[i]|=1<<j
            else:A[j]|=1<<i
        sc=False
        for p in ps:
            r=sum(((A[p[i]]>>p[j])&1)<<k for k,(i,j) in enumerate(edges))
            seen[r]=1
            sc|=(r==(m^full))
        C=[[0,0] for _ in A]
        for z,k in enumerate((3,5)):
            for S in combinations(range(n),k):
                for tail in permutations(S[1:]):
                    c=(S[0],)+tail
                    if all(A[c[i]]>>c[(i+1)%k]&1 for i in range(k)):
                        for v in S:C[v][z]+=1
        C=list(map(tuple,C));D=Counter()
        for i,j in edges:
            if C[i]==C[j]:continue
            a,b=sorted((C[i],C[j]))
            u,v=(i,j) if C[i]==a else (j,i)
            D[a,b]+=1 if A[u]>>v&1 else -1
        iso+=1;chiral+=not sc;detected+=any(D.values())
    return iso,chiral,detected
for n in range(3,8):print(n,count(n))
```

## Burnside correction

The surviving relabeling permutations are exactly those with *only odd cycles*: an even cycle reverses the antipodal pair under its half-turn, whereas odd-order permutations cannot reverse an arc on its orbit. Among all permutations (not unweighted partition types), the exact surviving fraction at n=2m or 2m+1 is binom(2m,m)/4^m, from EGF exp(sum of z^k/k for odd k)= (1+z)/sqrt(1−z²). Thus the vanishing fraction tends to one, not a universal 98 percent. This is distinct from Redéi parity, which follows directly from the integer identity H=I(2) and constant coefficient 1. Reversal alone would not imply oddness.

Three archive lenses: [Paley chirality and named prime sources](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2726-from-boxeph-2026-07-21-boxeph-s215-each-prime-is-its.md), [transpose collisions in the actual six-site atlas](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [fixed-point sets and signed Walsh basis](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4721-twisted-burnside-on-odd-fixed-point-sets-sylow-refinement-of-even-graphs-and-tournaments-components-walsh-basis.md). The [peer aligned-layer Burnside proof](https://github.com/eliottcassidy2000/each-problem/commit/6d8fb9780b41fffabaf909ae02103400679b8953) similarly isolates surviving odd cycles, while our contact table supplies an actual converse-odd invariant. No general polynomial-time chirality classification is claimed.
