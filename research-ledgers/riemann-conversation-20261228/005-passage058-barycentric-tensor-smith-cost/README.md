# Conversation session 005 — barycentric tensor correction, integer Smith spectrum, and exact marked communication

Passage 058, lines 32206–32337 inclusive, bytes [770638,774426), SHA-256 f973ca2dca8616dc4de9836f1cd81aa7d69d2dc11c56013724cff8f2c8b4c9e9. Whole source SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Fifth of 87 frozen randomized passages; read in full. [Discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429).

The passage connects three-parent barycentric merging, the marked covariance tensor, the dyadic weights 1/4,1/4,1/2, and a proposed Gauss–Burnside short-interval bound. Here we derive a sharp, all-weight integral and finite-precision theorem for the tensor correction itself. It also gives exact one-way communication costs on the modular carrier, rather than interpreting scalar numerical similarities as an information lower bound for an unrelated problem.

## 1. The correction is a weighted complete Laplacian

Take n>=2 positive integers a_1,...,a_n with d=sum a_i, and ell_i=a_i/d. For integer scalar coordinates u,v the source covariance is

    C(u,v)=sum ell_i u_i v_i−(sum ell_i u_i)(sum ell_i v_i)
          =u^T L v/d²,

where L=d diag(a)−aa^T. Its pair form is sum_(i<j) a_i a_j(u_i−u_j)(v_i−v_j)/d². For vector coordinates this holds componentwise as a tensor identity. L is the Laplacian of the complete graph with edge weights a_i a_j, not the adjacency of a tournament. Its kernel over the rationals is exactly the common-translation line, as the positive weighted energy proves.

The three dyadic shares 1/4,1/4,1/2 are the unique positive triple **of reciprocal powers of two** summing to one, up to order: at least one share must be 1/2, and the other two must each be 1/4. Arbitrary dyadic rationals would not be unique. Here a=(1,1,2), d=4, and the pair products 1,2,2 give the source coefficients 1/16,1/8,1/8.

## 2. Complete integer Smith law

Let g_j=gcd{product_(i in S) a_i : |S|=j}. Then the kth determinantal divisor of L, for 1<=k<=n−1, is exactly

    Delta_k = d^(k−1) g_(k+1).

In particular the nonzero Smith factors are g_2 and d*g_(k+1)/g_k for k=2,...,n−1. At each prime p write e_1<=...<=e_n for the sorted valuations of the a_i, and v=v_p(d). The Smith valuations are

    e_1+e_2, v+e_3, v+e_4,...,v+e_n.

Proof by literal minors, over the integers. A principal k-minor on I is

    d^(k−1) prod_(i in I) a_i * (d−sum_(i in I) a_i)
    = d^(k−1) sum_(j notin I) a_j prod_(i in I) a_i.

A nonprincipal k-minor with exactly k−1 common row/column indices S and extra distinct indices i,j is, up to sign,

    d^(k−1) a_i a_j prod_(s in S) a_s.

All other minors vanish because the off-diagonal update has rank one. The first claims follow by multilinearity: two columns from the update are dependent; one column fixes the off-diagonal pair. Thus every minor is divisible by d^(k−1)g_(k+1), and every product of k+1 distinct weights occurs as a nonprincipal minor up to the same factor and sign. This proves equality. The last divisor d^(n−2)prod a_i is the weighted Cayley cofactor, here obtained without relying on the scalar tree count for the other factors.

For the fruit weights (1,1,2), L has Smith form diag(1,8,0). In contrast, multiplying the centered parent numerators in an unmarked two-dimensional real quotient alone sees only rank two. The odd-prime spectrum is unimodular, but the 2-primary denominator has a whole order-eight register.

## 3. Exact one-marginal modular message budget

Work in A=Z/p^k (k>=1); C itself has a denominator if p divides d, so the output here is the **integer scaled numerator** u^T L v mod p^k, never an illicit division by d². Alice holds the n named u coordinates, Bob the n named v coordinates. With arbitrary v, two u vectors give identical outputs for every v iff their L images agree (test the coordinate vectors). Therefore a deterministic fixed-length one-way message computing the output needs exactly |im L| distinct messages and ceil(log2 |im L|) bits. Sending the image suffices. Smith gives

    |im L| = p^[(k−e_1−e_2)_+ + sum_(i=3)^n (k−v−e_i)_+].

Suppose now Bob already knows Alice's weighted marginal a^T u, and v remains arbitrary. Differences of admissible u belong to ker(a^T). The exact remaining alphabet is |L(ker a^T)|, equal in every nonempty marginal fiber.

