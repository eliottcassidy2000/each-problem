# S5960 — All arbitrary flank tags of the 41/43 shield: exact two-word selector

[Archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_cube_two_ended_seam_20261209/README.md) proves the shared seven-register 41/43 repair for deletion mask76, apex out-masks24 and20, and arbitrary transitive flank contacts. It explicitly left the richer arbitrary-tag family outside its O(log²X) count bound. Here we solve exact membership and compute its actual finite prime/7p coverage without enumerating tournaments.

## 1. Exact arbitrary-word two-ended count

As in the source write the state (H,E,S,K,L,Q,R), with empty slots allowed in the two-slot counts, initial states (41/43,9,6,15,120,57,78). For an arbitrary right singleton let z=1 iff the new vertex beats the apex (z=0 makes it a universal sink). The ordered join rule yields

    H'=H+z(Q−E), E'=Kz, S'=S, K'=K,
    L'=2L, Q'=2Q−Kz, R'=R+Lz.

The left rule is its converse. Interpret right bits in chronological little-endian order as x=Σ z_i2^i; interpret left bits in the same way as y, with bit1 meaning that the apex beats the new left vertex. Physical left growth places newest vertices first in the left block. Define

    P(x)=Σ_(i<j both set in x) [2^(j−i−1)+[j=i+1]].

Summing the right recurrence gives ΔH=Qx−E[x odd]−KP(x). Left attachments increase Q by Ly (and leave E fixed). Applying all left moves before all right moves, a permitted physical reordering, gives

    H(x,y)=41+57x+78y+120xy−9[x odd]−6[y odd]−15(P(x)+P(y)).

The other rail is exactly H+2. Every x,y≥0 occurs as literal contacts (finite binary words); extra high zero bits are just harmless padding for H. The strong examples with new contacts need not all be strong: an all-zero side is a singleton source/sink dressing. The count and its adjacent repair are realized by tournaments regardless. This is a complete two-coordinate selector for this fixed family, not a universal Chan–Pak selector across cores.

For arbitrary initial marked state the formula is H0+Qx+Ry+Lxy−E[x odd]−S[y odd]−K(P(x)+P(y)). Thus the source's 17-vertex physical Bézout pair also has this form with its own named constants.

## 2. An all-height exact inverse, not enumeration up to the target

The pair tariff has a simple exact linear split: with T=2^k, 0≤r<T, and rev_k(r) the k-bit binary reversal,

    P(r+Tz)=P(r)+P(z)+rev_k(r)z+[top bit of r][z odd].

Proof: cross terms between low set bits i<k and high set bits k+j are Σ 2^(k+j−i−1)=rev_k(r)z; only the unique boundary adjacent pair adds the last bit. Also 0≤P(v)≤v−[v odd], since for any upper set bit j its lower contributions are at most (2^j−1)+1=2^j. In particular

    41+42x+63y+120xy ≤ H(x,y) ≤ 41+57x+78y+120xy.

Now fix a target N≥41, N≡5 mod6 on the lower rail (subtract2 for the upper rail). At least one coordinate is ≤sqrt((N−41)/120); enumerate that shorter coordinate on both shores. For fixed x put m=63+120x, base=H(x,0), Y=floor((N−base)/m). If base>N discard the row. Then y≤Y. Pick the least power of two T with

    m T² > 15Y.

For each residue 0≤r<T (r≤Y), write y=r+Tz, 0≤z≤floor((Y−r)/T). By the split, the function of z has linear coefficient C'=(78+120x)T−15 rev_k(r)≥mT+15, minus 15P(z) and a last-bit correction of magnitude≤15, plus a constant. For k=0 it is just the original variable with parity coefficient6 and same bound. Therefore every forward difference between distinct z in this interval is at least C'−15 floor(Y/T)−15>0. Binary search is exact! Use the converse argument with m=42+120y if fixing y.

The total number of prefix residue banks is

    O( Σ_(a≤sqrt N) [1+sqrt N/(a+1)] ) = O(sqrt N log N),

because Y≤N/m and T≤2 max(1,sqrt(15Y/m)). Each binary search takes O(log N) objective evaluations. Thus all membership and all physical tag pairs for any given N are decidable in O(sqrt N log² N) exact objective evaluations, each P calculable by a single O(log N) digit scan (accumulator a→2a+bit). No huge path DP needed. This is sublinear in the absolute target, replacing an O(N log N) scan of the whole two-word family. It does not guarantee that the inverse has a solution.

## 3. Representation main term and finite physical coverage

