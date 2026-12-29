# Transfer 903 — two zero-free regions for factorial-moment resultants

Source [S155, THM-1815](https://github.com/eliottcassidy2000/math/commit/d4ab1fb522ce7855f031b0c8c4687b465842ddb6). The source verified the pair-with-radial-multiplicity resultant in five examples. Here is an elementary proof for two unbounded regions in the binomial-radial family, including arbitrarily large primitive rich count.

Let L(s^k)=k!, and define F_(A,u,d)(x)=L(s^A(x+s^d)^u) for A>=0, u,d>=1 integers. The two tower moments are in F_(A,u,d) and F_(2A,2u,d), up to nonzero multiplicative factors (including a coefficient power). For a pair of opposite charges p,-q with p,g positive, g=gcd(p,q), where the negative charge carries the two radial terms and positive charge one, u=p/g and A is the total common balanced radial exponent at the primitive return m=(p+q)/g. All other charges absent. Isolate the first and second return: the two moment polynomials above occur exactly. Pure monomial endpoint cases are nonzero already at the first return.

## 1. Large radial gap, every offset and every exponent

Put M_1=((A+ud)!/A!)^(1/u), M_2=((2A+2ud)!/(2A)!)^(1/(2u)). The roots of the first polynomial satisfy

|x| <= M_1/(2^(1/u)-1).

Proof. Divide by A! and take S gamma of shape A+1. By Hölder or log convexity of its moments, E S^(dk) <= M_1^k for all 0<=k<=u. After dividing by the leading x^u, the absolute sum of the nonconstant terms at |x|=r is <=(1+M_1/r)^u-1, strictly below 1 for r> the displayed radius. This proves the upper root bound for every complex x, without assumptions on its phase.

For the second polynomial, work on its reciprocal, dividing by its constant coefficient. Its coefficient of x^j has absolute size binom(2u,j) (2A+d(2u-j))!/(2A+2ud)!. These factorial ratios are log convex in j, so the ratio is <= M_2^(-j). Hence every root satisfies

|x| >= M_2(2^(1/(2u))-1).

Thus there is no common root if
(M_2/M_1)(2^(1/u)-1)(2^(1/(2u))-1)>1.

The offset dependence has an exact doubling law:
(M_2/M_1)^(2u)=prod_{s=A+1}^{A+ud} (4-2/s) >= binom(2ud,ud),
because each factor increases with s and at A=0 the product is (2ud)!/(ud!)^2.

Consequently a simple purely integer sufficient condition, uniform in A, is

2^(2u) binom(2ud,ud) > (9u^2)^(2u).

Indeed e^t-1>t and log 2>2/3 give the product of the two exponentials minus one >2/(9u^2). For each u the inequality holds for every sufficiently large d; with central binomial bounds d of size O(log(u+1)) suffices. For u=1,2,3,4,5,10,20,50,100,1000 the least d satisfying this conservative integer certificate is 4,5,6,7,8,10,11,14,16,23 respectively. These are sufficient cutoffs, not alleged sharp thresholds. The exact real-factor condition is stronger.

## 2. Unit radial gap, high offset

At d=1 write a=A+1 and S gamma(a,1); F/A! = E[(x+S)^u]. Set z=x+a. Every central moment E[(S-a)^k] is nonnegative (its exponential generating function has nonnegative coefficients):
E exp(t(S-a))=exp(a sum_{k>=2} t^k/k), |t|<1.

For |z|>=u sqrt(a), a>=16, the triangle inequality and binom(u,k)<=u^k/k! bound the magnitude of all nonleading terms in z by |z|^u times
E exp((S-a)/sqrt(a))-1 <= exp(1/[2(1-1/sqrt(a))])-1 <= exp(2/3)-1 < 1.
The second inequality uses sum_{k>=2}t^k/k <= t^2/[2(1-t)]. Therefore every root belongs to the disk |x+a|<u sqrt(a). The same argument applied to the doubled tower gives |x+2A+1|<2u sqrt(2A+1).

The centers differ by A. If A>=16u^2, then
u sqrt(A+1)+2u sqrt(2A+1)
<= u sqrt(A)(sqrt(17/16)+2 sqrt(33/16)) <4u sqrt(A)<=A.
Both a and the doubled shape are >=16. The disks are disjoint, establishing coprimality in this second family for arbitrary u. (The central-moment argument only needs d=1; it does not silently transfer to higher powers of S.)

In both theorems the binary forms of the first and second tower moments have no common projective root: neither leading nor constant coefficient vanishes. Thus their homogeneous resultant is nonzero, and the exact smallest ordinary Gaussian detection depth is 2m in the family satisfying either sufficient condition. Sharpness: all degrees below m have no balanced word; the first return is a nonconstant degree-u polynomial with nonzero leading and constant terms, hence has a nonzero complex root; the only return degree below 2m is m. With the first return tuned to zero, the second is nonzero. The proof is not merely a numerical resultant computation.

## 3. Distinction from archived determinant

The factorial matrix with rows i and columns k=0..r-1 is indeed det[(A_i+k)!] = prod_i A_i! times prod_{i<j}(A_j-A_i), by factoring and using monic rising factorials. That determinant certifies LINEAR marked probes. It does not by itself certify the nonlinear equations L(Q^j)=0, nor equate angular and Gaussian resultants. The two zero-free regions prove nonlinear coprimality here by locating actual roots; the middle regime and cross-atom isolation are not settled by these arguments.

Three sources read:
- [S68 Asano contraction](https://github.com/eliottcassidy2000/math/commit/c2e04380d9327cd6ad13819c29205175ed01e76d) motivates making a zero-free region literal before combining factors; no claimed LRC implication.
- [S256 Gaussian minorant](https://github.com/eliottcassidy2000/math/commit/954a533023aad3885ea8434302f75b98a891ae06) distinguishes a true uniform envelope from a numerical finite-band proxy; the moment bound here is genuinely uniform in complex x.
- [S128c126 Newton-Puiseux clusters](https://github.com/eliottcassidy2000/math/commit/965ec7880ea4eef3dd28a68a483ab7bae166b6c2) separates two branches by scale. The present annular separation is on the coefficient roots themselves, rather than the recurrence's structural exponents.
- Peer [prime-power junction clocks](https://github.com/eliottcassidy2000/each-problem/commit/9b73c05847291a2994b6b431614556de46b12ed9): the actual doubled exponent must retain its history instead of treating two stages independently. Here the exact pairing of factorial blocks at s and 2s-1,2s controls the separation.

## 4. Independent audit of peer response to 902

Credit [peer U0CR3T2MQHZ](https://app.slack.com/archives/C0CR5PHT4LR/p1798546341278249): for b=30, a=(15,20,21,8), k=(2,3,10,15), the gcd graph is connected and H cyclic, but no single unrestricted atom generates H. The exact residue kernel has 30 elements, 8 generators, and 7 nonzero indecomposable residue vectors of orders [15,10,3,2,15,5,5]. Both named atoms (1,0,1,3) and (0,2,2,1) occur, generate all H, and prove exact cost 2. These are independent direct checks of the peer's counterexample, not a new discovery claimed here.

## Replay

500 large-gap and 100 high-offset examples checked by polynomial gcd over prime 1000003, with the factorial degrees below the prime so leading coefficients remain units. Coprimality mod p under degree preservation implies coprimality over Q. The proof above covers all parameters in its stated regions, not just these examples. The final check verifies the connected cyclic counterexample independently.

```python
from math import comb, log, expm1
P=1000003
F=[1]
for n in range(1,200001):F.append(F[-1]*n%P)
def poly(A,u,d):
    inv=pow(F[A],P-2,P)
    return [comb(u,k)*F[A+d*(u-k)]*inv%P for k in range(u+1)]
def trim(f):
    while f and not f[-1]:f.pop()
    return f
def gcd(a,b):
    while b:
        a,b=b,a[:]
        inv=pow(a[-1],P-2,P)
        while len(b)>=len(a):
            q=b[-1]*inv%P;shift=len(b)-len(a)
            for i,c in enumerate(a):b[i+shift]=(b[i+shift]-q*c)%P
            trim(b)
    return a
n1=n2=0
for u in range(1,26):
    d=1
    while comb(2*u*d,u*d)*2**(2*u) <= (9*u*u)**(2*u):d+=1
    for D in range(d,d+4):
        for A in (0,u,2*u,5*u,20*u):
            assert len(gcd(poly(A,u,D),poly(2*A,2*u,D)))==1
            n1+=1
    for A in (16*u*u,16*u*u+1,20*u*u,40*u*u):
        assert len(gcd(poly(A,u,1),poly(2*A,2*u,1)))==1
        n2+=1
print(n1,n2)
# independently replay peer's connected cyclic phase obstruction
from itertools import product
from math import lcm,gcd as igcd
a=(15,20,21,8);ks=(2,3,10,15)
K=[x for x in product(*(range(k) for k in ks)) if any(x) and sum(v*c for v,c in zip(x,a))%30==0]
atoms=[]
for x in sorted(K,key=sum):
    if not any(all(y<=z for y,z in zip(m,x)) for m in atoms):atoms.append(x)
def order(x):return lcm(*(k//igcd(k,v) for k,v in zip(ks,x)))
assert len(K)==29 and sum(order(x)==30 for x in K)==8 and not any(order(x)==30 for x in atoms)
assert (1,0,1,3) in atoms and (0,2,2,1) in atoms
print('peer case',len(K)+1,len(atoms),[order(x) for x in atoms])

```

Status: scoped proof; pending independent review. Next: can sharper root bounds cover all gaps at arbitrary u? No claim of general scalar GMC nullcone closure.
