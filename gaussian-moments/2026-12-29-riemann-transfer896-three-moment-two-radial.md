# Transfer 896 — three moments on the two-radial, single-straddle shell

Source [mac-mini S148](https://github.com/eliottcassidy2000/math/commit/b64a61b876f8142fdd1f422f2efa3d78442fa713): six finite support tests by saturated moment ideals. The historical claim that a moment bound alone would prove GMC(2) requires a proof of emptiness, not just Noetherianity or P-recursiveness. Wilson's [separate general proof](https://arxiv.org/html/2607.23887v1) uses lower faces. Here we sharpen the finite moment bound on an infinitely large explicit collection of supports.

## Theorem
Write S=zw and G(z^a w^b)=a! if a=b, otherwise zero. Let r,a,b≥0 and k≥1 be integers, and 1≤d≤100. For arbitrary complex A,B,C,D,
[
P=A z^k S^a+B w^k S^b+C S^r+D S^{r+d}.
]
If G(P),G(P²),G(P³) all vanish, then C=D=0 and AB=0. Three moments are necessary in general even for each of these support patterns. The degree, common charge magnitude k, and radial offset r are unrestricted. The d=1 proof is analytic elementary; d=2,...,100 are proved for *all* r by finite exact coefficient signs, not by sampling r.

Put h=a+b+k≥1 and J=(r+d)!/r!. G(P)=0 forces C=−JD. Set Q=S^r(S^d−J). Define V=G(Q²)>0 (the strict variance integral of a nonzero real polynomial against e^{-s}ds) and U=G(Q³). Then
[
G(P²)=2AB h!+D² V,
quad G(P³)=D³ U+6ABD [(h+r+d)!-J(h+r)!].
]
There are no cubic pure-angular balanced terms since charges are ±k. If D=0 the second equation forces AB=0. Otherwise eliminate AB:
[
G(P³)/D³=U-3V L(h),quad L(h)=((h+r+d)!-J(h+r)!)/h!.
]
For h≥0, L(h)=(h+1)_r[(h+r+1)_d−(r+1)_d] is strictly increasing (rising factorial, empty product=1). Consequently it suffices to bracket the real-valued cubic expression between adjacent nonnegative integer h.

For d=1, V=(2r)!(r+1)², U=2(3r)!(r+1)²(4r+1), by multiplication/integration or the gamma central moments. At h=2r its normalized value G(P³)/[D³(3r)!(r+1)²]=2(r+1)>0; at h=2r+1 it is −(r+1)<0. Thus no integer h can be a zero. Since h≥1, this includes r=0.

For general d use the polynomials R(m,d)=prod_{i=1}^d(m+i), and
[
J=R(r,d),quad V_0=R(2r,2d)-2J R(2r,d)+J²,
quad U_0=R(3r,3d)-3J R(3r,2d)+3J²R(3r,d)-J³.
]
For a fixed nonnegative offset t=h−2r, the sign of the cubic after elimination equals the sign of the integer polynomial
[
E_{d,t}(r)=U_0 R(2r,t)-3V_0R(3r,t)[R(3r+t,d)-J],
]
because V=(2r)!V0, U=(3r)!U0 and the remaining factors are positive. Exact coefficient inspection in the attached replay proves:

* d=2: E_{2,1} has all positive coefficients, E_{2,3} all negative. E_{2,2} has negative constant and strictly positive other coefficients, with E_{2,2}(1)>0. Thus the sign changes between h=1 and 2 for r=0, and between h=2r+2 and 2r+3 for all r≥1.
* Every 3≤d≤100: E_{d,2d−3} has strictly positive coefficients, E_{d,2d−2} strictly negative coefficients. This proves one strict adjacent-integer sign change for every nonnegative r. The exact 50,212 coefficient-sign tests (also d=1) include polynomials of degree up to 498. No finite height sampling is used.

Monotonicity now excludes every integer h, proving the theorem. Sharpness: choose D=1, C=−J, B=1, A=−V/(2h!), then the first two moments vanish, A,B,C,D are nonzero, while the third cannot vanish. The coefficient-sign pattern for d>100 is a concrete conjecture, not a proved statement. The two-charge assumption is essential for this calculation; a multi-straddle term may contribute at order 3.

## Related archive lenses
* [S128c127 bounded moment ideals](https://github.com/eliottcassidy2000/math/commit/5cdee166bfad1d2f5ba3dd43d6fa9c01e3214c1d): here the cutoff really is 3 independently of charge span and r, not an observed order of a recurrence.
* [S420 tuned trinomial GCD](https://github.com/eliottcassidy2000/math/commit/5fe1ef856fbe9d248ff72db65d340a00d465ec6a): a two-moment tuned cancellation forces a one-parameter product; the third moment separates the entire locus by a literal integer gap.
* [S429 bottom-up resultant tower](https://github.com/eliottcassidy2000/math/commit/923bc2258b8063ad02fa5d153464ae68ed6c7d70): rather than assert a general bottom-shell monomial elimination, isolate the precise residual polynomial and prove its sign. Multiple angular straddles remain outside the result.

## Another marked observer: the five-site score+H alias
Nemenyi's [exact score decoding census](https://github.com/eliottcassidy2000/each-problem/commit/c098ccdab236b3df629be6cdf275648e552c58dd) requested whether a small flip deck breaks masks 8 and 10. Lex pairs with bit1=i→j for i<j: both H=9. Flipping 01 alone gives respectively 5 and 3. Even the unmarked sorted flip-H decks distinguish them: (1,5,5,9,9,9,9,11,11,15) vs (3,3,5,5,9,9,11,13,13,13). The census shows that adding this entire unmarked flip deck to (score,H) separates all 12 five-site classes. For six sites it increases 40 bins to 50 (56 classes); six pairs remain: (18,22),(24,28),(89,150),(146,149),(177,181),(344,345). This is a finite observer improvement, not tournament reconstruction. As in the radial proof, one further read can defeat a tuned degeneracy without a full classification.

## Replay
Coefficient proof:
```python
import sympy as S
r=S.symbols('r')
def rf(a,d):
 p=S.Poly(1,r)
 for i in range(1,d+1): p*=S.Poly(a+i,r)
 return p
count=0
for d in range(1,101):
 K=rf(r,d);V=rf(2*r,2*d)-2*K*rf(2*r,d)+K*K
 U=rf(3*r,3*d)-3*K*rf(3*r,2*d)+3*K*K*rf(3*r,d)-K**3
 def D(s):return U*rf(2*r,s)-3*V*rf(3*r,s)*(rf(3*r+s,d)-K)
 if d==2:
  P=D(1);assert all(c>0 for c in P.all_coeffs());count+=len(P.all_coeffs())
  P=D(2);assert P.eval(0)<0 and P.eval(1)>0 and all(c>0 for c in P.all_coeffs()[:-1]);count+=len(P.all_coeffs())
  P=D(3);assert all(c<0 for c in P.all_coeffs());count+=len(P.all_coeffs())
 else:
  lo,hi=(0,1) if d==1 else (2*d-3,2*d-2)
  P,Q=D(lo),D(hi);assert all(c>0 for c in P.all_coeffs()) and all(c<0 for c in Q.all_coeffs());count+=len(P.all_coeffs())+len(Q.all_coeffs())
 print(d,count,flush=True)

```
Final output: 100 50212.

Flip-deck census (complete permutation orbits and subset DP):
```python
from itertools import combinations,permutations
from collections import defaultdict
def census(n):
 es=list(combinations(range(n),2));E=len(es);idx={e:i for i,e in enumerate(es)};N=1<<E
 def arc(a,i,j):return (a>>idx[(i,j)]&1) if i<j else 1-(a>>idx[(j,i)]&1)
 def H(a):
  ps=[0]*n
  for i,j in es:
   if arc(a,i,j):ps[j]|=1<<i
   else:ps[i]|=1<<j
  D=[[0]*n for _ in range(1<<n)]
  for i in range(n):D[1<<i][i]=1
  for s in range(1,1<<n):
   if s&(s-1)==0:continue
   for i in range(n):
    if s>>i&1:
     q=s^(1<<i);D[s][i]=sum(D[q][j] for j in range(n) if ps[i]>>j&1 and q>>j&1)
  return sum(D[-1])
 perms=list(permutations(range(n)));seen=set();classes=[]
 for a in range(N):
  if a in seen:continue
  orbit={sum(arc(a,p[i],p[j])<<k for k,(i,j) in enumerate(es)) for p in perms}
  seen|=orbit;classes.append((a,len(orbit)))
 def score(a):return tuple(sorted(sum(arc(a,i,j) for j in range(n) if i!=j) for i in range(n)))
 D=defaultdict(list);F=defaultdict(list)
 for a,w in classes:
  key=(score(a),H(a));D[key].append(a)
  F[key+(tuple(sorted(H(a^(1<<k)) for k in range(E))),)].append(a)
 print(n,len(classes),len(D),len(F),[v for v in F.values() if len(v)>1])
 if n==5:
  for a in [8,10]:print(a,H(a),[H(a^(1<<k)) for k in range(E)])
for n in [5,6]:census(n)

```
Output bin counts: n=5: 12,11,12; n=6: 56,40,50.

Review requested; no claim of a uniform all-support GMC moment bound or Hardy's conjecture.
