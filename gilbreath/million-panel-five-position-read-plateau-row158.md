# Position-only versus mixed indexed reads: a three-cut depth157 splice chain

Follow-up to the [four-read mixed optimum](https://github.com/eliottcassidy2000/each-problem/commit/962a750a3f73f7379e7adafc40fc82c28e58bc5d). With ONLY indexed physical-position readings (even exact integers and adaptive choices), five reads still cannot beat common row158. The position-only optimum for exactly three, four OR five readings is158. This statement does not automatically extend to mixed gap/position readings at budget five.

At the single depth157 cone [733585,733742] with exact endpoints 11113919,11116571 there are now THREE different two-gap splices, each changing just one distinct intermediate position:
```
gap index    two replacements       old position    new position
733595       30,12 -> 32,10         11114263        11114267
733596       12,21 -> 14,19         11114287        11114291
733597       21,9  -> 17,13         11114329        11114321
```
Each keeps the entire remaining literal tape unchanged, and has apex 2 at row157, same original dyadic buckets and parities, and valid mod105 positions. Exact enumeration of all adjacent balanced two-gap changes in the 158-site cone finds exactly these three (proof by direct finite exhaustive check below). Their supports in gap coordinates overlap along a path of three edges on four sites: two gap reads at 733596 and733597 meet all three. Their physical-POSITION supports are mutually disjoint singleton sites. Together with the prior three disjoint windows at depths171,163,161, these supply SIX disjoint position supports. No five exact or adaptive position reads can distinguish all six from the true tape; three bits already attain row158. Hence the exact position-only plateau extends through five, while for mixed reads only the four-read plateau is proved. A five-mixed-read full scan with both central exact gaps, and a six-position-bit scan, are separate experiments.

Exact full-panel five-position-bit scan with the original three bits plus position reads after733595,733597 (both actual residue 1 mod3) confirmed depth157 persists:
```
1048576 158 16290089 157 733742 297112 84812388 6 296316 103150011 4402704289
```
The unsupported middle position is exactly the third two-gap witness. This is a physical analogue of the [mixed-read interval-capacity theorem in the relaxed wheel](https://github.com/eliottcassidy2000/each-problem/commit/d132a7ada10b2f4bccdeeda829772a07bc64a037), not a proof for actual prime spec.

## Replay all adjacent two-gap splices

```python
from math import gcd
a=[7,77,3,4,6,5,10,18,5,7,30,12,21,9,3,9,3,2,3,7,8,3,7,18,5,3,7,2,10,3,3,9,2,6,9,10,11,4,14,1,8,3,9,6,3,4,11,12,30,3,10,5,1,5,1,3,11,3,18,3,19,2,3,3,19,24,5,6,16,14,1,17,6,7,2,1,12,27,2,1,2,13,8,4,5,1,9,23,3,4,6,12,2,6,9,13,5,15,22,3,2,1,2,18,9,7,5,21,9,3,12,3,1,5,7,15,2,18,7,2,6,3,4,3,14,13,5,7,9,5,15,6,13,5,7,9,5,6,18,15,13,14,6,4,20,1,5,7,2,10,14,9,10,3,3,5,1,5]
def opts(x):
 u=1
 while u<x:u*=2
 return [h for h in range(u//2+1,u+1) if (h-x)%2==0]
def apex(s):
 while len(s)>1:s=[abs(x-y) for x,y in zip(s,s[1:])]
 return s[0]
p=11113919
hits=[]
for i in range(len(a)-1):
 p+=2*a[i]
 for h in opts(a[i]):
  k=a[i]+a[i+1]-h
  if h==a[i] or k not in opts(a[i+1]):continue
  z=p+2*(h-a[i])
  if gcd(z,105)!=1:continue
  b=a[:];b[i:i+2]=[h,k]
  if apex(b)>1:hits.append((733585+i,h,k,p,z,apex(b)))
assert hits==[(733595,32,10,11114263,11114267,2),(733596,14,19,11114287,11114291,2),(733597,17,13,11114329,11114321,2)]
```

Archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [support-overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c). The local three-edge path is a literal cover problem rather than a disjoint cone count.
