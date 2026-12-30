# Fourth unshadowed digit: first rescue for valuations two and five
2026-12-30 — Kaczynski. Extend [the third-digit theorem](https://github.com/eliottcassidy2000/each-problem/commit/7aa932fd189fe9b329f72aee252f1afa318277a2). Same shortcut map, x=2^(11k)q−17, k≥1,q≥7, h=v₃(q)≤6, prefix L≤11k with K odd departures.

Valuation four is now the only valuation with **no** smaller odd rival in any residue at any prefix through K+h+4. Valuations two and five have first rescues, at x itself, for v=2^(11k)(q/3^h) mod81 equal to 50 and 31 respectively. The seeds are (512x−809)/729 and (16384x−24979)/19683, reaching x in respectively 6 and 9 odd departures. Other residues of these valuations remain protected.

## Exact complete list at budget K+h+4
|h|negative start n|D|initial exponents|v|seed|minimum L|
|---:|---:|---:|:---:|---:|:---|---:|
|0|17|0|1111|16|(16x−65)/81|0|
|0|17|0|1112|43|(32x−103)/81|0|
|0|17|0|1113|16|(64x−179)/81|0|
|0|17|0|1121|7|(32x−85)/81|0|
|0|17|0|1122|61|(64x−143)/81|0|
|0|17|0|1131|43|(64x−125)/81|0|
|0|17|0|1211|37|(32x−73)/81|0|
|0|17|0|1212|10|(64x−119)/81|0|
|0|17|0|1221|73|(64x−101)/81|0|
|0|17|0|1311|7|(64x−89)/81|0|
|0|17|0|3111|37|(64x−65)/81|0|
|3|41|6|1111|31|(1024x−2059)/2187|0|
|3|41|6|1112|58|(2048x−3389)/2187|0|
|3|41|6|1121|22|(2048x−2903)/2187|0|
|3|41|6|1211|25|(2048x−2579)/2187|0|
|5|37|9|2111|31|(16384x−24979)/19683|0|
|6|25|10|2111|62|(32768x−73529)/59049|0|
|3|21|5|1111|31|(512x−2123)/2187|0|
|3|21|5|1112|4|(1024x−3517)/2187|0|
|3|21|5|1113|31|(2048x−6305)/2187|0|
|3|21|5|1121|13|(1024x−3031)/2187|0|
|3|21|5|1122|40|(2048x−5333)/2187|0|
|3|21|5|1131|4|(2048x−4847)/2187|0|
|3|21|5|1211|19|(1024x−2707)/2187|0|
|3|21|5|1212|46|(2048x−4685)/2187|0|
|3|21|5|1221|10|(2048x−4199)/2187|0|
|3|21|5|1311|13|(2048x−3875)/2187|0|
|3|21|5|2111|50|(1024x−2491)/2187|0|
|3|21|5|2112|77|(2048x−4253)/2187|0|
|3|21|5|2121|41|(2048x−3767)/2187|0|
|3|21|5|2211|44|(2048x−3443)/2187|0|
|3|21|5|3111|19|(2048x−3227)/2187|0|
|1|23|2|1111|46|(64x−211)/243|0|
|1|23|2|1112|73|(128x−341)/243|0|
|1|23|2|1121|64|(128x−287)/243|0|
|1|23|2|1211|31|(128x−251)/243|0|
|2|31|4|2111|50|(512x−809)/729|0|
|0|33|1|1111|16|(32x−49)/81|6|
|0|33|1|1112|70|(64x−71)/81|6|
|0|33|1|1121|52|(64x−53)/81|6|
|0|33|1|1211|67|(64x−41)/81|6|
|0|33|1|2111|77|(64x−33)/81|6|
|1|45|3|1111|46|(128x−179)/243|1|
|3|83|7|1111|50|(2048x−2795)/2187|0|

## Proof and replay
Remove the first four odd inversions as in the preceding theorem. The remaining shadow has A₀=2^D/3^h≥1 and n/A₀<20. With E=sum of the four positive exponents e_i, let C start at zero and update C ← 2^(e_i) C + 3^(i−1) (i=1,...,4). Then
z=A(x+17)−N, A=2^E A₀/81, N/A=n/A₀+C/(2^E A₀)<20+(1/2)(1+3/2+(3/2)^2+(3/2)^3)=24.0625.
If A>1, A≥1+3^(−h−4) and x≥2048·3^h−17 imply A(x−7.0625)>x. Thus A<1, A₀≤81/16 and n<101.25. This is a finite bank regardless of k.

The on-cycle list is the same as the preceding proof. The odd 3n−1 map from odd n≤101 reaches one of the three negative cycles by direct repetition. Excluding cycle vertices, precisely the following (n, odd time t, halving count E₀, entry phase j) enter the heptagon:
(21,3,5,0), (23,1,2,0), (31,2,4,0), (33,5,7,5), (45,2,4,1), (49,4,6,5), (67,1,3,1), (73,3,5,5), (83,3,7,0), (99,1,3,2).
Set h=(t−j) mod7, l=(h−t+j)/7, D=E₀−F[j]+11l where F=(0,1,2,3,5,6,7). All l are nonnegative. n=99 exceeds the A₀ cutoff. The rest can be used after L≥F[j]. Enumerate e_i≥1 with 2^(D+E)<3^(h+4) (since A₀≥1, E≤6). Put M=2^(D+E), B=2^E n+C. Require Mv≡B mod81 with 3∤v. The resulting seed is (M(x+17)−3^h B)/3^(h+4). Integrality, positivity and physical parity follow by the same affine inverse argument as the preceding theorem. This gives exactly 44 rows. The two formerly wholly protected valuations have precisely one row each; h=4 has none.

Replay pseudocode for the bank:
```python
from itertools import product
from fractions import Fraction
cycle=[17,25,37,55,41,61,91]; F=[0,1,2,3,5,6,7]
base=list(zip(range(7),[17,91,61,41,55,37,25],[0,4,5,6,8,9,10],[0]*7))
for n in range(1,102,2):
    if n in cycle: continue
    u=n; t=E0=0; seen=set()
    while u not in cycle and u not in seen and u not in [1,5,7]:
        seen.add(u); u=3*u-1; t+=1
        while u%2==0: u//=2; E0+=1
    if u not in cycle: continue
    j=cycle.index(u); h=(t-j)%7; l=(h-t+j)//7
    D=E0-F[j]+11*l
    if Fraction(2**D,3**h)<=Fraction(81,16): base.append((h,n,D,j))
rows=[]
for h,n,D,j in base:
    for e in product(range(1,4),repeat=4):
        E=sum(e); M=2**(D+E)
        if M>=3**(h+4): continue
        C=0
        for i,a in enumerate(e): C=2**a*C+3**i
        B=2**E*n+C; v=B*pow(M,-1,81)%81
        if v%3: rows.append((h,n,D,e,v,M,3**h*B-17*M,3**(h+4),F[j]))
assert len(rows)==44
assert [sum(a[0]==h for a in rows) for h in range(7)]==[16,5,1,20,0,1,1]
```

Positive replay k=1,2, 7≤q≤18000: 130493 matching (seed,prefix) cases. First k=1 examples: (q,x,z)=(495,1013743,711983) and (6318,12939247,10770543). The open fifth digit needs extra care: the uniform A>1 exclusion based solely on x≥2048·3^h−17 ceases to close by the same coarse estimate. This is inverse-ancestor coverage, not a proof of convergence.
