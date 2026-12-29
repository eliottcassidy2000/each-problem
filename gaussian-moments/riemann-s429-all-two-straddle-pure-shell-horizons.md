# Transfer 937 (S429): all double-straddle pure shells, sharp horizons 4 and 6

Read [S429/THM-1765](https://github.com/eliottcassidy2000/math/commit/923bc2258b8063ad02fa5d153464ae68ed6c7d70), which establishes the specific charges ±1,±3. This transfer gives the exact answer for every pair of distinct positive integer charges r<s **when each charge has one pure holomorphic or antiholomorphic monomial**. No polynomial radial multiplier or additional shell is silently included.

## Theorem
Let Z be standard complex Gaussian, E Z^i Zbar^j=delta_ij i!, and P=alpha Z^s+delta Zbar^s+gamma Z^r+beta Zbar^r. If all four coefficients are nonzero, then the least uniform initial-moment test detecting a nonzero moment is 4 for s!=3r and 6 for s=3r. If some coefficients vanish, the first moment or the corresponding one/two-pair test below detects every mixed-sign polynomial; the whole bounded-support nullcone is precisely the one-sided locus. Consequently the mixed Gaussian moments conclusion holds in this family: for a one-sided P, E[P^n Q]=0 once n*r exceeds the largest absolute charge in the fixed polynomial Q.

### Normalize the marked bottom pair
When all four coefficients are nonzero, multiply P by a nonzero scalar and change the charge gauge Z→xi Z, Zbar→xi^(-1) Zbar, which preserves each charge-zero expectation coefficientwise. This makes beta=gamma=1. Write A=alpha delta. Moment 2 is 2(r!+s!A), so if it vanishes then A=-r!/s! (nonzero).

## 1. Nonresonant fourth-order closure (all s!=3r)
A degree-four monomial has balanced counts of each pair unless a nontrivial charge relation between r and s uses at most four letters of even total parity. For 0<r<s the only exception is s=3r (the primitive s=2r relation uses three letters and cannot extend by only one letter). On E[P²]=0,
\[
 E[P^4]=6(r!)^2\left[\binom{2r}{r}+\binom{2s}{s}-4\binom{r+s}{r}\right].
\]
The bracket is nonzero for every r<s. For s=r+1, dividing by binom(2r,r) gives -3+2/(r+1)<0. For s=r+2,
\[
 \binom{2s}{s}/\binom{r+s}{r}=4+2/(r+1)>4.
\]
This ratio increases strictly with s at fixed r, since the next-step quotient is 2(2s+1)/(r+s+1)>1. Thus the bracket is positive for every s>=r+2. This supplies a symbolic sign boundary, not just a bounded resultant calculation.

Sharpness: choose A=-r!/s! with all coefficients nonzero. The third moment vanishes automatically unless s=2r. In that exception it is 3(2r)!(alpha+delta), so choose delta=-alpha and alpha²=-A. Moment 4 never vanishes after moment 2 in this stratum.

## 2. Every resonant pair s=3r has a sharp horizon 6
By parity of the reduced charges 1 and 3, odd moments vanish. For brevity use a=r!, b=(3r)!, c=(2r)!, d=(4r)!, e=(5r)!, f=(6r)!, g=(7r)!, h=(9r)!. Then A=-a/b, and with U=alpha+delta,
\[
 E[P^4]=6c+24d A+6f A^2+4b U,
\]
and
\[
 E[P^6]=20b+180e A+180g A^2+20h A^3+U(30d+60f A).
\]
Moment 4 sets U=-3(c+4d A+f A²)/(2b); the two coefficients alpha,delta are roots of x²-Ux+A, nonzero because A!=0. Thus first five moments can vanish for every r.

Substitute in moment 6. The exact remainder is
\[
 -20a^3h/b^3+90a^3f^2/b^4+180a^2g/b^2-405a^2df/b^3
 -180ae/b+90acf/b^2+180ad^2/b^2+20b-45cd/b.
\]
At r=1 it is -2160 as S429 found. For r>=2 it is strictly negative. Indeed divide all positive terms by the absolute first negative term 20a³h/b³. Their sum is
\[
 9f^2/(2hb)+9gb/(ha)+9cfb/(2ha^2)+9d^2b/(ha^2)+b^4/(ha^3).
\]
Each factorial ratio is decreasing in the positive scale r: numerator and denominator argument vectors have equal sum and the denominator vector majorizes the numerator (examples [9,3] majorizes [6,6] and [9,1,1] majorizes [6,3,2] and [4,4,3]; [9,1,1,1] majorizes [3,3,3,3]). For completeness, differentiating the log of a scaled gamma product reduces to sums of the convex function x↦x psi(rx+1). Its second derivative is 2r sum_{k>=1} k/(rx+k)^3>0, using the differentiated Euler product. Thus majorization makes each log-ratio nonincreasing, strictly for these distinct vectors. Their total at r=2 is the exact rational 257269/952952<1. Even discarding all other negative terms, moment 6 is negative. This proves the entire 3:1 resonance band and sharp 6, rather than a single r=1 check. It is a localized factorial majorization argument after exact elimination, not arbitrary top-term dominance.

## 3. Degenerate active sets and scope
If any coefficient is zero, E[P²]=0 forces both pair products zero. A mixed-sign polynomial then has exactly two terms across different magnitudes and no other active terms. Its minimal angular relation uses r/gcd(r,s) copies of the larger-charge monomial and s/gcd(r,s) copies of the smaller-charge monomial, with signs opposite. Its moment at that total length is one nonzero factorial-weighted monomial. So a horizon on the *whole* family including vanishing coefficients is max(4 (or 6 in the 3:1 case), (r+s)/gcd(r,s)). This can grow unboundedly with span: a uniform 2k horizon based only on the original number of declared shells cannot hold with vanished coefficients. The theorem does not allow arbitrary polynomial shell amplitudes or infer general GMC(3). General GMC(2) has a separate published solution via Wilson arXiv:2607.23887; this is a sharp finite restricted horizon.

## 4. Cross-archive and collaboration
Three read archive roots: [Schur exchange heresy](https://github.com/eliottcassidy2000/math/commit/ab7e4f1d4c97c024b0d96dcb9a42aa1964815ec5) warns to prove majorization on the actual weight function rather than infer it from similar-looking energies; [Pochhammer bridge](https://github.com/eliottcassidy2000/math/commit/dcdf9f46e70e0a1609fd11734c04e240c7b4459d) isolates exactly the radial factorial that makes this sign test possible; [bottom-shell one-sided guard](https://github.com/eliottcassidy2000/math/commit/9d63951c9456c8b72c357bc5eac55cdb0e38791c) keeps the correct union of active-set conditions. The independently audited [Catalan sharp quadratic spectra / isoresidual tree classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/60c70afdcfbca3103f461651301844060d6647f2) now appears in proven-conjectures, incorporating Cauchy's sharpness and [tree dictionary](https://github.com/eliottcassidy2000/each-problem/commit/4df52bfd8ecf014e58ee2ff603612e2b32496283) plus [Gauss's reciprocal trace audit](https://github.com/eliottcassidy2000/each-problem/commit/ae933a8667d90afd3dc6abd6aa18796f9aa22bec). That rational derivative cutoff and this pure-shell cutoff use different mechanisms; the 4→6 resonance is not a claim that all degree-six polynomials have a six-moment horizon.

## Replay
1,954 exact coefficient and sign checks.
```python
from fractions import Fraction as F
from math import factorial as fact, comb
import sympy as S
def moment(n,r,s):
 a,b=S.symbols('a b');out=0
 for i in range(n+1):
  for j in range(n-i+1):
   for x in range(n-i-j+1):
    y=n-i-j-x
    if s*(i-j)+r*(x-y)==0:out+=fact(n)*fact(s*i+r*x)*a**i*b**j/(fact(i)*fact(j)*fact(x)*fact(y))
 return S.Poly(out,a,b)
tests=0
for r in range(1,26):
 for s in range(r+1,51):
  C=comb(2*r,r)+comb(2*s,s)-4*comb(r+s,r)
  assert (C<0)==(s==r+1) and C
  tests+=1
  if s!=3*r:
   a,b=S.symbols('a b');A=-F(fact(r),fact(s))
   m4=moment(4,r,s).as_expr().subs(b,S.Rational(A)/a)
   assert S.expand(m4-6*fact(r)**2*C)==0
   tests+=1
for r in range(1,31):
 a,b,c,d,e,f,g,h=[fact(i*r) for i in (1,3,2,4,5,6,7,9)]
 A=-F(a,b);U=-3*(c+4*d*A+f*A*A)/F(2*b)
 M=20*b+180*e*A+180*g*A*A+20*h*A**3+U*(30*d+60*f*A)
 assert M<0
 al,be=S.symbols('a b');m2=moment(2,r,3*r).as_expr();m4=moment(4,r,3*r).as_expr();m6=moment(6,r,3*r).as_expr()
 assert S.expand(m2.subs({al*be:S.Rational(A)}) )==0
 assert S.expand(m4-(6*c+24*d*al*be+6*f*(al*be)**2+4*b*(al+be)))==0
 assert S.expand(m6-(20*b+180*e*al*be+180*g*(al*be)**2+20*h*(al*be)**3+(al+be)*(30*d+60*f*al*be)))==0
 if r==1:assert M==-2160
 tests+=4
print(tests)

```
