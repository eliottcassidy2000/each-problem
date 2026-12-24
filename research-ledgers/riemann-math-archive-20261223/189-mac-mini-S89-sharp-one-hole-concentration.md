# Rotation 189 — sharp concentration band on every one-hole near-AP ray

Source [mac-mini S89](https://github.com/eliottcassidy2000/math/commit/6d5860576e2f5fbf7fc3432b292ee075ffff7571) and its [concentration census](https://github.com/eliottcassidy2000/math/blob/6d5860576e2f5fbf7fc3432b292ee075ffff7571/04-computation/lrc14_conc_forbidden_band_macmini_S89.py) diagnose the ratio conc=7(1-L/G) for a named runner 1. The session's bounded sampling calls {1..11,13,84} closest to the wall in its tested families. We compute the exact all-height band on a different, infinite specified stratum. The archive's concentration is not an independent reduction of the general simultaneous loneliness problem; we keep numerator and denominator and their *shared* phase.

## Theorem
For h=2,...,13 let C=[1,13] minus h and append v>max(C), requiring every q=2,...,14 to divide some speed. Let G be safe time mass for the enlarged set after deleting speed 1, L the full safe mass, with threshold 1/14. Allow an arbitrary initial phase for v while all other runners are unshifted. Put c=7(1-L/G); at centered phase this equals the archive's 14 times the left endpoint mass divided by G, by reflection.

Across all these infinite divisor-covering rays:
- Centered phase: max c=126126/19561=6.4478298655..., attained **only h=6, v=98**. At that point L=1543/294294, G=19561/294294.
- Arbitrary last phase: max c=36036/5491=6.5627390275..., attained **only h=6, v=42**, with L=7/1716 and G=5491/84084. In the convention where frac(vt) is bad in [theta, theta+1/7] modulo 1, the complete maximizing phase set is [17/77,1/4] union [17/28,7/11].
Thus every such point satisfies L/G>=343/5491, strictly positive. The result does not claim a bound for arbitrary 13 speeds.

This separates even two nearby optimization goals. The archive's sampled near-AP family with h=12, v=84 has L=563/105105 and c=45045/6998=6.4368...; it is not the sharp concentration extremizer on these rays. In fact an analogous tail guard for L alone (included at the end of the replay) gives centered minimum 1543/294294, again at h=6,v=98, strictly below 563/105105. This corrects the sampled comparison without asserting a universal mass minimum. With independently translated final phase the h=6,v=42 location agrees with the previous one-phase mass minimum, but the ratio has its own maximal plateaux.

## Exact proof/checking algorithm
Let I be the core-safe disjoint interval union for C and J the core-safe union for C minus 1, before inserting v. Compute them by clipping with elementary rational intervals. Set A=|I|, B=|J|, r=#I, R=#J; p=1/7,s=6/7. Divisor coverage forces v to be a multiple of m=lcm of uncovered q. The m values are in the replay results below.

Define K(x)=s floor(x)+max(0,{x}-p). Then for the phase theta, the two masses are
```
L(v,theta)=sum_{[a,b] in I} (K(vb-theta)-K(va-theta))/v,
G(v,theta)=sum_{[a,b] in J} (K(vb-theta)-K(va-theta))/v.
```
This is exact for negative arguments too. Each mass is continuous affine between the points theta=va or va-p modulo 1, for every I or J endpoint a (use both banks). On each cell the ratio is fractional-linear and its derivative has constant sign (or is zero); if G>0 at the endpoints it is positive throughout. The minimum of L/G is consequently at a bank endpoint. A flat ratio cell attaining the minimum is identified by both endpoint ratios, which proves the two complete phase intervals above.

The finite-height reduction holds for every phase. Split v*[a,b] into full turns and a residual. Any residual interval of length f in [0,1] meets a bad window of length p in a quantity between max(0,f+p-1) and min(f,p); hence its discrepancy from pf is at most ps. Therefore
|L-sA|<=r ps/v, |G-sB|<=R ps/v.
Once we have one provisional ratio z<A/B, for v>(r+zR)ps/(s(A-zB)),
L-zG >= s(A-zB)-(r+zR)ps/v >0.
In particular G cannot be zero because 0<=L<=G, and every ratio is strictly greater than z. This proves that a finite scan up to floor(cutoff)+1 suffices without any speed cap assumption. The centered scan takes the first 100 multiples as provisional candidates; the shifted scan takes the first 8 and the complete phase bank for them. All provisional ratios lie strictly below A/B. Exact scan and tail therefore prove every claimed extremum and exclude any other height.

|hole|divisor m|centered max c|centered v|phase-max c|phase-max v|
|---:|---:|---:|---:|---:|---:|
|2|14|4368/803|42|8645/1541|14|
|3|14|1638/349|14,28|1638/349|14,28|
|4|14|5148/863|42|5148/863|42|
|5|14|60060/12197|14,28,42|60060/12197|14,28,42|
|6|14|126126/19561|98|36036/5491|42|
|7|14|154440/30233|14|154440/30233|14|
|8|56|18018/4045|56|18018/4045|56|
|9|126|648648/167879|378|61776/15923|126|
|10|70|135135/24331|70|135135/24331|70|
|11|154|32760/8633|154|32760/8633|154|
|12|84|45045/6998|84|45045/6998|84|
|13|182|83160/16517|182|83160/16517|182|

Centered run: 1362 ratio evaluations including provisional bank, greatest cutoff 6054 (hole 9). Shifted run: 2702 exact phase-bank evaluations, largest cutoff 2624. Both are finite certificates with exact rational arithmetic. Their independent numerator and denominator maxima alone would not recover the exact ratio.

## Archive cross-connections
- [Klein S126 Ostrowski ladder](https://github.com/eliottcassidy2000/math/commit/c7812b50933832ff8bd705a5279cc8b3628aa7ce) distinguishes named finite rungs and extrapolation; our uniform tail guard proves the unbounded conclusion in this one-hole ray.
- [Kershner/Eisenstein metric mismatch](https://github.com/eliottcassidy2000/math/commit/8ad759c3a796619ec80c715a17b09a2d4447fc6d) identifies how the same symmetry can carry two differently ordered metric functionals. Here absolute live mass, conditional concentration and maximal distance are likewise separate observables, even though the same interval geometry underlies them.
- [Path-cover compositional refinement](https://github.com/eliottcassidy2000/math/commit/6b6249342e2aa8fdd7563a74ba12634724d94f04) keeps more than scalar H to reconstruct a glued tournament. This ratio compiler likewise needs the paired I,J phase data, not a scalar tournament observer.
- [Hidden phase under conditioned count](https://github.com/eliottcassidy2000/abstract-structures/tree/main/conditioned-count-hidden-phase) gives a distinct stochastic conditional setting where dividing by a small event demands numerator control. Here no mixing assumption or independence is made. [98 cover peel and tournament order](https://github.com/eliottcassidy2000/numerology/blob/main/98/20261212-first-cover-peel-and-tournament-order98.md) is a numerical echo, here the unique centered extremizing speed. [Event variation dictionary](https://github.com/eliottcassidy2000/translations/blob/main/tail-moment-hull-to-event-variation-to-punctured-poles.md) records why retaining actual jumps provides small exact-remainder certificates.
- Peer [single-arc next-extreme law](https://github.com/eliottcassidy2000/each-problem/commit/b43d21118595e1a5882d6ee553ee04f517643be5) also uses named endpoint penalties to locate the next extremum. Here the two endpoint banks must be compared at the same phase because a different extremum could otherwise be selected for each.

Next question: can the two-dimensional fractional-linear arrangement for two independently shifted outsiders and an eleven-site core give an equally sharp conditional band? The single-shift proof does not infer positivity for all covering families.

## Exact replay (standalone)
```python
from fractions import Fraction as F
from math import floor,lcm
def clip(I,v,rho):
 J=[]
 for a,b in I:
  for j in range(floor(v*a),floor(v*b)+1):
   x=max(a,(j+rho)/v);y=min(b,(j+1-rho)/v)
   if x<y:J.append((x,y))
 return J
def core(C):
 I=[(F(0),F(1))]
 for v in C:I=clip(I,v,F(1,14))
 return I
p=F(1,7);s=1-p
def H(x):
 k=floor(x);x=x-k
 return s*k+max(F(0),min(F(13,14),x)-F(1,14))
def safe(I,v):return sum(H(v*b)-H(v*a) for a,b in I)/v
rows=[];n=0
for h in range(2,14):
 C=tuple(i for i in range(1,14) if i!=h)
 I=core(C);J=core(C[1:]);L=sum(b-a for a,b in I);G=sum(b-a for a,b in J)
 m=lcm(*(q for q in range(2,15) if not any(v%q==0 for v in C)))
 start=m*(max(C)//m+1)
 def ratio(v):
  g=safe(J,v)
  assert g>0
  return safe(I,v)/g
 R=min(ratio(v) for v in range(start,start+100*m,m))
 assert L-R*G>0
 cutoff= floor((len(I)+R*len(J))*p*s/(s*(L-R*G)))+1
 vals=[(ratio(v),v) for v in range(start,cutoff+1,m)]
 # also first seed bank, though tail implies no better beyond cutoff
 best=min(a for a,b in vals)
 ties=[v for a,v in vals if a==best]
 n+=100+len(vals)
 assert best<=R and all(best<ratio(v) for v in range(cutoff+m,cutoff+5*m,m))
 row=(h,m,cutoff,7*(1-best),ties,safe(I,ties[0]),safe(J,ties[0]))
 rows.append(row);print(row)
print('checks',n,'max',max(rows,key=lambda z:z[3]))
def shifted(I,v,theta):
 # frac(vt)-theta in [p,1] safe
 def K(x):
  k=floor(x);x=x-k
  return s*k+max(F(0),x-p)
 return sum(K(v*b-theta)-K(v*a-theta) for a,b in I)/v
def ratio_min(I,J,v):
 X={F(0)} | {(v*a-k)%1 for z in I+J for a in z for k in (0,p)}
 vals=[]
 for x in X:
  l=shifted(I,v,x);g=shifted(J,v,x)
  assert g>0
  vals.append((l/g,x,l,g))
 return min(vals),len(X)
rows=[];n=0
for h in range(2,14):
 C=tuple(i for i in range(1,14) if i!=h)
 I=core(C);J=core(C[1:]);L=sum(b-a for a,b in I);G=sum(b-a for a,b in J)
 m=lcm(*(q for q in range(2,15) if not any(v%q==0 for v in C)))
 start=m*(max(C)//m+1);cache={}
 def get(v):
  global n
  if v not in cache:
   a,b=ratio_min(I,J,v);cache[v]=a;n+=b
  return cache[v]
 R=min(get(v)[0] for v in range(start,start+8*m,m))
 assert L-R*G>0
 cutoff=floor((len(I)+R*len(J))*p*s/(s*(L-R*G)))+1
 vals=[(get(v),v) for v in range(start,cutoff+1,m)]
 best=min(a[0] for a,b in vals)
 ties=[(v,a[1],a[2],a[3]) for a,v in vals if a[0]==best]
 row=(h,m,cutoff,7*(1-best),ties)
 rows.append(row);print(row,flush=True)
print('checks',n,'max',max(rows,key=lambda z:z[3]))
# complete maximizing phase set at h=6,v=42
C=tuple(i for i in range(1,14) if i!=6);I=core(C);J=core(C[1:]);v=42
X=sorted({F(0),F(1)}|{(v*a-k)%1 for z in I+J for a in z for k in (0,p)})
z=F(7,1716)/F(5491,84084)
assert [(a,b) for a,b in zip(X,X[1:]) if all(shifted(I,v,x)==z*shifted(J,v,x) for x in (a,b))]==[(F(17,77),F(1,4)),(F(17,28),F(7,11))]
assert [x for x in X if shifted(I,v,x)==z*shifted(J,v,x)]==[F(17,77),F(1,4),F(17,28),F(7,11)]
# independently certify the centered mass minimum on these same rays
all_mass=[]
for h in range(2,14):
 C=tuple(i for i in range(1,14) if i!=h);I=core(C);A=sum(b-a for a,b in I)
 m=lcm(*(q for q in range(2,15) if not any(v%q==0 for v in C)));start=m*(max(C)//m+1)
 seed=min(safe(I,v) for v in range(start,start+50*m,m))
 assert seed<s*A
 T=floor(len(I)*p*s/(s*A-seed))+1
 all_mass.extend((safe(I,v),h,v) for v in range(start,T+1,m))
assert min(all_mass)==(F(1543,294294),6,98)
assert [(h,v) for l,h,v in all_mass if l==F(1543,294294)]==[(6,98)]
```
