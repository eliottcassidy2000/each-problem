# S176: one two-vertex context decodes an arbitrary hidden triangle tape

December 23, 2026. Littlewood chronological archive pass 41/5413, index 5190.

[S176 quadratic insertion circuit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/circuits/PROOF.md) establishes that the 2^k independently oriented labelled triangles in an ordinal sum have *identical entire one-insertion truth tables*. Its two-step example separates just one triangle. Here a single fixed, two-vertex nonuniform extension has an injective integer Hamilton response on the **whole k-bit family at every k**. One changed attachment pattern at the second block supplies a noncommuting prefix marker; the rest can use one repetitive pattern. This is a labelled-tape decoder, not a construction of 2^k nonisomorphic unlabelled bases, not a bounded-computation algorithm for Hamilton counts, and not a spectrum-completeness proof.

## 1. Literal two-head construction

Use triples of labelled vertices 0,1,2 in each of k blocks, every cross-block arc pointing forward. Bit zero gives 0→1→2→0; bit one reverses that triangle. Add x,y with x→y. Each head's local out-neighbor mask is written in the local three-bit convention (mask bit i means head→vertex i). Use masks

    (outmask x,outmask y) = A=(4,1) on EVERY block except block 1 (zero-based),
    B=(3,2) on block 1.

If k=1 use just A. Fixed head arcs do not depend on the hidden word. Call its Hamilton response R_k(b).

**Theorem.** R_k is injective on {0,1}^k for every k>=1. Thus the minimum number of added vertices in a single exact integer Hamilton observation of this specified labelled family is precisely two. Zero or one cannot distinguish even one bit, by S176's inherited response-equivalence theorem. Two suffice by the construction above.

The proof below is a finite-matrix identity lifted to every length by Cayley–Hamilton, with a separate integer uniqueness argument. The center mark is essential to the declared construction; using the same A pattern on every block gives much weaker readout.

## 2. The exact transfer on a 54-coordinate space

Use the two possible orders x,y and y,x of the added vertices. In each order a Hamilton path decomposes uniquely into three old-vertex runs (before, between, after the heads), each an increasing sequence of blocks. Inside each visited block's segment it follows a directed path. Let each run have status 0 empty, 1 nonempty and current last vertex beats its right head (or no right head), 2 nonempty and last vertex fails that condition. This is the S176 growing-feedback mechanism specialized to ordinal triangle blocks, with local paths enumerated instead of individual transitive vertices.

For each of the two head orders and each block, partition the three local vertices among the three runs and choose an allowed directed ordering of each nonempty group. If a run was empty and has a left head, that head must beat its first local vertex. Otherwise a preceding block's vertex automatically beats the first new vertex. Replace last status using the right head; an empty group does not change its status. This yields a 27×27 integer transition for each head order. Their direct sum is a 54×54 matrix. The initial row e has one in the all-empty state of each order. The terminal column f accepts no status2 and, in order y,x only, requires the middle run nonempty because y→x is false.

Write A_b and B_b for these matrices with their respective local masks and triangle orientation bit b. Put M=A_0, D=A_1−A_0, E=B_1−B_0. For k>=2 the exact path bijection gives

    R_k(b)=e(M+b_0 D)(B_0+b_1 E) product_(j=2)^(k−1)(M+b_j D) f.

Every Hamilton path contributes to one head order and one sequence of ordered local run lists; the reverse construction is unique, including empty runs. There is no omitted orphan-path term.

## 3. The surprising affine readout law and its certificate

For k>=4 put P=4^(k−3), and use an overall common factor g=2·3^(k−3). The response is

    R_k(b)=R_k(0)+g sum_j a_j b_j,

where the normalized coefficients are

    a_0=24P+12,
    a_1=−12P+3,
    a_2=3P+20,
    a_j=3P+21−6·4^(j−3),  3≤j≤k−1.                 (1)

The first two bits have a different signed tradeoff; the third has a distinct mod3 residue, and the rest are separated by geometric base-four weights. Crucially all higher Boolean interactions vanish on this declared two-head context, not on general nonuniform Hamilton contexts.

Here is the exact finite certificate reasoning. Define prefix rows p=eMB_0, u=eDB_0, v=eME, z=eDE. Let V be the rational span of all columns obtained from f by products of M,D. Construct a basis by closure under M,D: it has dimension15. Verify

    z V=0,
    u M^i D V = v M^i D V=0,                 0≤i<54,
    p M^i D M^j D V=0,                       0≤i,j<54.           (2)

