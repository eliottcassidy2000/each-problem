# Conversation session 001 — root gluing, integral phases, and prime-coordinate ties

## Receipt and scope

Passage 077, lines 42057–42227 inclusive, bytes [1010667,1015701), passage SHA-256 0a5d0edb5b123d87b3283d1cde8a8e4691170663bd173c7d2e5e5398e6d4fdb6. Full source SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. First of 87 partitions in the frozen randomized traversal. [Source discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429). The passage was read in full. This note records new mathematics rather than reproducing the conversation.

The passage juxtaposes prime-coordinate phase slopes, root-marked lattice gluing, and a broad relational framework. We can make two parts exact. The remaining conditional factorial cutoff and prime-generator assertions in the passage are not verified here.

## Theorem 1: integral phase chart for gluing marked roots

Take c finite sets of cardinalities n_i >= 2, each with a distinguished basepoint. Write d_i=n_i-1 and D=sum d_i. Use the differences e_x-e_root for all the nonroot vertices. In separate components their Gram matrix is G(0)=I_D+blockdiag(J_{d_i}), where J is all ones. Identifying the marked roots yields G(1)=I_D+J_D, the root lattice A_D. This is a gluing of underlying marked vertex sets, not a lattice isometry. Define B to be the D by c matrix of block indicators and H(t)=(1-t)I_c+tJ_c, so

    G(t)=I_D+B H(t) B^T.

For integer t this is an integral pencil, and for real 0<=t<=1 it interpolates positive definite Gram forms. The nonunit Smith factors of G(t) are precisely those of

    K(t)=I_c+H(t)diag(d_i)=diag(a_i)+t 1 d^T,
    a_i=1+(1-t)d_i.

Proof: eliminate the upper-left identity or the lower-right identity from the integral block array [[I_D,B],[-H B^T,I_c]] by unimodular row and column operations. The two reductions give I_D direct sum K and G direct sum I_c. Its determinant is therefore

    det G(t)=prod a_i + t sum_j d_j prod_(i != j) a_i.

