# Final corpus passage 60: ramified harmonic tournament marks and optimal one-error edge banks

Source passage 60 (verified source SHA-256 56f1749339b7f88388f873ec1793e290d2c77ac52a71b732755e63f05e8559ac) combines inverse Collatz affine cylinders, the rational product formula, prime-state tournament curvature, the Eisenstein 7-color quotient, and Dickson trace/norm reduction. The raw conversation is not republished. Here we pursue its prime-state Laplacian degeneracy through a *physical marked observation* problem, exhibiting an exact new optimal family. This does not solve Collatz, Moore-57, Hadwiger–Nelson, or Pollock.

## 1. Harmonic ambiguity over a composite modulus

Fix n>=3, modulus M, g=gcd(n,M)>1. On the complete graph, orient edges arbitrarily. Let B be its incidence matrix, L=BB^T=nI-J. In (Z/M)^edges the intersection of the gradient and divergence-free spaces consists of edge differences B^T v with Lv=0. Gauge v_0=0. The equation at 0 gives sum(v_i)=0; other equations give n v_i=0. Thus v_i=(M/g)z_i, z_i in Z/g with sum z_i=0, z_0=0. The ambiguity is exactly (Z/g)^(n−2). No division by n is allowed. This extends the source p|n observation to every composite modulus.

Reveal a fixed bank of physical edge values, forming a simple graph H. The residual ambiguity consists of potentials constant on the connected components of H. If their sizes are s_1,...,s_c, choose the component containing 0 as the zero gauge. The only further constraint is sum s_i z_i=0 in Z/g. The image size of this linear form is g/gcd(g,s_1,...,s_c), since g|n. For c>=2 the exact ambiguity cardinality is
    g^(c−2) gcd(g,s_1,...,s_c).
For c=1 it is one (the same expression formally gives one). Consequently the marks recover the harmonic ambiguity iff H is connected, or it has exactly two components whose sizes are coprime to g. In particular precisely n−2 distinct marks suffice without error: a tree on n−1 vertices plus one isolated vertex. Fewer cannot leave fewer than three components.

## 2. One false mark: all two-edge deletions

For one arbitrary erroneous read, no reread, the difference code must have Hamming distance >=3. This is equivalent to requiring every graph H with any zero, one or two edges removed to still satisfy the preceding component-size test. Necessity follows by deleting the support of a nonzero codeword of weight<=2; sufficiency follows because two radius-one Hamming balls are disjoint exactly when the distance is >=3. This applies over Z/M, not only fields.

When g=n is prime, the exact minimum number of physical marks is n: a cycle works because any two deletions separate it into two nonempty proper components, automatically coprime in size to g. A connected graph with fewer edges would be a tree, and removing two distinct edges creates three components. If disconnected, it must have exactly two components and every nontrivial component must be 3-edge-connected; hence at least 3(n−1)/2 edges, at least n for n>=3.

For general g let ell be its smallest prime divisor. On the infinite rungs
    n=(3ell−1)s,  g|n, s>=2,
the precise minimum one-error mark budget is
    m=3ell s = n+n/(3ell−1).
(Here ell|s because ell|n, so ell<n and all rungs automatically have n>=10.) Thus g=2 gives 10→12,20→24; g=3 gives 24→27,48→54; g=5 gives 70→75. A literal 24-to-27 junction is visible in the arithmetic alphabet, not an equivalence with an unrelated cubic Jacobian construction.

**Upper bound.** Start with a simple 3-edge-connected cubic graph on 2s vertices (K4 if s=2, the s-prism for s>=3). The prism has 3-edge connectivity: for a nontrivial cut with both circular shores split, at least two edges cross on each circle; if exactly one is split, at least two circular and one matching edge cross; if neither split, at least s matching edges cross. Subdivide each of its 3s edges into an ell-edge path. This gives the stated n and m. Any two removed edges leave the original cubic vertices connected, since at most two original paths are damaged. Disconnection is possible only if both deleted edges are in the same path; then the only detached component is an interval of k vertices with 1<=k<=ell−1. Its size is coprime to g. Thus every allowed deletion has unique harmonic reconstruction. In fact the exact number of two-edge deletion cards that detach k vertices is 3s(ell−k), k=1,...,ell−1.

**Lower bound.** Suppose H is an admissible one-error bank. If disconnected it has two components and the nontrivial ones must be 3-edge-connected. Its at least 3(n−1)/2 edges exceed the claimed bound on these rungs. If H is connected it has at most one degree-one vertex (two leaf-edge deletions create three components). A connected all-degree-two graph would be a cycle; deleting two edges to isolate an arc of ell vertices fails since ell|g and ell<n.

