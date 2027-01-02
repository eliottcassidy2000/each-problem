# Riemann transfer 1102 — S38: exact dyadic boundary reduction and arbitrarily deep invisible switches

Source: pinned math 7aa86d85a019c1b5744e217af7c38e608234b470, S38 packet 05-knowledge/results/session38_incidence_ports_electrical_20261023. Read README, SYNTHESIS, electrical/PROOF and BRIDGE_LOCALIZATION, plus the projected transport, converse marginal and aligned three-color source notes. Keep separate the actual order-eight Z/256 certificate (3363 binary modes, 5 mod-four modes, 1 surviving through 256) and the synthetic network extension here. No claimed larger tournament realization.

## 1. Exact reduction when each blue component has odd tree count

Consider a connected weighted graph G=L+2B, L the blue and B the twin-reduced black integral Laplacians, loops electrically silent. Assume each connected blue component (including isolated vertices) has odd spanning-tree count. Ground one vertex in the full graph. Choose a root in every other blue component. Use the constant-on-component indicators for the non-ground components as columns W, plus all rooted internal coordinate unit vectors V (exclude each blue root). This is an integer unimodular basis: potential at each root is its component constant, every remaining potential minus that constant is its internal coordinate. In these coordinates the grounded Laplacian is
    A' = [[2C, 2D], [2D^T, F]],
    F=L_int+2E.
C is the grounded black quotient Laplacian (black components contracted along BLUE components), D the actual endpoint-to-interior cross coupling, L_int block diagonal in reduced blue Laplacians. F has odd determinant by the hypothesis. Therefore over Z_(2) (rationals with odd denominator):
    A' congruent to diag(2S,F), S=C-2 D F^(-1) D^T.
Indeed eliminate mixed block by an invertible block unitriangular matrix. Since F is unimodular over Z_(2), every positive dyadic Smith exponent of G equals 1 plus the valuation of a Smith factor of S, including zero valuations of S. Exactly c-1 such factors when c is number of blue components, alongside n-c valuation-zero factors. This supplies the whole dyadic group from a boundary matrix of dimension c-1 rather than n-1. It is not an integral odd-primary equivalence. If C has odd determinant this gives (Z/2)^(c-1). For higher layers D cannot be forgotten.

Furthermore, for precision 2^k, let Q=L_int^(-1) (it has odd denominators). Since F=L_int+2E,
    S = C - 2 D sum_(j=0)^(k-2) (-2 Q E)^j Q D^T mod 2^k
for k>=2, with S=C mod2 when k=1. Thus the kth level depends on actual marked endpoint coupling and finitely many internal Green walks, not the quotient alone. No convergence issue at finite precision. If blue components have even tree count (e.g. actual order-eight blue with 11 bicycle modes), this particular reduction does not apply directly: one must retain the extra binary radical. More generally choose an integral unimodular lift of a mod-two basis of the full blue radical and a complement; the complement restriction is nonsingular mod two, so block elimination gives an analogous exact Schur reduction on the entire blue-harmonic space (mixed block even there as well). The size is then the full blue nullity, not merely c-1.

## 2. A switch can preserve an arbitrarily deep dyadic tower in a bridge-free network

General matrix lemma: for nonsingular grounded integral A, black switch ΔA=2(x y^T+y x^T), x=e_a-e_d, y=e_b-e_c as in S38 (project ground coordinates out). If A^{-1}x,A^{-1}y are 2-integral, then A^{-1}(A+ΔA)=I+2(A^{-1}x y^T+A^{-1}y x^T) is invertible over Z_(2). Hence all 2-primary Smith factors agree. The exact tree-ratio formula, by the 2-by-2 determinant lemma, is
    det(A+ΔA)/det(A)= (1+2 beta)^2 -4 alpha gamma,
    alpha=x^TA^-1x, beta=x^TA^-1y, gamma=y^TA^-1y.
These marked Green reads distinguish an updated tree value even when dyadic cokernel stays unchanged. This is sufficient for Smith preservation, not necessary, and is not a claim of equality of every labelled bilinear pairing on large radical spaces.

Explicit all-h family: five vertices 0..4, blue path 01,12,23 (weight one). Let q=2^h, h>=1. Add black weights q on 04 and 2q on 34. Add paired-black weight two on 02 and 13 before; switch these to weight two on 01 and 23 (on top of blue). Both connected supports are bridge-free: the four-vertex path and two edges to 4 form a spanning cycle. All blue data, black degrees and color multiplicity totals agree, as does the contracted black quotient (two blue components, total edge conductance 3q).

