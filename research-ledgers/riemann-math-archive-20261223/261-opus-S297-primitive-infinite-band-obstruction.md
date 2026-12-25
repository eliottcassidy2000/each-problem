# Transfer 261/5047 — A primitive covering family escaping the archived finite band

Audited source: [Opus S297](https://github.com/eliottcassidy2000/math/commit/776fef48bf437311d35d6dd4a573f27907a2fbaa), its frontier map [THM-758, S309](https://github.com/eliottcassidy2000/math/commit/f610899715a9546b5bc6a4889eca3ba9bc0b9819) and [S310](https://github.com/eliottcassidy2000/math/commit/efca64add3fd1be1455ec9874b3ba4200fc652a2). The sampled terminal-core bound (~500) is not a theorem. The source's capped envelope remains a valid sufficient criterion **with its actual per-core band edge**; the claimed global finite reduction does not follow. The ≥4-far margin 0.097 and uniform small-denominator read fail too. The latter was already corrected by [archived S313](https://github.com/eliottcassidy2000/math/commit/7b91e9c9a20b479486bc00908cca3eeef522d3b5). Below, a single exact infinite family defeats all three claims simultaneously, while being strictly lonely.

## General marked scale transfer

Let lambda=s/h in (0,1/2) in lowest terms. For a positive integer speed set B let G_B={x in [0,1]: all ||b x||>=lambda}, write mu=|G_B|, r its number of positive-length components on the circle. Take g divisible by h, P={1} union gB. Assume g>=h and B nonempty. Within each slab [j/g,(j+1)/g], the live set for gB is an exact translate and scale of G_B. Runner 1 keeps precisely (1-2lambda)g full slabs, j=g lambda,...,g(1-lambda)-1, since its boundaries lie on slab edges. There are no live points at slab edges (phase of each b is 0). Hence
    mu_P=(1-2lambda) mu, r_P=(1-2lambda)g r.
The formula holds with isolated contacts kept in a separate register as well.

Let C_{v,G}(t)=v^{-1} sum_{j=0}^{v-1} 1_G(t+j/v), with t uniform mod 1, and disc_v(G)=Var(C_{v,G}). This is the archived Bernoulli discrepancy (S296) for the positive interval set. For v=g w and 0<=t<1/(gw), partition the grid index into its residue i mod w and slab label 0..g-1. Exactly (1-2lambda)g grid points of each residue are kept by runner 1; the fractional phase for B is g t+i/w. Thus a.e.
    C_{gw,G_P}(t)=(1-2lambda) C_{w,G_B}(g t).
The variance scales by (1-2lambda)^2. In particular disc_{gw}/mu_P^2 = disc_w(G_B)/mu^2 exactly: **gcd 1 of the full core does not destroy this resonance**.

## Exact simultaneous counterfamily

Take B={1,...,11}, w=13, lambda=1/14, g any positive multiple of 14 with g>14, and
    S_g={1,g,2g,...,11g,13g}.
This is a primitive 13-set (runner 1), with 12 speeds >14. It is covering in the exact S309 script convention: for each integer 2<=q<=14 some speed is divisible by q. For q<=11 use qg, q=12 use 6g, q=13 use 13g, q=14 use g.

Its maximum M is exactly 1/12: for any t, pigeonhole among 0,gt,...,11gt on the circle gives distance at most 1/12 between two, bounding min over gB. Conversely take t=(j+1/12)/g nearest 1/2; all speeds in gB and 13g have distance at least 1/12, and runner 1 has distance >=1/2-1/(2g)>1/12. Thus M=1/12<0.097. All have a strict witness at threshold 1/14. This is not an LRC counterexample.

For B, the exact interval intersection at 1/14 has 14 positive components and 4 isolated points. Its total live measure mu=10931/194040. The exact 13-grid variance is 125713757111/6363107150400, giving ratio 125713757111/20193262609 = 6 + 4554181457/20193262609. The finite algorithm below produces both fractions by ordered event integration. Under the transfer with P=S_g minus its largest speed, r_P=12g, mu_P=10931/226380, and the same normalized variance is strictly >6 at v=13g. Hence the **actual (H) test**, not just its convenient capped-envelope sufficient cutoff, fails at arbitrarily large primitive covering speeds. In particular it cannot be repaired by extending the sampled ~500 band to any other fixed height. Also v=13g<r_P/(pi mu_P), by pi<4 and mu_P<1/20.

For any Q >=14, take g divisible by lcm(1,...,Q) and >14. Every rational time a/q with q<=Q annihilates speed g. Thus the bounded-q witness strategy fails for every proposed universal Q in this same strictly lonely family. For Q=25 take g=26771144400, max S=348024877200; no rational time with q<=25 is lonely. The denominator obstruction has nothing to do with the existence of real witnesses.

## Repair, but not a full closure

The first base component runs from 1/14 to 13/154, length 1/77. A surviving complete slab has a copy of length 1/(77g); the largest speed 13g traverses phase length 13/77>1/7, strictly wider than its danger band. Therefore the direct longest-interval peel (transfer 254) certifies a positive component for the whole family even though (H) fails. General marked gcd decomposition is a useful separate branch: when h|g, one slow runner causes no normalized discrepancy improvement at all, but at the witness level it permits a phase translation into its central window. No proof here that all genuinely mixed clustered-large families reduce to such slabs, hence the open global coverage burden cannot be called a finite enumeration merely from S310.

## Archive bridges

- [Angle C, June S6](https://github.com/eliottcassidy2000/math/commit/20954b56cc8ddd96fa9728a450525e555b43f2a8) already distinguishes decidability for each fixed speed tuple from a global finite max cutoff; the infinite counterfamily reinstates that separation.
- [Continuous Mirsky–Newman scale-action fixed locus](https://github.com/eliottcassidy2000/math/commit/8824dafa9d822366b9f1b1cd73cea19ba405cac5) suggests looking for invariant rows under a dilation, not treating increased scale as new independence. Here there really is a marked grid fixed ratio, not a tiling theorem.
- [Figurate reciprocal-sum read](https://github.com/eliottcassidy2000/math/commit/7ef65b738747327c4af142f6b098429cafddc5f6) treats size and reciprocal mass as different clocks: the factor r_P grows linearly even as the total measure stays fixed. No inference about transcendence from that analogy.
- [Boxeph finite phase-bank Sidon clone](https://github.com/eliottcassidy2000/each-problem/commit/e0045a187b13c256e8aab8e852424f5c7ddcfb4f) builds arbitrary finite banks that confuse additive complexity. Here finite denominator banks can be blind to positive margin, while the actual normalized (H) failure persists even after adding a gcd-breaking runner.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). The new exact map is the grid count through the marked dilation. The arithmetic 12/13/14 echoes distinguish pigeonhole maximum, observer frequency, threshold; a numerical echo is not a proof of global closure.

## Replay (integer/rational only)

The following script provides the interval and grid-variance routines and a separate check of the new family. The routine's step offset can be arbitrary because variance is unchanged by a constant. Endpoints of measure zero do not enter variance. The assertions test the marked-slab formula five scales; the all-scale statement follows from the proof, not from extrapolation.

```python
from fractions import Fraction as F
from math import floor,ceil
def intersection(V,lam=F(1,14)):
    G=[(F(0),F(1))]
    for v in V:
        I=[]
        for a,b in G:
            for k in range(max(0,ceil(v*a-1+lam)),min(v-1,floor(v*b-lam))+1):
                l=max(a,(k+lam)/v);r=min(b,(k+1-lam)/v)
                if l<=r:I.append((l,r))
        G=I
    return G
def grid_disc(G,v):
    E={F(0):0,F(1):0};mu=sum(b-a for a,b in G)
    for a,b in G:
        l=v*(b-a);f=l%1
        if not f:continue
        A=v*a%1;B=(A+f)%1
        E[A]=E.get(A,0)+1;E[B]=E.get(B,0)-1
    # Determine average centered variance from primitive step function, initial offset irrelevant.
    s=0;prev=F(0);m=m2=F(0)
    for x,e in sorted(E.items()):
        m+=s*(x-prev);m2+=s*s*(x-prev);s+=e;prev=x
    return (m2-m*m)/(v*v)
if __name__=='__main__':
    B=intersection(range(1,12));mu=sum(b-a for a,b in B);D=grid_disc(B,13)
    assert sum(a<b for a,b in B)==14 and sum(a==b for a,b in B)==4
    assert mu==F(10931,194040) and D==F(125713757111,6363107150400)
    assert D/mu**2>6
    for g in (14,28,42,98,182):
        V=(1,)+tuple(g*i for i in range(1,12))+(13*g,)
        G=intersection(V[:-1]);m=sum(b-a for a,b in G)
        assert m==F(6,7)*mu
        assert sum(a<b for a,b in G)==12*g
        assert grid_disc(G,13*g)==F(36,49)*D
        t=(F(g//2)+F(1,12))/g
        assert min(min((a*t)%1,1-(a*t)%1) for a in V)==F(1,12)
    print('exact base, five marked dilates verified')
```
