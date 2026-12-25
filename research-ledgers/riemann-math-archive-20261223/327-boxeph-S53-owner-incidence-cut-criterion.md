# Transfer 327/5047 — Boxeph S53: short-dipole counterexample and owner-incidence spectral criterion

Source [S53 / HYP-7110](https://github.com/eliottcassidy2000/math/commit/76321fbd08f2ae51b9695439c2f60e0c8e72dc57). The source's 45-frame battery suggests an off-resonant sign law, invoking short cross-owner dipoles and cos near one. The source does not specify an exhaustive resonance predicate. We prove the short-dipole argument alone insufficient (even in the primitive physical case at the first harmonic), obtain an arbitrarily short folded-arc family with positive weighted cross, and replace the proposed qualitative argument with a graph/cycle-space certificate. The 45 reported measurements are not contradicted; their extrapolation needs an additional coherence hypothesis.

## A primitive short-arc witness at the first harmonic

E={0,2,4,5,6,7,9}, missing sector s=3, P=8820, w=11>9, gcd(w,P)=1. The actual R_3 endpoint sweep yields
[5/28,9/49) and [40/49,23/28),
with respective owners (4,7) and (7,4). All are unique, each endpoint is owned by precisely one positive speed, both arcs are cross-owner, each owner is individually balanced. Both physical arc lengths are 1/196. After folding at w=11, the starts/ends (in units 1/196) are (189,4) and (192,7), with both oriented lengths 11/196 and midpoint separation 3/196 on the circle.

For reciprocal two-owner dipoles with folded start phases x,y, oriented lengths α,β and midpoint gap δ=(x+α/2)−(y+β/2) modulo 1, the n=1 raw owner spectral cross is
2 Re(S_1 conjugate(S_2)) =
4 cos(π(α−β))[cos(2πδ)−cos(π(α+β))].
Proof: S_1=e(x)−e(y+β), S_2=e(y)−e(x+α); expand and use sum-to-product. In particular when α=β and the center distance is smaller than α (<1/2), the cross is positive. In this actual example it equals 4[cos(2π·3/196)−cos(2π·11/196)]>0. Thus the low band itself can already be constructive when *every* cross-owner arc has very small phase width. It is the relative midpoint mark that was missing.

For the full weighted Q/(4π²), the owner-4 current is a centered interval indicator of length 1/14; owner-7 has length 2/49, contained in the former. Therefore normalized diagonal D=1013/9604, cross=26/343, total Q=1741/9604, ratio 1741/1013. These are exact rational scores, no floating sign decision. Because owner charges are zero, the archive's raw and PSD diagonals coincide. This is a second clean primitive counterexample, specifically with short cross-owner arcs, distinct from transfer 326.

## Arbitrarily short folded arcs with positive global cross

Dilate the whole founder by d, so the physical R_3 pulls back under x→dx; the owner banks replicate with preserved unique ownership. Take w_d=196d+11. For example choose d=45k, 11∤k so gcd(w_d,8820d)=1 and w_d>9d. Since each arc has length 1/(196d), every folded oriented width is exactly 11/(196d) (arbitrarily small). Nevertheless the entire weighted score and diagonal stay those of the founder. The proof is the clean-frame measure-preserving current identity of transfer 326: multiplication by w_d permutes the d lifted endpoint copies, the base phases depend only on w_d mod196=11, and the centered balanced currents upstairs are pullbacks under x→dx. Thus positive cross persists while the largest folded arc goes to zero. The new family is nonprimitive; in Fourier terms dilution creates an exact d-frequency comb, so it does not refute a properly specified exclusion of all such combs. It does refute any criterion resting only on folded arc lengths, unit gcd, or cross-owner status.

## An exact incidence/cycle-space criterion for the low band

Make the owner multigraph with one directed edge per arc, from its start owner to its end owner. For now suppose all arcs cross-owner. Let B be its oriented incidence matrix (column e_p−e_q), U the unsigned incidence (e_p+e_q). At a given harmonic n and frame w choose real phase lifts a,b in turns for the two endpoints, z=e((a+b)/2), θ=π(b−a), c_j=z_j cos θ_j, s_j=z_j sin θ_j. Different lifts change factors together, not the endpoint phases. Then, exactly,
S=Bc−iUs,  Σ_e S_e=−2iΣ_j s_j,
X=|Σ_e S_e|²−Σ_e|S_e|²=4|Σ s_j|²−||Bc−iUs||².
The cross X is the quantity whose weighted sum enters the normalized Q−D. This identity includes the interference of different arc dipoles; the one-dipole sign alone is not enough.

Let σ be the smallest nonzero singular value of B (when there is at least one edge) and Π the orthogonal projection onto (ker B)^⊥ in arc space. By the reverse triangle inequality,
X ≤ 4|Σ s_j|²−[σ||Πc||−||Us||]_+².
In particular σ||Πc||≥||Us||+2|Σ s_j| certifies nonpositive cross at that harmonic. This is an exact named cycle-space test: short arcs make s small, but a circulation c∈ker B defeats the inference that ||Bc|| is large. If the owner multigraph is a forest (including absence of parallel-edge cycles), Π=I. With r edges, max degree Δ and |sinθ_j|≤η, we have ||U||≤√(2Δ) by row sums of UU^T, ||s||≤√r η, ||c||≥√r√(1−η²). A sufficient low-band condition is therefore
σ√(1−η²) ≥ (√(2Δ)+2√r)η.
For general graphs one needs the actual cut-space norm instead. This is a rigorous, quantitative replacement for the qualitative S53 short-dipole argument, not a claim that physical R_s graphs obey its hypothesis.

For P-point DFT, normalized full weighted cross is Σ_{n=1}^{P−1} X_n/(4P² sin²(πn/P)). If the above test certifies all min(n,P−n)≤K, then the remaining positive contribution is ≤M²/(8K), M=2r, since |ΣS_e|≤M and sin(πn/P)≥2min(n,P−n)/P. The negative certified terms can also be retained exactly. This tail bound is deliberately crude and does not settle the linear-diameter bound; sharpen it via the actual owner comb and the cut projection, rather than assuming a sign across every low mode.

## Verification and archive joins

Actual sweep searched short width cases, 103 low-band phase checks; 500 incidence numerical checks (498 certified), exact rationals on the founder and several dilation rungs through 180. The analytic identities above provide the proof; NumPy's SVD is merely a numerical replay of the inequality. Code below uses Python standard library and NumPy for that final check.

Fresh archive lenses:
- [Andrica triprime incidence singular-value fence](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/research/erdos-crypto-cycle-000154-Andrica-prime-spacing-singular-value-fence.md): use singular-value separation rather than entrywise inequalities. The new criterion is an owner-graph cut norm, not an arithmetic prime bound.
- [S20af cycle-space residual](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/04-computation/cycle_space_formulas_s20af.py) asks whether the part lost by score projection is read by cycle data. In this problem the actual kernel of the incidence projection is precisely where the short-dipole argument loses control.
- [THM-2350 owner-pivot dual dipole normal form](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/01-canon/theorems/THM-2350-owner-pivot-dual-dipole-normal-form.md): retain the oriented pair, rather than sum signless charges. The present cut-space identity is separate from the magnetic C13 connection.
- [Abstract structures: missed interaction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction); [numerology 11](https://github.com/eliottcassidy2000/numerology/blob/main/11/README.md) names unrelated homology modes and 11-clock. Here 11 is the literal clean frame/phase numerator, no numerological implication. [Translations: marked regular operator cutoff](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/regular-unweighted-tournament-operator-norm.md) likewise uses a marked compression rather than the unmarked spectrum.
- Euler's [duration-graph average variance](https://github.com/eliottcassidy2000/each-problem/commit/c92fb90fa0cd0f5141e85da3cec854a878561ee4) uses named joint strides rather than a worst-case scalar overlap. Here a midpoint difference makes the sign positive despite short widths; the circle current identity is exact, not a Poisson model.

```python
from fractions import Fraction as F
from math import lcm,gcd,pi,sin,cos
from collections import defaultdict,Counter
from random import Random
from itertools import combinations
def tape(C,s):
 P=7*lcm(*(e for e in C if e));moves=defaultdict(list);moves[0]=[]
 for e in C:
  if e:
   for k in range(1,7*e):moves[k*P//(7*e)].append(e)
 sec={e:0 for e in C};cnt=Counter(sec.values());prev=False;out=[];ties=0
 for x in sorted(moves):
  before=prev
  for e in moves[x]:
   cnt[sec[e]]-=1;sec[e]=(sec[e]+1)%7;cnt[sec[e]]+=1
  prev=all((cnt[j]==0)==(j==s) for j in range(7))
  if prev!=before:
   es=moves[x];assert es
   out.append((x,min(es),1 if prev else -1));ties+=len(es)>1
 assert not prev
 return P,out,ties
def arc_bank(out):
 return [(a,b,p,q)for (a,p,sg),(b,q,sg2) in zip(out[::2],out[1::2])]
def components(P,arcs,w,n=1):
 S=defaultdict(complex);B=defaultdict(complex);U=defaultdict(complex);Z=0j
 for a,b,p,q in arcs:
  x=2*pi*((w*n*a)%P)/P;y=2*pi*((w*n*b)%P)/P
  z=complex(cos((x+y)/2),sin((x+y)/2));c=z*cos((y-x)/2);s=z*sin((y-x)/2)
  B[p]+=c;B[q]-=c;U[p]+=s;U[q]+=s;Z+=s
  S[p]+=complex(cos(x),sin(x));S[q]-=complex(cos(y),sin(y))
 D=sum(abs(x)**2 for x in S.values());cross=abs(sum(S.values()))**2-D
 rhs=4*abs(Z)**2-sum(abs(B[e]-1j*U[e])**2 for e in S)
 assert abs(cross-rhs)<1e-8
 return cross,D
# find a physical short-arc counterexample at a low Fourier band, with unique cross owners
rng=Random(327);bank=[[0,1,2,3,4,5,t]for t in range(6,60)]
bank.extend([[0]+list(A)for A in combinations(range(1,10),6)])
bank.extend([[0]+sorted(rng.sample(range(1,100),6))for _ in range(600)])
best=None;checks=0
for C in bank:
 for s in range(1,7):
  P,t,nt=tape(C,s)
  if nt or len(t)<4 or len(t)>18:continue
  A=arc_bank(t)
  if any(p==q for a,b,p,q in A):continue
  for w in [w for w in range(max(C)+1,max(C)+300)if gcd(w,P)==1]+[rng.randrange(1,P)for _ in range(80)]:
   if w<=max(C)or gcd(w,P)>1:continue
   lens=[F(w*(b-a)%P,P) for a,b,p,q in A]
   size=max(lens)
   if size>=F(1,8):continue
   cr,D=components(P,A,w)
   checks+=1
   if cr>1e-9 and (best is None or size<best[0]):
    best=(size,C,s,P,w,A,lens,cr,D);print('BEST',best,flush=True)
print('checks',checks,'best',best)
def score(P,E,w):
 # balanced endpoint banks: directly evaluate half of -K kernel
 return -sum(F(s*t,2)*F((w*(a-b))%P,P)*(1-F((w*(a-b))%P,P))for a,e,s in E for b,f,t in E)
C=[0,2,4,5,6,7,9];P,T,nt=tape(C,3);A=arc_bank(T)
assert nt==0;assert all(p!=q for a,b,p,q in A)
D=sum(score(P,[v for v in T if v[1]==e],11)for e in {v[1]for v in T})
Q=score(P,T,11)
assert (Q,D)==(F(1741,9604),F(1013,9604))
print('exact Q,D',Q,D)
for d in [1,2,3,5,10,45,90,135,180]:
 w=196*d+11
 if gcd(w,P*d)>1:continue
 P1,T1,nt=tape([d*e for e in C],3)
 assert nt==0
 assert all(F(w*(b-a)%P1,P1)==F(11,196*d) for a,b,p,q in arc_bank(T1))
 # use independent current sweep rather than quadratic for large d
 def V(E):
  coords=defaultdict(int);coords[0]=coords[P1]=0
  for a,e,s in E:coords[w*a%P1]+=s
  level=mu=nu=0;xs=sorted(coords)
  for a,b in zip(xs,xs[1:]):
   level+=coords[a];mu+=level*(b-a);nu+=level*level*(b-a)
  return F(nu,P1)-F(mu*mu,P1*P1)
 assert V(T1)==Q
 assert sum(V([v for v in T1 if v[1]==e])for e in {v[1]for v in T1})==D
 print('dilation',d,'max folded arc',F(11,196*d))
# numerical replay of graph criterion on small random graphs and phases
import numpy as np
rng=Random(3271);tested=certified=0
for ii in range(500):
 v=rng.randrange(2,9); m=rng.randrange(1,10)
 pp,qq=zip(*[tuple(rng.sample(range(v),2))for _ in range(m)])
 B=np.zeros((v,m));U=np.zeros((v,m))
 for j,(p,q)in enumerate(zip(pp,qq)):
  B[p,j]=1;B[q,j]=-1;U[p,j]=U[q,j]=1
 angles=np.array([rng.random()*2*pi for _ in range(m)])
 width=np.array([rng.random()*.1 for _ in range(m)])
 z=np.exp(1j*angles);c=z*np.cos(width);s=z*np.sin(width)
 S=B@c-1j*U@s;cross=abs(S.sum())**2-float(np.vdot(S,S).real)
 L=np.linalg.svd(B,compute_uv=False);sigma=min(L[L>1e-10]);proj=np.linalg.pinv(B)@(B@c)
 bound=4*abs(s.sum())**2-max(0,sigma*np.linalg.norm(proj)-np.linalg.norm(U@s))**2
 assert cross<=bound+1e-9
 if sigma*np.linalg.norm(proj)>np.linalg.norm(U@s)+2*abs(s.sum()):
  assert cross<1e-9;certified+=1
 tested+=1
print('graph inequality checks',tested,'certified',certified)

```
