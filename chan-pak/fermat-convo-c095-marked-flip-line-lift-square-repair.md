# C095: marked flip-line doubling obstruction and square-sum 2-opt repair

Date 2026-12-30. Read receipt: owner conversation attachment F0D0483V8P9, C095, UTF-16 [946284,958242), turn 32 part 1. Full source checksum d581282c, 1,147,554 code units. Read all 11,958 code units, including size-five 32x32 complementary-pentagon switching/Hilbert picture, blue and black metagraph geometry, crossed 13/15 and 41/43 deletion, square-sum path at 15, aliquot 8→7 and 20→22→14, consecutive-square reflection rails, level-11/Pollock/triangular-factorial themes. The latter references are not automatically proofs or identifying maps. This receipt advances the conversation lap; no private transcript reproduced.

## 1. Exact marked line-lift grammar

Fix the labelled spine 0→1→…→n−1. Free chords are the pairs i<j with j−i≥2, listed lexicographically. A flip line is {t, complement(t)} on this chord bank. Its reflection is the permutation (i,j)↦(n−1−j,n−1−i), so the blue criterion is reflected bitword = original bitword. The physical repair after deleting an internal vertex sets the newly adjacent edge in both cards to the forward spine orientation. All other chord bits must still be complementary.

For a given *oriented* old flip line (orient by increasing Hamilton-path count), append a new spine position v=0,…,n. Transport its old free chords unchanged onto the larger spine. There are exactly n−1 remaining free chords; even at an internal insertion, the old adjacent pair across v becomes a free chord. All 2^(n−1) assignments on these free bits extend the marked parent line after deletion-and-repair. Conversely any such repaired lift has precisely these old chord bits. Hence the complete labelled bank has (n+1)2^(n−1) marked lifts per parent line. The same unmarked line may be counted more than once, but the named deletion is part of the data.

### C095 exact correction and next-rung obstruction

Hamilton counts are obtained by integer subset/end dynamic programming; no isomorphism reduction. First independently reproduce the source: order 5 has one blue (13,15) line. Order 6 has 12 black (41,43) lines; exactly 8 raw named deletion cards across 8 lines give (15,13), with 4 repairs producing (13,13) and 4 giving (15,15). But this is NOT the whole repaired deck: **ten further named repaired cards on six lines have (15,13)**, from raw (15,9) twice, (15,15) six times and (11,13) twice. Thus raw collapse is real but is not a universal no-repair claim. All ten repaired matches are internal and crossed.

Now test the arithmetic doubling children 2H±1:

| Parent line | marked repaired lifts | distinct oriented count pairs | larger endpoint's entire nonconstant minimum | count hits on the smaller endpoint |
|---|---:|---:|---:|---|
| (13,15), n=5 | 96 | 27 | 33 (rather than 29 or 31) | H=25 eight; H=27 zero |
| (41,43), n=6 | 2688 | 404 | 89 (rather than 85 or 87) | H=81 zero; H=83 seventy-eight |

Both larger endpoints can stay unchanged (15 or 43, respectively), only at the source/sink end insertion. They cannot take either of their own doubled child counts on these marked lifts; indeed neither can even take the smaller parent's target child counts. The nearest oriented numerical pair to (26,30) in L1 is (29,33), distance 6 (2 named lifts); to (82,86) it is (83,93), distance 8 (4 named lifts).

Independent full order-6 census finds two black lines at each of (25,29),(25,31),(27,29),(27,31), but NONE is a repaired lift of the unique (13,15) blue line. Two raw deletion cards of the (25,31) lines give (13,15) and then repair collapses both to (13,13). At order 7, there are two black (81,85) lines and one blue (83,87) line, no (81,87) or (83,85) lines. None of the three is a raw or repaired matched deletion to (41,43), in either orientation. This is the first-rung **physical doubling obstruction** for these specific lines, not nonexistence of the counts, nor an obstruction to a larger or different marked extension grammar.

Numerical gaps become a real edit-cost problem only after the old spine contacts are retained. This complements the peer's ordinal-SCC defragmentation approach (neutral modules can create genuine six-slots) rather than assuming that one-spine insertion necessarily supplies such a slot.

## 2. General square-sum scaffold repair theorem

Use the archived [primitive Pythagorean reflection scaffold](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/squaresum_ferrers_routed_zeckendorf_fork_20261209.md). For a primitive triple a<b<c, b even, A=a²,B=b²,C=c²=A+B, the two reflections x↦A−x mod B and x↦−x mod B generate a connected path on Z/B because their composition translates by a unit. Delete 0; the path on [1,B−1] has endpoints A,B/2 and only square labels A,B,C. This old construction includes 3,4,5 at 15.

