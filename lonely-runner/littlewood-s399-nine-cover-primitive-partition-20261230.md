# S399: primitive nine-cover partitions in the dyadic owner star

Transfer 1648; [archive S399](https://github.com/eliottcassidy2000/math/commit/ab667f06b9dfa0739f8470e89a27d57ee01d09af), HYP-1867. Local owner coverage only; not a global Lonely Runner statement.

For n=16 and u=2^k (k>=4), label plus endpoints m=0,...,u-1 with time (16m+1)/(16u); minus signs follow by reflection. Lower protector 0<p<u covers m iff dist(p(16m+1),16u Z)<u. Write p=2^(k-L)q with q odd, 0<q<2^L.

For L<=3, no odd m is covered: q(16m+1) mod 16*2^L lies in an odd multiple of 16 plus q, so its circular distance is at least 16-q>2^L (for L=1,2,3). For L>=4, on odd m=2j+1 the numerator reduced modulo 16*2^L is q(32j+17). It traverses exactly one odd residue class mod 32, with each value occurring u/2^L times. In the open target (-2^L,2^L) there are exactly 2^(L-4) values in that class. Thus every deep p covers exactly u/16 of the u/2 odd labels. On all m the analogous mod-16 count gives u/8 covered labels per deep p. At least eight deep protectors are necessary. Eight alone cannot cover all m, because all lower p cover m=0, whereas the sum of the eight cardinalities is u. So nine is a lower bound, attained by scaling the u=16 canonical fan; this independently agrees with S391.

## Exact restricted classification
Any nine-cover containing a shallow protector has exactly eight deep protectors plus one shallow. Their odd masks partition the odd labels without overlap. We enumerate that exact cover, then test the shallow completions on all labels. This avoids scalar-degree false positives. The count of all such nine-covers, not assuming the archive canonical fan, is:

|u|odd partitions|primitive odd partitions|complete covers with one shallow|primitive complete covers|DFS nodes|
|---:|---:|---:|---:|---:|---:|
|16|1|1|1|1|9|
|32|16|15|18|17|769|
|64|16|0|18|0|2808|
|128|16|0|18|0|3522|
|256|16|0|18|0|3885|
|512|16|0|18|0|4380|
|1024|16|0|18|0|5276|
|2048|16|0|18|0|7010|

Primitive means gcd of owner and protector set is 1, equivalent to at least one odd protector. At 32, there are 17 primitive one-shallow covers, not just the canonical fan. For u=64,...,2048, all 18 are exactly the u=32 covers multiplied by u/32 (list normalized below). This is a finite complete census in the one-shallow sector. Every one of these 18 scales to every larger dyadic owner: direct cancellation in the endpoint condition makes membership depend only on m mod 32, with each label repeated u/32 times. It is not a proof that no new covers arise beyond 2048 or that nine all-deep protectors cannot cover.

Normalized u=32 bank:
- 1,3,10,13,14,15,16,18,22
- 1,3,5,11,13,14,15,16,18
- 1,3,5,7,8,9,11,13,15
- 1,3,5,7,9,11,13,15,16
- 1,3,5,7,9,11,13,15,24
- 1,3,7,9,10,13,15,16,22
- 1,5,6,11,14,15,16,18,26
- 1,5,6,7,9,11,15,16,26
- 1,6,10,14,15,16,18,22,26
- 1,6,7,9,10,15,16,22,26
- 2,3,10,13,14,16,18,22,30
- 2,3,5,11,13,14,16,18,30
- 2,3,5,7,9,11,13,16,30
- 2,3,7,9,10,13,16,22,30
- 2,5,6,11,14,16,18,26,30
- 2,5,6,7,9,11,16,26,30
- 2,6,10,14,16,18,22,26,30
- 2,6,7,9,10,16,22,26,30

The primitive covers at u=32 show local saturation by a minimal star is compatible with gcd 1. In particular the bare 'primitive implies local uncovered leaf' interpretation of S399 is false. A global divergence must charge interactions with other owners or actual safe intervals. A lower bound on local indegree or a full 2-core cannot replace that information.

## Standalone exact replay (Python)
```python
for k in range(4,12):
    u=2**k; allm=(1<<u)-1
    odd=sum(1<<m for m in range(1,u,2))
    deep=[]; shallow=[]
    for p in range(1,u):
        a=sum(1<<m for m in range(u) if min((p*(16*m+1))%(16*u),(-p*(16*m+1))%(16*u))<u)
        if a&odd: deep.append((p,a,a&odd))
        elif a: shallow.append((p,a))
    stats=[0,0,0,0,0]; covers=[]
    def visit(rem,sel,union):
        stats[4]+=1
        if not rem:
            stats[0]+=1; stats[1]+=any(p%2 for p in sel)
            for p,a in shallow:
                if union|a == allm:
                    stats[2]+=1; stats[3]+=any(v%2 for v in sel+[p])
                    covers.append(tuple(sorted(sel+[p])))
            return
        if len(sel)==8: return
        j=rem&-rem
        for p,a,o in deep:
            if o&j and not o&~rem: visit(rem^o,sel+[p],union|a)
    visit(odd,[],0)
    print(u,*stats)
    if u==32: bank=set(covers)
    if u>32: assert set(covers)=={tuple(p*(u//32) for p in c) for c in bank}
```
Every partition is visited once: its unique member covering the least uncovered odd label is selected next. Scope of enumeration is exact, with no randomness.

## Connections
[Dyadic capacities](https://github.com/eliottcassidy2000/each-problem/commit/b3ceb709009b5c823fed7d0c00b1c449acb0aa3b), [literal residue lower covers](https://github.com/eliottcassidy2000/each-problem/commit/751ce686a71cddb9a67a5689aa82dbbfca247f25), [S398 affine phase rather than scalar gap](https://github.com/eliottcassidy2000/each-problem/commit/49976e9eefd778b34179a3d2f7add20605afdf62); Shannon's [full conductor strip law](https://github.com/eliottcassidy2000/each-problem/commit/bde6bd906120fcc6753e635ef0e5d1a36aca64) similarly retains the literal residue seam before comparing valuations.
