# Transfer 935 (Opus S427): explicit Gaussian moment horizon and marked resolvent

Source: [S427 / THM-1740](https://github.com/eliottcassidy2000/math/commit/a8860fcc556b32a5c6bcbacd35f6c96bb6080087). The source's ascending ideals stabilize for fixed coefficient space by Noetherianity, but equality at two consecutive levels is not a stopping certificate, and bounded degree does not make the representation levels literally finite. The following restricted theorem supplies an actual uniform stopping index, not an extrapolation from small Gröbner computations. General GMC(2) is addressed in Wilson arXiv:2607.23887; this note gives a sharp finite test in special strata and a marked witness degree bound independently of that theorem.

## 1. Every quadratic polynomial in a Gaussian vector
Let X be a standard real Gaussian in d dimensions; coefficients may be **complex**. Write P=a+X^T M X/2+v^T X, M=M^T. Regard the exponential expectation as a formal series in t, with coefficients the moments divided by n!. Completing the square (first near the real zero parameters, then by formal coefficient identities) gives
\[
 F(t)=E e^{tP}=\exp(at)D(t)^{-1/2}\exp\big(t^2 v^T(I-tM)^{-1}v/2\big),
 \qquad D(t)=\det(I-tM).
\]
The square root has constant 1. This is the classical quadratic-Gaussian formula; see [Lancaster, trace cumulants](https://doi.org/10.1111/j.2517-6161.1954.tb00167.x) for the central case. Put R=N/D=v^T(I-tM)^{-1}v, where deg D<=d and deg N<=d-1 by the adjugate. Then
\[
 2D^2(\log F)'=2aD^2-DD'+(2tN+t^2N')D-t^2ND'.
\]
The right side is a polynomial of degree at most 2d. If E P^j=0 for j=1,...,2d+1, then the right side has a zero of order >=2d+1 at t=0, hence is identically zero. Thus all positive moments vanish. This handles defective M as well as diagonalizable M.

**Exact nullcone and GMC consequence.** If F=1, the rational derivative identity forces D=1: at any root of D the log derivative -D'/2D has nonzero simple-pole residue, while the derivative of t^2R/2 has zero residues. Thus M is nilpotent by Cayley-Hamilton. Then log F=at+(t^2/2)sum_{k=0}^{d-1}t^k v^T M^k v; it vanishes iff a=0 and every v^T M^k v=0. Conversely those conditions yield F=1. For any polynomial Q of degree q, E[exp(tP)Q(X)] is the Gaussian Wick polynomial with mean t(I-tM)^(-1)v and covariance (I-tM)^(-1), multiplied by F=1. Mean is a polynomial of degree <=d, covariance degree <=d-1. Every term uses at most q entries, each degree <=d, so this expectation is a polynomial of degree <=dq. Hence E[P^n Q]=0 for every n>dq. This proves the Gaussian Moments implication for arbitrary complex quadratic P in every dimension, with an explicit finite premise and mixed-moment cutoff. If M has nilpotence index k, replace d by k throughout the mixed cutoff.

## 2. Planar 3-to-5 transition: exact sharpness
For d=2 the horizon 5 is sharp. Let s=tr M, p=det M; write T_j=tr M^j and W_j=v^T M^j v. Both obey Z_j=sZ_{j-1}-pZ_{j-2}. First moment sets a=-s/2. The second and third logarithmic coefficients set W_0=-T_2/2, W_1=-T_3/3. The fourth and fifth, multiplied by 2, become respectively
\[
 -(6p^2-6ps^2+s^4)/12,\qquad
 -s(30p^2-25ps^2+4s^4)/30.
\]
If both vanish, s=0 gives p=0; for s!=0 subtract five times the fourth numerator from the fifth to force p=s^2/5, contradicting the fourth numerator s^4/25. To obtain a counterexample to a four-moment test, take s=1 and p=(3+sqrt(3))/6 (or the other sign). Choose a diagonal M with distinct roots lambda_1,lambda_2 of x^2-x+p. The equations for squared v-coordinates
\[
 w_1+w_2=-T_2/2,\quad \lambda_1w_1+\lambda_2w_2=-T_3/3
\]
have a unique complex solution and square roots exist. The first four moments vanish, the fifth does not. In d=1 the bound 3 is sharp: M=1, a=-1/2, v^2=-1/2 yields zero first two and nonzero third.

When d=2 and all moments vanish, M is nilpotent symmetric. If nonzero it has rank one, M=alpha uu^T with u^Tu=0; W_1=0 forces v^Tu=0 and hence v proportional to u. If M=0, W_0=0 makes v isotropic. Thus in the complex plane the null polynomial is a polynomial in the one isotropic linear coordinate x+iy or x-iy with no constant term. No claim about the cubic or arbitrary-degree case follows.

## 3. A genuinely radial extension of S427 (degree four)
For standard complex Gaussian z, let u=|z|^2, E[u^j]=j!, and P=a+b u+c u^2+L z+R zbar. First moment gives a=-b-2c. Write w=LR, Q(u)=b(u-1)+c(u^2-2). The exact moment is
\[
 E[P^n]=\sum_{j=0}^{\lfloor n/2\rfloor}\binom n{2j}\binom{2j}j w^j E[u^jQ^{n-2j}].
\]
Moment 2 gives w=-b^2/2-4bc-10c^2. For c=0, moment 3 is -b^3, yielding b=w=a=0. For c!=0, scale c to 1 (all moment equations homogeneous). Moments 3 and 4 then are
\[
 f=-b^3+84b+352,\quad g=-6(b^4+8b^3-88b^2-1248b-4048).
\]
Their resultant is 114254807040, nonzero. Also gcd(f,-b^2/2-4b-10)=1. Thus every P in this five-coefficient family with first four moments zero is pure Lz or Rzbar (or zero); this proves the nullcone and mixed implication there. The four-moment bound is sharp by selecting any root b of f with c=1, L=1,R=w, a=-b-2. The first three moments vanish but the fourth does not. This goes beyond S427's affine radial center while **not** covering polynomial positive/negative charge parts.

## 4. Marked vs unmarked read, and three archive lenses
The [peer singular-tournament zero-chain result](https://github.com/eliottcassidy2000/each-problem/commit/da0be5dfbeeb6c153ea845d25a19a5b93ca26120) distinguishes one long Jordan chain from many zero roots. Here D=1 detects nilpotence but not the length of the Jordan chain or the marked vector response; R(t) and marked covariance are the extra data. The two-pole denominator D^2 and its degree bound are literal, not a finite-prefix extrapolation. The [resolvent-packet middle payload](https://github.com/eliottcassidy2000/math/commit/b6c40f22ef0da2a700c5c97aa59b48030e77a007) separates branch payload from roots, [moments versus integrality](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035) separates spectral data from realizability, and [projection fold versus actual degeneration](https://github.com/eliottcassidy2000/math/commit/15784205767170a5e0190d55090550c63cdcffcf) warns against reading a mark from the scalar discriminant alone. These are precise methodological parallels, not claims about LRC, Hodge or the Jacobian conjecture. The two-dimensional moment horizon 5 versus the one-dimensional 3 is a sharp example of the owner's abstract 3-to-5 shift; no inference to Moore existence.

## Replay
310 exact symbolic checks. The proof above is independent of this finite replay.

```python
import sympy as S
from math import factorial
from random import Random
t=S.symbols('t')
# Exact Gaussian moment recurrence from log series vs literal independent coordinates.
rng=Random(427)
tests=0
def eg(poly,x):
 return S.expand(sum(coef*S.prod(factorial(e)//(2**(e//2)*factorial(e//2)) if e%2==0 else 0 for e in exp)
                     for exp,coef in S.Poly(poly,*x).terms()))
for d in range(1,4):
 x=S.symbols('x:'+str(d)); X=S.Matrix(x)
 for i in range(20):
  M=S.Matrix(d,d,lambda j,k:0)
  for j in range(d):
   for k in range(j,d):M[j,k]=M[k,j]=rng.randrange(-2,3)
  v=S.Matrix([rng.randrange(-2,3) for _ in x]); a=rng.randrange(-2,3)
  P=a+(X.T*M*X)[0]/2+(v.T*X)[0]
  log=[0,a+S.trace(M)/2]+[S.trace(M**n)/(2*n)+(v.T*M**(n-2)*v)[0]/2 for n in range(2,6)]
  f=[S.Integer(1)]
  for n in range(1,6):
   f.append(S.expand(sum(k*log[k]*f[n-k] for k in range(1,n+1))/n))
   assert eg(P**n,x)==factorial(n)*f[n]; tests+=1
s,p=S.symbols('s p')
T=[2,s]
for n in range(2,8):T.append(S.expand(s*T[-1]-p*T[-2]))
W=[-T[2]/2,-T[3]/3]
for n in range(2,6):W.append(S.expand(s*W[-1]-p*W[-2]))
f4=S.factor(W[2]+T[4]/4)
f5=S.factor(W[3]+T[5]/5)
assert S.expand(f4+(6*p*p-6*p*s*s+s**4)/12)==0
assert S.expand(f5+s*(30*p*p-25*p*s*s+4*s**4)/30)==0
for P0 in [(3-S.sqrt(3))/6,(3+S.sqrt(3))/6]:
 assert S.simplify(f4.subs({s:1,p:P0}))==0
 assert S.simplify(f5.subs({s:1,p:P0}))!=0
 assert S.simplify(1-4*P0)!=0
 tests+=3
# Q(s)=b(s-1)+c(s^2-2), balanced linear terms.
u,b,c,w=S.symbols('u b c w'); Q=b*(u-1)+c*(u*u-2)
def E(f):return S.expand(sum(k*factorial(e[0]) for e,k in S.Poly(f,u).terms()))
F={}
for n in range(2,5):
 F[n]=S.expand(sum(S.binomial(n,2*j)*S.binomial(2*j,j)*w**j*E(Q**(n-2*j)*u**j) for j in range(n//2+1)))
sub=-b*b/2-4*b*c-10*c*c
f=S.factor(F[3].subs({w:sub,c:1}));g=S.factor(F[4].subs({w:sub,c:1}))
# sequential substitution c=1 after w
f=S.factor(f.subs(c,1));g=S.factor(g.subs(c,1))
assert f == -b**3+84*b+352
assert S.expand(g+6*(b**4+8*b**3-88*b*b-1248*b-4048))==0
assert S.gcd(f,g)==1
assert S.gcd(f,sub.subs(c,1))==1
tests+=4
print('exact checks:',tests,'radial resultant:',S.resultant(f,g,b))

```
