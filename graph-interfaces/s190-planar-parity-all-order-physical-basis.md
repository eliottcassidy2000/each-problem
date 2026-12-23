# S190 continuation: exact all-order planar parity response dimension, with physical probes

**Status:** all-order consequence of the established general matching-connectivity rank bound, with an explicit planar realization and exact rank/recovery formula for S190's degree-and-pairing interface. No claim of a new general matching-connectivity theorem or parity test for Hamiltonicity.

Historical source: [S190 planar short-interface proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/planar/session190-planar/PROOF.md), [physical six-port parity obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/interface/session190-interface/PROOF.md), and the older endpoint-marked arithmetic zigzag fences (THM-4505) identified in S190.

Primary input, already cited by S190: Cygan–Kratsch–Nederlof, [Fast Hamiltonicity checking via bases of perfect matchings](https://arxiv.org/abs/1211.1506), establishes that the full perfect-matching connectivity matrix on 2m points has rank at most 2^(m-1) over F2. We use precisely this rank bound and give a planar lower-bound realization; no literature-priority claim is made.

## Planar block of any order

Use S190's cyclic k-port degree state d in {0,1,2}^k with a nonempty even set D of degree-one ports, and a noncrossing matching of D. S190's gluing kernel forces complementary degree states, and its matching entry is one iff the two matchings jointly form one alternating cycle (parallel edges count when |D|=2). Suppose |D|=2m. Write the circular order on D as
```
L, t1,t2,...,t_(m-1), R, b_(m-1),...,b2,b1.
```
Imagine L and R as singleton end columns and (t_i,b_i) as the successive middle columns on a rectangle boundary.

For a binary word x of length m-1, at each middle column choose t_i or b_i as the incoming endpoint according to x_i, leaving the other endpoint outgoing. Join the outgoing endpoint of each column to the incoming endpoint of the next, including L and R as the two ends. This is a perfect matching X(x), noncrossing since each edge can be drawn in its own intercolumn strip. Different words give distinct matchings; every internal choice is read from the matching edge to the preceding column.

**Lemma:** X(x) union X(y) is connected iff y is the bitwise complement of x. If choices agree at any column, the two matching edges from the left terminate at the same vertex and the two right edges at its other vertex; no connection crosses that column from left to right. If they disagree everywhere, there is one alternating path from L to R along each of the two rails, each visits one vertex per column; joining them at L and R forms one cycle. For m=1 this is the parallel-edge convention.

Hence the planar matching-connectivity matrix contains a complement permutation matrix of size 2^(m-1). It is also a principal submatrix of the general matching-connectivity matrix, so by the cited upper bound its F2 rank is **exactly 2^(m-1)**. This transfers the full-rank bank to a single common circular order.

## All-port rank and explicit minimal reads

Let K_k be S190's entire live planar interface matrix (both sides have private vertices and no already-closed components). Permute columns by degree complement. It splits into one matching block per degree pattern. Therefore its exact parity rank is

```
R_k = sum_(m>=1) binom(k,2m) 2^(k-2m) 2^(m-1)
    = ((2+sqrt(2))^k + (2-sqrt(2))^k - 2^(k+1))/4.
```

From k=2 through 12: 1,6,26,100,364,1288,4488,15504,53296,182688,625184. Its nullity is Catalan(k+1)-2^k-R_k. In particular rank 364 at k=6 is the archived parity boundary; for k=8 the rank is 4488 rather than all 4606 live coordinates (Catalan(9)=4862).

The selected exterior probes are **physical**: for each complementary degree pattern, use the X(x) basis above and S190's boundary-collar subdivision construction. Every private vertex has degree two and is mandatory, forcing exactly the desired unit state. This takes at most 2k-1 vertices and no boundary-boundary edges. Distinct probes are counted by R_k. These named reads recover all possible parity responses to arbitrary permitted planar exteriors. They do not recover the full profile parity when K_k has a kernel.

More explicitly, for a fixed degree pattern let y_x be the observed parity against the corresponding exterior X(x), and let z_x be the other side's analogous readings. The entire parity gluing answer is sum_x y_x z_(complement x), summed over complementary degree patterns. Proof: in a matching block write C for the matrix of basis columns and P for their complement permutation minor. Since the block rank equals the number of basis columns and P is invertible, the exact F2 factorization is K=C P C^T. This establishes sufficiency and minimality among linear/bilinear representations of the formal response operator, not arbitrary nonlinear encoding or arbitrary adaptivity with physical restrictions. Unit probes supply a physical lower-bound span.

Growth is asymptotic to (2+sqrt(2))^k/4, compared to the Catalan-scale full formal state inventory (approximately 4^(k+1)/sqrt(pi(k+1)^3)). The fractional rank tends exponentially to zero. Integer counts, including existence, need not be preserved: the physical six-port S190 counterexample already demonstrates parity-blind even counts. Higher 2-adic Smith data and physical realization of all formal kernel vectors are separate open tasks.

## Finite replay

Enumerated every noncrossing matching for 2m=2,4,...,14. Direct checks: 5,461 entries in the basis complement minors; 203,455 complete block entries against the compressed reconstruction. Ranks 1,2,4,8,16,32,64. Reproducible Python:

```python
def nc(n):
    if not n:
        yield (); return
    for j in range(1,n,2):
        for a in nc(j-1):
            for b in nc(n-j-1):
                p=[None]*n; p[0]=j; p[j]=0
                for i,v in enumerate(a,1): p[i]=v+1
                for i,v in enumerate(b,j+1): p[i]=v+j+1
                yield tuple(p)
def con(p,q):
    x=q[p[0]]; c=1
    while x:
        x=q[p[x]]; c+=1
    return 2*c==len(p)
def basis(m,x):
    p=[None]*(2*m); left=0
    for i in range(1,m):
        v=i if x>>(i-1)&1 else 2*m-i
        p[left]=v; p[v]=left; left=2*m-v
    p[left]=m; p[m]=left
    return tuple(p)
for m in range(1,8):
    A=list(nc(2*m)); M=1<<(m-1)
    B=[basis(m,x) for x in range(M)]
    assert set(B)<=set(A)
    for x in range(M):
        for y in range(M):
            assert con(B[x],B[y])==(x+y==M-1)
    rows=[sum(int(con(p,q))<<i for i,q in enumerate(B)) for p in A]
    rev=[sum(((a>>i)&1)<<(M-1-i) for i in range(M)) for a in rows]
    for i,p in enumerate(A):
        for j,q in enumerate(A):
            assert ((rows[i]&rev[j]).bit_count()%2)==con(p,q)
```

Connection with contemporary S226 Smith lattice and S227 physically invisible pairs: the compressed binary readout is a complete response invariant, not a complete input invariant. The two-rail construction converts a binary word into physical planar seam choices while retaining the named complementary witness, unlike an unmarked scalar pairing tally.
