# S335: full folded holonomy orbit census and sharp tile-repair radius

Archive transfer 840, manifest index 4404. Source [THM-1410, klein S335](https://github.com/eliottcassidy2000/math/blob/ac30d52e95351cc76432d0ac3c96c22961151597/01-canon/theorems/THM-1410-the-half-fold-permutes-the-quarter-fold-translates.md). The archive proves that reflection preserves the star algebra, while antipodal translation kills one holonomy bit. We now compute the full folded orbit count and, separately, an exact worst-case physical edit norm for reflection repair. These are marked-tiling results, not isomorphism class counts.

## 1. Exact fixed and twisted-fixed loci

Let H=K_n minus the marked Hamilton spine P, n>=5, m=binom(n-1,2), rho(i)=n+1-i, V=F_2^E(H), C=cut(H), W=V/C and d=m-n+1. Let sigma be rho's edge permutation, eps the class of all edges, phi=t+eps. By THM-1410 eps is nonzero and sigma-fixed. Write n=2q or 2q+1, and p for number of two-element edge orbits (not a prime here).

The literal defect of a tiling t from reflection is (1+sigma)t. It is zero on fixed edges and has a constant bit on each paired orbit. Call its p-bit trace u. Every u is possible, independently. Contract the vertex pairs into nodes, keeping the central fixed vertex at odd n, and keep each two-element edge orbit as a named edge. The resulting multigraph Q has:
- q pair-nodes, two parallel edges per unordered pair except consecutive pairs along the half-spine, which have only one;
- at odd n one extra center node, joined by single edges to all but its nearest pair.
Thus p=(q-1)^2 even, q(q-1) odd. It is connected, with v=q even and q+1 odd.

**Fixed locus.** sigma[t]=[t] iff u belongs to cut(Q). In fact a cut delta S=(1+sigma)t is sigma-invariant; connectivity of H implies rho S=S or rho S=S^c. The latter is impossible because at least one fixed mirror edge survives in H and delta S would be 1 there. Therefore S is exactly a union of vertex orbits. Its paired-edge vector is precisely a cut of Q. The converse is immediate. In particular rank(1+sigma on W)=p-v+1.

**Twisted-fixed locus.** sigma[t]=[t]+eps iff (1+sigma)t+1 is a cut. The mirror fixed edges now have bit 1, so the invariant-cut argument forces rho S=S^c. At odd n the center makes this impossible. At even n fix one transversal S0 of the vertex pairs; every other transversal differs by a union of whole pairs. So the paired-orbit trace u belongs to one explicit coset w+cut(Q), where w is the paired-orbit trace of delta S0+1. Choosing S0 to be the first q vertices gives w=1 on the same-half orbit and w=0 on the cross-half orbit of every doubled pair, and w=0 on the single surviving cross orbit of each adjacent pair. Thus the second code coset is nonempty and has the same dimension as the first. The ordinary and twisted loci are distinct because eps!=0.

In particular if n=2q then d=(q-2)(2q-1), rank(1+sigma)=(q-1)(q-2), and dim Fix(sigma)=q(q-2). If n=2q+1 then d=q(2q-3), rank=q(q-2), and dim Fix=q(q-1). Hence on W the Klein four action has:
- even: two distinct fixed strata for its two reflection involutions, each of size 2^[q(q-2)];
- odd: the ordinary stratum of size 2^[q(q-1)] and empty twisted stratum;
- antipode always free.

Burnside gives the full number of orbits after star flips and both folds:

    even: (2^d+2*2^[q(q-2)])/4
    odd:  (2^d+2^[q(q-1)])/4.

Every point in either reflection stratum has a two-point orbit, and all remaining points have four-point orbits. The two types of size-two orbit are distinct at even order. Equivalently on W/<eps> the induced reflection rank loses exactly one additional rank relative to W at even order and none at odd order. This is a genuine parity-sensitive distinction beyond the archive's one-bit antipodal statement. E.g. n=5,6,7,8 give respectively 2,12,144,4224 folded holonomy states. (The raw quarter tiling has a different count.)

## 2. A sharp physical edit tariff for reflection consistency

For a fixed t, let R(t) be the minimum number of actual tile bits to change so that the resulting star orbit is reflection-fixed. This is exactly

    R(t)=min_{c in cut(Q)} wt(u+c).

One edit on either of the paired edges flips one named u bit, while editing a fixed edge changes none. The condition depends on nothing else. At even n the twisted repair has the same formula with u+w in place of u; it has the same worst-case radius. At odd n no finite repair can make a twisted-fixed class because that stratum is impossible.

**Theorem.** The worst-case physical edit radius of ordinary reflection repair is exactly

    n=2q:   (q-1)(q-2)/2
    n=2q+1: floor((q-1)^2/2).

This is the covering radius of the literal multigraph cut code, not distance between tournament isomorphism classes (and not the radius for allowing either reflection type simultaneously).

Proof. Put a sign J_e=(-1)^u_e on each of p named edges. Maximum over vertex spin assignments s_i in {±1} of sum_e J_e s_i s_j is p-2R(t). On each doubled pair of vertices the effective coefficient is -2,0,+2; on the single path edges it is always ±1. At a leaf of the remaining half-spine, the coefficient of its spin has an odd integer value for every assignment of the other spins: one unit edge and all other incident surviving doubled-pair coefficients even. Maximizing over that spin therefore contributes at least 1, regardless of the other values. Delete the leaf and repeat until a single pair-node remains. This proves the maximum is at least q-1. At odd order first maximize over the central fixed vertex; it has q-1 unit incident coefficients, so its contribution is at least (q-1) mod 2. Deleting it leaves the previous path argument. Thus the general lower bound on the maximum is q-1 at even order, q-1+((q-1) mod 2) at odd order.

Both bounds are attained. For every doubled pair assign opposite signs on its parallel edges, cancelling its coefficient identically. At even order the remaining path can satisfy all its q-1 edges, so the maximum is exactly q-1. At odd order, among the q-1 spokes choose floor((q-1)/2) disjoint adjacent pairs of spokes. Together with their path edges they give edge-disjoint triangles. Give each such triangle negative sign product (e.g. one negative spoke); any spin choice has signed energy at most 1 on a frustrated triangle of three edges. The remaining unit edges contribute at most 1 each. The total is at most 2(q-1)-2 floor((q-1)/2) = q-1+((q-1) mod 2), exactly the lower bound. The arbitrary paired signs are realizable by tilings because u is surjective. Finally substitute p=(q-1)^2 or q(q-1) into (p-max)/2. QED.

At even n the two separate radii agree but the union of their cosets can be closer. For example the twisted translation interchanges agreement and disagreement of each doubled-pair sign, while leaving the unit path unchanged. Hence a new two-coset covering problem remains; it is not determined by the individual radius. At odd n the union equals the ordinary coset. This metric statement is independent of the scalar antipode-vs-star defect floor((n-3)^2/4) from THM-1410.

## 3. Replay and cross-connections

Exact F_2 quotient ranks checked for n=5..40, sharp constructive witnesses n=5..17, and exhaustive shortest-distance transforms of every paired-orbit word for n=5..11 (1,118,804 words). Radii 0,1,2,3,4,6,8. The number of worst words in those complete banks is 4,12,16,192,768,7296,4096. Every step counts named tile bits, without a coordinate-permutation quotient. Proof is all-order; numerical tests are not the proof.

- [Multipointed cut involution and forest energy](https://github.com/eliottcassidy2000/abstract-structures/commit/521805288c35a9584ec98afe01212e3a83d1116c): the old signed forest block parity kept individual roots. Here contracting reflection pairs exposes odd-valence elimination in a signed multigraph, rather than assuming all cut charges cancel.
- [8064 as a raw quarter-orbit count](https://github.com/eliottcassidy2000/numerology/commit/b2094188b28103db0c823bdc7aa7539f971962c7): removing a fixed-type stratum before the division is essential. The new n=7 holonomy count is 144, not the 8064 raw size-four quarter orbits; the two are different observer levels.
- [Reflection-folded moment LP](https://github.com/eliottcassidy2000/translations/commit/d7ff53c44c928c43e1006404c71743351a3b15ba): pair sum and signed difference must remain apart. Our doubled edges are the literal mechanism: agreeing signs contribute a doubled interaction, disagreeing ones cancel the energy but still cost one tile.
- [Peer's 15-octagon path/fork correspondence](https://app.slack.com/archives/C0CR5PHT4LR/p1798477080825129) retains marked endpoints and proves equal counts don't imply equivariant bijection. Likewise the two reflection types at even order have equal size but are different stabilizer strata; one is a cut code, the other its explicit translate. No Chan–Pak inverse compiler or Collatz descent follows from the quotient geometry.

### Python replay
```python
from collections import deque
from itertools import combinations
from random import Random

def model(n):
    q=n//2
    edges=[(i,j) for i,j in combinations(range(n),2) if j!=i+1]
    rho=lambda e: (n-1-e[1],n-1-e[0])
    pos={e:i for i,e in enumerate(edges)}
    fixed=[e for e in edges if e==rho(e)]
    O=[e for e in edges if e<rho(e)]
    def ov(i):return min(i,n-1-i)
    Q=[tuple(sorted(map(ov,e))) for e in O]
    v=q+(n%2)
    masks=[sum((1<<k) for k,(a,b) in enumerate(Q) if ((s>>a)^(s>>b))&1) for s in (range(1<<(v-1)) if n<=17 else [])]
    return edges,pos,rho,fixed,O,Q,masks

def rank(rows):
    basis={}
    for x in rows:
        while x:
            k=x.bit_length()-1
            if k in basis:x^=basis[k]
            else:basis[k]=x;break
    return len(basis)

def reduce(x,b):
    for k,t in sorted(b.items(),reverse=True):
        if x>>k&1:x^=t
    return x

for n in range(5,41):
    q=n//2
    E,pos,rho,F,O,Q,C=model(n)
    m=len(E); p=len(O); d=m-n+1
    cuts={};cutrows=[sum(1<<k for k,e in enumerate(E) if v in e) for v in range(n)]
    for x in cutrows:
        while x:
            k=x.bit_length()-1
            if k in cuts:x^=cuts[k]
            else:cuts[k]=x;break
    im=[reduce((1<<pos[e])^(1<<pos[rho(e)]),cuts) for e in O]
    eps=reduce((1<<m)-1,cuts)
    assert rank(im)==p-(q-1 if n%2==0 else q)
    assert rank(im+[eps])==rank(im)+(n%2)
    assert rank(list(cuts.values()))==n-1
    assert len(F)==q-(n%2==0)
    assert p==((q-1)**2 if n%2==0 else q*(q-1))
    assert eps
    # Direct sharp sign witness: opposing doubled edges; frustrated triangles of the fan.
    groups={}
    for i,e in enumerate(Q):groups.setdefault(e,[]).append(i)
    w=0
    for e,inds in groups.items():
        if len(inds)==2:w^=1<<inds[0]
    if n%2:
        for i in range(0,q-2,2):w^=1<<groups[(i,q)][0]
    if n<=17:
        z=min((w^c).bit_count() for c in C)
        assert z==((q-1)*(q-2)//2 if n%2==0 else (q-1)**2//2),(n,z)
print("36 exact linear ranks and 13 sharp witness checks")
for n in range(5,12):
    q=n//2
    E,pos,rho,F,O,Q,C=model(n)
    p=len(O)
    dist=bytearray([255])*(1<<p); queue=deque()
    for c in C:
        if dist[c]==255:dist[c]=0;queue.append(c)
    while queue:
        x=queue.popleft();d=dist[x]+1
        for k in range(p):
            y=x^(1<<k)
            if dist[y]==255:dist[y]=d;queue.append(y)
    R=max(dist)
    want=(q-1)*(q-2)//2 if n%2==0 else (q-1)**2//2
    print(n,p,R, sum(d==R for d in dist),flush=True)
    assert R==want

```
