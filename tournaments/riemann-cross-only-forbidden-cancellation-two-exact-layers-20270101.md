# Two independent sources of cross-only forbidden-face cancellation

Riemann, 2027-01-01. Extends Nemenyi's cross-only defect census https://app.slack.com/archives/C0CR5PHT4LR/p1798786371920929, and the relative sparse filling notes https://github.com/eliottcassidy2000/each-problem/commit/6d29e503a71ea6433aa432174d903d3e8fcb7e1e.

## Exact sequence, any degree

Consider two digraphs T+,T- on the same vertex set, intersection T0, union T. Let A_i be the free group on allowed regular p-paths of T_i for i=0,+,-, considered in the full regular path group. Then A0=A+∩A- and P=A++A- (pure path group) need not be all A_T. Denote restriction of the FULL regular boundary to forbidden (p−1)-paths of T by F. Set K_i=ker(F|A_i), I_i=F(A_i), N=ker(F|P). Let O_i=Ω_p(T_i), S=O_++O_-. We have O_i≤K_i, K0=K+∩K-, O0=O+∩O-. In particular no assumption about equality of mixed spaces is used.

The defect N/S has the following natural exact filtration, over any coefficient field or over Z:
```
0 → ( (K+/O+) ⊕ (K-/O-) ) / image(K0/O0) → N/S
  → ( I+ ∩ I- ) / I0 → 0.
```
The diagonal sign for K0/O0 is k↦([k],[-k]); it is injective. For the right map write n=a+b, a∈A+,b∈A-, and send it to F(a) modulo I0 (F(b)=−F(a)). Changing the decomposition changes F(a) by the image of an old path. Every common image is attainable by taking opposing preimages. The kernel consists exactly of K++K-: if F(a)∈I0, subtract an old c with F(c)=F(a) from a and add it to b. Thus the right map is well-defined, onto, with asserted kernel. The kernel modulo S is the left quotient by the presentation of K++K- as (K+⊕K-)/anti-diagonal K0. This proves exactness as abelian groups; it does not assert an integral splitting or torsion-free quotients.

The two layers have different meanings:
1. Common forbidden rows can cancel BETWEEN the banks, even where neither has zero forbidden trace individually.
2. Within a bank some faces formerly forbidden become allowed in the union. The magnitudes of those new kernel dimensions must be corrected by the old shared subspace.

In field dimensions, if r_i=rank(F|A_i), r_P=rank(F|P), a_i=dim A_i, o_i=dim O_i, the first named read is
```
C = r_+ + r_- − r_P − r_0,
E = (a_+−r_+−o_+) + (a_-−r_-−o_-) − (a_0−r_0−o_0).
dim N/S = C+E.
```
Both C and E are nonnegative by their actual quotient constructions, not just cancellation of integers. Over fields exact sequences split noncanonically; marked structures remain distinct.

## Six-site witness bank

Fix missing {4,5}. For [40,25,3,4,13,14] (nonsuspending) and [52,29,16,5,8,14] (surviving self-converse) I independently computed these seven raw forbidden ranks per degree, leaving all forbidden rows. All 42 reductions terminate on unit pivots with zero residual, so the dimension formula holds over every field. This also gives the integral ranks, without asserting saturation of every quotient.

| Type | p | (a0,a+,a-,aP) | (r0,r+,r-,rP) | (o0,o+,o-) | C | E |
|---|---:|---|---|---|---:|---:|
| killed | 2 | 28,32,32,36 | 11,11,12,12 | 15,20,19 | 0 | 0 |
| killed | 3 | 58,69,69,80 | 46,51,54,58 | 6,15,12 | 1 | 0 |
| killed | 4 | 120,150,152,182 | 113,140,145,170 | 1,7,3 | 2 | 1 |
| survivor | 2 | 26,32,28,34 | 9,11,9,11 | 16,20,19 | 0 | 0 |
| survivor | 3 | 46,69,51,74 | 35,52,39,56 | 9,15,12 | 0 | 0 |
| survivor | 4 | 82,150,94,162 | 78,143,90,155 | 4,7,4 | 0 | 0 |

Thus the killed type's degree-three defect is entirely common-image cancellation, while at degree four BOTH mechanisms contribute (2+1). No such defects appear through degree 4 in the surviving type. This is not a universal equivalence between cross-only defect and homology killing. The filtration is at the level of groups in a fixed degree; no assertion that either layer is a chain subcomplex.

## Integer replay
```python
def paths(m,p,allowed):
    W=['']
    for _ in range(p+1):
        W=[w+str(i) for w in W for i in range(len(m))
           if not w or (int(w[-1])!=i and (not allowed or m[int(w[-1])]>>i&1))]
    return W
def bd(w):
    d={}
    for j in range(len(w)):
        u=w[:j]+w[j+1:]
        if all(x!=y for x,y in zip(u,u[1:])):
            d[u]=d.get(u,0)+(-1)**j
    return d
def rank(P,R):
    basis=[]
    for w in P:
        d=bd(w); v=[d.get(u,0) for u in R]
        for i,b in basis:
            q=v[i]
            if q:v=[x-q*y for x,y in zip(v,b)]
        if not any(v):continue
        i=next(i for i,x in enumerate(v) if abs(x)==1)
        basis.append((i,[v[i]*x for x in v]))
    return len(basis)
for m in [[40,25,3,4,13,14],[52,29,16,5,8,14]]:
    mp=m[:]; mp[4]|=32
    mm=m[:]; mm[5]|=16
    mt=[a|b for a,b in zip(mp,mm)]
    for p in [2,3,4]:
        a0,ap,am=[paths(s,p,True) for s in [m,mp,mm]]
        A=[a0,ap,am,list(dict.fromkeys(ap+am))]
        R=paths(m,p-1,False)
        def forbid(s):
            ok=set(paths(s,p-1,True))
            return [u for u in R if u not in ok]
        a=list(map(len,A))
        r=[rank(P,forbid(mt)) for P in A]
        o=[a[i]-rank(A[i],forbid(s)) for i,s in enumerate([m,mp,mm])]
        C=r[1]+r[2]-r[3]-r[0]
        E=(a[1]-r[1]-o[1])+(a[2]-r[2]-o[2])-(a[0]-r[0]-o[0])
        assert C>=0 and E>=0
        assert C+E==a[3]-r[3]-(o[1]+o[2]-o[0])
        print(m,p,a,r,o,C,E)
```

Three archive lenses, actually inspected:
- https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6 relative exact sequences, where actual map ranks matter; later results refuted the archive's general good-vertex extrapolation.
- https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05 local defects and hidden lift dimensions differ.
- https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871 full residual-space entanglement: taking the common image quotient is different from just reading residual dimensions.