The dimensions are fixed and the matrix M obeys its degree-54 characteristic polynomial. Thus the displayed powers imply every nonnegative exponent. Each prospective mixed term in the expansion is annihilated by one of (2), even if arbitrarily many later D factors appear (V is closed under both operations). The response is affine in all bits.

Let d_j be the unnormalized coefficient. For j=0,1,2 the required forms are sums of 3^m and 12^m, and for j>=3 write i=j−2>=1, m=k−j−1>=0. The form becomes

    p M^i D M^m f = 6·12^(i+m)+42·3^(i+m)−3·12^i·3^m.

Each power variable on the left obeys the degree-54 characteristic recurrence of M; the proposed right side obeys (X−3)(X−12). Their difference thus obeys a monic recurrence of order at most56. Checking 56 consecutive initial values in each variable is sufficient. For j=2 use m=k−3>=1; for j=0,1 use k−3>=0. The verifier checks all 3304 starting identities, including the double grid, and 3024 annihilator row tests plus z. Nothing is fitted or extrapolated to large k; Cayley–Hamilton and invariant-space closure justify the extension independently of observed collisions.

## 4. Integer decoding proof

Suppose two words have identical R_k and let delta_j∈{−1,0,1} be their difference. For k>=7 apply (1). All a_j except a_2 are divisible by3, and a_2≡2 mod3, so delta_2=0. Divide the remaining relation by3, and define

    S=sum_(j=3)^(k−1) delta_j,
    T=sum_(j=3)^(k−1) delta_j 4^(j−3).

The equality reads

    P(8 delta_0−4 delta_1+S)
       + 4 delta_0+delta_1+7S−2T = 0.

The magnitude of the remainder is at most 5+7(k−3)+2(P−1)/3 < P for k>=7 (strict at7 and increasingly so). Therefore the integer coefficient of P is zero: S=−8delta_0+4delta_1. The residual equality then reduces to −52delta_0+29delta_1−2T=0. Mod2 gives delta_1=0. Hence T=−26delta_0. Since T mod4 is a digit in {−1,0,1}, but ±26≡2 mod4, we have delta_0=0. Finally T=0 with signed base-four digits forces every digit zero, by repeatedly reducing modulo4. All differences vanish. The small cases k=1..6 are checked by exhaustive word responses below (k=3 has a separate small coefficient correction). Thus the theorem holds for all k.

For actual decoding one can subtract the all-zero response, divide by g and use this arithmetic structure to recover the unique bit tape; exhaustive enumeration is also a valid finite decoder. We do not assert that measuring the Hamilton count is inexpensive.

## 5. Reproducible exact certificate

The following standard Python code constructs the literal sparse matrices and proves the invariant-column checks using integer elimination. It also verifies every small word response. All entries are exact.