Set d=m−n, h=#vertices of degree>=3 and a=#leaves, a<=1. Handshaking gives h<=2d+a. Suppress degree-two vertices to obtain a core multigraph with e0=d+h+a edges; each maximal degree-two chain becomes an edge, and loops are counted twice in degrees. Every chain has at most ell−1 interior vertices: otherwise two deletions isolate ell vertices, violating the gcd test. If a=1, the terminal chain to the leaf in fact has no interior vertices, since otherwise two deletions along that chain create three components. Consequently
    n <= h+a+(ell−1)(e0−a)
      = ell*h+(ell−1)d+a
      <= (3ell−1)d+(ell+1)a.
With n=(3ell−1)s, ell>=2 and ell+1<3ell−1, this implies the integral bound d>=s even allowing the leaf. All arguments charge actual distinct edges, not a repeated syndrome. This proves sharpness.

For n prime the cycle uses only two more reads than the error-free bank n−2. At g=2 and large n the required relative excess reaches 1/5 on the rungs. A small alphabet can thus cost strictly more *physical* marks than a prime-size alphabet even though the ordinary linear dimension remains n−2.

## 3. Exact replay

144,754 zero/one/two-deletion cards on seven explicit banks (ell,s,n,m)=(2,2,10,12),(2,4,20,24),(3,3,24,27),(3,6,48,54),(5,5,70,75),(7,7,140,147),(13,13,494,507). All satisfy the component/gcd test. Detached-size histograms match 3s(ell−k) exactly. A simple stand-alone reproduction:

```python
from itertools import combinations
from math import gcd
def founder(s):
    if s==2:return list(combinations(range(4),2))
    return [(i,(i+1)%s) for i in range(s)]+[(i+s,(i+1)%s+s) for i in range(s)]+[(i,i+s) for i in range(s)]
def subdiv(s,l):
    n=2*s;F=[]
    for a,b in founder(s):
        P=[a]+list(range(n,n+l-1))+[b];n+=l-1
        F.extend(zip(P,P[1:]))
    return n,F
def comp(n,F,rm):
    p=list(range(n))
    def root(a):
        while a!=p[a]:p[a]=p[p[a]];a=p[a]
        return a
    for i,(a,b) in enumerate(F):
        if i not in rm:p[root(a)]=root(b)
    counts={}
    for a in range(n):r=root(a);counts[r]=counts.get(r,0)+1
    return list(counts.values())
for l,s in [(2,2),(2,4),(3,3),(3,6),(5,5),(7,7),(13,13)]:
    n,F=subdiv(s,l);hist={}
    for r in range(3):
        for rm in combinations(range(len(F)),r):
            C=comp(n,F,set(rm))
            assert len(C)==1 or len(C)==2 and gcd(l,*C)==1
            if len(C)==2:
                k=min(C);hist[k]=hist.get(k,0)+1
    assert hist=={k:3*s*(l-k) for k in range(1,l)}
```

## 4. Three archived connections and scope

- [Flip-rank orbit-covering number](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguishes the dimension lower bound from the genuine physical covering problem. The harmonic n−2 register is dimension-sharp without noise but no longer in the one-error bank.
- [Two-prime common-height order](https://github.com/eliottcassidy2000/math/commit/f8e0d8e2eeeded5f118f07831a4fe094358130f8) turns marked joint CRT packets into a graph; here the connected-component sizes control the common gcd constraint.
- [Forest-shaped missing-comparison fiber](https://github.com/eliottcassidy2000/math/commit/97e0f2e35a207335ac6ccef0fcea4a78176b86d8) keeps physical missing edges rather than their number. Here two deletions in one subdivided edge create the only possible interval ambiguity, then the arithmetic sum resolves it.
- The [peer's seam-width theorem](https://github.com/eliottcassidy2000/each-problem/commit/3a09e2b8b424757583430a150275e2410169db8a) separates physical named compatibility from scalar rank. The present component-gcd test makes an analogous separation for a modular linear code.

The next question is the exact budget for two erroneous marks, when every four-edge cut must satisfy the same component-size test; the subdivided cubic construction no longer automatically works. This may also help marked prime-state tilings and Laplacian correction, but it does not impose arithmetic constraints on actual prime gaps or positive Collatz trajectories.

## Corpus coverage receipt

All 87 disjoint passages in the fixed randomized personal reading manifest have now been personally read over the research rotation, with a source-matched derived result per passage. The source byte intervals are contiguous, spanning exactly 1,148,892 bytes and 47,917 lines; all passage SHA-256 hashes were rechecked. Full source digest: 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. This marks the reading rotation complete, not all conjectures solved. Continue the outstanding research program in each-problem, retain proved results and explicitly conditional reductions in proven-conjectures, and preserve the separate archive and GLn audit rotations.
