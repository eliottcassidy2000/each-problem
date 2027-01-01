# The four-sheet residue consists of four marked triangle patches

**Scope.** An extension of the auxiliary surface in [OpenAI, The chromatic number of the Euclidean plane is seven, §§44.3–44.5, Proposition 44.6](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), not a second proof of the plane-coloring theorem. I read the relevant sections of the supplied 248-page PDF. No SAT or complete verification replay is claimed.

Let X be a connected triangular branched cover of the icosahedral sphere, of sheet degree d, with local degrees one or two and independent ramified vertices (centers). The source proves finiteness and positive curvature; the surface is oriented by the branched covering, hence has Euler characteristic two. Let b_i be the number of centers over base label i, C=2d−2 the total centers, N=12d−2C=8d+4 the normals. (At d=4 these are C=6,N=36.) Every normal's five-link maps bijectively to the base link. Since centers are independent, a normal has t=0,1,2 incident centers. Write n_t for these counts. Counting edges incident to centers gives

    n_1+2 n_0=2N−10C=28−4d.

Retain an edge precisely when both of its incident triangles have only normals. The retained graph R has degrees 5,2,0 at normals of t=0,1,2, respectively. There are no loops or parallel edges in R: the normal link maps bijectively to the simple base link. The edges incident to a t=0 vertex all lie in R. At t=1, in cyclic link order center,a,b,c,d, the two edges toward b,c are the retained edges. They bound the middle of three consecutive all-normal triangles. This last fact supplies the missing glue, not merely the center load.

## Petrie rule with its small exception

When a component of R consists only of t=1 sites it is a simple cycle. A 3-cycle is allowed: its middle triangles at the three vertices are the SAME face. For a cycle of length >=4, consecutive ordered triples project to distinct adjacent base triangles; across their common edge they project to its opposite incident faces, because the map is a covering off the vertices. The next triple is thus determined by the previous triple. The 120 ordered face triples of the icosahedron split into twelve orbits of length ten under (a,b,c)->(b,c,e), where e is the third vertex of the other triangle along bc. This exact finite replay is below. Therefore the only lengths in an all-t=1 component are 3 and positive multiples of 10. This independently rules out d=6: deficit four, any t=0 needs five other defective normals whereas at most two others fit the budget; then four t=1 vertices cannot be partitioned into the allowed lengths. The no-leaf argument independently supplied by collaborators is an even shorter proof of the six-sheet exclusion.

## Four sheets

At d=4 the deficit is 12. Handshaking in R implies n_0 is even, so n_0 is 0,2,4,6.

* For n_0=6, n_1=0; R would contain a K6, impossible under its base projection (the icosahedral graph has clique cap three).
* For n_0=4, n_1=4. The four degree-five sites demand 20 incidences, and the four degree-two sites have only eight available. This forces at least six edges internal to the zero-center class, hence K4, impossible under its base projection.
* For n_0=2, n_1=8. At a zero-center vertex v, consider the cycle of its five neighbors. In the subgraph of retained ring edges, each t=1 neighbor has exactly one such edge (its other retained edge goes to v); each t=0 neighbor has both. Handshaking on this ring forces an even number of t=1 neighbors, so the two zero-center vertices v,w are adjacent. The two triangles incident to vw give two common t=1 neighbors x,y. The base edge vw has exactly two common base neighbors and the links are bijective, hence there can be no additional common physical neighbors. The link of v has cyclic order w,x,a,b,y, for two distinct t=1 sites a,b not adjacent to w in R (the names a,b can be interchanged). x,y already use both their retained edges toward v,w. Therefore a and b must use their second retained edges to each other. The same argument at w pairs its two remaining neighbors. These eight sites (two zero-center and six one-center) exhaust their retained degrees. The remaining two t=1 sites cannot form a simple degree-two component. Contradiction.
* Thus n_0=0 and n_1=12, n_2=24. The components of R consist of four triangles, since 12 is a sum of allowed cycle lengths only as 3+3+3+3.

Each of the four central triangles has three all-normal ears, one across each edge. Each ear tip has t=2: were it t=1, its retained edges would both have to be within some three-cycle of R; but if its edges to the two central vertices were retained those vertices would have degree greater than two. More directly, if t=1, its all-normal middle face must contain two retained edges, and among its three consecutive all-normal triangles any one contains at least one retained edge at that vertex. The ear cannot contain such an edge at the tip because edges to the central corners would be extra retained edges at those corners. Thus every tip is t=2 and belongs to exactly one all-normal triangle. The sixteen faces of the four patches are disjoint. All remaining four all-normal faces are isolated: counted from 20d−10C=20. The source's four-sheet cover made by successive double coverings over suitably chosen independent branch values supplies examples, not just a necessary count.

## Exact marked four-face register

