# Transfer 816 / 5047 — a sharp four-moment gate beyond the constant Hermite layer

**Source:** [kind-pasteur S128c120, THM-1585/1605](https://github.com/eliottcassidy2000/math/commit/4c35409c941fdc691f197da9a52c7cec9c2ef83a). The constant Hermite closure works, but “ac=0 iff nullcone” must include b=0: if one charge is absent but b≠0, the first pure moment is b. The archived Gamma-domination failure is real. We extend both directions: an exact all-order generating function in the adjacent nonconstant layer and a proof of the top-mass asymptotic. The general two-variable support theorem is independently reported by [Wilson](https://arxiv.org/abs/2607.23887); we are not claiming a new general GMC proof.

## 1. Exact nonconstant layer

Let Z be a standard circular complex Gaussian, r=Z Zbar. Consider
P=B(r)+Z A(r)+Zbar C(r), with B(r)=d+b r and A(r)C(r)=a+c r. Here d,b,a,c are arbitrary complex scalars. One side can be constant and the other affine, which includes cubic P; if either side is zero the product is zero and the other side may have arbitrary degree.

The angular selection forces equal positive and negative charges. With U=1−bt and Catalan function Cat(x)=(1−sqrt(1−4x))/(2x), Cat(0)=1, the formal EGF is

    F(t)= sum_{m>=0} E[P^m] t^m/m!
        = exp(d t + (a t²/U) Cat(c t²/U²)) / sqrt(U²−4 c t²).

This is a formal moment identity, not an unjustified claim of absolute integrability of the exponential of a cubic.

Proof. At fixed r the angular constant term of exp(tP) is exp(tB) sum_{k>=0} t^(2k) [r(a+c r)]^k/(k!)². Radial expectation uses E[r^j]=j!, or equivalently formal E[r^j exp(bt r)]=j!/U^(j+1). Separate k=l+j, where j counts the c r terms, obtaining

    F(t)= exp(d t)/U *
          sum_{l>=0} (a t²/U)^l/l! *
          sum_{j>=0} binom(l+2j,j) (c t²/U²)^j.

The inner sum equals Cat(z)^l/sqrt(1−4z). For completeness: its coefficients are constant terms of (1+y)^l times powers of (1+y)^2/y. Sum the geometric series and take the residue at the small root y=z(1+y)^2; the derivative denominator is 1−2z(1+y)=sqrt(1−4z), while 1+y=Cat(z). Equivalently the same identity is Lagrange inversion. Summing l yields the stated formula. This proof treats all marks formally and fixes the constant branches at one.

At b=c=0 the formula reduces to exp(dt+a t²), precisely the constant Hermite sequence from THM-1605. At c=0 and b≠0 it is exp(dt+a t²/U)/U. If c≠0 one can also write its exponent as d t + a(U−sqrt(U²−4ct²))/(2c).

## 2. Four moments are necessary and sufficient on this entire layer

Expand log F=ell_1 t + ell_2 t²+ell_3 t³+ell_4 t⁴+...:
    
    ell_1=d+b
    ell_2=b²/2+2c+a
    ell_3=b³/3+4bc+ab
    ell_4=b⁴/4+6b²c+4c²+a(b²+c).

Raw moments through m vanish iff the first m log coefficients vanish, since F(0)=1. If the first two vanish, d=−b and a=−b²/2−2c. The third then reduces to b(2c−b²/6). If b=0, the fourth is 2c², forcing c=0 and then a=d=0. If b≠0, c=b²/12 and a=−2b²/3; the fourth is b⁴/18≠0. Thus over the complex numbers

    E[P^m]=0 for 1≤m≤4  iff  d=b=a=c=0.

When these coefficients vanish, B=0 and AC=0 in the polynomial ring. One whole charge side is zero, so every positive pure moment vanishes. Moreover for any multiplier Q, m>deg Q kills its mixed moments by charge addition. This is exactly the one-sided support theorem for the layer. The proof does not rely on the archived Gamma dominance or on the outside general support theorem.

**Sharpness:** P=(r−1)+Z+Zbar(−2/3+r/12). Its first three moments are zero, fourth equals 4/3; normalized fourth is 1/18, fifth 13/90. More generally the branch b≠0, c=b²/12, a=−2b²/3, d=−b exactly exhausts the nonzero-b three-zero parameter choices. The b=0 branch has d=0,a=−2c and fourth normalized moment 2c². In particular three tests cannot suffice even in this sparse family.

The same expression gives all marked moments when A=A0 constant and C=C0+C1r: introduce u Z+v Zbar+w r in the EGF; replace U by 1−bt−w, a t² by (t A0+u)(t C0+v), and c t² by (t A0+u)t C1. This is an exact formal multi-mark partition function, not a finite principal-pole claim for a general multiplier.

## 3. What really happens to the top term

For the constant layer d≠0, a=w>0, and real d, b=c=0, the positive even moment m=2k has top radial term (2k)! w^k/k!. The ratio of the entire moment to that top term is exactly

    R_k = sum_{j=0}^k (k)_j (d²/w)^j/(2j)!,

where (k)_j denotes the falling factorial. The first non-top/top ratio is k d²/(2w), exactly the archive's 45 at k=10,d=3,w=1. Furthermore, for fixed d≠0,w>0 the top share satisfies

    1/R_k ~ 2 exp(d²/(8w)) exp(−|d| sqrt(k/w)).

To see this, write λ=|d|sqrt(k/w). Then R_k/cosh λ is the expectation of (k)_j/k^j for j=N/2 with N Poisson(λ) conditioned even, setting the term zero if j>k. The probability of even parity tends to 1/2 and N/λ→1 in probability, so j/√k→|d|/(2√w). For j=O(√k), expand log of the falling product: it is −j(j−1)/(2k)+O(j³/k²), tending in probability to −d²/(8w). The product lies in [0,1], hence convergence of its expectation follows by boundedness. Since cosh λ~exp(λ)/2, the share asymptotic follows.

In this actual three-charge stratum the log receipt ψ_m from source equals the angular pure moment divided by m (their Lagrange coefficient is literally the angular constant term of P^m). Thus the counter to top dominance is not rescued simply by switching to the raw even moments *on this stratum*. We do not assert the same relation for a higher-span product-of-roots log convention. Nonvanishing remains elementary even while the relative top term vanishes at stretched-exponential scale.

## Cross-archive and peer lenses

- [Catalan cactus transfer](https://github.com/eliottcassidy2000/abstract-structures/commit/e092a9565a294f1110d09787c1841418ddffe13f): a cycle closure and its root phase are independent registers. Here the angular equal-charge rule supplies the closure and Catalan root choice fixes the formal branch.
- [Exact Hermite interpolation denominator](https://github.com/eliottcassidy2000/translations/commit/4056c4238138c9f61a066bb75a45f37c37cf2871): finite jets expose the correct algebraic register rather than a dominance assumption. Here the fourth log coefficient is that binding jet. The two uses of Hermite are mathematically distinct.
- [Catalan 42 as a tournament deck coefficient](https://github.com/eliottcassidy2000/numerology/commit/1873576db0dd3a741615c30a4aedfd29cc473f42): the shared Catalan sequence is exact, but the carrier differs; in our formula it comes from return-to-zero angular pairs.
- [Klein's earlier Bessel/Laplace layer](https://github.com/eliottcassidy2000/math/commit/a830a326ba3ff2c7d606cbca41e9afe54e21ff42): the exponential radial law is the bridge rather than a generic radial distribution.
- [Peer's sharp Fourier noise query lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798444794060979): a finite observation budget can be exact only when one builds a live adversarial witness. The sparse cubic with three zero moments supplies that witness here; it does not claim robustness to noisy moment reads.

Next: if B remains affine but AC becomes quadratic (a cubic radial product), does the same finite layer have a six-moment gate? The simple square-root/Catalan sum no longer applies directly.

## Exact replay: 6,875 independent moment comparisons, sharp witness, and scaled asymptotic checks


```python
from fractions import Fraction as Q
from itertools import product
from math import factorial,comb,sqrt,log,exp
from collections import defaultdict
def mul(P,R):
    out=defaultdict(int)
    for (i,j),a in P.items():
        for (k,l),b in R.items():out[i+k,j+l]+=a*b
    return {k:v for k,v in out.items() if v}
def direct(d,b,a,c,N):
    P={(0,0):d,(1,1):b,(1,0):1,(0,1):a,(1,2):c}
    R={(0,0):1};result=[]
    for m in range(N+1):
        result.append(Q(sum(v*factorial(i) for (i,j),v in R.items() if i==j),factorial(m)))
        R=mul(R,P)
    return result
def series(d,b,a,c,N):
    # 1/sqrt(Delta) exp(d*t + X/U * Catalan(Y/U^2))
    # D=(1-bt)^2-4ct^2; inverse sqrt via coefficients of (1+v)^(-1/2).
    def pmul(F,G):
        return [sum(F[i]*G[k-i] for i in range(k+1)) for k in range(N+1)]
    one=[Q(1)]+[Q(0)]*N
    delta=[Q(0),Q(-2*b),Q(b*b-4*c)]+[Q(0)]*(N-2)
    G=one[:];power=one[:];cl=Q(1)
    for j in range(1,N+1):
        power=pmul(power,delta);cl*=Q(-(2*j-1),2*j)
        G=[x+cl*y for x,y in zip(G,power)]
    E=[Q(0)]*(N+1);E[1]=d
    for j in range((N-2)//2+1):
        cat=Q(comb(2*j,j),j+1)
        for k in range(N-2-2*j+1):
            E[2+2*j+k]+=a*c**j*cat*comb(2*j+k,k)*b**k
    F=one[:]
    for n in range(1,N+1):F[n]=sum(k*E[k]*F[n-k] for k in range(1,n+1))/n
    return pmul(G,F)
N=10;checks=0;nulls=0
for d,b,a,c in product(range(-2,3),repeat=4):
    v=direct(d,b,a,c,N);u=series(d,b,a,c,N);assert v==u,(d,b,a,c)
    if not any(v[1:5]):
        assert (d,b,a,c)==(0,0,0,0);nulls+=1
    checks+=N+1
print(checks,'exact moments; integer four-moment nulls',nulls)
sharp=direct(-1,1,Q(-2,3),Q(1,12),10)
assert sharp[1:5]==[0,0,0,Q(1,18)]
print('sharp witness normalized moments',sharp[:6])
def scaled_share(k,b,w):
    # R = sum_j (k)_j (b^2/w)^j /(2j)!; normalize by exp(lambda).
    logs=[0.0]
    for j in range(1,k+1):
        logs.append(logs[-1]+log(k-j+1)+log(b*b/w)-log(2*j)-log(2*j-1))
    A=max(logs);logR=A+log(sum(exp(s-A) for s in logs))
    return exp(-logR+abs(b)*sqrt(k/w))
for b,w in [(1,1),(3,1),(2,3)]:
    print((b,w),[round(scaled_share(k,b,w),8) for k in (100,1000,10000)],
          'limit',2*exp(b*b/(8*w)))
```
