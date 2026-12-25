# Transfer 326/5047 — Boxeph S52: actual clean-frame diagonal-dominance counterexample

Source [S52 / HYP-7109](https://github.com/eliottcassidy2000/math/commit/1491667fa51571718c4e936d984a7fa166d788e4). The reported negative cross term is an instance, not a universal sign. We refute Q_s≤Σ_e D_e on an actual primitive seven-site swing set, even with individually balanced owners, unique ownership of every endpoint, a unit frame larger than the diameter, and no ambiguity between the centered Fourier and raw quadratic conventions.

## Literal witness, exact covariance

Use E={0,1,2,3,4,5,13}, section s=1, P=7*lcm(E\{0})=5460. The swing set R_1 is the union of intervals with exactly six occupied sectors, missing sector 1. The actual boundary sweep gives
R_1=[3744/5460,3780/5460) ∪ [4740/5460,4836/5460)
   =[24/35,63/91) ∪ [79/91,31/35).
The four endpoints, with signs and owners, are
24/35   +   owner 5
63/91   −   owner 13
79/91   +   owner 13
31/35   −   owner 5.
Every owner is literal and unique: 7e times the named endpoint is an integer for precisely the listed e among positive speeds (check the reduced denominators). Each owner has one + and one −.

For balanced tape E, Q/(4π²)=Var H, H the folded signed current at phases {wp}. For owner 5 the centered current is the centered indicator of the positively oriented circular arc from {24w/35} to {31w/35}. For owner 13 it is the centered indicator of the arc from {79w/91} to {63w/91}. The diagonal D in this normalization is α(1−α)+β(1−β), lengths α,β of the two arcs; total Q/(4π²)=D+2(|A∩B|−αβ). This is exactly the archive raw K pairing as well, since each owner has total signed charge zero.

At w=17, both intervals are physical folded arcs: A has α=2/5, B has β=1/91 and B⊆A. Thus normalized cross =2(1−α)β=6/455>0, Q=54666/207025 and D=51936/207025 using normalized notation. In the source notation multiply both by 4π². Unit gcd(17,5460)=1 and 17>13. At w=1639 the effect is much larger: Q=121364/207025, D=63124/207025, Q/D=30341/15781≈1.9226. This invalidates the stated diagonal-only certificate even on the archive's familiar [0..5,t] family. It is not an LRC counterexample.

## Exact sign-reversing CRT involution, not a random effect

The endpoint denominator modulus is lcm(35,91)=455; all signed currents depend only on w mod455. The unit r=274 mod455 satisfies r≡29 mod35, r≡1 mod91 and r²≡1 mod455. It exchanges 24 and 31 mod35, fixing the entire other owner's tape mod91. Thus w↦rw negates the centered current of owner 5, fixes owner 13, preserves D, and reverses the cross exactly. The lift 1639 is a unit mod5460 (the unit action on mod455 is enough, irrespective of whether this chosen lift squares to 1 mod5460). Applying it twice returns all actual endpoint phases. This yields the stronger identity
Q(w)+Q(rw)=2D(w).
It is not merely an expected cancellation, and the ratio can be large. No unit frame can have zero covariance: α=u/5 with u∈{1,2,3,4}, β=v/91 with v≡−16w mod91. Scale possible overlap lengths by 455 and reduce mod13. The endpoint coordinates for owner 5 have residue 0 and for owner 13 have residues 5w (start) and 3w (end). An overlap length is one of zero, a contained interval α or β, the full-circle-union value α+β−1, or an end-minus-start across the two intervals. Their scaled residues modulo13 lie in {0,−2w,−5w,3w}. But the product overlap candidate 455αβ=uv has residues {−3w,−6w,−9w,−12w}, disjoint for unit w. Thus 2Cov never zero. Exactly half the unit frames are positive, half negative (576 each among 1,152 units mod5460). The exact finite maximum ratio is 30341/15781, minimum 1221/15781. These extrema are independently scanned, not claimed universal across all clusters.

More generally, if one common CRT frame permutation negates all centered currents in one block of an owner partition and fixes those in the other, the *between-block* cross sum reverses and the within-block energies stay fixed. This gives a sufficient structural sign-symmetry test; unlike total signed mass it requires the signed endpoint names. It does not say every physical bank admits such a split.

## Exact arbitrary-dilation survival at clean frames

For d≥1 replace every speed by d times itself. The swing set pulls back under x↦dx, so each owner bank replicates every endpoint p at (p+j)/d, j=0,…,d−1, with identical sign and owner d e. Unique ownership is preserved since integrality of 7de·(p+j)/d is equivalent to integrality of 7e p. For gcd(w,d)=1 multiplication of j by w permutes residues mod d. The folded signed atoms are therefore the d equally spaced preimages of every base phase {wp}; for balanced owners, the centered current upstairs is the pullback of the base centered current by x↦dx (the constants agree after centering). Every individual variance and pair covariance is unchanged by this measure-preserving map. Hence all ratios and signs above survive at clean w≡1639 mod5460 coprime to d. CRT chooses such w larger than 13d, avoiding the primes dividing d not already dividing 5460. This is an infinite nonprimitive counterexample family in addition to the primitive founder. It does not establish arbitrarily large *primitive* counterexamples.

The source's second theme (2-page half-law versus Guy optimum) was already developed in transfers 311–313; no new page-drawing assertion is needed to correct the signed target. K6 closure needs its own missing-pattern data, distinct from the pair-trace correction in transfer 325.

## Exact replay and archive joins

The sweep follows the archive's [ownership definition](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/04-computation/sign_equidistribution_owner_descent_klein_S314.py), with literal rational integer phases. Search 976 clean frames until balanced unique-owner counterexample, 408 positive normalized cross hits (not all have balanced owners); independent pair-sum verification of every 1,152 unit frame on the founder; exact sign reversal and dilation replay through d=20. The nonzero-charge code also computes the raw diagonal separately to avoid conflating two conventions.

Three fresh archive lenses:
- [Petersen 45 / signed CRT Baer height](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/petersen45-signed-crt-baer-height-and-oriented-read.md): the mixed local involution uses a common seam rather than one global sign; here the mod7 shared seam permits the mod35 swap and mod91 identity simultaneously.
- [Elliptic interval covariance spectrum](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/euler-elliptic-interval-covariance-spectrum.md): interval geometry yields exact covariance modes; here the two literal arcs give the cross sign, not an ensemble spectrum.
- [Mac-mini S159 sign-reversing tournament engine](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/07-reflections/the-sign-reversing-tournament-involution-as-a-repo-wide-engine-macmini-S159.md): cancellation via involution with named inputs is the same proof move; it does not establish Rédei by this affine frame construction.
- [Abstract structures: across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/cross-fold-seams), [numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md) (13 is the exceptional mover here, shared number not a theorem), [translations: projective signed quadratic register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md). These all distinguish a preserved mark from a lossy scalar read.
- Peer Parmenides's [seven-path residual under Kemeny blowup](https://github.com/eliottcassidy2000/each-problem/commit/cba17818f73431c70b381b155f98a6ae779daa71) likewise separates transportable aggregate from named path data; here the dilation preserves the exact marked covariance, because it is a measure-preserving pullback, not an arbitrary tournament inflation.

```python
from fractions import Fraction as F
from math import lcm,gcd
from itertools import combinations
from collections import defaultdict,Counter
from random import Random

def banks(C,s,rule='min'):
 P=7*lcm(*(e for e in C if e));moves=defaultdict(list);moves[0]=[]
 for e in C:
  if e:
   for k in range(1,7*e):moves[k*P//(7*e)].append(e)
 sec={e:0 for e in C};cnt=Counter(sec.values());prev=False;out=defaultdict(list);ties=0
 for x in sorted(moves):
  before=prev
  for e in moves[x]:
   cnt[sec[e]]-=1;sec[e]=(sec[e]+1)%7;cnt[sec[e]]+=1
  prev=all((cnt[j]==0)==(j==s) for j in range(7))
  if prev!=before:
   es=moves[x];assert es
   e=min(es) if rule=='min' else max(es)
   out[e].append((x,1 if prev else -1));ties+=len(es)>1
 assert not prev
 return P,dict(out),ties

def V(P,E,w):
 # variance of centered staircase after folding, incl nonzero owner charge
 ds=defaultdict(int);ds[0]=ds[P]=0
 for p,a in E:ds[w*p%P]+=a
 s=sum(a for p,a in E);v=0;I1=I2=0;xs=sorted(ds)
 # numerator: mean=I1/(2P), second=I2/(3P)
 # H=u-s*x/P
 for a,b in zip(xs,xs[1:]):
  v+=ds[a];I1+=2*P*v*(b-a)-s*(b*b-a*a)
  I2+=3*P*P*v*v*(b-a)-3*P*v*s*(b*b-a*a)+s*s*(b**3-a**3)
 return F(I2,3*P**3)-F(I1*I1,4*P**4)-F(s*s,12*P*P)
def scores(P,B,w):
 T=sum(B.values(),[]);q=V(P,T,w);D=sum(V(P,E,w)for E in B.values());sigma2=sum(sum(a for p,a in E)**2 for E in B.values())
 raw=D-F((P*P-1)*sigma2,12*P*P)
 return q,D,raw

def direct(P,E,w):
 return -sum(F(a*b,2)*F((w*(p-q))%P,P)*(1-F((w*(p-q))%P,P))for p,a in E for q,b in E)
rng=Random(326);first=None;clean=None;balanced=None;allunique=None;checks=0;hits=0
Cbank=[[0,1,2,3,4,5,t]for t in range(6,30)]
Cbank.extend([ [0]+list(A)for A in combinations(range(1,10),6)])
Cbank.extend([[0]+sorted(rng.sample(range(1,45),6)) for _ in range(200)])
for C in Cbank:
 for s in range(1,7):
  P,B,nt=banks(C,s);M=sum(map(len,B.values()))
  if M<4:continue
  Ws=[w for w in range(max(C)+1,min(P,max(C)+100))if gcd(w,P)==1]
  for w in Ws[:25]:
   q,D,raw=scores(P,B,w)
   checks+=1
   if q>D:
    hits+=1
    data=(C,s,P,w,B,nt,q,D,raw)
    if first is None:first=data;print('FIRST',first,flush=True)
    if nt==0 and allunique is None:allunique=data;print('UNIQUE',data,flush=True)
    if all(sum(a for p,a in E)==0 for E in B.values()) and balanced is None:
     balanced=data;print('BALANCED',data,flush=True)
    if nt==0 and all(sum(a for p,a in E)==0 for E in B.values()) and clean is None:
     clean=data;print('CLEAN',data,flush=True)
   if checks%1000==0:
    T=sum(B.values(),[]);assert direct(P,T,w)==q
    assert sum(direct(P,E,w) for E in B.values())==raw
  if clean:break
 if clean:break
print('checks',checks,'positive',hits)
C=[0,1,2,3,4,5,13];P,B,nt=banks(C,1);assert nt==0
scorelist=[];count=Counter()
for w in range(1,P):
 if gcd(w,P)!=1:continue
 q,D,raw=scores(P,B,w)
 assert direct(P,sum(B.values(),[]),w)==q
 assert sum(direct(P,E,w)for E in B.values())==D
 count[(q>D)-(q<D)]+=1
 scorelist.append((q/D,w,q,D))
print('unit distribution',count,'max ratio',max(scorelist),'min ratio',min(scorelist))
# all clean dilation frames reduce to base score, test both owners individually
for d in range(1,21):
 P1,B1,nt=banks([d*e for e in C],1)
 for k in range(20):
  w=17+P*k
  if w<=13*d or gcd(w,P1)>1:continue
  assert scores(P1,B1,w)[:2]==scores(P,B,w)[:2]
print('dilation replay through 20')
R=1639
assert gcd(R,P)==1 and R%35==29 and R%91==1
for w in range(1,P):
 if gcd(w,P)==1:
  q,D,_=scores(P,B,w);qq,DD,_=scores(P,B,R*w)
  assert DD==D and q+qq==2*D and q!=D
print('sign reversing unit involution',R,'positive witness',scores(P,B,R))

```