Set δ_i=4−2b_i−Σ_{j~i} b_j. This is half the total missing center incidences over label i. At d=4, n_0=0, so the four central triangles have projected incidence 2δ. Hence their projected multiset has even multiplicity of every vertex. The following finite census of all 8,855 unordered four-face multisets (with repetition) is exact: only 210 have even vertex multiplicities; each is of the form f,f,g,g for an unordered pair f,g of the 20 faces, f=g allowed. Consequently δ is the literal sum of two face-indicator vectors. Moreover each of the 210 integer b profiles satisfying the face and vertex bounds corresponds uniquely to one such unordered pair. All 210 pass the necessary patch-face supply inequality: a central face consumes itself and one copy of each of its three adjacent faces; there are 4−2Σ_{i in f}b_i all-normal lifts of a base face f. There is also an exact dual bank: for each ordinary face f there is a unique triangle g in the distance-two graph for which (2I+A)1_g=2·1−1_f. Thus the profile b itself is the sum of the two distance-two triangle indicators corresponding to the two ordinary faces. We independently verified the twenty identities in the code below. This is a face-bank form of the collaborators' Galois involution. No claim is made that every one of the 210 profiles lifts to a genuine cover.

The following complete short verifier uses only exact integer operations (Python 3).

```python
from itertools import permutations, combinations, combinations_with_replacement
F=[]
for i in range(5):
    u=lambda j:2+j%5
    v=lambda j:7+j%5
    F += [(0,u(i),u(i+1)), (1,v(i),v(i+1)),
          (u(i),u(i+1),v(i)), (u(i),v(i-1),v(i))]
S=list(map(set,F))
A=[{w for f in S if i in f for w in f-{i}} for i in range(12)]
G=[[j for j,s in enumerate(S) if j!=i and len(s&f)==2]
   for i,f in enumerate(S)]
assert all(len(a)==5 for a in A) and all(len(g)==3 for g in G)
assert not any(all(j in A[i] for i in t for j in t if j!=i)
               for t in combinations_with_replacement(range(12),4)
               if len(set(t))==4)
T={p for f in F for p in permutations(f)}
def step(t):
    a,b,c=t
    e=next(iter(next(s for s in S if {b,c}<=s and a not in s)-{b,c}))
    return b,c,e
while T:
    t=next(iter(T)); x=t; n=0
    while True:
        T.remove(x); n+=1; x=step(x)
        if x==t: break
    assert n==10
profiles={}
def gen(b,s):
    if len(b)==12:
        if s!=6:return
        if any(sum(b[i] for i in f)>2 for f in F):return
        delta=tuple(4-2*b[i]-sum(b[j] for j in A[i]) for i in range(12))
        if min(delta)<0:return
        assert delta not in profiles
        profiles[delta]=tuple(b)
        return
    for k in range(min(2,6-s)+1):gen(b+[k],s+k)
gen([],0)
assert len(profiles)==210
dual={}
for g in combinations(range(12),3):
    if not all(j not in A[i] and any(j in A[k] for k in A[i])
               for i,j in combinations(g,2)):continue
    a=[2*(i in g)+sum(j in g for j in A[i]) for i in range(12)]
    assert sorted(a)==[1]*3+[2]*9
    f=S.index({i for i in range(12) if a[i]==1})
    assert f not in dual
    dual[f]=g
assert len(dual)==20
seen=set(); total=even=0
for T4 in combinations_with_replacement(range(20),4):
    total+=1
    x=[0]*12; q=[0]*20
    for f in T4:
        for i in F[f]:x[i]+=1
        q[f]+=1
        for g in G[f]:q[g]+=1
    if any(t%2 for t in x):continue
    even+=1
    assert T4[0]==T4[1] and T4[2]==T4[3]
    delta=tuple(z//2 for z in x)
    assert delta not in seen
    seen.add(delta); b=profiles[delta]
    assert all(q[i]<=4-2*sum(b[j] for j in F[i]) for i in range(20))
    assert b==tuple(int(i in dual[T4[0]])+int(i in dual[T4[2]]) for i in range(12))
assert (total,even,len(seen))==(8855,210,210)
print("Petrie period 10; four-face multiset equals marked profile bank")
```

## Independent parallel checks and archive transfers

Hardy independently checked the period-ten map and 210-multiset bank, and supplied a distinct fiber-parity proof excluding two zero-center normals. Nemenyi and Parmenides independently excluded degree six through the all-normal four-defect graph; Cauchy and Hardy highlighted the triangular component exception. Kaczynski and Parmenides derived the Galois and distance-two face identities. This note retains the physical four-patch proof and adds the explicit patch supply and dual-face replay.


* [Five marked triangles and the integral face row lattice](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/icosahedron-five-marked-face-integral-repair.md): the mod-two Gram is the identity, but the integral face-lattice index is three. Here the minimum-weight even-incidence obstruction is a *positive multiset* test, rather than a rank test.
* [Opposite-face read and critical group descent](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/platonic-opposite-faces-critical-binary-isomorphism.md): exact physical opposite-face chart, with an odd-primary descent obstruction despite equal abstract critical groups. The ordered triple step above is built on the same opposite-face map but retains the incoming face and order.
* [Klein S58, Riemann–Hurwitz descent](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/hypotheses/HYP-3773-riemann-hurwitz-descent-extends-gauss-bonnet.md): literal ramification budget versus conjectural lonely-runner analogy. The present proof uses Riemann–Hurwitz only for actual branched covers.

This isolates a small positive two-face register at degree four, analogous to named overlap banks in the Chan–Pak cycle formula. It gives a precise next test: decide which pair-of-face registers lift to the actual sheet permutations, rather than inferring global transport from incidence capacity. Neither a tournament nor a Collatz graph automatically supplies this triangular lift.