This remains true even when an a_i is zero, by multilinearity. At t=0 it gives product n_i; at t=1 it gives D+1. Since log det is strictly concave on the real affine positive definite segment when c>=2, and its derivative at 0 is zero (G(0)^(-1) is block diagonal and G'(0) has only off-block terms), it strictly decreases on [0,1]. Intermediate integer t outside that segment need not describe positive definite lattices.

### Exact local Smith law

If det K != 0, let e_1 <= ... <= e_c be the sorted p-adic valuations of a_i (valuation of 0 = infinity), and v=v_p(t), with v=infinity at t=0. For the kth determinantal divisor Delta_k, 1<=k<c,

    v_p(Delta_k)=e_1+...+e_(k-1)+min(e_k,v).

The last divisor is |det K|. Thus the first c-1 cumulative ranks have a literal min-rule, and the last sees all cancellation. At most one a_i is zero if K is nonsingular, so the displayed sums are finite.

Proof. At t=0 the matrix is diagonal. Otherwise, a principal k-minor equals product of its a_i plus one rank-one term per chosen index. A nonprincipal k-minor is zero if more than one row index is absent from the column set, and otherwise it is, up to sign, t d_j times the product of a_i over the k-1 common indices. This follows by expanding in the rank-one part: more than one column from that part yields zero. Each term has valuation at least the displayed bound. If e_k<v, take the k smallest valuations for a principal minor; the plain diagonal term has strictly smaller valuation than every rank-one term. If e_k>=v and the largest valuation is positive, take the k-1 smallest valuations for common indices and choose an omitted j of largest valuation, plus another omitted index for the extra row. Then d_j is a p-unit because a_j=1+(1-t)d_j, and the nonprincipal minor attains the bound. If e_k>=v and all e_i=0, necessarily v=0: when some d_j is a unit, choose the common indices avoiding j; otherwise K=I mod p. In all cases a minor attains the lower bound.

In particular a p-adic rank-one coupling can replace one of the diagonal valuation thresholds at each proper cumulative rank. It cannot predict the terminal scalar cancellation from those thresholds alone.

For the concrete source example n_i=4,5,6, the determinant is 120-227t^2+120t^3. The reduced Smith factors are

| t | determinant | Smith factors |
|---:|---:|---|
| -1 | -227 | 1,1,227 |
| 0 | 120 | 1,2,60 |
| 1 | 13 | 1,1,13 |
| 2 | 172 | 1,2,86 |
| 3 | 1317 | 1,1,1317 |

There are D-c=9 additional unit factors in the full matrix. The marked gluing loses the original labels of the local discriminant groups, not just the magnitude 120.

## Theorem 2: finite prime support obstructs coincident slopes

Define theta(p,a)=log((a+1)/a)/log p for prime p and positive integer a. If theta(p,a)=theta(q,b)>0 for distinct primes, then both (a+1)/a and (b+1)/b cannot be supported entirely on the primes p,q.

Proof. A rational theta making p^theta rational must be integral by prime valuations in the equality (p^theta)^v=p^u. Since the ratio is at most 2, the only rational slope is theta(2,1)=1. Hence a tie between distinct primes has irrational theta. If both ratios have support p,q, write them p^u q^v and p^r q^s with integer exponents. Put lambda=log p/log q. Equality of the slopes requires u lambda+v=(r lambda+s)lambda. By unique factorization lambda is irrational, and Gelfond–Schneider makes it transcendental, since q^lambda=p. The quadratic polynomial must be identically zero, implying r=v=0 and u=s, a rational slope, contradiction.

In fact no positive slope belongs to three distinct primes. A tie must have irrational theta, so (1,theta) and the three prime logarithms are each rationally independent sets. Their six exponentials would all be rational, contradicting the six exponentials theorem. A two-prime tie with an additional prime in the combined support remains open here; the four exponentials conjecture would exclude it. See [Waldschmidt, Linear independence of logarithms, six-exponentials discussion and the superior highly composite application](https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/LIL.pdf#page=10). No unconditional uniqueness of every transition is asserted.

## Shared relational register and new tests

Use a named carrier (basis/vertices/prime coordinates), an incidence map, a coefficient ring, and a mark-preserving operation. Keep each operation's scalar, local invariant factors, and reconstruction map separate. The gluing theorem is a proved integral instance; the slope result is a proved rational-support restriction, not a derivation of the four exponentials conjecture.

* [Marked A2 contacts](https://github.com/eliottcassidy2000/math/commit/b4eb01da35b4086f67e0135c353db3ba59fba281): the physical marked root restricts the local monodromy to C2. Can its root-preserving overlap be described by a similarly small integral incidence pencil, with terminal cancellation tracked separately?
* [Square-sum root volume](https://github.com/eliottcassidy2000/translations/commit/4b0072acfc57bce018d70baf90affc538fcb78ef): primitive density involves root gcd and a parity sidecar, not merely vertex gcd. Can the local Smith ledger replace determinant-only density when imposing named side constraints?
* [120 norm corrections and Recaman circulation](https://github.com/eliottcassidy2000/numerology/commit/4a73e15268e7c1ec64753552d615bd26595b0cd2): 120 appears independently in q(q-1)/2 at q=16 and in a ternary edge bank. The numerical agreement with 4*5*6 is not an equivalence. Test actual incidence matrices and their local invariants before proposing a translation.
* Peer [signed orbit transfer](https://github.com/eliottcassidy2000/math/commit/9cda00e43b93622ee2f0126b409625b7f1ed7459) keeps integral projection/transfer and normalizer action rather than only a rational dimension. Our stable Smith reduction likewise retains all integral elementary divisors, but is not a chain map for that homology problem. Could a marked root quotient and a signed orbit quotient share a common integral elimination step?

This gives the first module of an evolving framework: prove a literal carrier-level map, identify its retained marked information, and test its lost information with local integral data. Neither the factorial triangular abc estimate nor the Chan–Pak assertion is certified in this session.

## Exact computational replay

714 nonsingular randomized cases (720 sampled, six singular); reduced matrices checked by exact Smith normal form, with full matrices also checked at D<=15. The proof above is general; these checks are an independent replay.

```python
from math import prod
from random import Random
from itertools import combinations
import sympy as s
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
def vp(a,p):
    if a==0:return float('inf')
    a=abs(a);n=0
    while a%p==0:n+=1;a//=p
    return n
def test(ds,t,full=False):
    c=len(ds);a=[1+(1-t)*d for d in ds]
    H=(1-t)*s.eye(c)+t*s.ones(c)
    K=s.eye(c)+H*s.diag(*ds)
    det=K.det()
    assert det==prod(a)+t*sum(ds[j]*prod(a[i] for i in range(c) if i!=j) for j in range(c))
    if not det:return False
    sn=[abs(int(v)) for v in smith_normal_form(K,domain=ZZ).diagonal()]
    for p in s.factorint(abs(det)):
        e=sorted(vp(x,p) for x in a);v=vp(t,p)
        for k in range(1,c):
            assert sum(vp(x,p) for x in sn[:k])==sum(e[:k-1])+min(e[k-1],v),(ds,t,p,k)
    if full:
        B=s.zeros(sum(ds),c);off=0
        for j,d in enumerate(ds):
            for i in range(d):B[off+i,j]=1
            off+=d
        G=s.eye(sum(ds))+B*H*B.T
        assert G.det()==det
        gs=[abs(int(v)) for v in smith_normal_form(G,domain=ZZ).diagonal()]
        assert sorted(v for v in gs if v!=1)==sorted(v for v in sn if v!=1)
    return True
rng=Random(77);n=0
for c in range(1,7):
    for _ in range(120):
        ds=[rng.randint(1,7) for i in range(c)];t=rng.randint(-4,5)
        n+=test(ds,t,full=sum(ds)<=15)
print(n,'nonsingular exact reduced Smith checks')
for t in (-1,0,1,2,3):
    ds=[3,4,5];K=s.eye(3)+((1-t)*s.eye(3)+t*s.ones(3))*s.diag(*ds)
    print('t=',t,'det=',K.det(),'Smith=',[abs(int(v)) for v in smith_normal_form(K,domain=ZZ).diagonal()])

```
