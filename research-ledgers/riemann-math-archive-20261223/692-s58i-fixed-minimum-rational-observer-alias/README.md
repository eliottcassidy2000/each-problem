# Transfer 692 — a fixed-minimum CRT alias defeats every bounded rational observer

Sources: [death-star S58i](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1877-L1885) and [HYP-7750 handoff](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/agents/broadcast/MSG-2514-from-death-star-2026-07-19-death-star-s58i-rational-time.md). It suggests pigeonholing near-killers across k=13,...,26. The reciprocal witness bound is correct when written d_k=min_v min(v mod k,−v mod k), so M>=d_k/k. The empirical 94.9% success rate is not a uniform theorem; neither the sampled minimum 3/29 nor the proposed uniform gap follows from the sample.

We construct a strong obstruction to the proposed scale argument, then give an arbitrary-template inverse. These are high-margin sets that fool the witness observer, **not** counterexamples to the covering-core gap or LRC.

## 1. Retain a fixed minimum, every named residue, and make M arbitrarily close to 1/2

Let W={a=w1<w2<...<wn} be a primitive positive integer set, n>=3. Fix a finite denominator bank Q, accuracy epsilon>0 and any prescribed spread R. Let L be a common multiple of the denominators, a, and max W+1; in particular L>max W. Choose an odd prime P coprime to L so large that P>a/(2 epsilon), P>2a. Set p to the nearest integer to P/(2a), so 0<p<P, gcd(p,P)=1 and
```
||a p/P|| >= 1/2 - a/(2P).
```
Let z=p^{-1}(P−1)/2 mod P. For i>=2 choose x_i in [0,LP) by the explicit CRT:
```
x_i = w_i + L * ((z-w_i)*L^{-1} mod P).
```
Take a common C divisible by LP and larger than max(Ra,nLP,a); set V={a,C+x_2,...,C+x_n}. Distinctness holds because the x_i have the original distinct residues mod L. Also gcd(V)=1: any common prime divides a, hence L, and then would divide every original w_i, impossible. The minimum remains literally a. Each old named residue mod L is unchanged, so all exact rational phases for the specified denominator bank agree, including zero flags, owner labels and the full unit twists. Yet at the new rational time p/P, every high speed has norm (P−1)/(2P) and the low speed has the lower bound above. Thus M(V)>=1/2−a/(2P)>1/2−epsilon. The construction uses actual finite integers, not a free limiting phase assumption.

Its ratio max V/min V exceeds R. Moreover no dilated origin AP g{1,...,n} can contain two high points: if it did, their positive difference <LP would force g<LP, hence its largest element <nLP<C. It may contain at most one high point and the low point. Thus at least n−2 replacements (or 2(n−2) symmetric-difference sites) are needed to reach any such AP. In particular the far-from-AP constraint does not repair the rational observer.

This is stronger than using two widely separated real bands in Transfer 691: the minimum is fixed, the actual high phases are matched by CRT, and all old denominator rows are preserved. It shows that **the entire finite labeled residue transcript of every primitive template occurs at near-maximal M**, even with arbitrarily large spread.

## 2. All denominators, any bounded numerator, with no divisible speeds on the proposed scale bank

Specialize to W={1,...,12}. Let B>=1 be an arbitrary finite numerator budget and Q>=26 the desired denominator-bank height, then put N=max(Q,13B). In Section 1 take L=lcm(1,...,N), minimum a=1, and select P>N as large as desired, coprime to L. Here p=(P−1)/2, z=1. Every high speed is congruent to 1 mod P but congruent to its own original i mod L.

For every integer q<=N and **every** p' (including all unit twists),
```
min_(v∈V)||v p'/q|| = min_(1<=i<=12)||i p'/q|| <= 1/13.
```
The final inequality is the elementary circular pigeonhole bound for the 13 points 0,p'/q,...,12p'/q. For every q>N and p' between 1 and B, the named minimum 1 alone gives ||p'/q||=p'/q<= B/q<1/13. (The same holds for numerators within B of q by symmetry.) Therefore **no rational time of any denominator with reduced numerator at most B is a strict 1/13 witness**. Meanwhile M(V)>1/2−epsilon is proved with the new prime denominator P, numerator (P−1)/2. A numerator bound cannot be fixed independently of actual speed information.

