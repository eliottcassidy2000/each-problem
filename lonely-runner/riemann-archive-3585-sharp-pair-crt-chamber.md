# Sharp pair deviation and a shared-prime CRT chamber compiler

Rotation index 3585, [klein S235 / THM-686](https://github.com/eliottcassidy2000/math/commit/bddedfbdf40301ccfa5f98e19c0027bc34d4620b). The source bounds the pair deviation by (24/7)/max(a,b), with empirical sharp constant 6/49. Its bounded window-22 census is credited, not repeated here. The new result proves the sharp constant, classifies equality and signs, and extends the exact computation to every number of marked speeds via a shared-prime clock. It is a measure identity, not a universal lonely-runner proof.

## 1. Exact pair receiver, arbitrary legal widths and phases

Let I=[x,x+β) and J=[y,y+γ) be arcs on R/Z with 0≤β,γ≤1. Reduce positive speeds a,b by their gcd. Put r={bβ}, s={aγ}; define residual arcs R=[bx,bx+r) mod1 and T=[ay,ay+s) mod1. Then

    P(at∈I, bt∈J) = βγ + (|R∩T|−rs)/(ab).

Here t is uniform on the circle. Proof: condition on z={ab t}. The ab preimages t=(j+z)/(ab), 0≤j<ab, yield at=(j+z)/b and bt=(j+z)/a. Since gcd(a,b)=1, the CRT identifies the two residues independently. The number of b-lifts into I is floor(bβ)+1_R(z); similarly the a-lifts into J. Averaging their product divided by ab gives the formula. Endpoints do not affect Lebesgue measure. Dilation by the removed gcd preserves measure.

The exact range of the covariance, over arbitrary phase choices x,y, is

    [max(0,r+s−1)−rs, min(r,s)−rs]/(ab).

Both ends attained by opposite or coincident arc centers. The formula proves full pair independence for all phase shifts iff r=0 or s=0; otherwise those extremal values differ.

## 2. The sharp centered 1/14 band constant

Use the bad arcs I=J=[−1/14,1/14), β=γ=1/7. Good-good covariance equals bad-bad covariance, since the good indicators are complements. With a≤b coprime, put r=(b mod7)/7, s=(a mod7)/7. The residual centers are −floor(b/7)/2 and −floor(a/7)/2 mod1. Thus, exactly,

    ab(A∞(a,b)−36/49) = min(r,s)−rs     if floor(a/7)+floor(b/7) even,
                          max(0,r+s−1)−rs otherwise.

This is a finite 14-clock sign rule. For nonzero r,s the first case is strictly positive and the second strictly negative; otherwise zero. In particular pair independence is exactly divisibility of one reduced speed by seven.

For any r, the absolute covariance numerator is ≤s(1−s), because covariance of indicators with given second probability s is at most s(1−s) in absolute value (directly from both endpoints of the range). If a=1 this is 6/49; if a=2 it is 10/49<12/49; if a≥3 it is ≤1/4<18/49≤6a/49. Thus

    |A∞(a,b)−36/49| ≤ 6/(49b).

This improves the archived constant by exactly 28. For distinct speeds equality requires a=1. With s=1/7 the maximum positive covariance forces r=s, concentric, hence b≡1 mod14. The minimum negative covariance forces r=1−s, opposite, hence b≡13 mod14. These are sufficient. No asymptotics or Fourier truncation needed.

## 3. The all-arity reduction: shared-prime clock, not the entire product of speeds

For speeds v_1,…,v_k select any common multiple L; set m_i=L/v_i. For arbitrary marked arcs I_i=[x_i,x_i+w_i), define

    H = lcm_{i<j} gcd(m_i,m_j)  (H=1 for k=1),
    g_i = gcd(m_i,H), n_i=m_i/g_i,
    R_i=[n_i x_i,n_i x_i+{n_i w_i}) mod1,
    K_i=floor(n_i w_i).

The n_i are pairwise coprime: at each prime H retains the second-largest exponent, and at most one n_i has a positive leftover exponent. In addition gcd(H/g_i,n_i)=1, and product n_i divides L/H. Then the following exact all-order identity holds:

    μ = (1/H) Σ_{h=0}^{H−1} ∫_0^1 ∏_i [K_i + 1_{R_i}((h+z)/g_i)]/n_i dz.

Proof: partition t=(j+z)/L, uniform j in [0,L), z uniform in [0,1). Then v_i t=(j+z)/m_i. Conditional on h=j mod H, write j=h+H u. For fixed z and h, the CRT makes (H/g_i)u mod n_i independent uniform named residues: multiplication is bijective in each residual factor, and their product divides L/H. The ith coordinate is a uniform n_i-grid with scaled phase (h+z)/g_i, so counting its lifts gives K_i+1_R_i. Average the independent conditional products, then z,h. Each factor has at most two cuts over z∈[0,1), since g_i≥1, so a sweep of ≤2k cuts evaluates the integral. Sorting/update of nonzero product and zero count gives O(H k log k) rational operations after the gcd preprocessing, rather than enumerating Σv_i cuts (bit complexity not claimed). The cost can be worse if H is large; take L=lcm(v_i) and compare methods.

Especially when m_i pairwise coprime, H=1, all g_i=1, and the entire joint law is an integral over one residual-arc product. Every w_i with m_i w_i integral yields a constant conditional weight and literal independence from all other marked indicators together. For centered equal bad arcs 1/7, residual centers are 0 or 1/2. A joint residual intersection has length min of the widths if they all have one center; if both centers occur, let r0,r1 be the respective minima and the length is max(0,r0+r1−1). This gives every connected intersection ledger without exponential signed cancellation if all that is required is the full good measure: sweep the single product of complements. It applies to arbitrarily many pairwise-coprime denominator sectors at huge speed heights. Shared primes need the h-clock, and no universal measure floor has been deduced.

## Archive and peer bridges
* [Signed cyclic witness collisions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-signed-cyclic-witness-collisions.md): the same direct-versus-reflected overlap distinction appears exactly here as two opposite signs of the covariance; not a blanket claim about reflected tournament templates.
* [Centered B-spline odd relation box](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/centered-bspline-fourier-to-odd-relation-box.md): the signed 14-clock is the physical arc analogue of keeping parity of the Fourier relation; the new calculation uses hard bands, not smooth splines.
* [Klein four trace / Fibonacci period modulo seven](https://github.com/eliottcassidy2000/numerology/blob/main/7/20261212-klein-four-trace-and-fibonacci-modulus.md): 7 divides a reduced speed exactly when a residual arc vanishes. The unrelated period 16 is a numerical prompt, not an implication.
* [Peer S54 maximal-divisor owner](https://github.com/eliottcassidy2000/each-problem/commit/a9173dc451a265ea9ac0f3190104c3155311acdf): the companion mechanism is that subordinate CRT obligations do not all need separate owners. Here retaining the second-largest prime exponent suffices to separate all unique highest exponents into independent fibers. This is an actual CRT reduction; the physical tournament profile result does not follow from it.

## Exact replay
4,385 coprime pairs through max120, including every equality; 2,500 independently swept rational phase/width checks; 294 pairwise-coprime multidimensional cases; 250 arbitrary shared-prime-clock cases. All passed. The code uses the literal integer breakpoint sweep independently of the new formula.

```python
from fractions import Fraction as F
from math import gcd,lcm
import random

def length_of_overlap(x,y,r,s):
    def pieces(x,r):
        x%=1
        return [(x,x+r)] if x+r<=1 else [(x,F(1)),(F(0),x+r-1)]
    return sum(max(F(0),min(b,d)-max(a,c)) for a,b in pieces(x,r) for c,d in pieces(y,s))

def formula(a,b,I,J):
    g=gcd(a,b);a//=g;b//=g
    x,beta=I;y,gamma=J
    r=(b*beta)%1;s=(a*gamma)%1
    return beta*gamma+(length_of_overlap(b*x,a*y,r,s)-r*s)/(a*b)

def direct(a,b,I,J):
    # exact integer breakpoint sweep, independently of periodized convolution
    x,beta=I;y,gamma=J
    D=lcm(a,b,x.denominator,beta.denominator,y.denominator,gamma.denominator)*lcm(x.denominator,beta.denominator,y.denominator,gamma.denominator)
    X=int(x*D); B=int(beta*D);Y=int(y*D);G=int(gamma*D)
    # use common denominator D*a*b to avoid rounding
    E=D*a*b; X*=a*b; B*=a*b;Y*=a*b;G*=a*b
    pts={0,E}
    for k,u,v in [(a,X,B),(b,Y,G)]:
        for j in range(k):
            pts.add(((u+j*E)//k)%E);pts.add(((u+v+j*E)//k)%E)
    pts=sorted(pts)
    return F(sum(q-p for p,q in zip(pts,pts[1:]) if (a*(p+q)-2*X)%(2*E)<2*B and (b*(p+q)-2*Y)%(2*E)<2*G),E)
I=(-F(1,14),F(1,7)); n=0; equality=[]
for b in range(2,121):
    for a in range(1,b):
        if gcd(a,b)!=1: continue
        z=formula(a,b,I,I)
        ca,cb=(a//7)%2,(b//7)%2
        r,s=F(a%7,7),F(b%7,7)
        cov=(min(r,s) if ca==cb else max(0,r+s-1))-r*s
        assert z==F(1,49)+cov/(a*b)==direct(a,b,I,I)
        assert b*abs(z-F(1,49))<=F(6,49)
        if b*abs(z-F(1,49))==F(6,49): equality.append((a,b))
        assert (cov==0)==(a%7==0 or b%7==0)
        n+=1
assert equality==[(1,b) for b in range(2,121) if b%14 in (1,13)]
rng=random.Random(235); m=0
for _ in range(2500):
    a,b=rng.randint(1,40),rng.randint(1,40)
    I=(F(rng.randint(-20,20),23),F(rng.randint(0,19),19))
    J=(F(rng.randint(-24,24),29),F(rng.randint(0,17),17))
    z=formula(a,b,I,J)
    assert z==direct(a,b,I,J)
    g=gcd(a,b);u,v=a//g,b//g
    r=v*I[1]%1;s=u*J[1]%1
    assert (max(0,r+s-1)-r*s)/(u*v)<=z-I[1]*J[1]<=(min(r,s)-r*s)/(u*v)
    m+=1
print(n,m,equality)
from itertools import combinations
from math import prod
def multi(ms,arcs):
    r=[(m*w)%1 for m,(x,w) in zip(ms,arcs)]
    a=[(m*x)%1 for m,(x,w) in zip(ms,arcs)]
    floor=[(m*w).__floor__() for m,(x,w) in zip(ms,arcs)]
    pts=sorted({F(0),F(1)}|set(a)|{(x+w)%1 for x,w in zip(a,r)})
    return sum((q-p)*prod(F(k+(((p+q)/2-x)%1<w),m) for x,w,k,m in zip(a,r,floor,ms)) for p,q in zip(pts,pts[1:]))
def direct_multi(ms,arcs):
    L=lcm(*ms); v=[L//m for m in ms]
    E=L*lcm(*(d for x,w in arcs for d in (x.denominator,w.denominator)))
    X=[int(x*E) for x,w in arcs]; B=[int(w*E) for x,w in arcs]
    pts={0,E}
    for k,x,b in zip(v,X,B):
        for j in range(k):
            pts.add(((x+j*E)//k)%E);pts.add(((x+b+j*E)//k)%E)
    pts=sorted(pts)
    return F(sum(q-p for p,q in zip(pts,pts[1:]) if all((k*(p+q)-2*x)%(2*E)<2*b for k,x,b in zip(v,X,B))),E)
count=0
for k in range(2,5):
    for ms in combinations([1,2,3,4,5,7,8,9,11],k):
        if any(gcd(a,b)>1 for a,b in combinations(ms,2)):continue
        for _ in range(2):
            arcs=[(F(rng.randint(-10,10),17),F(rng.randint(1,12),13)) for m in ms]
            assert multi(ms,arcs)==direct_multi(ms,arcs)
            count+=1
print("multi",count)
def mod_general(ms,arcs):
    H=lcm(*(gcd(a,b) for a,b in combinations(ms,2))) if len(ms)>1 else 1
    g=[gcd(m,H) for m in ms]; ns=[m//d for m,d in zip(ms,g)]
    assert all(gcd(a,b)==1 for a,b in combinations(ns,2))
    ans=F(0)
    for h in range(H):
        A=[n*x-(F(h,d)) for n,d,(x,w) in zip(ns,g,arcs)]
        R=[n*w%1 for n,(x,w) in zip(ns,arcs)]
        K=[(n*w).__floor__() for n,(x,w) in zip(ns,arcs)]
        pts={F(0),F(1)}
        for a,r,d in zip(A,R,g):
            for x in (a,a+r):
                z=(x%1)*d
                if z<1:pts.add(z)
        pts=sorted(pts)
        ans+=sum((q-p)*prod(F(k+((((p+q)/2/d-a)%1)<r),n) for k,d,a,r,n in zip(K,g,A,R,ns)) for p,q in zip(pts,pts[1:]))
    return ans/H
n=0
for _ in range(250):
    ms=[rng.randint(1,18) for i in range(rng.randint(2,5))]
    arcs=[(F(rng.randint(-5,5),11),F(rng.randint(1,6),7)) for m in ms]
    assert mod_general(ms,arcs)==direct_multi(ms,arcs)
    n+=1
print("general H",n)

```
