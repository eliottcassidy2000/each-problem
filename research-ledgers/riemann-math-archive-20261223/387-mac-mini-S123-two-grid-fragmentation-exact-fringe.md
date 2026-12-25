# Transfer 387 — Mac-mini S123: exact two-grid fragmentation and a marked fringe recursion

Source [S123 / THM-922 and FragmentationLemma.lean](https://github.com/eliottcassidy2000/math/commit/c3f29b06985633be5546eee591694041d509c57f). The source's formalization is a draft with two sorry placeholders. No new Lean kernel check is claimed. We give a direct sharp continuous fragmentation proof, correct its proposed grid-count step, and solve the exact connected two-grid covering problem at arbitrary positive integer speeds, with a constant-size phase test.

## 1. Audit of the 55-triple sign-off and Lean draft

Replaying the cross-product bank of S120 with rational breakpoint integration (as in [transfer 384](https://github.com/eliottcassidy2000/each-problem/commit/5d6b57a4b7221253197b52f049f0af19a119bdae)) finds exactly 55 primitive triples with largest speed >60, all <=66. The maximum there is **10914121/28182000** at (11,60,61), approximately .38726. No Fourier error is needed for that band. The named small bank is safe, but the [prior exact absolute-tail witness](https://github.com/eliottcassidy2000/each-problem/commit/8c0d61256aa2b3dfe184c690990e3831b53b5d08) disproves THM-920's universal .02 remainder used for the still-infinite complement. The [rigorous cutoff to 8614](https://github.com/eliottcassidy2000/each-problem/commit/cccef366d7c0c03ad1e784e8fd818d9182896793) applies; it does not certify that complement. The separate THM-910 projected sign proof is not a proof of the exact 84-weight triple inequality. No full LRC14 closure is claimed.

In FragmentationLemma.lean the proposed step says at most floor(Lw)+1 grid arcs meet an interval of length L. False even at lam=1/13: w=1 and I=[1/20,19/20], L=9/10 meet both arcs centered 0 and 1, while the stated bound is 1. They are *partial* arcs. Merely counting pieces and charging their full area is not a proof. Use the following period decomposition instead.

## 2. Sharp one-grid bound, including exact killer budget

Let B_w={x: distance(wx,Z)<lambda}, w integer >=1 and b=2lambda with 0<b<1. Endpoints are open. For any interval length L, set wL=q+r with integer q>=0 and 0<=r<1. Every full period has bad measure b/w. A final fractional-period interval intersects the circular bad arc in measure at most min(b,r)/w. Thus the exact maximum over position of I is
```
(b q + min(b,r))/w = bL + (min(b,r)-br)/w.
```
It is attained by placing the fractional arc inside the bad arc or containing it, according to which is smaller. Consequently the sharp phase-uniform linear bound is bL+b(1-b)/w (the residual maximized at r=b). This independently recovers the sharper form in transfer 378, and implies the source's weaker b(L+1/w). If lambda>=1/2, the source weaker inequality follows just from measure<=L.

For a finite family of j grids with jb<1 covering a connected interval, measure subadditivity then gives
```
 L <= B_global = b(1-b) Σ_i 1/w_i / (1-jb).
```
This safely holds for open or closed cover endpoints in measure; a closed interval of length equal to an open connected component is not contained. Do not use raw arc-counting or confuse the positive-measure interval with a sole surviving point. The sharp one-grid formula is an ordinary mathematical proof, not formal Lean completion.

## 3. Exact longest component of the union of two bad grids

Assume 0<lambda<1/4 and 1<=w<v. The slow grid's neighboring bad arcs are separated by gap (1-b)/w>b/v. A fast-grid component is one arc of length b/v, too short to join two slow arcs. As fast arcs are mutually disjoint, every connected component of B_w ∪ B_v touching a slow arc contains exactly one slow arc. The only possible outward extensions are its two fast-grid endpoint fringes; fast arcs wholly inside contribute no length. Isolated fast arcs are shorter than a slow arc.

Scale the coordinate by v. For slow center k/w, the scaled center runs over s=l/Q mod 1, Q=w/gcd(w,v), and half-width A=lambda v/w. Let nearest-integer centered residue d(y)=y-floor(y+1/2) in [-1/2,1/2). Define
```
E_-(y)=lambda+d(y) if |d(y)|<lambda, else 0,
E_+(y)=lambda-d(y) if |d(y)|<lambda, else 0.
```
Then the exact maximum component length is
```
B_2(w,v)=max_(l=0,...,Q-1) [2A+E_-(l/Q-A)+E_+(l/Q+A)]/v.
```
The strict inequality in the two indicators is essential: touching open endpoints at a missing point cannot join components. This is a complete decision of the longest connected interval that can be covered by the two grids; a closed interval of length L is coverable iff L<B_2, allowing a suitable position (L=0 is harmless). No approximation by independent phases has been made.

**Constant-size evaluator.** The expression on the circle in s is piecewise affine with slopes -1,0,1 and at most four discontinuity marks s=A±lambda, -A±lambda mod1. Its largest lattice value lies at a grid neighbor of a mark or at a mark itself. With t ranging over the four marks, test k=floor(Q(t mod1))+i modulo Q for i=-1,0,1,2, plus k=0. This at most 17-point bank includes both adjacent strict sides and any exact boundary. In particular arbitrarily large w needs no enumeration of all Q phases. The exact gcd coset is indispensable.

Always B_2<=b/w+2b/v. The upper fringe factor two is unimprovable as a supremum, even for fixed lambda=1/13 and primitive speeds. For w=4r, v=22r+1, gcd(w,v)=1 and s=1/2 is a realized phase. A=11/26+1/(13w); the two endpoint centered distances are +lambda-lambda/w and -lambda+lambda/w. Both are strictly inside the fast arcs. Their combined extension is 4lambda-2lambda/w in scaled units. Every phase with two fringes has this same combined extension (their centered residual difference must be -2lambda+2lambda/w), and one fringe contributes at most 2lambda. Thus on this family
```
B_2 = b/w + (2b-b/w)/v,
and (B_2-b/w)/(2b/v) = 1-1/(2w) → 1.
```
The exact fringe law is distinct from the earlier pair-measure cap in transfer 374, which maximizes the sum of two bad measures over a fixed length interval, not the length of a connected union. Checked 3,160 ordered distinct pairs through 80 by full lifted interval-union sweep, and 999 rungs of the sharp family.

## 4. Recursion to larger banks, without a fixed height assumption

Suppose the union of all faster grids has every connected component of length at most H. If H <= (1-b)/w, no fast component can join two adjacent slow arcs (to overlap both it would need strictly greater length). Any connected component touching a slow arc is contained in that single arc plus at most H of left extension and H of right extension. Therefore
```
B(w,fast bank) <= min(B_global(w,fast bank), b/w+2H)
  whenever H <= (1-b)/w.
```
Otherwise use B_global, provided jb<1. Start from the exact two-grid B_2. This is a constructive all-height pruning rule. For lambda=1/13 and at most four total grids, even the global bound on r<=3 faster grids implies the no-bridge hypothesis: b(1-b)r/(w(1-rb)) <=(1-b)/w since 2rb<1. Larger banks are not covered unconditionally by this test, but can pass with the actual speeds. If a prospective covered interval exceeds the bound, no arrangement of the named bad arcs can cover it.

Examples, exact bounds from global-budget then the recursive fringe:
- (1,100,101): 113311/459550 versus 5248/32825.
- (2,3,7): 451/1911 versus 7/39.
- (1,2,3,4,5): 1507/1170 versus 32/39.
- (1,100,101,102,103,104): 15917773333/8966345700 versus 2813114233/13449518550.
These are upper bounds, not assertions of equality for >2 grids. Finite direct searches of all 4-,5-,6-element primitive banks through 20 found no slow-arc double crossing, but only the <=4 unconditional no-bridge proof is claimed.

## 5. Archive bridges

- [Coupled denominator ray register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) / [multi-clock theorem](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3): treating phases as independently continuous can lose a finite component. Here s=l/Q is exactly that restriction, and the sharp family realizes it.
- [July interval two-chain partitions of 13](https://github.com/eliottcassidy2000/math/blob/307948d7db7b85df55b7bcab4c662756f84ee45c/05-knowledge/results/lrc_mu_evaluator_emitter_boxeph_S17.out), via [numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md): a measure budget certifies several finite partitions; the fringe recursion certifies connected coverage without charging overlapping interiors twice. This is a new complementary criterion, not a proof of the remaining full covering problem.
- [Proper-coset label budget and common seam](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md): equality in a total cover count requires retaining which fibers overlap. Here the four endpoints are the whole two-grid seam ledger; no number theory consequence for prime cancellation is asserted.
- The peer's [partial-rotation port kernel](https://github.com/eliottcassidy2000/each-problem/commit/c8bca9c99abe4cd6e206dc35e783919c00e6c9ad) counts starts in two named residue intervals, retaining same-orbit contacts. The present fringe kernel has the same finite-residue compression, but for a different geometry. Can three grids be reduced to a comparable constant-size endpoint bank, or does a genuinely two-dimensional sequence of CRT contacts survive?

## Exact replay

```python
from fractions import Fraction as F
from math import gcd,floor,ceil,lcm
from itertools import combinations
lam=F(1,13)
def ext(y,side):
 j=floor(y+F(1,2));d=y-j
 if abs(d)>=lam:return F(0)
 return lam+d if side==-1 else lam-d
def formula(w,v,fast=True):
 assert w<v
 Q=w//gcd(w,v);A=lam*v/w
 if fast:
  C={0}
  for t in (A-lam,A+lam,-A-lam,-A+lam):
   j=floor((t%1)*Q)
   C|={(j+i)%Q for i in (-1,0,1,2)}
 else:C=range(Q)
 # maximum component touching a slow arc; every isolated fast arc is shorter.
 return max((2*A+ext(F(k,Q)-A,-1)+ext(F(k,Q)+A,1))/v for k in C)
def direct(w,v):
 # periodic union via lifted arcs over [-1,2], extract complete components crossing/contained [0,1]
 L=sorted((F(i,a)-lam/a,F(i,a)+lam/a) for a in (w,v) for i in range(-a,2*a+1))
 runs=[]
 for a,b in L:
  if runs and a<runs[-1][1]:runs[-1]=(runs[-1][0],max(b,runs[-1][1]))
  else:runs.append((a,b))
 return max(b-a for a,b in runs if a<1 and b>0)
cnt=0;best=None
for w,v in combinations(range(1,81),2):
 z=formula(w,v)
 assert z==formula(w,v,False)==direct(w,v),(w,v,z,formula(w,v,False),direct(w,v))
 assert z<=2*lam/w+4*lam/v
 cnt+=1
 if gcd(w,v)==1:
  r=(z-2*lam/w)*v/(4*lam)
  if best is None or r>best[0]:best=(r,(w,v),z)
print('checks',cnt,'max fringe utilization',best)
for w,v in [(2,3),(3,7),(5,13),(13,78),(19,143),(31,63),(41,97)]:
 print(w,v,formula(w,v),float(formula(w,v)))

for r in range(1,1000):
 w=4*r;v=22*r+1
 assert formula(w,v)==2*lam/w+(4*lam-2*lam/w)/v
```