New: *exact arithmetic prefilter and arrangement-sensitive two-edge repair count*. A 2-opt exchange with fixed endpoints removes two disjoint path edges (x,y) and (u,v), in that order, and joins (x,u),(y,v) by reversing the intervening segment. Their connector sums D=x+u, E=y+v must satisfy D+E=S+T, where S=x+y,T=u+v are the removed sums. If {D,E}={S,T}, then u=y or x=v, impossible for disjoint edges! Therefore any square-sum 2-opt requires a genuinely DIFFERENT positive two-square representation of S+T, with both new squares ≤2B−3. Conversely, for every such representation, a named pair with precisely these sums and in the given order yields a Hamilton path; the other reconnection is disconnected as in C095. Arithmetic representation availability is necessary, the actual position test is sufficient. If b has no prime factor 1 mod 4 then no R–R exchange of two B-edges is possible: the Gaussian factorization of 2b² has only the square-diagonal positive representation (b,b), since primes 3 mod4 remain inert and 2 ramifies. This last proof works for all primitive scaffolds, not merely finite data.

Exact algorithm: index every physical vertex by its position; loop old label pairs S,T and positive square D≤2B−3, accept square E=S+T−D in range with different unordered representation. For every position i with label S, the only candidate j is the position of D−path[i]; check j>i+1 and label T at j. Each valid repair is counted once (D is determined by i,j). This is O(B sqrt(B)) tests for the fixed three-label bank, not O(B²) pair trials. It recovers arrangement, not just possible sums.

Census for primitive triples with even b<=100 and a<b:

| (a,b,c) | n | nontrivial fixed-endpoint 2-opt repairs |
|---|---:|---:|
|3,4,5|15|0|
|5,12,13|143|0|
|7,24,25|575|92|
|9,40,41|1599|418|
|33,56,65|3135|905|
|11,60,61|3599|841|
|65,72,97|5183|1355|
|39,80,89|6399|206|
|13,84,85|7055|1962|

The first possible nontrivial repair in this scaffold family is therefore at n=575 (b=24; the only smaller admissible primitive triples are the first two, by checking a odd < b, even b<24). At 575 the 92 repairs divide exactly into 13 exchanges 49+576→225+400 and 79 exchanges 625+625→289+961. Example: removed (37,12) and (363,213) and insert (37,363),(12,213), whose sums are 400,225. These are actual square edges. For n=15, C095's alternative sums 14,21,21,28 are degree-compatible single-edge additions not square-sum repairs; the two-opt square prefilter now proves all such actual square repairs impossible at the old marked endpoints. This does not claim that all Hamilton paths of the full graph occur via 2-opt.

## 3. Reproducible exact computation

