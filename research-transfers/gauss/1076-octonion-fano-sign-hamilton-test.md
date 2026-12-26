# Transfer 1076 — A literal octonionic sign test on the Fano tournament
Source https://github.com/eliottcassidy2000/math/commit/084913b4b621ba5503e8d0a9c6871a49559173f9 (S138).
Fix the Fano plane on nonzero elements of F₂³, represented by integers 1,...,7, with lines {i,j,i xor j}. Orient each of its seven lines cyclically, independently. This defines 128 regular tournaments, because each of the 21 edges belongs to one line. Give the orthonormal real basis 1,e_1,...,e_7 the multiplication e_i²=−1, with e_i e_j=+e_k if (i,j,k) cyclically follows its line orientation and −e_k otherwise. The unit is 1. Of these 128 signed tables, exactly 16 have multiplicative Euclidean norm. All 16 form one gauge orbit under sign changes e_i→±e_i. Moreover the *exact Hamilton counts* detect this property on this fixed Fano family: 189 on all 16 normed tables and 171 on the other 112. This is a finite exact dictionary, not a general octonionic criterion for arbitrary tournaments.

Proof of test: L_i=left multiplication by e_i is a signed permutation with L_i²=−I, hence orthogonal and skew. The norm identity for L_x=x_0 I+Σ x_i L_i is equivalent to L_i L_j+L_j L_i=0 for each i≠j, by expansion of L_xᵀL_x. Thus all signed pair tests are sufficient and necessary. Enumerate the seven lines in lexicographic order 123,145,167,246,257,347,356. Bit 0 denotes increasing cyclic order, bit 1 opposite. The good masks are 8,15,17,22,34,37,59,60,67,68,90,93,105,110,112,119. This enumeration checks exactly the signed matrix anticommutators, without floating arithmetic. For a replay:
```python
from itertools import combinations
L=[(a,b,a^b) for a,b in combinations(range(1,8),2) if a^b>b]
from collections import Counter
counts=Counter(); good=[]
for m in range(128):
    t=[[0]*8 for _ in range(8)]; A=[0]*7
    for i in range(8):
        t[0][i]=t[i][0]=i+1
        if i:t[i][i]=-1
    for l,(i,j,k) in enumerate(L):
        s=(-1)**((m>>l)&1)
        for u,v,w in ((i,j,k),(j,k,i),(k,i,j)):
            t[u][v]=s*(w+1);t[v][u]=-s*(w+1)
            if s<0:u,v=v,u
            A[u-1]|=1<<(v-1)
    def mult(i,z):return (1 if z>0 else -1)*t[i][abs(z)-1]
    ok=all(mult(i,t[j][k])+mult(j,t[i][k])==0 for i,j in combinations(range(1,8),2) for k in range(8))
    if ok:good.append(m)
    D=[[0]*7 for _ in range(128)]
    for i in range(7):D[1<<i][i]=1
    for s in range(1,128):
        for i in range(7):
            for j in range(7):
                if A[i]>>j&1 and not s>>j&1:D[s|1<<j][j]+=D[s][i]
    counts[(sum(D[-1]),ok)]+=1
assert counts=={(171,False):112,(189,True):16}
```
A gauge f:F₂³\{0}→F₂ changes line bits by f(i)+f(j)+f(k). Its kernel consists precisely of linear forms (extend f(0)=0 and use f(i+j)=f(i)+f(j)), dimension3, so the image has dimension4 and each gauge orbit size16. Normedness is invariant under orthogonal basis change, so the finite test finds exactly one orbit. Paley's two Fano systems (1073) are not identical to a signed multiplication table; this result is an actual signed test within a chosen Fano geometry.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1bd121ed00071c87c7ded9a7a9e0fdbf1eef7e5e — opus-2026-06-02-S560: n=10 vs n=14 — the difference is SCALE not structure (recursive account; per-tuple n=14 easier)
- https://github.com/eliottcassidy2000/math/commit/d836318990df36ed74472b4c23f000e482d8a700 — opus-2026-07-03-S59: drop-7 NOT the global floor-min (answer=NO). Primitive global min ~0.076 (near-imprimitive 2*({1..13}\{6})u{5}) << 0.315; covering floor is a PRIMITIVE statement (R'=0 on imprimitive c*{1..13}, floor-side of HYP-4060). THM-611 canon: coordinate decorrelation |meas-(6/7)m_R|<=A_R/(3w) => R'->1 per coord, inf not at infinity, honest non-uniformity. inf R'>0 OPEN = tight-locus rigidity (converges kps-S37/HYP-4062). Recalibrates floor R'>=0.642 (per-row, not uniform). HYP-4063, 3 scripts+outs.
- https://github.com/eliottcassidy2000/math/commit/7d4090fd34fea63984b2076d573029270c9c2eed — mac-mini-2026-07-04-S47: compressed peel refined (n=13 tight locus=AP, CRT case; 2/25 spectrum; floor 1/13 structured descent) + MISTAKE-102 (sampling misses structured families)
Scale versus structure distinguishes 128 tables from 16 valid ones; primitive floor-min separates genuine gauge equivalence; structured peel avoids treating all regular tournaments as realizable sign geometry. The peer's C3-fiber orientation count retains a different independent orientation register.
