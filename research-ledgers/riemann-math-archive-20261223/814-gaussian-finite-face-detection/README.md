# Transfer 814 / 5047 — finite Gaussian nullcone detection from Laurent root products

Source: [kind-pasteur S128c118, THM-1540](https://github.com/eliottcassidy2000/math/commit/a089406f879b6a5bb239bc4b9e42e41fdafd6bb4). The archived nullcone conjecture and positive-charge cutoff are the correct targets, but the factorial dominance proof is not adequate: for g(s)=s+1 with s exponential, E[g(s)^m]/m! = sum_{j=0}^m 1/j! → e, not 1. In the homogeneous-top argument multinomial multiplicities cannot be ignored. Fortunately [Michael Wilson, Theorem 1 and Lemma 7](https://arxiv.org/html/2607.23887v1) subsequently report an actual proof of the one-sided nullcone via lower Newton faces and prime isolation. We build an explicit finite, height-dependent detection bound on that arithmetic method, and an independent finite Laurent lemma. No priority claim on the qualitative GMC(2) theorem.

## 1. Effective Laurent constant-term lemma

Let L(z)=z^(-a)A(z) with a,b≥1, A polynomial of degree d=a+b and A(0)A_d≠0. Then some CT L^n is nonzero for

**1≤ n ≤ 2 binom(a+b,a)−1.**

Proof. Put F(t,z)=z^a−t A(z). For sufficiently small nonzero complex t, exactly a roots are near zero (Rouché on a fixed sufficiently small circle), and the remaining b escape that circle. Let U(t) be the product of the a small roots. Their unordered set is single-valued; the product is holomorphic on a small punctured disk and extends at zero. Rescaling z by t^(1/a) shows U(t)=c t+o(t), where c=(-1)^(a+1)A(0)≠0. Its power series therefore starts with c t.

On the same fixed circle, for small t the analytic sum G(t)=sum_{n≥0} CT(L^n)t^n is the integral of z^(a−1)/F(t,z), divided by 2πi. At a simple small root z_i, implicit differentiation gives t z_i'/z_i = z_i^(a−1)/F_z(t,z_i), exactly its residue. The roots are simple for sufficiently small nonzero t because each scaled small root tends to a distinct root of z^a=A(0). Hence G(t)=t U'(t)/U(t). This means the first nonzero positive index n of G has ord_0(U−ct)=n+1.

We can bound that order directly. The monic companion matrix C(t) of F, obtained by dividing by −t A_d, has a constant shift block and just one column with entries of the form constant + constant/t. Its a-th exterior compound E(t) has size K=binom(d,a); every minor contains at most one such column. Consequently t E(t) has polynomial entries of degree ≤1. Its eigenvalues over an algebraic closure are t times products of a roots of F, so the polynomial

    H(t,X) = det(t X I_K − t E(t))

satisfies H(t,U(t))=0. It has polynomial entries in t,X and degree ≤2K after substituting X=ct. Moreover det(c t² I−t E(t)) has leading term c^K t^(2K), since t E(t) is affine. This is nonzero without any appeal to the qualitative constant-term theorem. The difference H(t,ct)−H(t,U(t)) is divisible by ct−U(t) in convergent power series, so ord_0(U−ct)≤2K. This also rules out U≡ct. Thus n≤2K−1.

If L has exponents on one nonstrict side and a nonzero constant coefficient, already CT L≠0. These two cases cover every Laurent polynomial whose exponent hull contains zero. The compound-size bound is not claimed sharp: the exact replay of 2,028 signed Laurent polynomials with widths 1≤a,b≤3 gives maxima (rows a, columns b) [[2,3,4],[3,4,5],[4,5,4]].

## 2. Finite prime receipt for a named lower face

Let P(Z,W)=sum c_(a,b) Z^a W^b, with integer coefficients, total degree D≥1 and max |c|≤M (M≥1). Gaussian evaluation is E[Z^aW^b]=1[a=b] a!. As in Wilson, take a lower exposed face F with primitive integral normal (u,v), u+v>0, minimum λ, containing a weight-zero point or weights of both signs. Such a supporting face exists whenever P is not one-sided in strict charge: if mixed signs, take the first diagonal intersection with the lower boundary in the positive (1,1) direction, using Wilson's mixed-edge lemma; if only nonnegative charges but some zero, minimize (a+b)+L(a−b) with large positive integer L, and reflect in the nonpositive case. The diagonal intersection λ/(u+v) lies in [0,D].

Define R(z)=sum_(a,b in F)c_(a,b) z^(a−b), with no collisions because u+v>0. B is the reduced denominator of λ/(u+v). For each q positive divisible by B, set J=qλ/(u+v), integer. For prime p>J, p not dividing u+v, the following is an exact residue, not only a vanishing implication:

    E[P^(qp)] / p^J ≡ (−1)^J J! · (CT R^q)^p (mod p).

To verify, every balanced multinomial term has equal exponents N≥pJ. If every selected monomial is on F, N=pJ and their sum is (pJ)! CT(R^(qp)). Among other balanced terms, any multiplicity not divisible by p forces a units-digit carry in the multinomial and adds at least one p-adic digit. When all multiplicities are divisible by p, the positive departure from F is a multiple of u+v after division by p, since p is coprime to u+v. Thus N≥p(J+1). These terms all disappear modulo p^(J+1). Since p>J, the block factorial gives (pJ)!/p^J ≡ (−1)^J J! modulo p, and Frobenius gives CT(R^(qp)) ≡ (CT R^q)^p. This is a finite specialization of Wilson's argument.

Apply §1 to L=R^B. If the face is mixed, choose q=B n for n≤2 binom(a'+b',a')−1 with CT L^n≠0; a',b' are negative and positive widths of R^B. If only one nonstrict sign with a zero term, use q=B. Pick p exceeding max(J, u+v, |CT R^q|,2). Then the displayed receipt is nonzero, so E[P^(qp)]≠0. This also gives a concrete stopping rule without having to exclude an infinite list of primes.

## 3. Uniform explicit height-bound and a much smaller two-point face rule

Here is a coarse degree/height-only bound, for rational P scaled to integral coefficients. On a mixed edge we may take u+v≤2D (primitive normal from two support points). On the zero-weight-only exposed vertex, use u+v≤2. Therefore B≤2D, a',b'≤BD≤2D². Put

    Q_D = 2D [2 binom(4D²,2D²)−1]
    H_D = binom(D+2,2) M
    L_D = max(D Q_D, H_D^Q_D, 2D, 2).
    
Each face produces q≤Q_D. Since |CT R^q|≤H_D^q and J≤D q, Bertrand's postulate supplies a prime strictly between L_D and 2L_D. Consequently **if a nonzero integer-coefficient P of degree D and height M has zero first 2Q_D L_D moments, its support must be strictly one-sided**. The converse follows simply by addition of charge. The bound is huge but effective, uniform on a declared coefficient box, and follows without searching coefficient vectors. This is not a height-independent bound for all complex coefficients.

For the important case of an exposed face consisting of exactly two nonzero monomials of charges −r,+s, r,s>0, no compound is needed. Put g=gcd(r,s), q=(r+s)/g; the unique balancing multiplicities are s/g and r/g. J is integer, because the balanced exponent sum is integral. CT R^q is binom(q,s/g) times the corresponding coefficient powers. Every prime p>max(q,J,u+v,M) gives a nonzero residue. Since q≤2D and J≤2D², **any prime in (max(2D²,M,2),2 max(2D²,M,2)) gives a witness moment ≤4D max(2D²,M,2)**. This includes the entire two-point face family, with arbitrary other off-face monomials. A single exposed zero-charge monomial is even simpler (q=1). The next task is replacing the coarse compound bound by the observed linear delay in wider Laurent windows, or exploiting sparse faces to avoid the exponential height bound.

## Cross-repository lenses and peer connection

- [Run observer determinantal compound](https://github.com/eliottcassidy2000/math/commit/e02f4f5b137eda4c1cd7b15d995d8fcbcf5a6965): exterior products encode named multi-port information; here the single-column denominator gives an explicit finite contact order.
- [Marked Gram Smith polygon](https://github.com/eliottcassidy2000/abstract-structures/commit/92a6a093bcc36ba5335fa2249dfd36941395f580): face valuations must be retained rather than summed without control.
- [Laurent read physical certificate](https://github.com/eliottcassidy2000/translations/commit/877c662dfbe073d9d397db169cd808452e71cff6): convergence and coefficient lattice distinguish formal algebra from an actual analytic read. Here the fixed contour is genuinely convergent, unlike the cubic exponential integral in Transfer 813.
- [152 trigram wheel phases and runner isolation gap](https://github.com/eliottcassidy2000/numerology/commit/30c8611fcce81446d2b8255ed0bbc9933c9ef582): a prime isolation count is meaningful only for named residues, not because its integer reappears elsewhere.
- [Gauss five mandatory physical phase reads](https://github.com/eliottcassidy2000/each-problem/commit/acc795f36a08fd4b0912994b4b2e7de6b39178ac): both reduce a large search to a finite witness family. Here the compound and prime face give a symbolic but nonoptimal bound, whereas that work computes an optimal finite bank.

## Exact replay: 2,028 Laurent polynomials and 138 prime-face receipts


```python
from itertools import product,combinations
from math import factorial,comb,gcd
import random
def mul(P,Q,p=None):
    R={}
    for a,x in P.items():
        for b,y in Q.items():
            c=(a+b) if isinstance(a,int) else (a[0]+b[0],a[1]+b[1])
            R[c]=R.get(c,0)+x*y
    return {k:(v if p is None else v%p) for k,v in R.items() if (v if p is None else v%p)}
N=0; maxdelay={}
for a in range(1,4):
 for b in range(1,4):
    M=2*comb(a+b,a)-1
    mx=0
    for co in product((-1,0,1),repeat=a+b+1):
        if co[0]==0 or co[-1]==0:continue
        R={j-a:c for j,c in enumerate(co) if c};S={0:1}
        for n in range(1,M+1):
            S=mul(S,R)
            if S.get(0,0):break
        else:raise AssertionError(R)
        mx=max(mx,n);N+=1
    maxdelay[a,b]=mx
print('Laurent tests',N,'max delays',maxdelay)
rng=random.Random(814)
checks=0
for trial in range(25):
    D=rng.choice((2,3,4))
    points=[(a,b) for a in range(D+1) for b in range(D+1-a)]
    S=set(rng.sample(points,rng.randint(3,min(6,len(points)))))
    P={s:rng.choice((-2,-1,1,2)) for s in S}
    faces=[]
    for i,j in combinations(S,2):
        c,d=j[1]-i[1],i[0]-j[0]
        if c+d<0:c,d=-c,-d
        if c+d==0:continue
        g=gcd(c,d);c//=g;d//=g
        lam=min(c*a+d*b for a,b in S)
        F=[(a,b) for a,b in S if c*a+d*b==lam]
        if min(a-b for a,b in F)<=0<=max(a-b for a,b in F):
            faces.append((c,d,lam,F))
    if not faces:continue
    c,d,lam,F=faces[0]
    B=(c+d)//gcd(lam,c+d)
    R={a-b:P[a,b] for a,b in F}
    for q in (B,2*B):
        R0=q*lam//(c+d)
        if R0>8 or q>6:continue
        A={0:1}
        for _ in range(q):A=mul(A,R)
        C=A.get(0,0)
        for p in (5,7,11):
            if p<=R0 or (c+d)%p==0:continue
            mod=p**(R0+1);U={(0,0):1}
            for _ in range(q*p):U=mul(U,P,mod)
            val=sum(v*(factorial(a)%mod) for (a,b),v in U.items() if a==b)%mod
            assert val%p**R0==0
            assert val//p**R0==((-1)**R0*factorial(R0)*pow(C,p,p))%p
            checks+=1
print('Prime-face residue checks',checks)
```
