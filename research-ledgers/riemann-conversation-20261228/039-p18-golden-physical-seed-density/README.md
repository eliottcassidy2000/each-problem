# Conversation passage 18 — physical golden seed density and exact ramified factor-cut read

Corpus 39/87, frozen passage 18, lines 7528–8422. The source compares the 89=4·21+5 Fibonacci shift, the golden companions and their signed norms, and the five-address clock. The [old Ferrers seed theorem](https://github.com/eliottcassidy2000/math/commit/fd0edc270231be0c5201c241cd5d5a680ebaa373) already classifies norm fibers by prime allocations. The new result here is an exact physical-height seed counter, a uniform gcd/phase law and a literal pairwise read of the prime cut (including ramification at 5). These are not claims that golden arithmetic determines tournament classes or proves RH.

## 1. First entry is exactly a no-carry site

Let phi=(1+sqrt(5))/2, t=1/phi. For each positive n put b(n)=floor(t(n+1)), Q(n)=n²−n b(n)−b(n)². Its row has real embeddings

    u=n−phi b,    v=n+t b,    uv=Q(n).
    −1<u<t.

For positive n the endpoints cannot occur. The shift S(n,b)=(n+b,n) multiplies u by −t and v by phi. Thus it preserves the companion strip, reverses the norm sign, and increases height. The inverse acts as (n,b)->(b,n−b), u->−phi u. Call a row a seed if no positive companion predecessor exists. A row with n>=1 has b>=1; hence it is a seed iff its predecessor's real embedding lies outside the companion strip. This gives

    −1<u<−t².

For a negative u the predecessor is positive, and fails the upper bound precisely at |u|>=t²; equality cannot occur for a positive n,b. For positive u the predecessor is in the allowed strip. This recovers the archived lowest Zeckendorf-index-2 characterization without constructing the digits. Each row is reached once from a seed: the inverse step reduces n except (1,1), whose inverse is not a companion pair.

Write rho_n={t(n+1)}. The identity u=−1+phi rho_n immediately shows

    n is a seed iff 0<=rho_n<t² iff b(n+1)=b(n).

As t²=1−t, the second condition says the next addition of t produces no carry. Hence the exact number of seeds of physical first coordinate n<=X, for integer X>=1, is

    S(X)=X+1−b(X+1)=X+1−floor(t(X+2)).

This is different from counting norm magnitudes <=X: the seed norm is approximately between t²(1+t²)n and (1+t²)n. More precisely, if m=-Q(n)>0, then v=m/|u|∈(m,phi² m), and

    n=(phi v + t u)/sqrt(5)<phi³ m/sqrt(5)<2m.

Thus the old finite norm search is valid, but the exact physical first-coordinate count is a much shorter Beatty expression.

## 2. Uniform primitive gcd, named residue and phase law

For any interval J in [0,t²] (endpoints can be assigned either way at a cost O(1)), and integer g>=1 define N_g(X,J) as the number of seed rows n<=X with gcd(n,b(n))=g and rho_n in J. Then uniformly in J and 1<=g<=sqrt(2X),

    N_g(X,J)= X |J|/(zeta(2)g²) + O((sqrt(X)/g) log(2X)).

In particular at a uniformly sampled physical seed, gcd has the usual inverse-square limiting distribution 6/(pi² g²) and is asymptotically independent of the no-carry phase. Primitive seed density among all physical integers is t²/zeta(2), not simply the proportion of represented norm levels.

Proof. For a divisor d of both coordinates, write n=d k, b(n)=d b'. Then u/d=k−phi b' is automatically inside the companion strip, so b'=b(k). Conversely a k with t(k) in the affine interval

    J_d = t(1−1/d) + J/d

has u(dk) within the required phase interval and d b(k)=b(dk). Indeed u(dk)=d(-1+phi rho_k) gives rho_(dk)=d rho_k−(d−1)t; solving rho_(dk) in J gives J_d. So the count of seeds n<=X divisible in both coordinates by d, with rho_n∈J, is the count of k<=X/d with rho_k∈J_d. This is

    X |J|/d² + O(log(2X)).

The error is uniform in intervals by the convergent-grid proof for the golden irrational rotation: t has successive Fibonacci convergents with denominator q and error <q^-2. Each length-q block of rotation sites is within circular distance 1/q of a translated q-grid, whose interval count differs from length times q by O(1), hence the same for the rotation block. Greedy decomposition into Fibonacci lengths uses O(log(2X)) blocks, each with arbitrary phase offset allowed.

For any seed, m=|Q| is a positive integer divisible by gcd(n,b)², and m=|u|v<2n<=2X by |u|<1 and b<=t(n+1). Thus d<=sqrt(2X). Möbius inversion for exact gcd g sums the preceding bound at d=g k with coefficient mu(k) and k<=sqrt(2X)/g. The total discrepancy is O((sqrt X/g)log(2X)); replacing the truncated main Dirichlet series by 1/zeta(2) costs O(sqrt X/g). This proves the claim.

**Named residue refinement.** For fixed modulus M, primitive seeds with n=b0 mod M, b(n)=b1 mod M, and rho_n in J have count zero if gcd(b0,b1,M)>1, and otherwise

    X |J| / [M² zeta(2)] · product_{p|M}(1−p^-2)^-1 + O_M(sqrt(X) log(2X)).

Proof: in the divisor sum only d coprime to M can occur; the same scaling selects k≡b0 d^-1 mod M and b(k)≡b1 d^-1 mod M. Write k=a+M j with the required a. Then b(k)=M floor(tj+t(a+1)/M)+floor(M frac(tj+t(a+1)/M)). The second floor and its fractional part determine the companion residue and rho_k; the specified residue and phase interval give one interval of length |J|/(d M) on the circle. There are X/(d M)+O(1) sites j and the same rotation discrepancy. Thus the divisible count is X|J|/(d² M²)+O(log(2X)). Sum mu(d) for d coprime to M with the same cutoff. This is a full joint density statement, not a scalar CRT count. Among primitive seeds all admissible residue pairs really occur with equal positive density, even in each nonempty phase interval.

The phase result also yields the physical signed-norm ratio law: at a uniformly drawn primitive seed n<=X, |Q(n)|/n tends to uniform on [(1+t²)t², 1+t²], since v/n->1+t² as n grows and −u=1−phi rho is uniform on [t²,1]. It does not imply that any specified norm, in particular a prime, has an asymptotic frequency along the seed positions.

## 3. The marked factor-cut cube with a shared ramified bit

The archived norm-fiber theorem identifies seeds with ideals of norm m in Z[phi]. Recall why: the norm is Euclidean (round both coefficients, error norm at most 3/4), its units are ±phi^j, and every ideal has a unique generator in the negative first-entry strip with negative norm and positive conjugate. One can also see uniqueness of positive-conjugate units from the fundamental interval [1,phi): if its conjugate is ±1/v, the coordinate b=(v−u)/sqrt5 must be an integer, and the only such unit in that interval has v=u=1. The strip entry is unique because the norm−1 shift flips sign and shrinks |u| by t, so consecutive negative representatives have ratio t².

For primitive seed rows of norm magnitude m>1 there are no inert prime factors p≡2,3 mod5, the exponent of 5 is at most 1, and each split p≡1,4 mod5 contributes exactly one binary choice of prime ideal. This follows directly from the archived ideal factorization: a rational prime divides both coordinates precisely when the ideal has both conjugate factors (or two ramified factors, or an inert factor). Thus total seed count on m (nonprimitive allowed) is product(e_p+1) over split primes if the inert exponents are all even, and zero otherwise; primitive count is 2^omega_split when the stated primitive support condition holds. The total count equals the number of ideals, the primitive count is a different Euler product as explained in the earlier marked gluing theorem.

Now take two primitive seeds (n,b),(u,w) at the same norm magnitude m. Both b and w are units modulo m: a prime dividing m and either second coordinate would also divide its first. Then t1=n/b and t2=u/w satisfy x²−x−1=0 modulo m. The shift S changes x to 1+1/x=x, so the modular root is constant along its seed orbit. In a split slot p^e the two possible roots are conjugate, sum to 1, and are separated by a unit (their difference squares to 5). They correspond to the two primitive ideal choices. Consequently the coordinate determinants

    D_equal = gcd(m, n w − u b),
    D_other = gcd(m, n w + u b − b w)

recover exactly the two complementary sets of split prime powers. The ramified prime 5, if present, has only one root modulo 5, and divides both reads. Therefore, with epsilon=gcd(m,5),

    D_equal D_other = epsilon m,      gcd(D_equal,D_other)=epsilon,
    D_other/epsilon = product of the split prime powers on which the seeds differ.

In particular the primitive seed orbit fiber is the *unfolded* binary cube of split-prime choices (do not identify conjugation unless explicitly requested), with weighted distance log(D_other/epsilon). Each nonzero difference set occurs in exactly 2^(omega_split−1) unordered seed pairs. Complementing all split bits corresponds to conjugation followed by returning to the negative seed strip; quotienting by this involution gives the folded distance min(log(D_equal/epsilon),log(D_other/epsilon)). This extends the peer's Gaussian determinant cut to the golden ring with one unavoidable ramified overlap.

Example at 89 (split): the two primitive seeds are (67,42),(85,53). D_equal=gcd(89,-19)=1 and D_other=gcd(89,4895)=89. At m=16 and 64 the first seeds are (12,8) and (64,40), nonprimitive; the passage's 84 and 168 are later rows of those shift rails. Thus the physical 89 numeral, Fibonacci norm +1 at (89,55), and the *norm magnitude 89* fiber are different registers.

## 4. Exact replay

Scan only n<=2N, with b computed by isqrt and no floating rounding. All 10,000 norm levels, 4,304 seeds, 2,620 primitive seeds, and all 2,445 unordered pairs in primitive fibers were checked against ideal multiplicities and cut formulas. The physical first-coordinate count was checked through 1,000,000: 381,966 seeds of which 232,208 primitive, empirical proportion 0.60792845 versus 6/pi².

```python
from math import isqrt,gcd
from collections import Counter
from itertools import combinations
N=10000
def B(n):return (isqrt(5*(n+1)**2)-(n+1))//2
def norm(n,b):return n*n-n*b-b*b
A=Counter();P=Counter();first={}
for n in range(1,2*N+1):
    b=B(n);q=norm(n,b)
    if q>=0 or -q>N or B(b)==n-b:continue
    m=-q;A[m]+=1;P[m]+=gcd(n,b)==1
    first.setdefault(m,[]).append((n,b))
sp=[0]*(N+1)
for p in range(2,N+1):
    if not sp[p]:
        for j in range(p,N+1,p):
            if not sp[j]:sp[j]=p
for m in range(1,N+1):
    n=m;a=b=1
    while n>1:
        p=sp[n];e=0
        while n%p==0:n//=p;e+=1
        if p==5:b*=int(e<=1)
        elif p%5 in (1,4):a*=e+1;b*=2
        else:a*=int(e%2==0);b=0
    assert (A[m],P[m])==(a,b)
assert sum(A.values())==4304 and sum(P.values())==2620
pc=0
for m,rs in first.items():
    prim=[(n,b) for n,b in rs if gcd(n,b)==1];ram=5 if m%5==0 else 1
    for n,b in prim:assert gcd(b,m)==1
    for (n,b),(v,w) in combinations(prim,2):
        a=gcd(m,n*w-v*b);c=gcd(m,n*w+v*b-b*w)
        assert a*c==ram*m and gcd(a,c)==ram and a<m
        pc+=1
assert pc==2445
for X in [1000,10000,100000,1000000]:
    seed=prim=0;gcs=Counter()
    for n in range(1,X+1):
        b=B(n)
        if B(n+1)==b:
            seed+=1;g=gcd(n,b);prim+=g==1;gcs[g]+=1
    assert seed==X+1-B(X+1)
    print(X,seed,prim,[gcs[g] for g in range(1,6)])
```

## 5. Cross-archive mechanisms

* [Curried golden seed Euler factors](https://github.com/eliottcassidy2000/math/commit/86edc3eacaf1e0570570c5bb07a21f5bfc3d0251) distinguish multiplication then normalization from ordinary addition. Here the physical no-carry event gives an independent density in n, not the ideal Euler phase distribution.
* [Marked golden gluing as primitive quadratic ideals](https://github.com/eliottcassidy2000/math/commit/408a541f989932adf0f9c56087e5571ad7c7d55a) gives the norm-ordered summatory count and exact zeta quotient; the present count is in physical first-coordinate order and shows the conditional phase law even with named residue constraints.
* [Variable-time Collatz convergent rotation](https://github.com/eliottcassidy2000/math/commit/c3c48d8f3d6e9f40c01d5f2f267151c50a5ee84a) supplies the same grid-block counting method. Here a genuinely deterministic first-entry condition reduces to no carry without an orbit-dependent drift.
* Peer's [Gaussian Fermat factor-cut metric](https://github.com/eliottcassidy2000/each-problem/commit/deb623434a8807df656175ac3de545455aea283f) has opposite roots of −1 and no ramified prime in the odd norm. The golden root equation x²−x−1 replaces negation by x->1−x and adds the common 5 in both gcd reads. This is an arithmetic parallel, not a proof of Fermat finiteness.

A next step is to exploit the exact conditional phase for primitive rows in a marked norm-boundary test, without treating prime norm levels as an independent thinning. The present formulas do not prove Collatz, RH or Chan–Pak.
