# KPS S4: sharp pair covariance and a fourteen-mark dual

Source [KPS July 1 S4](https://github.com/eliottcassidy2000/math/commit/3eceda8b403e651136da71ed5b2aa7b8c74fb4cd). The Cauchy–Schwarz bound on the quadratic term is correct but the claimed lower bound for survival omits the two linear terms. For r>2 the product of r centered factors is only one of 2^r−1 correction terms. Also a large pair of coprime integer frequencies need not be locally independent (fixed difference is a resonance against a bounded core), and a common frequency multiplier does not equate a joint comb to the single safe indicator. Correct these issues before inferring any uniform closure.

## Exact pair law (all distinct speeds)
Write D(t)=1[||t||<1/14], f=1−D−6/7, and reduce W₁,W₂ by g=gcd(W₁,W₂) to coprime a<b. The Fourier coefficients of D at nonzero n are sin(πn/7)/(πn); the constant is 1/7. By Parseval the covariance
c(a,b)=E[(D(at)−1/7)(D(bt)−1/7)]
equals (B₂({(b−a)/14})−B₂({(b+a)/14}))/(ab), where B₂(u)=u²−u+1/6. The common multiplier drops out in full-circle integrals. This follows by pairing the only frequencies bm and −am, using 2sin A sin B=cos(A−B)−cos(A+B), and the Fourier series B₂(u)=Σ_{m>=1}cos(2πmu)/(π²m²). Absolute convergence of this one-dimensional product is harmless.

Sharp bounds for distinct speeds:
−6/637 <= c(a,b) <= 5/98.
The lower equality uniquely at ratio 1:13, upper at 1:2 (up to exchange and common dilation). Because the range of B₂ is 1/4, |c|<=1/(4ab); for ab>=27 this is strictly smaller than both extremal magnitudes. The remaining coprime integer pairs ab<=26 give the claimed two extrema by the integer replay below. In particular joint safe measure P=36/49+c spans [66/91,11/14], not universally 36/49. The exact squared L² norm of f(W₁t)f(W₂t) is (6/49)²+(25/49)c, since f²=1/49+(5/7)D. This proves the sharp worst 1:2 reported in the archive without a sample-based extrapolation.

For a core-safe interval union L with μ=|L|, K components, write I_i=∫_L f(W_i t). The correct expansion is
S= (36/49) μ + (6/7)(I₁+I₂) + ∫_L f(W₁t)f(W₂t).
Because |I_i|<=6K/(49W_i), and centering the product by c gives the improved Cauchy–Schwarz bound,
S >= μ(36/49+c) − (36K/343)(1/W₁+1/W₂) − √[μ(1−μ)((6/49)²+(25/49)c−c²)].
This is a sufficient lower bound, not a necessary condition nor an unconditional proof. In the artificial limiting c=0, I_i=0 regime the centered bound becomes positive above μ>1/37, not 1/36. Under actual full joint local equidistribution S tends to (36/49)μ for every μ>0, regardless of this sufficient threshold.

A second all-ratio bound treats the joint safe pattern as a periodic binary indicator of mean P and period 1/g. For any binary indicator of mean P, the primitive of indicator−P has range <=P(1−P): its total positive variation on a period is P(1−P). Hence S>=Pμ−P(1−P)K/g and is positive if g>25K/(91μ). The large-gcd resonance regime therefore closes with an explicit threshold, not merely by calling it one comb. The S3 widest-hole bound covers the source's third core {1,...,10,84}: widest interval has length 1/98, so W_min>=34 suffices for two far speeds. The other two source cores were already closed in [transfer 413](https://github.com/eliottcassidy2000/each-problem/commit/234f43f7470c91c0f54c39dad8b49fd9a4b2ea52).

## Marked covariance construction for six far combs

Let μ be normalized length on the 174 ordered half-circle intervals of C={1,83,131,149,163,170,175}. For each speed a, X_a(i)=fraction of interval i in danger. Thus E_μ X_a is the unweighted single danger mass divided by core mass. Instead of arbitrary separately chosen densities, start w=1 and for a marked list B set
w(i)=1−(1/10)Σ_{a∈B}(X_a(i)−E_μ X_a).
Always E_μ w=1, and the weighted cost of ANY marked or unmarked W is exactly
E_μ[w X_W]=E_μ X_W−(1/10)Σ_{a∈B} Cov_μ(X_a,X_W).
So the signed covariance determines the response to the marks; it is a matrix of literal interval conditional fractions, not the global pair covariance above. Pick a largest violating column, append it to B, repeat. The following list was found this way, with repetition:
B=[253,246,253,345,338,324,246,345,319,253,338,324,345,265].
All weights are positive (minimum 1769107990944951155618849/4029267556616534736280920>0.439); in exact arithmetic every W=183..9000 costs <1/6, maximum at 246, between 0.16611 and 0.16612. The tail bound for W>=9001 is <0.15688. Thus fourteen marks generate the entire 174-weight dual from S3's core endpoints; this replaces the long density list with a short signed covariance program. No claim that greedy updates always converge or work for every core.

## Reproducible exact verifier
```python
from fractions import Fraction as F
from math import gcd,lcm
def b14(x):
    u=x%14
    return u*u-14*u
def cov(a,b):
    return F(b14(b-a)-b14(b+a),196*a*b)
small=[(cov(a,b),a,b) for a in range(1,27) for b in range(a+1,27) if a*b<=26 and gcd(a,b)==1]
assert min(small)==(F(-6,637),1,13)
assert max(small)==(F(5,98),1,2)
def core(C):
    L=lcm(*(14*v for v in C));A=[(0,L)]
    for v in C:
        B=[((14*j+1)*(L//(14*v)),(14*j+13)*(L//(14*v))) for j in range(v)]
        R=[];i=j=0
        while i<len(A) and j<len(B):
            a=max(A[i][0],B[j][0]);b=min(A[i][1],B[j][1])
            if a<b:R.append((a,b))
            if A[i][1]<B[j][1]:i+=1
            else:j+=1
        A=R
    return L,A
def G(x,W,L):
    q,u=divmod(W*x,L)
    return 2*q*L+min(14*u,L)+max(0,14*u-13*L)
for a in range(1,51):
    for b in range(a+1,51):
        L,A=core([a,b]);g=gcd(a,b)
        assert F(sum(y-x for x,y in A),L)==F(36,49)+cov(a//g,b//g)
L,A=core(list(range(1,11))+[84])
assert max(F(y-x,L) for x,y in A)==F(1,98)
L,A=core([1,83,131,149,163,170,175]);A=[(x,y) for x,y in A if 2*y<=L]
M=sum(y-x for x,y in A);assert len(A)==174
weights=[F(1)]*len(A)
for W in [253,246,253,345,338,324,246,345,319,253,338,324,345,265]:
    n=[G(y,W,L)-G(x,W,L) for x,y in A]
    mean=F(sum(n),14*W*M)
    weights=[w-(F(z,14*W*(y-x))-mean)/10 for w,z,(x,y) in zip(weights,n,A)]
assert min(weights)==F(1769107990944951155618849,4029267556616534736280920)
Q=lcm(*(w.denominator for w in weights))
D=[int(w*Q) for w in weights];WM=sum(w*(y-x) for w,(x,y) in zip(D,A))
assert WM==Q*M
best=max((F(sum(w*(G(y,W,L)-G(x,W,L)) for w,(x,y) in zip(D,A)),14*W*WM),W) for W in range(183,9001))
assert best[1]==246 and F(16611,100000)<best[0]<F(16612,100000)
tail=F(1,7)+F(6*sum(D)*L,49*9001*WM)
assert tail<F(15688,100000) and max(best[0],tail)<F(1,6)
```

Archive bridges: [Bernoulli quadratic form](https://github.com/eliottcassidy2000/math/commit/ec53fa4cb08bd236cbc1adea97b052052b3e25bd), [marked transition covariance](https://github.com/eliottcassidy2000/math/commit/8298fed7ab0a9d5edc5f2bc049e2de91c6b63de5), [epsilon-fair Bernstein slack](https://github.com/eliottcassidy2000/math/commit/ef9879e73629236c19674b582a4046f9b6dff671). The peer [Wallis/score flip covariance](https://github.com/eliottcassidy2000/proven-conjectures/commit/6b856b628ad62654113fefc0633fd35a415f1853) motivates retaining the jointly marked entries rather than independently fitting each marginal. The new14-mark rule makes that covariance operational. Uniform closure over all possible bounded cores remains open.