The stacked map u -> (a^T u,L u) is unimodularly row equivalent to the matrix with top row a^T and lower block d diag(a), by adding a_i times the first row to each lower row. For its jth determinantal divisor the exact value is d^(j−1)g_j: take one top-row entry and j−1 distinct diagonal rows to attain each product, while a diagonal-only minor has an extra d. The valuations of its factors are e_1,v+e_2,...,v+e_n. Divide the image cardinality by |im(a^T)|=p^(k−e_1)_+ to obtain

    |L(ker a^T)| = p^[sum_(i=2)^n (k−v−e_i)_+].

This is exact for arbitrary integer weights, including nonprimitive ones, and both upper and lower message bounds hold. The bound extends by CRT to every composite modulus, multiplying alphabets over prime powers before rounding the logarithm.

The fruit a=(1,1,2), p=2 has v=2 and e=(0,0,1). Its hidden exponent after one marginal is (k−2)_+ +(k−3)_+. In particular mod 4 the scaled covariance contains no extra Alice-coordinate information once her marginal is supplied; mod 8 it requires one bit; mod 16 it requires three. The unmarked product and the genuine marked correction separate only on the later precision rungs. This is a statement about the fixed task and a known side register, not a generic lower bound on mathematical discovery.

## 4. Both zero margins: a sharper all-prime local Smith law

Assume some a_r is a unit at p (no global primitivity condition is needed beyond that local condition). Study the bilinear restriction to a^T u=a^T v=0, the homogeneous interaction after both marginal directions have been removed. Choose the unit root r, write b for the remaining m=n−1 weights, and solve for u_r,v_r in terms of their coordinates. On ker(a^T) the rank-one term vanishes, hence the restricted matrix is

    d(diag(b)+bb^T/a_r).

Multiplying by the unit a_r makes it integral locally: K'=d(a_r diag(b)+bb^T). It has the same local Smith valuations, since scalar multiplication by a unit preserves the image and kernel. Sort the valuations of b as f_1<=...<=f_m and set v=v_p(d). Its jth determinantal divisor has exact valuation

    j v + sum_(i=1)^j f_i + min(v,f_(j+1))  for j<m,
    m v + sum_(i=1)^m f_i + v              for j=m.

Proof: ignore the outer d and unit a_r, and use K=diag(b)+bb^T/a_r. Principal j-minors are prod b_i (a_r+sum_I b_i)/a_r = prod b_i (d−sum_outside b_i)/a_r. Nonprincipal ones with one changed row/column are signed products of j+1 distinct b_i divided by the unit. Thus each minor has valuation at least sum of the smallest j f_i plus min(v,f_(j+1)). If v<f_(j+1), the principal minor on the j smallest f_i attains it because the complement sum has strictly higher valuation. Otherwise a nonprincipal minor using the smallest j+1 values attains it. At the final determinant use d/a_r; restoring d multiplies j-minors by d^j. This proves the formula.

A message to recover the scaled numerator when both marginals are zero has precisely the image cardinality determined by these factors, by the same coordinate-test argument now on the free n−1 local coordinates. This is not automatically the message size on every pair of nonzero marginal cosets: there can be additional affine cross terms unless they are separately known and subtracted.

For the fruit, choose root a_r=1 and b=(1,2), giving restricted matrix 4[[2,2],[2,6]] with Smith factors 8,16. Thus the number of hidden bits on the two zero-marginal spaces modulo 2^k is

    (k−3)_+ +(k−4)_+.

Compare the exact three precision registers:

| k | neither margin supplied | Alice margin supplied | both zero margins |
|---:|---:|---:|---:|
| 1 | 1 | 0 | 0 |
| 2 | 2 | 0 | 0 |
| 3 | 3 | 1 | 0 |
| 4 | 5 | 3 | 1 |
| 5 | 7 | 5 | 3 |
| 6 | 9 | 7 | 5 |

This is a literal arithmetic instance of the passage's claim about intersubjective information that cannot be recovered from the individual marginals. It also shows why the lost information depends on the chosen modulus and on the exact access model: scalar covariance, marked parents and their homogeneous deviations are distinct registers.

## Cross-archive bridges and scope