```python
from itertools import combinations
from collections import Counter
from math import gcd,isqrt
from functools import lru_cache
def chords(n): return [(i,j) for i in range(n) for j in range(i+2,n)]
def mask(n): return (1<<len(chords(n)))-1
def adj(n,t):
    a=[0]*n
    for i in range(n-1): a[i]|=1<<(i+1)
    for k,(i,j) in enumerate(chords(n)):
        if t>>k&1:a[i]|=1<<j
        else:a[j]|=1<<i
    return tuple(a)
@lru_cache(None)
def H(a):
    n=len(a); N=1<<n; d=[[0]*n for _ in range(N)]
    for i in range(n):d[1<<i][i]=1
    for s in range(1,N):
        for i,k in enumerate(d[s]):
            if not k: continue
            v=a[i]&~s
            while v:
                b=v&-v;j=b.bit_length()-1
                d[s|b][j]+=k;v^=b
    return sum(d[-1])
def refl(n,t):
    c=chords(n);ix={p:k for k,p in enumerate(c)}
    return sum(((t>>k)&1)<<ix[n-1-j,n-1-i] for k,(i,j) in enumerate(c))
def lines(n,x,y):
    M=mask(n)
    return [t for t in range(M+1) if H(adj(n,t))==x and H(adj(n,M^t))==y]
def delete(a,v,fix):
    n=len(a); I=[i for i in range(n) if i!=v]
    b=[sum(((a[i]>>j)&1)<<k for k,j in enumerate(I)) for i in I]
    if fix and 0<v<n-1:
        b[v-1]|=1<<v; b[v]&=~(1<<(v-1))
    return tuple(b)
def deck(n,x,y,p,q):
    raw=Counter();fixed=Counter();both=Counter()
    rawL=set();fixL=set()
    tt=lines(n,x,y)
    for t in tt:
        a,b=adj(n,t),adj(n,mask(n)^t)
        for v in range(n):
            r=H(delete(a,v,False)),H(delete(b,v,False))
            f=H(delete(a,v,True)),H(delete(b,v,True))
            if sorted(r)==[p,q]:raw[r]+=1;rawL.add(t);both[r,f]+=1
            if sorted(f)==[p,q]:fixed[f]+=1;fixL.add(t)
    return len(tt),sum(refl(n,t)==t for t in tt),raw,len(rawL),fixed,len(fixL),both
assert deck(6,41,43,13,15)[:6]==(12,0,Counter({(15,13):8}),8,Counter({(15,13):10}),6)
for x,y in ((25,29),(25,31),(27,29),(27,31)):
    print("deck",x,y,deck(6,x,y,13,15))
for x,y in ((81,85),(81,87),(83,85),(83,87)):
    print("deck",x,y,deck(7,x,y,41,43))
def lifts(n,x,y):
    C=chords(n);D=chords(n+1);ix={p:k for k,p in enumerate(D)}
    hist=Counter()
    for t in lines(n,x,y):
        for v in range(n+1):
            ins=lambda i:i+(i>=v)
            used=[ix[ins(i),ins(j)] for i,j in C]
            base=sum(((t>>k)&1)<<l for k,l in enumerate(used))
            free=[k for k in range(len(D)) if k not in used]
            assert len(free)==n-1
            for f in range(1<<len(free)):
                s=base+sum(((f>>i)&1)<<k for i,k in enumerate(free))
                hist[H(adj(n+1,s)),H(adj(n+1,mask(n+1)^s))]+=1
    return hist
for n,x,y,total,pairs,upper in ((5,13,15,96,27,33),(6,41,43,2688,404,89)):
    h=lifts(n,x,y)
    assert sum(h.values())==total and len(h)==pairs
    assert min(b for a,b in h if b!=y)==upper
    assert all(b==y or b>(2*y+1) for a,b in h)
    print("lifts",n,Counter({r:sum(v for k,v in h.items() if k[0]==r) for r in (2*x-1,2*x+1)}))
def square(v):return v>=0 and isqrt(v)**2==v
def repair(a,b,c):
    A,B,C=a*a,b*b,c*c; x=0; P=[]
    for j in range(B):
        if j:P.append(x)
        x=(A-x)%B if j%2==0 else -x%B
    assert len(set(P))==B-1 and P[0]==A and P[-1]==B//2
    loc={x:i for i,x in enumerate(P)}
    L=[x+y for x,y in zip(P,P[1:])]; ans=Counter()
    for S in (A,B,C):
      for T in (A,B,C):
       for d in range(1,isqrt(2*B-3)+1):
        D=d*d;E=S+T-D
        if not (1<=E<=2*B-3 and square(E)) or sorted((D,E))==sorted((S,T)):continue
        for i,s in enumerate(L):
            if s!=S:continue
            j=loc.get(D-P[i],-1)
            if i+1<j<len(L) and L[j]==T:
                assert P[i+1]+P[j+1]==E
                ans[tuple(sorted((S,T))),tuple(sorted((D,E)))]+=1
    return ans
summary=[]
for b in range(4,101,2):
    for a in range(3,b,2):
        if gcd(a,b)==1 and square(a*a+b*b):
            c=isqrt(a*a+b*b);r=repair(a,b,c)
            summary.append(sum(r.values()));print(a,b,c,r)
assert summary==[0,0,92,418,905,841,1355,206,1962]
```

Runtime note: actual replay was the equivalent JS subset-DP and indexed scan. Integer arithmetic exact at these orders; no floating approximation in path sums (integer square-root checks in this Python edition). Clear or bound cache if desired. The proved all-order parts are the lift bijection and exchange prefilter/count formula. The finite census tests the actual marked Chan–Pak induction and square-sum family, not unrestricted conjectures.

## 4. Source and other archive lenses

- [Change of size](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md): retain the deletion fiber not just size.
- [Blue/black line structure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/gn-blue-black-structure.md): the arrangement is distinct from degree or H.
- [Marked fixed-parent cut tensor](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/heraclitus-chanpak-deletion-increments-26-to-40-marked-parent-cut.md): potential next step is a symbolic min-cut over these actual root charts, treating the bridge flip separately.
- [Square-sum middle-out rotation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/chanpak_middle_out_square_sum_20261122/SQUARE-SUM.md): the modular rotation is not an actual Collatz trajectory.

Next: can a neutral defragmentation or two-vertex repaired insertion overcome the paired doubling wall while preserving the named flip-line? Can Gaussian factorizations provide infinite repair-rich or repair-rigid square scaffolds, beyond the R–R restriction above? Both open.