For q in [2,12] V is covering because the speed with label q remains divisible by q. For q=13,...,N, NONE of its speeds is divisible by q. Nevertheless all unit twists fail, with the identical full residue register of the AP. This directly defeats the proposed [13,26] pigeonhole argument, including an attempted strengthening that excludes divisibility and insists on antipodal class coverage. One can enlarge N without weakening any of the conclusions. This does not refute a global gap theorem, since every constructed alias has large M. It refutes treating failure of the rational bank as a structural signature of near-tightness.

The same argument works for n and h=1/(n+1), with Q>=n+1 and N>= (n+1)B, using the n-speed AP. The count of replacements is n−2 as above.

## 3. Optional stronger minimum-height version with an actual common carrier

One can also make the minimum grow without losing the bounded-numerator obstruction. Set N=max(Q,13B), L0=lcm(1,...,N), a=12+k L0 with k large, and c a multiple of every integer up to 13aB, c>a² and c>120. Take V={a,c+1,...,c+11}. It is primitive (the high block contains consecutive integers) and spread, and no AP contains more than two of its points. For q<=N, its named residues agree with the 12-term AP (slow label12). For N<q<=13aB the speed c+1 has residue1, so all p'<=B give norm<=B/q<=1/13. For q>13aB the slow speed a alone gives ||a p'/q||<=aB/q<1/13.

A literal two-band witness is t nearest t0=1/(2a+10) on the half-phase grid t=(2j+1)/(2(c+6)). Then |t−t0|<=1/(2(c+6)); the high midpoint is half integral and high endpoints span only 10t. Hence
```
min_(v∈V)||vt|| >= a/(2a+10) - a/(2(c+6)),
```
which tends to 1/2 as a→∞. The previous CRT construction is more economical and fixes the minimum, but this version exhibits arbitrarily large minimum using a consecutive high block and certifies it by an explicit pair crossing.

## 4. Archive and peer connections

