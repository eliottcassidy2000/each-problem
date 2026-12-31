# Row 171: sharp edit minimum in a 40-half-gap window

Follow-up to [the balanced 172-gap witness](https://github.com/eliottcassidy2000/each-problem/commit/6b165468d9f6e7d1314334e9095d862bf421fcae). Its nonzero cumulative displacement separates into eight balanced blocks. Testing all 256 block subsets gives 16 survivors, with edited-gap counts 20,22,24,26,28 in multiplicities 1,4,6,4,1. The minimum 20 uses blocks at local offsets [67,83],[87,90],[100,101],[103,106].

More strongly, allow **all** dyadic/parity-compatible replacements on local offsets 67..106 only, fix all other half-gaps to the genuine prime tape, require wheel 105 and exact endpoints. The minimum number of changed half-gaps necessary for the same row-171 cell to exceed 1 is exactly **19**. The 40-gap endpoints are 6033901 and 6034771 (half-gap sum 435); only 23 intermediate positions change. This is not a claim of unrestricted minimum among all 172-gap replacements.

Original local 172-gap array (first global index 414984):
```
[10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,12,13,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,15,8,6,39,22,14,6,1,8,1,9,9,15,3,14,3,73,2,3,4,11,13,11,6,3,15,4,6,17,4,5,3,7,18,15,8,12,7,5,10,5,34,9,8,27,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,21,20,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,25,17,9,3]
```
Replace offsets 67..106 inclusive by:
```
[9,6,6,47,18,12,6,1,8,1,11,9,9,3,10,3,87,2,3,4,9,15,15,6,3,11,4,6,17,4,5,3,7,24,9,8,10,5,7,12]
```
Direct integer replay gives row 171 = 2, endpoints unchanged; each changed gap retains its dyadic/parity class and no intermediate site is divisible by 3,5,7.

## Exact minimization

While scanning the local 172-gap word from left to right, retain a column key through its last nonbinary digit (the remainder is restored from one common parity spine) and the **signed cumulative half-gap displacement** from the actual tape. Both determine all future legality and all future differences. Keep the least Hamming cost reaching each such key; any larger cost has the same continuation options and cannot improve the optimum. Require displacement 0 at the end of offset 106. For the finite computation one may prune costs >20 since a size-20 witness already exists. The unchanged gaps outside the window are singleton alphabets. The full recurrence has peak 90,904 keys and total 1,086,275 insertion-layer keys (including singleton fixed prefix layers), minimum at the final nonbinary key is 19.

```python
from math import gcd
a=[10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,12,13,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,15,8,6,39,22,14,6,1,8,1,9,9,15,3,14,3,73,2,3,4,11,13,11,6,3,15,4,6,17,4,5,3,7,18,15,8,12,7,5,10,5,34,9,8,27,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,21,20,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,25,17,9,3]
def opts(x):
    u=1<<(x-1).bit_length()
    return [h for h in range(u//2+1,u+1) if (x-h)%2==0]
P=26
par=()
D={((),0):0}
for i,x in enumerate(a):
    P=(P+2*x)%105
    E={}
    values=opts(x) if 67<=i<=106 else [x]
    for (s,d),c in D.items():
        for h in values:
            dd=d+h-x
            cc=c+(h!=x)
            if cc>20 or (i==106 and dd!=0) or gcd(P+2*dd,105)!=1:
                continue
            z=[h]; high=0 if h>1 else -1
            for j,b in enumerate(par):
                if h<=1 and j>=len(s): break
                h=abs(h-(s[j] if j<len(s) else b))
                z.append(h)
                if h>1: high=j+1
            key=(tuple(z[:high+1]),dd)
            E[key]=min(E.get(key,21),cc)
    D=E
    pp=[x%2]
    for b in par: pp.append(pp[-1]^b)
    par=tuple(pp)
assert min(c for (s,d),c in D.items() if len(s)==172 and d==0)==19
```

This is an existence and minimum certificate in a precisely marked interval. It is separate from optimization of observation bits, and from the actual consecutive-prime leading-wall conjecture. The key is the signed displacement, not just the endpoint wheel residue: a modular splice could shift the entire remaining physical tape by a multiple of 105.