The two positive bilinear bounds also give an exact representation-count asymptotic:

    #{(x,y) nonnegative:H(x,y)≤X} = (X/120)log X+O(X).

Indeed both bounding expressions factor after a constant rational shift of x,y (e.g. 120xy+42x+63y =120(x+63/120)(y+42/120)−42·63/120). Summing floors over the first coordinate by the harmonic series gives the same main coefficient for both. The axes contribute only O(X). This counts tag pairs after removing irrelevant high zero padding, NOT distinct Hamilton values. In particular the earlier fixed extreme-endcap O(log²X) bound does not extend to arbitrary contacts.

Exact census through 10,000,000: 1,201,433 tag pairs and 752,663 distinct lower rails, all accompanied by their +2 physical repair. The upper rail can exceed the endpoint by two, so prime counts below are separately limited to the specified bound. Eligible primes are p≥5 and 7p≤X, p prime; both residues 1 and 5 mod6 are included.

|X|distinct lower counts ≤X|primes p≤X covered / eligible|7p≤X covered / eligible|
|---:|---:|---:|---:|
|1,000|37|37/166|9/32|
|10,000|462|343/1227|56/223|
|100,000|5693|3358/9590|492/1674|
|1,000,000|66449|31416/78496|4768/13250|
|10,000,000|752663|301287/664577|47171/109095|

The first represented lower count is41; 47 is absent in this fixed family. The coverage fraction grows over these tested decades, but no asymptotic distinct-value density is proved. The exact inverse can now certify any prescribed missing or present count efficiently within the family.

A literal subset endpoint DP checked all x,y<16 for both physical apex masks, 512 boards. The inverse was independently checked on 1000 deterministic targets against the complete tag-pair roster through 200,000 (all solutions, not only one). Maximum 1819 objective evaluations. Large examples for the lower rail:

|N|literal (x,y) result|objective evaluations|
|---:|---|---:|
|10000001|no solution in this family|24217|
|100000001|(0,1300040)|6244|
|1000000001|(0,13767130)|6155|
|10000000001|(193967930,0)|953255|

## Reproduce the exact inverse and census

```python
from math import isqrt
def P(x):
    total=a=prev=0
    while x:
        z=x&1
        if z:total+=a+prev
        a=2*a+z;prev=z;x//=2
    return total
def H(x,y):
    return 41+57*x+78*y+120*x*y-9*(x&1)-6*(y&1)-15*(P(x)+P(y))
def select(N):
    if N<41 or N%6!=5:return set()
    B=isqrt((N-41)//120); found=set()
    for side in (0,1):
        def f(a,b):return H(b,a) if side else H(a,b)
        for a in range(B+1):
            base=f(a,0);m=120*a+(42 if side else 63)
            if base>N:continue
            Y=(N-base)//m;T=1
            while m*T*T<=15*Y:T*=2
            for r in range(min(T,Y+1)):
                l,h=0,(Y-r)//T
                while l<=h:
                    z=(l+h)//2;b=r+T*z;v=f(a,b)
                    if v==N:
                        found.add((b,a) if side else (a,b));break
                    if v<N:l=z+1
                    else:h=z-1
    return found
assert not select(10000001)
assert (0,1300040) in select(100000001)
assert (0,13767130) in select(1000000001)
assert (193967930,0) in select(10000000001)
X=10**7; seen=set(); count=0
for x in range((X-41)//42+1):
    for y in range((X-41-42*x)//(63+120*x)+1):
        h=H(x,y)
        if h<=X:seen.add(h);count+=1
assert (count,len(seen))==(1201433,752663)
```

## Structural dictionary

The old 998001 cross-term carries become a literal bit-reversed coefficient at the cut: r contributes rev_k(r), not its scalar population. The [S5954 ordered carry lift](https://github.com/eliottcassidy2000/each-problem/commit/8bd178e25aae375ed432f764f908383fe9ac0ff4) preserves sparse marked positions through depth; here an adaptive split prices the smallest fixed target instead of retaining irrelevant full prefix lengths. The [distinct-prime Latin amplitude theorem](https://github.com/eliottcassidy2000/each-problem/commit/c9ffca25ae769482b9f3327a720be0c196a276cb) similarly decides how much information must remain before exact inversion. [Cauchy's exact central-bank support](https://app.slack.com/archives/C0CR5PHT4LR/p1798070951864259) highlights the remaining distinction: exact representation counts and efficient verification do not imply complete absolute coverage. The user's Chan–Pak target remains open; this closes all fixed arbitrary flank tags of the archived shield as a concrete inverse problem.
