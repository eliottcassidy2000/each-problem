# Transfer 502 — corrected block junctions, a seven-wall obstruction, and two physical branches closed

Source [opus S339 / THM-956 / HYP-7220](https://github.com/eliottcassidy2000/math/commit/8fd9e504d1e2a2ad1a07d8af261e5db286b9a65b), frozen index 4066. Archive derives entry lengths and a G0 table with worst junction 2030 at 6→6, then says the residual is exactly a ≥7 comparable block. The mathematical route is useful but its normalized-width minimization takes rho=13 as worst; the displayed expression increases, not decreases, in rho once numerator positive. Also the initial block needs a separate full-period argument instead of assuming every small initial minimum satisfies its entry length. Here is a corrected and stronger certificate. No new Lean verification.

## 1. Universal junction table without an internal ratio cap

For a block of k≤6 positive integer speeds, m=min, M=max, rho=M/m≥1, entry window length ell/m with ell≥1, threshold h=1/14, let a_k=1−k/7, b_k=6k/49. From [transfer 501](https://github.com/eliottcassidy2000/each-problem/commit/5bae46c249bd7912383627a2789c15532cde8cb4) the mass of one bad comb is at most L/7+6/(49v). Its maximum number of interior teeth is floor(vL−1/7)+1≤vL+6/7 (entry ell≥1 ensures positivity). Therefore if a_k ell−b_k>0,
```
M * live width ≥ rho (a_k ell−b_k)/(1+6k/7+k rho ell).
```
The right side increases in rho, so it is bounded below at rho=1, independently of the internal spread, by F_k(ell)=(a_k ell−b_k)/(1+6k/7+k ell). This uses no assertion of equal speeds actually attaining the bound.

Choose ell_k=max(1,12k/[7(7−k)]) for k=2,…,6. For a singleton require ell_1=13/7, which always contains a full good tooth of normalized width 6/7 (arbitrary phase); this is sharper than using the mass-to-components estimate. The exact table of entry lengths and guaranteed normalized exit widths is
```
k  ell_k    exit F_k
1  13/7    6/7
2  1       23/231
3  9/7     9/182
4  16/7    24/665
5  30/7    30/1309
6  72/7    36/3325
```
Any junction m_next/M_prev≥ell_next/F_prev suffices. The largest required ratio across this table is **950**, at 6→6, versus the archive's stated 2030. No comparability cap within a block is needed. For the first block use a full common period: union bound gives fraction a_k safe, with at most Σv/g safe components, g=gcd, hence normalized width F^0_k=a_k/k. If the block has seven speeds use transfer 501's exact elementary tree mass ≥6/91, giving F^0_7=6/637. For the final singleton, width input≥1/(7v) suffices for a nonempty closed safe set; for a final k=2,…,6 require ell>b_k/a_k, rather than full entry length. The stronger boundary constants yield:

- For 6+6+1, first junction ≥432, last ≥475/36≈13.194 suffices. All phases are zero in the first period argument; intermediate bounds allow arbitrary fixed phases.
- More generally let ell=m_middle times entering width, so ell≥G_1/42. If ell>36/7 and G_2(7ell−36)≥43+42ell, the terminal singleton closes. Thus there is an explicit continuous tradeoff, not just one fixed table.
- For 7+6, a single first junction >546 suffices (seven head block full period, final six mass positive). This is an elementary covered subset of the archival claimed dense residual, not a proof of all seven-speed blocks or unrestricted LRC.
- 140 exact random towers, including 7+6 and spreads above 13, verified at the sufficient entry ratios (the replay uses the conservative regular entry for the final block). First block handled by a separate period argument.

The grid-floor transfer also distinguishes endpoints: any open interval of width δ contains ≥ceil(δD)−1 points of a translated 1/D grid; half-open or closed windows contain ≥floor(δD). This is sharp (half-open count equals floor(bD)−floor(aD) after translation). Do not turn an open-boundary zero into a strict witness at the exact threshold.

## 2. Seven-wall local obstruction: no uniform exit width

A seven-runner safe mass lower bound on a full period does not imply a uniform width floor in every short window at inverse-speed scale. Fix ell>0 and take actual distinct positive speeds m,m+1,…,m+6 in the window t∈[1/7−ell/m,1/7+ell/m]. For t=1/7+δ, write y=mt. The seven ideal phases y+j/7, 0≤j≤6, form a complete equally spaced grid. The actual shifted phases are y+j/7+jδ; they deviate from the ideal by at most 6|δ|. If all actual distances are ≥1/14, every ideal distance is ≥1/14−6|δ|. Thus y lies within 6|δ| of one of the midpoints of the seven equal gaps, i.e. within 6ell/m of (Z+1/2)/7. On the t-axis these tiny bands have width ≤12ell/m² and center separation 1/(7m); for m>84ell they are disjoint. Every live connected interval is contained in one such band. Hence M times its width tends to zero with m, even while the internal ratio (m+6)/m tends to 1. This rules out a positive fixed-cluster exit width depending only on ell, k=7, and an upper ratio bound. It does not rule out actual positive live width or the full-period certificate. Any proposed seven-wall local pair-floor must retain the relative phases or a scale-gap/nonresonance condition. This is an exact mathematical obstruction to the naive block reduction, not a numerical failure sample. The replay checks 12 windows.

## 3. Physical six-anchor branches with four or five bounded numerators

The latest [transfer 501](https://github.com/eliottcassidy2000/each-problem/commit/5bae46c249bd7912383627a2789c15532cde8cb4) bank is 849 multisets, 63 nontrivial scales≤128, 600,502 marked root/type pairs. It closed every root/type whose fixed-point cluster gate bounds all six u_i≤128. Reapplying that exact fixed point to the survivor bank changes none and finds **17 root/types with five bounded numerators and 162 with four**. All these 179 are now physically excluded, not just nominal order types.

For any chosen values of the bounded groups (distinct u within same order, gcd criterion), use three strictly interior marked x per normalized live interval and all c sheets. On each sample, the finite chosen owners give exact masks. The one/two remaining owners can occupy at most Σ(c/m)(floor(4m/25)+1) remaining sites. If that count suffices, test actual uncovered set against the enlarged arbitrary-phase mask banks of the remaining orders. Each sample can choose its own maximizer for this prune, deliberately an overapproximation, so failure excludes the whole tuple. Retain any pass for a continuous test.

For continuous completion, the actual live set after finite choices has a positive component: every partial set with six cAP anchors and ≤5 genuine outsiders can be filled to 12 with ≥7 anchors in more than one way, at least one not a low canonical board by the established seven-anchor theorem. Thus each partial has strict good phase. For the last unknown owner, if its bad tooth covers a longest live interval of width W then v≤α/W. For two unknowns one must cover at least half that interval. An interval of normalized length X≥1 has maximal bad fraction at most 2α=.32<1/2; otherwise a single tooth length α bounds its bad mass. Hence one of the two owners must have v≤2α/W. Branch on either actual order, only admissible v=(c/m)u with coprime u, remove its comb, and apply the last-owner bound. This is exhaustive over all positive outsider heights; not a cap chosen by convenience.

Exact receipts:
```
17 five-bounded cases; 2,568 finite bounded tuples
  1,441 survive sample capacity, 1,434 survive arbitrary masks
  ZERO last-owner speeds inside the resulting upper cap.
162 four-bounded cases; 9,060 finite bounded tuples
  156 survive sample capacity, ZERO survive arbitrary two-mask cover.
9,824 distinct memoized arbitrary-mask queries, 8,525 cache hits.
179 exclusions; no candidate.
```
Final remaining bank: **849 order types / 63 scales≤128 / 600,323 root/type pairs**. Subtract the exact root/type exclusion list below from transfer 501's [byte-verified bank](https://github.com/eliottcassidy2000/each-problem/blob/1b257f9d53bf06470d7c66037171278910d261e6/research-ledgers/riemann-math-archive-20261223/501-six-anchor-cluster-tree-bank.txt). The three-bounded branch (432 root/types) is running with the analogous three-owner cap; no result claimed here. Remaining zero/one/two-bounded classes need additional global owner pruning. The full six-anchor theorem is still open.

## 4. Archive connections

- [Ostrowski common-denominator ladder](https://github.com/eliottcassidy2000/math/commit/f48c2d70050149ec4aec91c3e30e2a976a181ee0) keeps named gaps and the unit endpoint. Here the seven exactly spaced ideal phases make the missing information a perturbation of the relative clock, not the total gap length.
- [Figurate reciprocal ladder](https://github.com/eliottcassidy2000/math/commit/03002749c556a00063137c8e81439723694b96f6) telescopes a reciprocal budget; our block entry/exit law prices a reciprocal magnification rather than treating the common denominator as a scalar monotone.
- [Ternary/decimal Fermat divisor cascade](https://github.com/eliottcassidy2000/math/commit/ed7059579d188cdacae3565e97e4154e0ea0bdfe) distinguishes true affine identities from continued local modular fitting. Here passing arbitrary masks on separate sheets is only fitting; the exact last tooth demands one literal numerator throughout.
- Peer [Rule 90 inverse coefficient valuation](https://github.com/eliottcassidy2000/each-problem/commit/7dca6bf387f9d14b236cefacb3736849916b6bf8): exact bit-count rather than raw denominator. The tail debt of transfer 500 depends on 2^i/v_i, but cannot be improved from bit-count alone without actual phase or support width. The near-aligned seven-wall is a concrete reason. An interesting next test is a marked binary sheet-mask union retaining the precise positions of its live cells.
- [Height–volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md), [6 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/6/README.md), [translations](https://github.com/eliottcassidy2000/translations/blob/main/README.md): volume, normalized height, residue fitting and physical completion carry distinct evidence.

## Replay

Block verification:
```python
from fractions import Fraction as F
from math import floor
from random import Random
R=Random(502);h=F(1,14);al=2*h
E={1:F(13,7)}
for k in range(2,7):E[k]=max(F(1),F(12*k,7*(7-k)))
C={1:F(6,7)}
for k in range(2,7):
 l=E[k];C[k]=((1-F(k,7))*l-F(6*k,49))/(1+F(6*k,7)+k*l)
C0={k:(1-F(k,7))/k for k in range(1,7)};C0[7]=F(6,637)
print('ell',E,'width',C)
print('G0 maximum',max(E[j]/C[i] for i in C for j in E))
def cut(I,v):
 out=[]
 for a,b in I:
  for j in range(floor(a*v),floor(b*v)+1):
   l=max(a,(j+h)/v);r=min(b,(j+1-h)/v)
   if l<r:out.append((l,r))
 return out
def block(I,V):
 for v in V:I=cut(I,v)
 return max(I,key=lambda z:z[1]-z[0])
tests=0
for _ in range(140):
 sizes=R.choice([(6,6,1),(7,6),(3,4,6),(2,5,6),(6,3,4),(5,5,3),(1,3,4,5)])
 prev=None;Fprev=None;I=[(F(0),F(1))];speeds=[]
 for j,k in enumerate(sizes):
  m=R.randint(1,15) if prev is None else floor(prev*E[k]/Fprev)+1
  # Make all but the smallest within a random ratio that can exceed 13.
  M=max(m+k,R.randint(2,31)*m);V=[m]+sorted(R.sample(range(m+1,M+1),k-1))
  if j:
   l,r=I[0];assert r-l>=E[k]/m;I=[(l,l+E[k]/m)]
  I=[block(I,V)];Fprev=C0[k] if j==0 else C[k];prev=V[-1]
  assert (I[0][1]-I[0][0])*prev>=Fprev
  speeds+=V
 t=sum(I[0],F(0))/2
 assert all(min((v*t)%1,1-(v*t)%1)>=h for v in speeds);tests+=1
print(tests,'exact towers')
print('6+6+1',E[6]/C0[6],al/C[6])
print('7+6 last strict gap >',F(36,7)/C0[7])
# counterexample: actual safe interval on a seven-AP near 1/7 has width <=12ell/m^2
for ell in (1,2,5,10):
 for m in (1000,2000,5000):
  a=F(1,7)-F(ell,m);b=F(1,7)+F(ell,m);I=[(a,b)]
  for v in range(m,m+7):I=cut(I,v)
  # m>84ell ensures tiny bands do not meet
  assert max((r-l for l,r in I),default=F(0))<=F(12*ell,m*m)
print('12 near-aligned window checks')
```

To reproduce local numerator groups, use transfer 501 localforced.cc. Change its CASE-output condition from q==6 to q>=4, print q before c, and print tail[j] between ns[j] and the list of candidates, yielding format CASE q c root m:s:tail:allowed. Run it on the final bank of transfer 501, stdout local4.out stderr local4.err. Then:
```python
from itertools import combinations,product
from math import gcd,comb,prod,floor
from fractions import Fraction as F
from functools import lru_cache
from collections import Counter
Q=693000;h=F(2,25);al=2*h;B0=list(combinations(range(1,13),6))
@lru_cache(None)
def bank(c,m):
 if m==1:return ((1<<c)-1,)
 s=4*m//25+1;rep=((1<<c)-1)//((1<<m)-1)
 return tuple(sorted({sum(1<<((a*j+b)%m) for j in range(s))*rep for a in range(1,m) if gcd(a,m)==1 for b in range(m)}))
@lru_cache(None)
def possible(c,M,U):
 if not U:return True
 if len(M)==1:return any(U&~z==0 for z in bank(c,M[0]))
 a,b=sorted(M,key=lambda m:len(bank(c,m)));B=bank(c,b)
 cap=(4*b//25+1)*(c//b)
 return any(any((U&~z)&~y==0 for y in B) for z in bank(c,a) if (U&~z).bit_count()<=cap)
def cut(I,v):
 A=[]
 for a,b in I:
  for j in range(floor(a*v),floor(b*v)+1):
   l=max(a,(j+h)/v);r=min(b,(j+1-h)/v)
   if l<r:A.append((l,r))
 return A
def checklast(A,c,m,used,counts):
 assert A
 W=max(b-a for a,b in A);cap=floor(al/W);step=c//m
 for u in range(1,cap//step+1):
  v=step*u
  if gcd(u,m)!=1 or v in used or (v%c==0 and v//c<=12):continue
  counts['last']+=1
  if not cut(A,v):return tuple(sorted(used|{v}))
 return None
def finish(A,c,M,used,counts):
 assert A
 if len(M)==1:return checklast(A,c,M[0],used,counts)
 W=max(b-a for a,b in A);cap=floor(2*al/W)
 for i,m in enumerate(M):
  if i and m==M[i-1]:continue
  step=c//m
  for u in range(1,cap//step+1):
   v=step*u
   if gcd(u,m)!=1 or v in used or (v%c==0 and v//c<=12):continue
   counts['first']+=1;B=cut(A,v);assert B
   ans=checklast(B,c,M[1-i],used|{v},counts)
   if ans:return ans
 return None
C=Counter();fails=[];ex=[]
for line in open('local4.err'):
 if not line.startswith(('CASE 4 ','CASE 5 ')):continue
 _,f,c,i,*ops=line.split();f=int(f);c=int(c);i=int(i);M=[];G=[];R=[]
 for el in ops:
  m,s,t,u=el.split(':');m=int(m);s=int(s);t=int(t);M.extend([m]*s)
  if t:R.extend([m]*s)
  else:G.append((m,s,list(map(int,u.rstrip(',').split(',')))))
 A=[(0,Q//2)]
 for v in B0[i]:
  d=Q//v;hh=2*d//25
  A=[(max(a,j*d+hh),min(b,(j+1)*d-hh)) for a,b in A for j in range(a//d,(b+d-1)//d) if max(a,j*d+hh)<min(b,(j+1)*d-hh)]
 xs=[4*a+k*(b-a) for a,b in A for k in (1,2,3)]
 full=(1<<c)-1;cap=sum((4*m//25+1)*(c//m) for m in R)
 tables={}
 for m,s,U in G:
  for u in U:
   masks=[];mod=4*Q*m
   for x in xs:
    masks.append(sum(1<<j for j in range(c) if 25*min((z:=u*(x+4*Q*j)%mod),mod-z)<=2*mod))
   tables[(m,u)]=masks
 C['cases'+str(f)]+=1;alive=False
 for choices in product(*(combinations(U,s) for m,s,U in G)):
  C['combos'+str(f)]+=1;keys=[(m,u) for (m,s,U),us in zip(G,choices) for u in us]
  miss=[]
  for t,x in enumerate(xs):
   z=0
   for key in keys:z|=tables[key][t]
   U=full^z
   if U.bit_count()>cap:break
   if U:miss.append(U)
  else:
   C['cap'+str(f)]+=1
   if not all(possible(c,tuple(sorted(R)),U) for U in sorted(set(miss),key=int.bit_count,reverse=True)):continue
   C['mask'+str(f)]+=1
   # exact continuous good set for existing physical speeds. Base normalized interval reflected to half the full circle.
   used={c*v for v in B0[i]};I=[(F(0),F(1,2))]
   for v in used:I=cut(I,v)
   for m,u in keys:
    v=(c//m)*u;used.add(v);I=cut(I,v)
   assert I
   ans=finish(I,c,tuple(sorted(R)),used,C)
   if ans:fails.append((f,c,i,M,ans));alive=True;print('SURV',fails[-1],flush=True);break
 if not alive:ex.append((c,i,tuple(M)))
print(C,'exclusions',len(ex),'survivors',fails,'maskcache',possible.cache_info())
with open('ex45.txt','w') as f:
 for c,i,M in ex:print(c,i,*M,file=f)
```

Exact exclusions ex45.txt (c, zero-based lexicographic base index, six orders):
```text
46 1 23 23 23 23 46 46
28 7 4 14 14 14 28 28
19 84 1 19 19 19 19 19
46 34 23 23 23 23 46 46
46 266 23 23 23 23 46 46
44 588 11 22 22 22 44 44
30 212 10 10 15 15 30 30
40 14 10 10 10 20 40 40
46 14 23 23 23 23 46 46
46 35 23 23 23 23 46 46
46 50 23 23 23 23 46 46
46 106 23 23 23 23 46 46
46 267 23 23 23 23 46 46
42 18 7 14 14 21 21 42
126 18 9 14 14 21 63 63
30 95 15 15 15 15 30 30
52 110 4 13 13 26 26 52
28 523 7 7 7 14 28 28
46 64 23 23 23 23 46 46
46 246 23 23 23 23 46 46
46 498 23 23 23 23 46 46
56 281 14 14 14 28 56 56
84 281 14 14 21 28 84 84
84 281 14 14 28 42 84 84
46 351 23 23 23 23 46 46
42 729 7 7 21 21 42 42
46 784 23 23 23 23 46 46
46 840 23 23 23 23 46 46
52 10 4 13 13 26 26 52
24 87 6 6 8 8 12 12
24 92 6 6 8 8 12 12
24 92 6 8 8 12 12 12
24 92 6 8 8 24 24 24
24 51 6 6 8 8 12 12
24 51 6 8 8 12 12 12
38 107 2 19 19 19 19 38
84 233 14 14 21 21 28 84
28 268 4 14 14 14 28 28
32 590 8 16 16 16 32 32
52 590 2 13 13 13 52 52
24 121 6 6 8 8 12 12
24 121 6 8 8 12 12 12
32 730 8 8 16 16 32 32
56 659 7 7 14 28 56 56
72 43 9 9 18 36 72 72
72 477 9 9 18 36 72 72
42 240 6 14 14 21 21 21
42 275 7 7 21 21 42 42
42 607 6 14 14 21 21 21
72 305 9 9 18 36 72 72
72 410 9 9 36 36 72 72
46 788 23 23 23 23 46 46
32 508 8 16 16 16 32 32
46 291 23 23 23 23 46 46
70 613 7 10 35 35 70 70
46 739 23 23 23 23 46 46
66 739 11 22 22 33 33 33
84 321 14 14 21 28 42 84
84 678 7 14 21 21 84 84
84 678 7 14 21 28 42 84
46 804 23 23 23 23 46 46
42 860 6 6 7 7 21 21
42 860 14 14 21 21 21 42
46 860 23 23 23 23 46 46
84 37 7 14 21 28 42 84
46 52 23 23 23 23 46 46
46 108 23 23 23 23 46 46
42 97 6 6 7 7 21 21
36 56 9 9 12 12 18 18
63 525 7 9 21 21 63 63
66 525 11 22 22 33 33 33
84 525 6 7 21 21 28 28
48 595 8 12 12 12 16 16
46 248 23 23 23 23 46 46
42 157 14 21 21 21 42 42
19 660 1 19 19 19 19 19
38 786 2 19 19 19 19 38
42 23 7 7 21 21 42 42
42 241 7 7 21 21 42 42
72 528 9 9 18 36 72 72
40 125 10 10 20 20 40 40
46 503 23 23 23 23 46 46
19 608 1 19 19 19 19 19
46 180 23 23 23 23 46 46
46 306 23 23 23 23 46 46
84 75 6 7 21 21 28 28
44 614 11 22 22 22 44 44
46 614 23 23 23 23 46 46
66 614 11 22 33 33 66 66
46 740 23 23 23 23 46 46
84 740 6 7 21 21 28 28
24 186 6 6 8 8 12 12
24 186 6 8 8 12 12 12
24 186 6 8 8 24 24 24
24 634 6 6 8 8 12 12
46 392 23 23 23 23 46 46
46 644 23 23 23 23 46 46
19 679 1 19 19 19 19 19
42 861 7 7 21 21 42 42
42 480 7 7 21 21 42 42
42 726 7 7 21 21 42 42
46 71 23 23 23 23 46 46
24 791 6 8 8 12 12 12
24 791 6 8 8 24 24 24
54 791 9 18 18 27 27 27
19 259 1 19 19 19 19 19
63 168 7 7 9 21 63 63
32 514 8 16 16 16 32 32
56 514 7 8 14 28 28 56
38 367 2 19 19 19 38 38
84 745 6 7 21 21 28 28
24 856 6 8 8 12 12 12
24 856 6 8 8 24 24 24
46 327 23 23 23 23 46 46
46 810 23 23 23 23 46 46
42 870 7 7 14 21 21 42
19 703 1 19 19 19 19 19
19 708 1 19 19 19 19 19
42 33 7 7 21 21 42 42
36 215 9 9 12 12 18 18
18 235 9 9 9 9 18 18
44 274 11 22 22 22 44 44
66 249 11 22 22 33 33 33
46 304 23 23 23 23 46 46
30 409 15 15 15 15 30 30
44 409 11 22 22 22 44 44
46 409 23 23 23 23 46 46
19 227 1 19 19 19 19 19
42 529 7 7 21 21 42 42
46 126 23 23 23 23 46 46
42 755 7 14 14 21 42 42
46 412 23 23 23 23 46 46
42 258 6 6 7 7 21 21
28 741 7 7 7 14 28 28
46 418 23 23 23 23 46 46
46 197 23 23 23 23 46 46
46 323 23 23 23 23 46 46
54 103 9 9 27 27 54 54
98 229 7 7 49 49 98 98
18 153 6 6 9 9 18 18
36 153 9 9 12 12 18 18
18 531 6 9 9 18 18 18
38 506 2 19 19 19 19 38
46 309 23 23 23 23 46 46
46 792 23 23 23 23 46 46
52 792 2 13 13 13 52 52
46 430 23 23 23 23 46 46
24 864 6 6 8 8 12 12
56 900 7 7 14 28 56 56
46 328 23 23 23 23 46 46
38 580 2 19 19 19 19 38
46 448 23 23 23 23 46 46
42 871 7 7 14 21 21 42
36 48 9 9 12 12 18 18
42 482 7 14 14 21 21 21
18 119 6 6 9 9 9 18
18 119 6 9 9 9 18 18
84 497 4 7 21 21 28 42
42 280 7 7 14 21 42 42
48 532 8 12 12 12 16 16
48 602 8 12 12 12 16 16
46 73 23 23 23 23 46 46
46 255 23 23 23 23 46 46
34 612 17 17 17 17 34 34
54 184 9 9 27 27 54 54
36 310 9 9 12 12 18 18
66 562 11 22 22 33 33 33
48 632 8 12 12 12 16 16
48 618 8 12 12 12 16 16
70 316 7 10 35 35 35 70
24 638 6 6 8 8 12 12
54 799 9 9 27 27 54 54
46 326 23 23 23 23 46 46
46 431 23 23 23 23 46 46
46 203 23 23 23 23 46 46
24 705 6 6 8 8 12 12
24 705 6 8 8 12 12 12
46 458 23 23 23 23 46 46
70 425 7 10 35 35 70 70
```
For the next bank use the same root-bit subtraction as in transfer 501, with ex45.txt. No extrapolation, no new Lean verification, no unrestricted LRC or Erdős #151 solution.
