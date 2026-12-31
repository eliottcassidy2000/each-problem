# Six-cell row-171 hotspot: the same single observation clears all six

Extend [the single-checkpoint compiler for first cell](https://github.com/eliottcassidy2000/each-problem/commit/0f6bd1811a88ec45e20d1f0493425e1de36c8a3b) from right endpoint 415155 through endpoint 415411 inclusive on Lagrange's [million-site tape](https://github.com/eliottcassidy2000/each-problem/commit/2d5282ac047321ddd3c5a42f45b714a00da8c96d). This is an exact check on the whole relaxed million-panel language, restricted to these 257 cells, not on the other cells in that panel.

The actual 17-letter left collar forces the unique entry residue 26 at gap 414984. Compute suffix feasibility from the end of the million-gap panel, ending prime 16290089, by the same wheel relation. No full-column replay outside the 428-letter local window is needed. Keys are exact columns through the last nonbinary digit with the common parity tail up to degree 171. All reachable degree-172 cells are binary by the global certificate; our local scan also checks the needed boundary digit. All states at every local cut extend to a full legal panel tape. Prefix equality union bits retain whether each first-172 gap/residue reading can match on any history.

**Result.** Exactly six nonbinary-capable row-171 sites occur in this 257-cell window. The table below reports the number of extendible (column,residue) keys with nonbinary row-171 digit, not word counts.
```
415155 22
415156 22
415157 22
415163 32
415164 16
415165 40
```

The union of the bad-history masks across all six cells has **exactly the same two complement lists** as the single first cell.
Gap local offsets: `[67,68,70,71,72,77,79,81,83,87,88,89,100,101,103,104,105,106]`.
Physical residue after local offsets: `[67,68,69,71,72,73,74,75,76,77,78,79,80,81,82,87,89,100,103,104,105]`.
Thus one actual gap check at index 415051, or the ensuing physical residue, clears *all six* of these defects. Total local key visits 3,224,993 and peak 218,075; this is only a small extension of the earlier one-cell census. No claim about whether more such cells occur later than 415411. The certificate speaks only to row 171 and not directly to the infinite leading wall.

## Replay

```python
from math import gcd
N=1048576; L=414984; R=415411; M=105
b=bytearray(22*N+50000); a=[]; prev=3
for p in range(3,len(b),2):
    if not b[p]:
        if p>3:a.append((p-prev)//2)
        prev=p
        if len(a)==N:break
        if p*p<len(b):b[p*p::2*p]=b'\x01'*((len(b)-1-p*p)//(2*p)+1)
assert len(a)==N and prev==16290089
def opts(x):
    u=1<<(x-1).bit_length()
    return [h for h in range(u//2+1,u+1) if (h-x)%2==0]
O={x:opts(x) for x in set(a)}
U={r for r in range(M) if gcd(r,M)==1}
def back(S,x):
    return {r for r in U if any((r+2*h)%M in S for h in O[x])}
S=U
for i in range(N-1,R,-1):S=back(S,a[i])
Suf=[set() for _ in range(R-L+2)];Suf[-1]=S
for i in range(R-L,-1,-1):Suf[i]=back(Suf[i+1],a[L+i])
# The preceding actual 17 labels force the entry from arbitrary units.
T=U
for x in a[L-17:L]:
    T={(r+2*h)%M for r in T for h in O[x]}&U
assert T=={26} and 26 in Suf[0]
par=(); P=26; A={(26,()):(0,0)}; fail=[]; G=H=0; total=peak=0
for i,x in enumerate(a[L:R+1]):
    P=(P+2*x)%M; bit=1<<i; B={}
    for (r,s),(g,p) in A.items():
        for h in O[x]:
            rr=(r+2*h)%M
            if rr not in Suf[i+1]:continue
            gg=g|(bit if h==x else 0); pp=p|(bit if rr==P else 0)
            z=[h]; hi=0 if h>1 else -1
            for j,v in enumerate(par):
                if h<=1 and j>=len(s):break
                h=abs(h-(s[j] if j<len(s) else v));z.append(h)
                if h>1:hi=j+1
            key=(rr,tuple(z[:hi+1])); g0,p0=B.get(key,(0,0))
            B[key]=(g0|gg,p0|pp)
    d=[x%2]
    for v in par:d.append(v^d[-1])
    par=tuple(d[:172]); A=B;total+=len(A);peak=max(peak,len(A))
    if i>=171:
        bad=0
        for (r,s),(g,p) in A.items():
            assert len(s)<=172
            if len(s)==172:
                bad+=1;G|=g;H|=p
        if bad:fail.append([L+i,bad])
assert fail==[[415155,22],[415156,22],[415157,22],[415163,32],[415164,16],[415165,40]]
assert [i for i in range(172) if not (G>>i&1)]==[67,68,70,71,72,77,79,81,83,87,88,89,100,101,103,104,105,106]
assert [i for i in range(172) if not (H>>i&1)]==[67,68,69,71,72,73,74,75,76,77,78,79,80,81,82,87,89,100,103,104,105]
assert (total,peak)==(3224993,218075)
```

The source's per-state equality masks are ordinary union-semirings, and the across-cell union is equally literal. Archive lenses: [marked boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [one-hole AP-window walls](https://github.com/eliottcassidy2000/math/commit/04736c4492f19a36726c59030b28df0e824f3ba9), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The next step is a full million-site bad endpoint deck from the global scanner and independently localized read cover. No claim of whole-panel row-171 correction from this single read.
