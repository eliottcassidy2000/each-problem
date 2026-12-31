# Every row-171 bad word fails each of 18 named gap checks and 21 residue checks

Use the actual million-panel row-171 causal cone [414984,415155], its 172 labels, entry residue 26 and exit residue 32. The shortest physical wheel collars (17 and 45 letters) were independently certified in [Littlewood's all-cone optimization](https://github.com/eliottcassidy2000/each-problem/commit/083bdc5c760e20c085b0f138fb1ade413a147e31) and [Hardy's replay](https://github.com/eliottcassidy2000/each-problem/commit/d0de131facd3f599f982edd437898e7ba9de9dac). Those collars suffice even without fixing the whole exterior. Our earlier [19-edit restricted optimization](https://github.com/eliottcassidy2000/each-problem/commit/c49d21fb072f602520d3e90cc4cb055b3d2734b0) addressed the cheapest word, not all bad words.

**Theorem / exact finite certificate.** In the whole relaxed 172-gap language, a single exact half-gap read at ANY ONE of these 18 local offsets is enough to eliminate **every** nonbinary apex:
`[67,68,70,71,72,77,79,81,83,87,88,89,100,101,103,104,105,106]`.
Alternatively a single exact residue modulo 105 of the physical position immediately AFTER ANY ONE of these 21 local offsets suffices:
`[67,68,69,71,72,73,74,75,76,77,78,79,80,81,82,87,89,100,103,104,105]`.
These are complete lists of single gap-value reads and single residue reads with this property, among the positions of the causal cone. In particular, actual half-gap 15 at global gap index 415051 (offset 67) suffices, or the physical residue of the ensuing prime 6033931. No exact endpoint condition beyond the two wheel residues is needed. A single residue measurement is weaker than reading an actual integer position. This rules out all 22 bad final states at this cell but not all possible bad cells in the whole panel.

## Existence-union dynamic programming

A state is (current residue, exact difference column through its last nonbinary digit). The common parity suffix supplies its other digits, by |x−y| mod2 = x+y mod2. In each key store two 172-bit masks G,R. Bit i of G means there exists a prefix reaching this key whose ith gap equals the actual gap; bit i of R means there exists such a prefix whose physical residue immediately after gap i equals the actual one. The witnesses for different bits need not be the same prefix. Upon a legal transition, OR in the corresponding new bits; on coincident keys OR the two masks. This is exact: once prefixes reach an identical key they have identical possible suffixes. Precompute suffix-feasible residue masks by backward propagation from exit residue 32. The union of all masks in bad final keys gives the complete set of single measurements which FAIL to eliminate every bad word. Its complement therefore gives the stated lists. No cost bound is imposed and exact integer displacement is not used.

Actual JS replay: 218,075 peak keys; 3,125,018 total keys after layer insertions; 4,301 terminal keys and 22 bad ones, agreeing on the underlying state census with the cited independent computations. The bitwise union evaluates every single-check question simultaneously, without one scan per read. Here is the complete local checker.

```python
from math import gcd
a=[10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,12,13,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,15,8,6,39,22,14,6,1,8,1,9,9,15,3,14,3,73,2,3,4,11,13,11,6,3,15,4,6,17,4,5,3,7,18,15,8,12,7,5,10,5,34,9,8,27,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,21,20,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,25,17,9,3]
N=len(a); M=105
def opts(x):
    u=1<<(x-1).bit_length()
    return [h for h in range(u//2+1,u+1) if (h-x)%2==0]
U={r for r in range(M) if gcd(r,M)==1}
S=[set() for _ in range(N+1)]; S[N]={32}
for i in range(N-1,-1,-1):
    S[i]={r for r in U if any((r+2*h)%M in S[i+1] for h in opts(a[i]))}
assert 26 in S[0]
P=26; par=()
A={(26,()):(0,0)}
for i,x in enumerate(a):
    P=(P+2*x)%M
    B={}
    bit=1<<i
    for (r,s),(g,p) in A.items():
        for h in opts(x):
            rr=(r+2*h)%M
            if rr not in S[i+1]: continue
            gg=g|(bit if h==x else 0)
            pp=p|(bit if rr==P else 0)
            z=[h]; hi=0 if h>1 else -1
            for j,b in enumerate(par):
                if h<=1 and j>=len(s): break
                h=abs(h-(s[j] if j<len(s) else b))
                z.append(h)
                if h>1: hi=j+1
            key=(rr,tuple(z[:hi+1]))
            g0,p0=B.get(key,(0,0))
            B[key]=(g0|gg,p0|pp)
    A=B
    d=[x%2]
    for b in par:d.append(d[-1]^b)
    par=tuple(d)
assert len(A)==4301
G=R=bad=0
for (r,s),(g,p) in A.items():
    if len(s)==N:
        bad+=1; G|=g; R|=p
assert bad==22
assert [i for i in range(N) if not (G>>i&1)]==[67,68,70,71,72,77,79,81,83,87,88,89,100,101,103,104,105,106]
assert [i for i in range(N) if not (R>>i&1)]==[67,68,69,71,72,73,74,75,76,77,78,79,80,81,82,87,89,100,103,104,105]
```

Related: [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [addressed AP-window walls](https://github.com/eliottcassidy2000/math/commit/04736c4492f19a36726c59030b28df0e824f3ba9). Euler's [partial reset masks](https://github.com/eliottcassidy2000/each-problem/commit/d65e178cf90c587b032e1dc5d02d27942ac96a9e) preserve the physical mark through an actual transition; here the marked bit union is an exact observer on the whole failure language. This does not establish actual consecutive-prime realization of a failure or an infinite Gilbreath proof.
