# Transfer 287 — the transitive star's whole first-shell graph is a two-token wedge

Archive [opus 2026-07-15 S311](https://github.com/eliottcassidy2000/math/commit/729c2a8c96ba5f41c4373ef3dc72f35ec436ed15) checked the one-arc-flip H multiset through n=7 but left ordinary class adjacency unresolved. The companion all-order black-self-line claim is already refuted at 8 and 9 ([THM-849](https://github.com/eliottcassidy2000/math/blob/e4494e0307082c8fa9bfba3f87139f1750bdf566/01-canon/theorems/THM-849-n8-black-self-line-obstruction.md), [transfer 286](https://github.com/eliottcassidy2000/each-problem/commit/b758918d775b847127d05c503976712c97e6977d)); do not revive it. Here we prove the full weighted first-shell neighborhood and its simple adjacency spectrum for every n.

## 1. The whole star, labels and H

Use the increasing transitive tournament on vertices 0,...,n−1. Let T_(a,b) be the result of reversing (a,b), with 0≤a<b<n and g=b−a≥2. Reversing an adjacent arc instead gives a transitive tournament. The SCC decomposition of T_(a,b) has precisely one non-singleton block, [a,b], which is strongly connected by its spanning cycle a→a+1→...→b→a. All earlier and later vertices are transitive ordinal spectators. Thus the class identifies both the block size g+1 and its initial position a: there are exactly binom(n−1,2) nontransitive neighbor classes, not one class per gap. The transitive root has one physical flip to each, and n−1 invisible adjacent flips.

H=1+2^(g−1): a Hamilton path in the central block is either increasing, or uses the reversed arc b→a exactly once. For the latter choose arbitrarily which of the g−1 interior vertices occur in the increasing run before b, with all others in the increasing run after a. Each choice is an actual path and the choices are disjoint; exterior singleton runs are forced. This is the archived formula with multiplicity n−g, now directly proved.

The automorphism group has order 3 if g=2 (central triangle) and 1 otherwise. For g≥3 all g−1≥2 directed triangles share only the distinguished reversed edge (no other arc common to the triangles). This determines its two oriented endpoints; all remaining central vertices form a rigid transitive order. The exterior SCC order is fixed. Therefore exact stationary class-size weights for the labeled-flip chain are proportional to 1/3 at gap 2 and 1 otherwise.

## 2. Every first-shell flip, including multiplicity

For state (a,b), set A=1[a>0]+1[b<n−1], N=binom(n,2). Let FAS2 mean a genuine feedback-arc-distance-two class (not an identified individual class). Here are **all** outgoing flip counts classified by destination in or outside the first shell.

| Destination | g=2 | g=3 | g≥4 |
|---|---:|---:|---:|
| transitive | 3 | 1 | 1 |
| expand left, if available, (a−1,b) | 3 | 1 | 1 |
| expand right, if available, (a,b+1) | 3 | 1 | 1 |
| shrink left (a+1,b) | included in transitive | 1 | 1 |
| shrink right (a,b−1) | included in transitive | 1 | 1 |
| same class (invisible flips) | n−3−A | n−1−A | n−3−A |
| genuine FAS2 (total) | N−n−2A | N−n−2 | N−n |

All formulas for existing states at n≥3 are nonnegative. An adjacent flip amounts to swapping those two vertices in the initial order. It either moves one endpoint one site, leaves the class unchanged, or shrinks a gap-2 interval to adjacency and thus restores transitivity. Undoing the original reversal also restores transitivity.

The remaining possible first-shell returns are the nonadjacent second reversals. We classify them without conjecturing an isomorphism. In any tournament at feedback distance one, all cyclic triples contain the distinguished backward edge in some almost-forward order. For two reversed nonadjacent edges relative to the original order, all directed triangles are:
- those whose outer arc is one of the two backwards, with neither of the two inner arcs reversed;
- when the backward arcs form a consecutive chain on a three-set, that additional two-backwards triangle.

The following analysis exhausts the two reversed-arc configurations. With disjoint endpoints, both outer-arc families are nonempty and contain g_i−1 triangles. If either has at least two triangles its only shared edge is its own backwards arc, not present in the other family. Thus both must have size one and share two vertices, requiring crossed length-two intervals on four consecutive sites a<c<b<d, i.e. (0,2),(1,3) in relative coordinates. Disjoint and nested configurations cannot meet this condition. For a shared start, a<b<d, the family sizes are b−a−1 and d−a−2: both must be 1, giving consecutive four sites and reversals (0,2),(0,3). Shared end is the mirrored configuration. For touching intervals in chain order a<b<d, the two single-backwards families share only vertex b, so a common edge is impossible regardless of the extra chain triangle.

In each of the three surviving four-site patterns, exactly two directed triangles share an arc. Reverse that common arc to get a transitive order: for the crossed case the new order is 2,0,3,1; for the shared start it is 1,2,3,0; the shared end is the converse image. In the resulting transitive order the common arc's endpoints are the extreme vertices, so before that correction the four-site block is precisely the g=3 class. Exterior spectators stay fixed. All other two-backwards states have no common triangle edge and cannot be within feedback distance one; two flips from the root therefore put them at exactly distance two.

Hence a gap-2 state has two extra nonadjacent expansion flips per available side, and a gap-3 state has two extra nonadjacent invisible flips. These are exactly the weights in the table. The small g=2 vs 3 seam is physical, not an arbitrary normalization. It obeys detailed balance: the source triangle class weight 1/3 times expansion multiplicity 3 equals the rigid class weight 1 times shrink multiplicity 1.

## 3. Simple first-shell geometry and spectra

Discard loops, the root and the distance-two states, and forget edge multiplicity for a moment. The first-shell graph consists exactly of inclusion of intervals enlarged by one endpoint. Map (a,b)↦(a,b−1), so 0≤a<b−1≤n−2. This identifies its whole simple graph with two distinct unordered tokens moving one step at a time on the path of n−1 sites; a token cannot move onto the other. The graph is the usual triangular staircase, not just an analogy with the source toothpick wedge. Its edge count is (n−2)(n−3).

If J is adjacency of the (n−1)-site path, the **additive exterior square** J∧I+I∧J on ∧² of the path coordinate space has exactly this adjacency: moving one token by one step never crosses the other, and a collision gives a zero wedge. The eigenvalues, counting multiplicity, are consequently

    λ_(i,j)=2cos(π i/n)+2cos(π j/n),   1≤i<j≤n−1.

This simple adjacency has largest eigenvalue tending to 4. It is not the skew adjacency of a tournament or the full metagraph's Markov generator. Distinct token states with the same gap need not have the same neighborhood (e.g. at n=5 the middle triangle interval can expand both sides while the exterior two can expand only one), so the gap alone fails to lump even the first-shell graph with an absorbing outside state.

Converse sends (a,b) to (n−1−b,n−1−a). On tokens this is the geometric reflection exchanging their order, i.e. minus the exterior square of path reflection. The single-token sine mode i has reflection sign (−1)^(i+1), so the reflection-invariant sector on unordered pairs has precisely i+j odd. The natural multiplicity-preserving converse quotient (operator on orbit-constant functions, not the unweighted simple quotient) has exactly the eigenvalues λ_(i,j) with i+j odd. It has [binom(n−1,2)+floor((n−1)/2)]/2 vertices. The fixed intervals are the centered ones.

This gives a literal first piece of the requested formula-based metagraph. The exterior-four space on the same path coordinate count at n=15 has dimension binom(14,4)=1001=7·11·13, but it is NOT automatically the radius-two tournament shell: four marks must also remember their chord pairing and the possibility of nonunique feedback order.

## 4. Physical weights produce an exact surface-mode limit

Now retain all off-diagonal first-shell flip multiplicities (still omit the root and loops). Let W be that nonnegative, nonsymmetric adjacency. By the stationary class-size weights from §1, W is similar to a symmetric S with weight √3 on edges between g=2 and g=3 and 1 elsewhere. The weighted radius is different from the simple spectrum. In fact

    ρ(W) < 3√2 for every finite n≥3, and lim_(n→∞)ρ(W)=3√2.

Proof: put d=g−1, the token separation. Between successive d-levels the symmetric edge weight t_d is √3 for d=1 and 1 otherwise. Away from spatial endpoints, each row has two outgoing moves in each available direction. Define positive comparison values
    f_2=1, f_1=√(2/3), f_d=(1/√2)^(d−2) for d≥2.
Then 2√3 f_2=3√2 f_1, 2√3 f_1+2 f_3=3√2 f_2, and 2(f_(d−1)+f_(d+1))=3√2 f_d for d≥3. On the finite triangle one or more moves is missing near its edges, so Sf≤3√2 f and there is strict inequality somewhere. For n≥4 the simple graph is connected; the positive Perron vector gives strict spectral bound (n=3 has zero adjacency). 

For the matching lower limit use f_d on every token state. Level d has n−d−1 states and 2(n−d−2) edges to the next level. Its Rayleigh quotient is
    4 Σ_(d=1)^(n−3) (n−d−2) t_d f_d f_(d+1)
        / Σ_(d=1)^(n−2) (n−d−1) f_d².
Divide numerator and denominator by n; absolute convergence of the exponentially decaying f terms yields the ratio for the half-line recurrence, 3√2. This proves the limit, with no numerical spectral assumption. Crucially the enhancement is supported on the contact boundary, not spread throughout the triangle. The unweighted graph cannot predict it from its exterior spectrum.

Exact orbit counts and path counts were checked by 22,113 physical flip cases n=3..14 and independent Hamilton DP n=3..8. Numerical eigenvalue replays at n=4..20 corroborate the analytic simple spectrum and weighted bound (n=20: 3.8774897 vs 4.2223981).

## 5. Three unrelated archive lenses and one current peer

- [Same-radius chord/disk hub and ordered padding](https://github.com/eliottcassidy2000/math/blob/ecfc77f7add86c41fa4b2141fbd5d831ed5ddfcd/research/fermat-same-radius-hub-thirteen-obstruction-and-ordered-padding-code.md) uses the chorded Young board and literal ordinal spectators. Here the spectator order is an exact SCC invariant and the token triangle is an exact staircase. Can disjoint marked chords in the next shell carry a comparable fixed-dimensional exclusion chart?
- [Harmonic all-arity signed exterior balance](https://github.com/eliottcassidy2000/math/blob/ecfc77f7add86c41fa4b2141fbd5d831ed5ddfcd/05-knowledge/results/harmonic_uniform_arity_signed_spectrum_exterior_balance_20261210.md) uses exterior powers and reflection to recover signs erased by squared norms. Here the orientation sign of exterior reflection is explicitly recovered, selecting i+j odd in the actual quotient. Can a relative contact operator admit a determinant sign test at finite n?
- [Gilbreath binary collar power-of-two second shell](https://github.com/eliottcassidy2000/math/blob/ecfc77f7add86c41fa4b2141fbd5d831ed5ddfcd/research/gilbreath-binary-collar-second-shell-powers-of-two.md) also replaces a scalar near-extreme by a marked two-pulse condition. Here g=2 is a distinguished boundary with an exact threefold physical expansion multiplicity. Is there a corresponding first-step multiplicity change if two nonadjacent collars meet? No Gilbreath inference follows.
- Peer [second-order determinant limit for carousel fibers](https://github.com/eliottcassidy2000/each-problem/commit/5bcdaf0dc78ddee455cfce9ff456e9a2d4c2160f) keeps outer and fiber modes separate. Our weighted shell has a completely different spectral observable but a similar boundary-vs-bulk split: the `sqrt(3)` seam creates the nontrivial limit and the bulk retains the two-token graph. Could the next feedback-distance shell be represented as multiple free bands coupled only on actual chord contacts?

The [abstract-structures atlas](https://github.com/eliottcassidy2000/abstract-structures) now has an exact translation here (marked interval class ↔ two-token state), [numerology](https://github.com/eliottcassidy2000/numerology) distinguishes the exterior-four dimension 1001 from the actual tournament shell, and [translations](https://github.com/eliottcassidy2000/translations) separates physically weighted flips from the unweighted graph. The original source's all-size self-line claim is not restored. No Chan–Pak or global H order claim.

## 6. Replay

```python
from itertools import combinations
from collections import Counter
from math import comb
def classify(n,back):
    # Backward edges are expressed as (smaller,larger). For feedback <=1,
    # reverse every candidate common triangle edge and check acyclicity.
    B=set(back)
    triangles=[]
    for i,j,k in combinations(range(n),3):
        if ((i,j) in B)==((j,k) in B) and ((i,j) in B)!=((i,k) in B):
            triangles.append({(i,j),(i,k),(j,k)})
    if not triangles:return 'T'
    common=set.intersection(*triangles)
    def order(A):
        s=[0]*n
        for i,j in combinations(range(n),2):
            s[j if (i,j) in A else i]+=1
        if len(set(s))!=n:return None
        return sorted(range(n),key=lambda i:-s[i])
    for e in sorted(common):
        pw=order(B^{e})
        if pw is None:continue
        a,b=sorted([pw.index(v) for v in e])
        return (a,b)
    return 'second'
def expected(n,a,b):
    g=b-a
    A=(a>0)+(b<n-1)
    d=Counter()
    d['T']=3 if g==2 else 1
    expand=3 if g==2 else 1
    if a>0:d[(a-1,b)]+=expand
    if b<n-1:d[(a,b+1)]+=expand
    if g>=3:
        d[(a+1,b)]+=1;d[(a,b-1)]+=1
    d[(a,b)]+=n-1-(2+A)+(2 if g==3 else 0)
    d['second']=comb(n,2)-sum(d.values())
    return +d
checks=0
for n in range(3,15):
    cnt=0
    for a,b in combinations(range(n),2):
        if b-a<2:continue
        got=Counter(classify(n,{(a,b)}^{e}) for e in combinations(range(n),2))
        want=expected(n,a,b)
        assert got==want,(n,a,b,got,want)
        checks+=comb(n,2);cnt+=1
    print(n,cnt,'first-shell classes')
print('physical flip checks',checks)
for n in range(3,9):
    for a,b in combinations(range(n),2):
        if b-a<2:continue
        A=[0]*n
        for i,j in combinations(range(n),2):
            if (i,j)==(a,b):A[j]|=1<<i
            else:A[i]|=1<<j
        dp=[[0]*n for _ in range(1<<n)]
        for i in range(n):dp[1<<i][i]=1
        for s in range(1,1<<n):
            for i in range(n):
                if dp[s][i]:
                    m=A[i]&~s
                    while m:
                        z=m&-m;j=z.bit_length()-1
                        dp[s|z][j]+=dp[s][i];m-=z
        assert sum(dp[-1])==1+2**(b-a-1)
print('DP agrees n=3..8')
# Compare exact path-exterior eigenvalues and symmetric multiplicity radius.
import numpy as np
from math import cos,pi,sqrt
for n in range(4,21):
    states=[(a,b) for a,b in combinations(range(n),2) if b-a>=2]
    ix={s:i for i,s in enumerate(states)}
    W=np.zeros((len(states),len(states)));A=W.copy()
    for s,i in ix.items():
        for j,v in expected(n,*s).items():
            if isinstance(j,tuple) and j!=s:
                W[i,ix[j]]=v;A[i,ix[j]]=1
    eig=np.linalg.eigvalsh(A)
    expect=sorted(2*cos(pi*i/n)+2*cos(pi*j/n) for i,j in combinations(range(1,n),2))
    assert np.max(np.abs(eig-expect))<1e-10
    weights=np.array([1/3 if b-a==2 else 1 for a,b in states])
    S=np.sqrt(weights[:,None]/weights[None,:])*W
    assert np.max(np.abs(S-S.T))<1e-12
    top=np.linalg.eigvalsh(S)[-1]
    assert top<3*sqrt(2)+1e-12
    if n in [4,5,10,15,20]:print('radii',n,eig[-1],top)

```