Direct reduced determinant grounding vertex 4 gives
before = 3q(10q+21), after = 3q(10q+9).
For q even, both bracketed terms are odd. Since the blue nullity is exactly one, there is a single positive Smith exponent, h. Consequently both dyadic groups are Z/2^h, yet tree counts differ by 36q. Moreover on the common one-dimensional binary harmonic quotient, each stage k<=h has the same qualifying reduction, all preceding half-forms zero and the hth nonzero. Thus the entire *labelled* tower in this example agrees at arbitrarily high depth, not just the group abstractly. This is a degree-preserving positive conductance switch with no support bridge, strengthening the small synthetic S38 example in depth and topology, but not claiming it comes from off-path-complement matching. At h=8 it reproduces exponent 256 as a synthetic control, independent of the actual order-eight certificate.

## 3. Cross-connections

S38 PROJECTED_TRANSPORT_UNIQUENESS: actual alternative integral transport flows must be checked, not inferred from scalar collisions. CONVERSE_MARGINAL_REPAIR: the named forest condition guarantees recovery unavailable to an electrical summary. THREE_COLOR_DECODING: alignment is necessary to recover actual edge incidence from residues. Peer Nemenyi/Hardy's strict Hamilton cooperative core proofs use literal crossing support instead of a scalar budget, while Heraclitus's stabilizer voltage filtration separates mod-p summaries from whole named fixed packs. Likewise our S keeps D and internal Green functions after quotienting, and the invisible switch demonstrates why even a deep electrical certificate alone cannot authenticate physical matching. No general black-core connectivity or Chan–Pak count constructor follows.

## Independent checks
700 random connected weighted graphs n=2..8, blue forests with arbitrary rooted components, direct integer Smith forms versus exact rational Schur matrices cleared by an odd denominator. 80 additional before/after explicit controls h=1..40 verified the exact determinants and complete Smith valuation lists. 780 exact comparisons, no discrepancies.

```python
import sympy as s
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
from random import Random
R=Random(38)
def lap(n,E,root=0):
 A=s.zeros(n)
 for i,j,w in E:
  A[i,i]+=w;A[j,j]+=w;A[i,j]-=w;A[j,i]-=w
 Q=[i for i in range(n) if i!=root]
 return A.extract(Q,Q)
def v2(a):
 a=abs(int(a));assert a
 return (a&-a).bit_length()-1
def vals(A):
 if A.rows==0:return []
 S=smith_normal_form(A,domain=ZZ)
 return sorted(v2(S[i,i]) for i in range(A.rows))
def schur(A,parts):
 n=A.rows+1
 roots=[p[0] for p in parts];assert roots[0]==0
 W=[s.Matrix([int(i in p) for i in range(1,n)]) for p in parts[1:]]
 V=[s.eye(n-1)[:,i-1] for i in range(1,n) if i not in roots]
 P=s.Matrix.hstack(*(W+V));assert abs(P.det())==1
 B=P.T*A*P;c=len(W)
 C=B[:c,:c]/2;D=B[:c,c:]/2;F=B[c:,c:]
 assert (all(x.q==1 for x in C) and all(x.q==1 for x in D))
 assert F.det()%2==1
 S=C-2*D*F.inv()*D.T if V else C
 d=s.ilcm(*[x.q for x in S]) if S.rows*S.cols>1 else (S[0,0].q if S.rows else 1)
 assert d%2==1
 assert vals(A)==[0]*len(V)+[1+x for x in vals(d*S)]
 return S
tests=0
for n in range(2,9):
 for rep in range(100):
  parts=[[0]]
  for i in range(1,n):
   if R.randrange(3)==0:parts.append([i])
   else:parts[R.randrange(len(parts))].append(i)
  E=[]
  for p in parts:
   for i in range(1,len(p)):E.append((p[i],R.choice(p[:i]),1))
  for i in range(1,len(parts)):E.append((parts[i-1][0],parts[i][0],2*R.randint(1,5)))
  for i in range(n):
   for j in range(i):
    if R.randrange(3)==0:E.append((i,j,2*R.randint(1,5)))
  schur(lap(n,E),parts);tests+=1
for h in range(1,41):
 q=2**h
 E=[(0,1,1),(1,2,1),(2,3,1),(0,4,q),(3,4,2*q)]
 for sw in [0,1]:
  S=E+ ([(0,1,2),(2,3,2)] if sw else [(0,2,2),(1,3,2)])
  A=lap(5,S);assert A.det()==3*q*(10*q+(9 if sw else 21))
  assert vals(A)==[0,0,0,h]
  schur(A,[[0,1,2,3],[4]]);tests+=1
print(tests,'exact Smith/Schur comparisons')

```