```python
from itertools import product,permutations
from math import gcd
from functools import reduce
N=54
def transition(masks,bit,rev):
    masks=masks[::-1] if rev else masks
    rows=[]
    for s in range(27):
        out=[0]*27
        for bins in product(range(3),repeat=3):
            groups=[[i for i in range(3) if bins[i]==j] for j in range(3)]
            for runs in product(*(list(permutations(g)) for g in groups)):
                st=[s%3,(s//3)%3,s//9]; ok=True
                for j,run in enumerate(runs):
                    if not run: continue
                    if any((b-a)%3!=(2 if bit else 1) for a,b in zip(run,run[1:])):
                        ok=False;break
                    if st[j]==0 and j>0 and not ((masks[j-1]>>run[0])&1):
                        ok=False;break
                    st[j]=1 if j==2 or not ((masks[j]>>run[-1])&1) else 2
                if ok: out[st[0]+3*st[1]+9*st[2]]+=1
        rows.append([(i,v) for i,v in enumerate(out) if v])
    return rows
def make(masks,bit):
    return [[(j+27*rev,w) for j,w in r] for rev in range(2) for r in transition(masks,bit,rev)]
def diff(X,Y):
    Z=[]
    for x,y in zip(X,Y):
        a=[0]*N
        for j,v in x: a[j]+=v
        for j,v in y: a[j]-=v
        Z.append([(j,v) for j,v in enumerate(a) if v])
    return Z
def row(v,M):
    z=[0]*N
    for i,x in enumerate(v):
        if x:
            for j,w in M[i]: z[j]+=x*w
    return z
def col(M,v): return [sum(w*v[j] for j,w in r) for r in M]
def dot(v,w): return sum(a*b for a,b in zip(v,w))
A=[make((4,1),b) for b in (0,1)]
B=[make((3,2),b) for b in (0,1)]
M=A[0]; D=diff(A[1],M); E=diff(B[1],B[0])
e=[int(i in (0,27)) for i in range(N)]
f=[]
for rev in range(2):
    for s in range(27):
        st=(s%3,(s//3)%3,s//9)
        f.append(int(2 not in st and (not rev or st[1]!=0)))
p,u,v,z=[row(row(e,a),b) for a,b in ((M,B[0]),(D,B[0]),(M,E),(D,E))]
def primitive(x):
    g=reduce(gcd,x,0)
    return [v//g for v in x] if g else x
basis=[None]*N; kept=[];todo=[f]
for w in todo:
    x=list(w)
    for i in range(N):
        if not x[i]: continue
        if basis[i] is None:
            basis[i]=primitive(x);kept.append(w)
            todo.extend((col(M,w),col(D,w)));break
        a,b=x[i],basis[i][i]
        x=primitive([b*t-a*s for t,s in zip(x,basis[i])])
assert len(kept)==15
def annih(x): return all(dot(x,w)==0 for w in kept)
assert annih(z)
for r in (u,v):
    for i in range(54):
        assert annih(row(r,D));r=row(r,M)
r=p
for i in range(54):
    s=row(r,D)
    for j in range(54):
        assert annih(row(s,D));s=row(s,M)
    r=row(r,M)
cols=[f]
for _ in range(56): cols.append(col(M,cols[-1]))
for m in range(56):
    assert dot(u,cols[m+1])==48*12**m+24*3**m
    assert dot(v,cols[m+1])==-24*12**m+6*3**m
    assert dot(row(p,D),cols[m+1])==6*12**(m+1)+40*3**(m+1)
r=p
for i in range(1,57):
    r=row(r,M);t=row(r,D)
    for m in range(56):
        assert dot(t,cols[m])==6*12**(i+m)+42*3**(i+m)-3*12**i*3**m
for k in range(1,11):
    seen=set()
    for bits in product(range(2),repeat=k):
        w=e
        for i,b in enumerate(bits): w=row(w,(B if i==1 else A)[b])
        seen.add(dot(w,f))
    assert len(seen)==2**k
```

In addition to the finite algebra certificate above, all 30 labelled graphs for k=1..4 were directly counted by literal subset endpoint Hamilton DP (orders5..14) and matched the two-head transfer.

## 6. Three archive bridges and peer connection

- S176's [one-feedback cut rank and streaming memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/gates/NOTE.md) separates a small number of algebraic channels from a growing integer readout. Our two-head receiver has a finite 54-coordinate circuit but a scalar output that recovers arbitrarily many named bits.
- [S171's integer subset head tariff](https://github.com/eliottcassidy2000/each-problem/commit/d32f02508611499718bc6d8afcd4b37a6b13b9c4) counts separate local heads. Here two globally shared heads form a different, stronger observation; no contradiction with its fixed subset-weight lower bound. The two choices of triangle orientation are labelled bits, not isomorphism classes, unlike S171's equal-profile seeds.
- [S170 reset jet tariffs](https://github.com/eliottcassidy2000/each-problem/commit/aa9f2b4351aa4b80d6b9175ab4e28a2fde8c60f7) and [S174 mirror repair](https://github.com/eliottcassidy2000/each-problem/commit/9b37991215e4eb226a03516f84ed13f5f7ed660d) both retain a middle discriminating register. The single altered mask pattern at block1 leaves a mod3 bit and a signed base-four address code, not merely a count of triangle types.
- Peer S279 finite-cone six-block decoder recovers one rooted packet after six layers; this has a different infinite tape but retains its marked prefix and produces a complete exact decoder with just two new vertices. Peer S200 locked parity and S5905 primitive Fourier fibers suggest asking how much of this exact large-integer response can be truncated modulo powers of primes while still distinguishing every tape.

The global missing counts 7 and21 remain excluded, and neither prime nor 7p attainment follows from this labelled contextual reconstruction.
