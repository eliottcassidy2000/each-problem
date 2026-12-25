# Transfer 320 / 5,047 — boxeph S46: eliminate the whole spectral certificate assembly by an exact sorted signed-current sweep

Source: [S46](https://github.com/eliottcassidy2000/math/commit/01b4b38c7c41a12e773142ab6874c870c47aaf96), the slice-interior Parseval lemma. Its 636x measured gain replaces a per-slice amplitude cap by the actual coset energy. We retain the correct coset identity but can go further: [THM-880](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-880-large-theta-lemma-Qs-bilinear.md)'s exact Bernoulli bilinear form and [THM-892](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-892-invariant-mean-qs-closed-form.md)'s exact cosecant kernel together admit an exact O(M log M) signed-current algorithm for a fixed frame w. No period scan, no O(M²) coincident-pair scan, no comb/tail split and no Cauchy–Schwarz cross loss are needed. The uniform analytic bound across all clusters and frames is a separate question and is not proved by this.

## 1. Entire weighted score as a variance

Let P be the common integer endpoint denominator, and signed endpoints at p_i/P carry weight eps_i. Write sigma=sum eps_i, S(m)=sum eps_i exp(2pi i m p_i/P), and define

    Q_P(w)=(pi²/P²) sum_{n=1}^{P-1} csc²(pi n/P) |S(nw)|².

A whole section's endpoint measure has sigma=0; an individual owner subset need not. Define y_i={w p_i/P}, and the periodic signed primitive

    H_w(x)=sum_{y_i <= x} eps_i - sigma x,    0<=x<1.

In the circle distribution sense dH=Σ eps_i delta_{y_i}-sigma dx, including its jump at 0. Therefore for every nonzero integer k, Fourier integration gives the absolute squared coefficient of H as |S(kw)|²/(4pi² k²). Parseval implies

    4 pi² Var(H_w) = sum_{k!=0} |S(kw)|²/k².

Group k modulo P. For nonzero residues n, sum of 1/k² over k≡n mod P equals (pi²/P²)csc²(pi n/P); for k multiple of P, k!=0, S(kw)=sigma and the contribution is pi² sigma²/(3P²). Consequently the exact formula, INCLUDING nonzero-net owner charges, is

    Q_P(w)/(4pi²) = Var(H_w) - sigma²/(12 P²).

For a whole balanced section the correction vanishes. This also follows by expanding the known Bernoulli bilinear form; the advantage here is computational complexity and explicit charge treatment. It holds for nonunit w, including w=0. If g=gcd(P,w) and P'=P/g, aggregate endpoints at reduced residues (w/g)p_i mod P'. The same H_w results, so Q_P/(4pi²) differs from the reduced score only by sigma²/12*(1/P'²-1/P²); for balanced charges they are IDENTICAL.

## 2. Exact sweep and cross terms

Sort the integers z_i=w p_i mod P, merge coincident signed charges, and sweep from 0 to P. On (a,b) between successive normalized event locations, write u for the cumulative sum of signed charges, so H(x)=u-sigma x. Its two integrals are explicitly

    mu += u(b-a) - sigma(b²-a²)/2,
    nu += u²(b-a) - u sigma(b²-a²) + sigma²(b³-a³)/3.

Then Q_P/(4pi²)=nu-mu²-sigma²/(12P²). For a balanced section this is just the exact rational variance of the cumulative integer staircase. The cost is O(M log M) operations and O(M) storage, with integer bit complexity depending on log P and log w rather than P itself. For owner lists E,F with masses sigma_E,sigma_F, the real bilinear term normalized by 4pi² is

    Cov(H_E,H_F) - sigma_E sigma_F/(12P²).

Compute all owner cross terms by polarizing the exact sweep, or by a single merged event sort with vector prefix charges and covariance accumulation. Thus no cross-term sign is discarded. For total sigma=0, this is also the minimum-energy current with the prescribed circle divergence: on a P-cycle the divergence equation predetermines currents up to a constant, and subtracting the mean is the exact minimizing circulation. This is the literal Green-function companion to the archived arc-Green theme, not a book-drawing theorem.

## 3. The original coset bonus as seven cyclic polynomials

For owner e, j labels its points j/(7e), and common P is a multiple of 7e. Write the signed coefficient a_c(h) at j=c+7h, c=0,...,6, h mod e, and B_c(X)=Σ_h a_c(h)X^h in Z[X]/(X^e-1). Then S46's twisted coincidence sum is exactly

    C_hat_e(r) = Σ_c |B_c(exp(2pi i r/e))|².

Indeed inside one class c the phase exp(2pi i rc/(7e)) cancels after taking the squared modulus. Equivalently the entire slice register is the polynomial

    A_e(X)=Σ_c B_c(X) B_c(X^(-1)) mod (X^e-1),

evaluated on the e-th roots. Grouping the coset m=r+e u, the geometric sum over u kills j-j' not divisible by 7 (since 7|P/e) and multiplies the rest by P/e, giving the original S46 equality. The quadratic coincidence scan is not necessary: all seven coefficients may be grouped in linear time in endpoint input size, and cyclic polynomial products compute the exact integer autocorrelation, e.g. by exact integer polynomial multiplication. For a single slice one can just evaluate the seven grouped sums. Even when the phase is complex, its autocorrelation coefficient vector is integral. This is a stronger unweighted slice implementation, separate from the exact whole weighted sweep.

## 4. Test results and limitations

1,500 exact pair-form comparisons on arbitrary signed endpoint multisets (including nonzero charge and nonunits) and numerical trigonometric comparisons to 1e-8; 168 exact actual section/quotient replays; 100 further finite owner autocorrelation banks. For actual core {0,41,43,47,53,59,61,67}, P=7,412,773,481,323 and section R_3 has 148 signed endpoints. The exact sweep obtains normalized Q_P/(4pi²) at w=79 as 3647252788340157779470374/900806732547631295570989. At w=P/7 it is 2376/49, reflecting resonance. Both independently agreed with the rational Bernoulli pair form without reading P spectral entries. The 636x observed upper-bound gain in the source is not itself a uniform bound. The exact algorithm evaluates any finite frame; it does not close the unbounded core search, all-frame O(M) claim or LRC(14).

## Cross-archive and active translations

* [Signed Collatz complete-block renewal survival](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-zrc-signed-block-renewal-survival-rate.md): rotate after a minimal cumulative charge to expose the correct signed path; here the mean circulation rather than a componentwise tail is the invariant. No Collatz descent consequence.
* [Gilbreath flat endpoint checksum and binary runs](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath_arbitrary_depth_endpoint_checksum_binary_runs_20261214.md): keep the actual endpoint coefficients and use a compressed generating polynomial, rather than a raw length census.
* [Cumulative signed-cycle audit](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/overnight2_20260906_signed_cycle_audit.md): exact cumulative coordinates and a full finite base can bypass much larger transform scans; our exact current sweep is a different instance of that decision.
* [Phase to spectral compression](https://github.com/eliottcassidy2000/abstract-structures/blob/main/phase-to-spectral-compression/README.md) and [named bank to positive kernel](https://github.com/eliottcassidy2000/translations/blob/main/staircase-named-bank-to-positive-kernel-transport.md) distinguish what the Gram representation preserves from what a trace loses. Here whole weighted score is preserved exactly, including cross terms, but endpoint owner identities must be kept if wanting the decomposition.
* [636 Schläfli page cap and chain audit](https://github.com/eliottcassidy2000/numerology/blob/main/636/schlafli-page-cap-and-chain-normalization-audit.md) contrasts 636 as an extremal count, and as finite validation pattern count, with S46's rounded 636x measured gain. These are numerical echoes, not common invariants.
* Peer [optimal diluted Hamilton planting](https://github.com/eliottcassidy2000/each-problem/commit/51c3c34d7b365df4ffd877fe66125f3c4fe650a4) cancels a specified score shell before pricing the residual. Here subtracting mean circulation is an exact projection, not a heuristic reduction of norm; neither comparison gives an unrestricted extremal proof.

## Reproducible replay

The integral and Bernoulli comparisons use Fraction exactly; separate csc² and autocorrelation comparisons are explicitly numerical. The proof is independent of numerical trigonometry and no Lean verification is claimed.

```python
from fractions import Fraction as F
from collections import defaultdict
from math import lcm,gcd,pi,sin
from cmath import exp
from random import Random
# normalized by 4 pi^2; both exact integrals via sorted signed events
def moments(P,E,w):
 d=defaultdict(int);d[0]=d[P]=0
 for p,a in E:d[w*p%P]+=a
 s=sum(a for p,a in E)
 u=0;mu=nu=F(0);xs=sorted(d)
 for a,b in zip(xs,xs[1:]):
  u+=d[a]
  A,B=F(a,P),F(b,P)
  mu+=u*(B-A)-s*(B*B-A*A)/2
  nu+=u*u*(B-A)-u*s*(B*B-A*A)+s*s*(B**3-A**3)/3
 return mu,nu
def Q(P,E,w):
 mu,nu=moments(P,E,w);s=sum(a for p,a in E)
 return nu-mu*mu-F(s*s,12*P*P)
def pair(P,E,w):
 s=sum(a for p,a in E)
 def B2(x):return x*x-x+F(1,6)
 return sum(F(a*b,2)*B2(F((w*(p-q))%P,P)) for p,a in E for q,b in E)-F(s*s,12*P*P)
def spectral(P,E,w):
 return sum(abs(sum(a*exp(2j*pi*n*w*p/P) for p,a in E))**2/sin(pi*n/P)**2 for n in range(1,P))/(4*P*P)
def covariance(P,E,F0,w):
 return (Q(P,E+F0,w)-Q(P,E,w)-Q(P,F0,w))/2
rng=Random(320)
for _ in range(500):
 P=rng.randint(2,90);w=rng.randrange(2*P)
 A=[(rng.randrange(P),rng.choice([-2,-1,1,2])) for _ in range(rng.randrange(1,13))]
 B=[(rng.randrange(P),rng.choice([-2,-1,1,2])) for _ in range(rng.randrange(1,13))]
 for E in [A,B,A+B]:
  val=Q(P,E,w);assert val==pair(P,E,w)
  assert abs(float(val)-spectral(P,E,w))<1e-8
 assert covariance(P,A,B,w)**2<=Q(P,A,w)*Q(P,B,w)
print('random exact pair and numerical spectral checks',1500)
def events(C,s):
 # anchored core; produce signed section endpoints for R_s
 P=7*lcm(*(e for e in C if e)); moves=defaultdict(list);moves[0]=[]
 for e in C:
  if e:
   for k in range(1,7*e):moves[k*P//(7*e)].append(e)
 sec={e:0 for e in C};cnt=Counter(sec.values())
 prev=False;out=[]
 for x in sorted(moves):
  before=prev
  for e in moves[x]:
   cnt[sec[e]]-=1;sec[e]=(sec[e]+1)%7;cnt[sec[e]]+=1
  prev=all((cnt[j]==0)==(j==s) for j in range(7))
  if prev!=before:out.append((x,1 if prev else -1))
 if prev:out.append((0,-1))
 assert sum(a for p,a in out)==0
 return P,out
from collections import Counter
checks=0
for C in [[0,1,2,3,4,5,6],[0,1,2,3,4,5,23],[0,1,2,3,4,11,13],[0,2,4,6,8,10,13]]:
 for s in range(1,7):
  P,E=events(C,s)
  for w in [0,1,2,7,13,21,P//7]:
   assert Q(P,E,w)==pair(P,E,w)
   d=gcd(P,w);P1=P//d
   E1=[(w//d*p%P1,a) for p,a in E]
   assert Q(P,E,w)==Q(P1,E1,1)
   checks+=1
print('actual sections and nonunit quotient checks',checks)
C=[0,41,43,47,53,59,61,67]
P,E=events(C,3)
print('large period',P,'endpoints',len(E))
for w in [1,2,13,79,1009,P//7]:
 val=Q(P,E,w);assert val==pair(P,E,w);print(w,val)
# owner slice autocorrelation, exact integer coefficient plus numerical root-of-unity replay
for _ in range(100):
 e=rng.randrange(1,25);P=7*e*rng.randrange(1,7)
 E=[(rng.randrange(7*e),rng.choice([-1,1])) for _ in range(rng.randrange(1,20))]
 C=[defaultdict(int) for _ in range(7)]
 for j,a in E:C[j%7][j//7]+=a
 N=[0]*e
 for dic in C:
  for a,x in dic.items():
   for b,y in dic.items():N[(a-b)%e]+=x*y
 for r in range(e):
  h=sum(N[j]*exp(2j*pi*r*j/e) for j in range(e))
  direct=sum(abs(sum(a*exp(2j*pi*m*j/(7*e)) for j,a in E))**2 for m in range(r,P,e))
  assert abs(h*(P//e)-direct)<1e-8
print('100 owner autocorrelation banks')

```