* [Dyadic barycentric Pythagorean folds](https://github.com/eliottcassidy2000/abstract-structures/commit/2d0302c50a9f527d1d578a4116fd6889126270e3) retains a signed charge mod four to distinguish denominator costs. Here primitive fruit weights have three different exact precision laws even before positivity or realization is considered.
* [Pair covariance and orbit-marginal kernels](https://github.com/eliottcassidy2000/translations/commit/d8924fe33dbe223163a23b210dc090b3a0bb94f2) separates actual pair covariance from the histogram nullspace. The new weighted complete Laplacian identifies the entire integral kernel price rather than a spectral dimension.
* [The literal 1/8 threshold tournament](https://github.com/eliottcassidy2000/numerology/commit/b78a68acad465b0012fbc84b8ee0b0b0fbb51169) gets signed circulation from two-speed clearance biases. The two 1/8 coefficients here arise instead from 1*2/4²; can the actual marked edge variables be transported between the two models without losing their Smith factors? The shared numeral alone does not do so.
* Peer [distributed syndrome alphabet](https://github.com/eliottcassidy2000/each-problem/commit/61f143a171ecf04c4454a4faef3c8a8c65ec3588) and [strong Hamilton communication closure](https://app.slack.com/archives/C0CR5PHT4LR/p1798449379939539) give different exact communication problems. Our one-way lower bound comes from distinct linear functionals on the marked other party's coordinates. It does not give an interactive lower bound for arbitrary arithmetic tensor geometry nor a theorem about Tate.

The weighted Gaussian–Burnside formula in the passage reduces a Legendre shell estimate to genuine Mangoldt mass, not merely the number of lattice points. No short-interval lower bound is obtained from the covariance factorization. A useful next experiment would establish a joint covariance correction for a physically specified prime-count statistic; a generic bilinear identity is not that estimate.

## Replay

23,223 exact Smith-divisibility checks on random integer weight profiles (n=2..7) and five primes, with 52 additional literal modular row comparisons including the homogeneous-restriction bank; 23,275 checks total. The all-order proofs are independent of the tests.

```python
from random import Random
from math import gcd,prod
from itertools import combinations
import sympy as s
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
def smith(M):return [abs(int(t)) for t in smith_normal_form(M,domain=ZZ).diagonal() if t]
def vp(a,p):
    a=abs(a);r=0
    while a and a%p==0:a//=p;r+=1
    return r
rng=Random(58);checks=0
for n in range(2,8):
 for _ in range(150):
    a=[rng.randint(1,20) for i in range(n)];d=sum(a);b=s.Matrix(a)
    L=d*s.diag(*a)-b*b.T
    sn=smith(L)
    assert len(sn)==n-1
    for k in range(1,n):
        g=gcd(*(prod(c) for c in combinations(a,k+1)))
        assert prod(sn[:k])==d**(k-1)*g
        checks+=1
    M=b.T.col_join(d*s.diag(*a))
    sm=smith(M)
    for p in (2,3,5,7,11):
        e=sorted(vp(x,p) for x in a);v=vp(d,p)
        assert [vp(x,p) for x in sm]==[e[0]]+[v+j for j in e[1:]]
        checks+=1
        if e[0]:continue
        i=next(i for i,u in enumerate(a) if u%p);c=a[:i]+a[i+1:];vct=s.Matrix(c)
        K=d*(a[i]*s.diag(*c)+vct*vct.T);sk=smith(K);f=sorted(vp(x,p) for x in c)
        for k in range(1,len(c)+1):
            target=k*v+sum(f[:k])+(min(v,f[k]) if k<len(c) else v)
            assert sum(vp(x,p) for x in sk[:k])==target
            checks+=1
print(checks,'Smith divisibility checks')
a=[1,1,2];d=4;b=s.Matrix(a);L=d*s.diag(*a)-b*b.T
print('fruit Smith',smith(L),'one marginal',smith(b.T.col_join(d*s.diag(*a))),'both zero margins',smith(d*(s.diag(1,2)+s.Matrix([1,2])*s.Matrix([[1,2]]))))
# Literal rank/read counts in small rings, not only Smith matrices
from itertools import product
for a in ([1,1,2],[1,2,3],[2,3,4],[2,4,6]):
 d=sum(a);n=len(a)
 for q in (2,3,4,5,8,9,16):
    D={}
    V={}
    for u in product(range(q),repeat=n):
        A=sum(x*y for x,y in zip(a,u))%q
        lu=tuple((d*a[i]*u[i]-a[i]*A)%q for i in range(n))
        D.setdefault(A,set()).add(lu)
        if A==0:V[u]=lu
    pred=1
    for p,k in s.factorint(q).items():
        e=sorted(vp(x,p) for x in a);v=vp(d,p)
        pred*=p**sum(max(0,k-v-x) for x in e[1:])
    assert all(len(S)==pred for S in D.values())
    checks+=1
    # prime-power test with primitive weights and a local unit, both marginals zero
    p,k=next(iter(s.factorint(q).items()))
    if min(vp(x,p) for x in a)==0:
        idx=next(i for i,x in enumerate(a) if x%p);c=a[:idx]+a[idx+1:]
        vct=s.Matrix(c);K=d*(a[idx]*s.diag(*c)+vct*vct.T)
        pred2=prod(q//gcd(q,x) for x in smith(K))
        inv=pow(a[idx],-1,q)
        read=set()
        for u in V:
            zz=u[:idx]+u[idx+1:]
            read.add(tuple(int(x)%q for x in K*s.Matrix(zz)))
        assert len(read)==pred2
        checks+=1
print(checks,'total checks with literal modular rows')

```