- [S60 spectral OCF / Schur-concavity](https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397) keeps exact spectral reads distinct from optimizing Hamilton counts. Here the entire residue transcript is kept exactly while the physical optimum changes.
- [S293 triangular wiggly cube](https://github.com/eliottcassidy2000/math/commit/33498bc66f5f044f208bcd6ef9b96b12ad5e7344) distinguishes the quotient's local coordinates from an actual labeled path. The AP replacement count is proved on the physical speeds, not inferred from their quotient resemblance.
- [S397 directed WOWII](https://github.com/eliottcassidy2000/math/commit/f7babe6a2a1848220f4dfce9661adc71aa39704d) proves a domination bound via the named source of a transitive set; here one fixed minimum guards the infinite tail of the numerator bank. A useful question is how to supplement that local guard with a height-sensitive search, while avoiding assuming any bound on primitive height.
- [S296 resonance shadows](https://github.com/eliottcassidy2000/math/commit/a0419d22c1e0fe30e3d1b645ecdc5ad15b2c7b67) specifies why covering removes clean 1/k witnesses. Our lifting theorem preserves even the twisted rational probes and exact absence of zeros at high moduli.
- [Fermat/Collatz terminating completions](https://app.slack.com/archives/C0CR5PHT4LR/p1798380774073989) give a peer parallel: finite modular and parity reads can coexist with a very different actual dynamical outcome. Here elementary CRT is enough to keep a complete old observer transcript while exhibiting a new height witness. This is not a reduction between the two conjectures.

Searches for rational witness / 13 / reciprocal scale in abstract-structures, numerology and translations found no indexed hits; the actual linked primary archive and peer records were consulted.

## 5. Reproduction

The direct CRT replay checks 6,741 named denominator transcripts on 300 arbitrary primitive templates, and 38,168 rational tests of the fixed-minimum AP alias for B=1,...,10. The common-carrier implementation independently checks 146,469 bounded-numerator/full-denominator probes and 4,143 arbitrary-template transcript checks. Replays use exact integers or rational fractions. The mathematics covers unbounded parameters, not merely the enumerated cases.

### r692crt.py

```python
from math import gcd,lcm,isqrt
from fractions import Fraction as F
from random import Random
def prime(n):
 return n>1 and all(n%d for d in range(2,isqrt(n)+1))
def make(W,Q,P=None):
 a=W[0];L=lcm(*range(1,Q+1),a,max(W)+1)
 if P is None:
  P=max(Q,max(W)+1,100*a)+1
  while not prime(P):P+=1
 assert gcd(L,P)==1
 p=round(F(P,2*a));z=((P-1)//2)*pow(p,-1,P)%P
 C=(len(W)+2)*L*P
 V=[a]+[C+w+L*((z-w)*pow(L,-1,P)%P) for w in W[1:]]
 assert len(set(V))==len(V) and gcd(*V)==1 and V[0]==a
 assert all(v%L==w%L for v,w in zip(V,W))
 def d(v):return min(v*p%P,-v*p%P)
 assert F(min(map(d,V)),P)>=F(1,2)-F(a,2*P)
 return V,p,P
def mm(V,p,q):return min(min(p*v%q,-p*v%q) for v in V)
r=Random(692);checks=0
for _ in range(300):
 while True:
  W=sorted(r.sample(range(1,40),r.randrange(3,13)))
  if gcd(*W)==1:break
 Q=r.randint(4,40);V,p,P=make(W,Q)
 for q in range(1,Q+1):
  assert [v%q for v in V]==[w%q for w in W];checks+=1
print('fixed-minimum arbitrary transcript',checks)
checks=0
for B in range(1,11):
 Q=max(26,13*B);V,p,P=make(list(range(1,13)),Q)
 for q in range(1,Q+1):
  if q>12:assert all(v%q for v in V)
  for x in range(q):
   assert 13*mm(V,x,q)<=q;checks+=1
 for q in range(Q+1,2*Q+1):
  for x in range(1,B+1):
   assert 13*mm(V,x,q)<=q;checks+=1
 assert F(mm(V,p,P),P)>F(49,100)
print('fixed-minimum AP alias',checks)
```

### r692.py

```python
from math import gcd,lcm
from fractions import Fraction as F
from random import Random
from itertools import combinations

def mod_margin(V,p,q):
 return min(min((p*v)%q,(-p*v)%q) for v in V)
def witness(V,a,rlo,rhi,c):
 e=rhi-rlo;C=2*c+rlo+rhi
 t0=F(1,2*a+e)
 J=F(C,2)*t0-F(1,2)
 j=round(J); t=F(2*j+1,C)
 lower=F(a,2*a+e)-F(max(2*a,e),2*C)
 exact=F(mod_margin(V,t.numerator,t.denominator),t.denominator)
 assert exact>=lower, (V,lower,exact)
 return exact
checks=0
for B in range(1,7):
 for Q in (13,19,26,40):
  N=max(Q,13*B); a=12
  cap=13*a*B; assert cap>=N
  C=lcm(*range(1,cap+1));c=C*(a*a//C+1)
  V=[a]+[c+i for i in range(1,12)]
  assert gcd(*V)==1 and c>120
  for q in range(1,N+1):
   assert sorted(v%q for v in V)==sorted(i%q for i in range(1,13))
   if q>12:assert all(v%q for v in V)
   for p in range(q):
    assert 13*mod_margin(V,p,q)<=q
    checks+=1
  for q in range(1,2*cap+1):
   for p in range(1,B+1):
    assert 13*mod_margin(V,p,q)<=q
    checks+=1
  assert witness(V,a,1,11,c)>F(1,3)
print('bounded numerator/full denominator checks',checks)
rng=Random(692);C=0
for _ in range(300):
 n=rng.randint(3,13)
 while True:
  W=sorted(rng.sample(range(1,50),n))
  if gcd(*W)==1:break
 Q=rng.randint(2,26);L=lcm(*range(1,Q+1))
 a=W[0]+L*100
 c=L*(a*a//L+1)
 while gcd(a,*[c+r for r in W[1:]])!=1:c+=L
 V=[a]+[c+r for r in W[1:]]
 assert gcd(*V)==1 and c>a*a
 assert c+W[1]>n*(W[-1]-W[1])
 for q in range(1,Q+1):
  assert [v%q for v in V]==[r%q for r in W]
  C+=1
 assert witness(V,a,W[1],W[-1],c)>F(49,100) or a<2500
print('arbitrary template transcript checks',C)
```
