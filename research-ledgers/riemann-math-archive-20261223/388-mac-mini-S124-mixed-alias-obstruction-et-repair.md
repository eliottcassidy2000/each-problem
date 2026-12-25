# Transfer 388 — Mac-mini S124: the spread-free ET claim fails on a mixed alias; exact repaired criterion

Source [S124 / THM-924](https://github.com/eliottcassidy2000/math/commit/1fdb3f2f12ebc23b5455314576b2c1fb6a8da6d0), notably its script vmax_glue_largespread_macmini_S124.py. We audit the actual midpoint-grid model used in the script, exhibit an infinite counterexample to the proposed single-coordinate nonresonance criterion, and prove a quantitative comparison under the correct **joint** no-alias hypothesis. No uniform positive floor for all admissible LRC14 shapes or full LRC14 closure follows.

## 1. The actual model

For fixed positive core speeds P and distinct integer offsets E containing zero, define G_P={x in the real circle: ||ux||>=1/14 for all u in P}. Let F(x) be the indicator of x in G_P and max cyclic gap of {e x mod1:e in E} strictly greater than 2/7. Define rho*=integral F and rho_V by averaging F at x_j=(j+1/2)/V, j=0,...,V-1. This is exactly the displayed script's indicator, but we evaluate rho* as a genuine integral rather than a second numerical grid.

The one-frequency Dirichlet identity for integer e does not imply the corresponding product indicator comparison: the Fourier characters of its multivariate form involve mixed combinations r+Σ h_i e_i. They can hit nonzero multiples of V while all single-coordinate frequencies and pair differences are far from small rational resonances.

## 2. Infinite explicit counterexample

Keep the source's core P={1,2,3} and k=4 offsets. Let a=floor((sqrt(2)-1)V)=isqrt(2V²)-V, E={0,a,V-a,2a}, for sufficiently large V. The three nonzero normalized offsets approach alpha,1-alpha,2alpha where alpha=sqrt(2)-1. All are irrational, as are every difference between two distinct normalized offsets. In particular eventually they avoid a fixed positive neighborhood of every rational with denominator bounded by any fixed Q (take the minimum distance for the finitely many limits/rationals). A single-coordinate resonance split and even one based additionally on pair differences classify this family as nonresonant. But the two labels a and V-a add to V.

At every midpoint-grid sample, write y={a x_j}. The four phases are
```
0, y, 1/2-y mod1, 2y mod1.
```
Reflection reduces y to [0,1/2]. For 0<=y<=1/4 all four points are in [0,1/2], so a gap >=1/2. For 1/4<=y<1/2 the sorted phases are 0,1/2-y,y,2y. Their gaps include y and 1-2y; the larger is >=1/3 (the endpoint y=1/2 can be checked directly). Hence all samples pass the gap gate with margin. rho_V is just the midpoint count in G_P, tending to |G_P|=29/42.

In the continuum, (x,{ax},{Vx}) converges in distribution to three independent uniform circle coordinates as V tends to infinity. Indeed for any nonzero integer character (r,s,t), the integrated character is zero unless r+sa+tV=0; if s or t nonzero the expression divided by V tends to s alpha+t !=0, and if both zero r is nonzero. Fourier approximation proves weak convergence; the core boundary and gap-test boundary have Haar measure zero. Conditional on y={ax}, the fourth phase {Vx-ax} is an independent uniform z. Thus the continuum limiting gap gate sees {0,y,2y,z}.

For y in [0,1/2], the three base gaps are y,y,1-2y. A fourth point can make all gaps <=2/7 only when 3/14<=y<=2/7: the two equal small gaps must be <=2/7 (if both are larger then one point cannot split both), and the remaining gap must be <=4/7. The allowed z interval then has length 4/7-(1-2y)=2y-3/7. Reflection doubles the contribution. The failure probability is exactly
```
2 integral_(3/14)^(2/7) (2y-3/7) dy = 1/98.
```
Therefore
```
rho* → (29/42)(97/98),    rho_V → 29/42,
rho_V-rho* → 29/4116 > 0.
```
In particular no spread-free C/V estimate holds under the archived coordinate nonresonance hypothesis, even strengthened to all pairwise differences. This is a bounded-away-from-zero discrepancy, not a failure of positivity (both densities are positive in this family).

Exact checks use all breakpoints for core walls and pair-phase collisions/gap-threshold walls; for each open cell its midpoint decides the indicator, with exact rational measure. Sample V=16001, a=6627: rho*=24023360391/35150414285 and rho_V=11048/16001; difference 3943987404289/562441778974285 approximately .00701226, so V times the error already exceeds 112. The analytic limit, not the finite check, proves divergence of the scaled error.

## 3. Correct exact-resonance computation

For offsets e_i the cluster-only midpoint phase word has period dividing Q=lcm_i(V/gcd(V,e_i)) = V/gcd(V,e_1,...,e_k). (The full tuple has exactly period Q.) A single offset with small denominator q does not imply the entire tuple has period q. Even if the tuple has period Q, the core mask in j need not.

Let C be the set of good cluster-only residue classes mod Q. For every core interval I and every r in C, count j=r+Q ell with (j+1/2)/V in I; simple integer endpoint inequalities give an exact answer. If G_P has R disjoint interval pieces (with closed endpoints if required), each such count differs from |I|V/Q by at most one. Thus
```
|rho_V - (|C|/Q)|G_P|| <= R |C|/V.
```
Exact endpoints are counted, including any isolated points. This is a finite residue gate plus a separate physical core gate, not a q-only period assertion. In the source's explicit V=4000 and E={0,1000,2000,3000}, every one of the four cluster residues passes; the entire joint good count is 69/100, not an integer multiple of 1/4. The same residue j=0 fails the core and j=288 passes. This accounts for the reported plateau while correcting its interpretation.

## 4. Quantitative repair with all mixed aliases

Lift to T^D with coordinates (x,y_1,...,y_(k-1)), where y_i=e_i x mod1 (zero offset fixed). Let mu be the continuum pushforward and nu the midpoint grid pushforward. For a Fourier character h=(r,h_1,...), set L(h)=r+Σ h_i e_i. Then
```
mu_hat(h)=1[L(h)=0],
nu_hat(h)=1[V divides L(h)]*(-1)^(L(h)/V).
```
Signs are unchanged if the usual negative exponential convention is used. Exact equality of all coefficients with infinity norm <H holds iff no such h has nonzero L(h) divisible by V. This is an exact finite arithmetic test on named combinations, including the r coordinate and exact zero relations (which are harmless). A bounded coordinate-denominator test does not imply it.

Suppose this mixed no-alias condition holds. Write G for the lifted good region. Let f+ be max(0,1-dist(z,G)/delta) and f- be min(1,dist(z,G^c)/delta), using the l1 circle metric. Then f-<=1_G<=f+, both 1/delta-Lipschitz. Their difference can be nonzero only within distance delta of the boundary. That boundary is contained in the core stripes ||ux||=1/14 and the directed pair-difference stripes y_i-y_j=±2/7 (gap reaches the threshold). Max cyclic gap is continuous, including collisions. Each nonzero integer frequency u or e_i-e_j pushes continuum x to Haar, so the measure of the delta-neighborhood is at most C delta, with C=4Σ_(u in P)u +8 binom(k,2): the first term charges shifts of ux, the second charges both possible pair threshold values. This bound does not require independence of the continuum coordinates.

Convolve f± with product Fejér kernels of order H. The one-dimensional kernel is normalized and <=min(H,1/(4H||t||²)); split at 1/H to obtain its first absolute circular moment <=(1+(log H)/2)/H. The uniform smoothing error for each envelope is at most D(1+(log H)/2)/(delta H). The convolution is a trigonometric polynomial supported on the exact low-mode bank |h_i|<H, so it has identical integrals under mu and nu. Compare upper and lower envelopes with their smoothed versions to get
```
|rho_V-rho*| <= C delta + 2D(1+(log H)/2)/(delta H).
```
Take delta=sqrt(2D(1+(log H)/2)/(C H)), capped if necessary, for a spread-free O_(P,k)(sqrt(log H/H)) bound under true mixed no-alias. This is not asserted to be rate-optimal. It proves convergence when the first mixed alias height tends to infinity and would preserve a separate uniform positive floor if such a floor were proved. In the counterexample the height-one mixed character (0,1,1,0) is already an alias. Thus an ET page needs a genuine joint lattice condition or an analysis on the resonant subgroup; the archived single-coordinate premise cannot supply it.

## 5. Three archive lenses and peer discussion

- [Residue alias versus exact return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md) / [Golay alias prime checks](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md): coordinate aliases may be absent while the combined register aliases. Here the nonzero return V becomes zero only in the grid, with a midpoint sign.
- [Seven-spacing Fourier-zero set](https://github.com/eliottcassidy2000/math/blob/51a8de535a727c2d43820eba219a653f77ff2e51/01-canon/theorems/THM-1200-two-sevens-parity-extension.md), via [numerology 7](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md): exact harmonic zeros are a physical register; seemingly irrational individual clocks need not exclude a mixed alias.
- [Projective signed quadratic register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md): a scalar retains the fixed-line count but forgets nonsplit orders. Analogously single-coordinate rates cannot reconstruct the multi-label phase tuple.
- Peer [partial-rotation small port kernel](https://github.com/eliottcassidy2000/each-problem/commit/c8bca9c99abe4cd6e206dc35e783919c00e6c9ad) distinguishes the local residue interaction from the physical flip field. Can its exact coset ledger support a joint-alias classification by an integer relation lattice rather than enumerating all small denominators separately?

## Replay (exact limiting areas and finite data)

```python
from fractions import Fraction as F
from itertools import combinations
from math import floor,ceil,gcd
T=F(2,7)
def frac(x):return x-floor(x)
def gapgood(ph):
 s=sorted(ph);return max([y-x for x,y in zip(s,s[1:])]+[1+s[0]-s[-1]])>T
# For 0,y,2y,z independent z: failure length of z, exact if only one long gap and gap <=2T.
def badmass(y):
 s=sorted((F(0),y,frac(2*y)));g=[b-a for a,b in zip(s,s[1:])]+[1+s[0]-s[-1]]
 big=[l for l in g if l>T]
 return 2*T-big[0] if len(big)==1 and big[0]<=2*T else F(0)
# Breakpoints when phases cross and gap crosses T or 2T.
# All gaps linear in y within [0,1/2],[1/2,1]. Derive using base formulas.
wall={F(0),F(1,2),F(1)}
for a,b in [(0,F(1,2)),(F(1,2),1)]:
 mid=(a+b)/2
 # sorted affine by midpoint and add cyclic last gap
 fs=[(0,0),(1,0),(2,-floor(2*mid))];fs.sort(key=lambda p:p[0]*mid+p[1]);fs.append((fs[0][0],fs[0][1]+1))
 for (p,q),(r,s) in zip(fs,fs[1:]):
  if r!=p:
   for t in (T,2*T):
    y=(t-(s-q))/(r-p)
    if a<y<b:wall.add(y)
wall=sorted(wall)
# midpoint quadrature exact for affine rule; jump at wall irrelevant
B=sum((b-a)*badmass((a+b)/2) for a,b in zip(wall,wall[1:]))
print('continuous failure',B,'success',1-B,'walls',wall)
# discrete: phases 0,y, frac(1/2-y), frac(2y); enumerate wrap/cross/gap threshold walls
W={F(0),F(1,2),F(1)}
for a,b in [(F(0),F(1,2)),(F(1,2),F(1))]:
 mid=(a+b)/2;fs=[(0,0),(1,0),(-1,F(1,2)-floor(F(1,2)-mid)),(2,-floor(2*mid))]
 for (p,q),(r,s) in combinations(fs,2):
  if p==r:continue
  for t in (F(0),T,-T,1-T,T-1):
   y=(t+s-q)/(p-r)
   if a<y<b:W.add(y)
W=sorted(W)
bad=[(a,b) for a,b in zip(W,W[1:]) if not gapgood((F(0),(a+b)/2,frac(F(1,2)-(a+b)/2),frac(a+b)))]
print('discrete failure',sum(b-a for a,b in bad),'intervals',bad)

```

```python
from fractions import Fraction as F
from math import isqrt,floor,ceil,gcd,lcm
from itertools import combinations
P=(1,2,3);T=F(2,7);lam=F(1,14)
def core(x):return all(min((u*x)%1,1-(u*x)%1)>=lam for u in P)
def good(x,E):
 if not core(x):return False
 p=sorted((e*x)%1 for e in E);return max([b-a for a,b in zip(p,p[1:])]+[1+p[0]-p[-1]])>T
def breaks(E):
 walls={F(0),F(1)}
 for u in P:
  for j in range(u):
   walls.add(F(14*j+1,14*u));walls.add(F(14*j+13,14*u))
 for d in set(abs(a-b) for a,b in combinations(E,2))-{0}:
  for j in range(d):
   walls.add(F(j,d));walls.add(F(7*j+2,7*d));walls.add(F(7*j+5,7*d))
 return sorted(walls)
def exact(V):
 a=isqrt(2*V*V)-V;E=(0,a,V-a,2*a)
 walls=breaks(E)
 integral=sum(y-x for x,y in zip(walls,walls[1:]) if good((x+y)/2,E))
 grid=F(sum(good(F(2*j+1,2*V),E) for j in range(V)),V)
 assert grid==F(sum(core(F(2*j+1,2*V)) for j in range(V)),V)
 return E,integral,grid,grid-integral
for V in (101,401,997,4001,16001):
 E,r,g,d=exact(V)
 print(V,E,'integral',r,'grid',g,'difference',d,float(d),'scaled',float(V*d),flush=True)
# core exact
walls=breaks(())
print('core mass',sum(y-x for x,y in zip(walls,walls[1:]) if core((x+y)/2)))

```
