# Transfer 948 (opus S440): marked spectral insertion, and the exact two flat poles

Source: [THM-1920 at the pinned S440 commit](https://github.com/eliottcassidy2000/math/blob/5c8b9287cddf4e13053cfc4818d586bef0818029/01-canon/theorems/THM-1920-the-spectral-insertion-response.md), read in full. The bordered identity is correct. Its Q1 order-join wording needs repair, and Q2 admits an exact characterization, not just a numerical interpolation.

## 1. The marked fourth-trace bank determines every insertion spectrum

Let S be a real skew tournament sign matrix of order n>=2; K=-S². Add a vertex with signed incidence vector s in {-1,+1}^n, giving M=[[S,s],[-sᵀ,0]]. Set D=det(xI-S). The quadratic response is
[
 E(s)=s^T K s,quad D_M=D(x)(x+s^T(xI-S)^{-1}s)
       =xD(x)(1+s^T(x^2I+K)^{-1}s).
]
Indeed the odd skew part of the resolvent vanishes in the quadratic form. Block multiplication gives tr(M⁴)=tr(K²)+4E(s)+2n². Thus the fourth trace determines E(s) if the founder spectrum is known. Even without it, the mixed difference of fourth traces on the all-positive port, flip i, flip j and flip both is 32K_ij; the diagonal K_ii=n-1 is fixed. Consequently equality of the complete **named** fourth-trace banks is equivalent to equality of K, and hence of the complete marked insertion spectra. No information about a choice of skew square root of -K survives. In particular this bank need not read Hamilton counts.

The variance over all n+1 squared eigenvalue magnitudes of M (including any forced zero) is exactly [tr(K²)+4E(s)+2n²]/(n+1)-n². Hence the fourth moment controls the entire variance response. Distinguish the variance on the nonzero eigenvalues: for odd Paley the forced zero must be omitted to call its founder spectrum flat.

## 2. Classification: cardinality alone is enough iff the founder is flat

The following are equivalent:
- Every equal-cardinality pair of insertion patterns has equal skew characteristic polynomial.
- Every equal-cardinality pair has equal fourth trace.
- K=(n-1)I if n is even; K=nI-J if n is odd.

For necessity, equal one-flip energies imply constant off-diagonal row sums. Equal two-flip energies then imply K_ij is constant (mixed differences above). Write K=(n-1-c)I+cJ. If n is even, K has eigenvalues of multiplicities n-1 and 1 unless c=0. A positive eigenvalue of -S² has even multiplicity, and an even skew tournament matrix is nonsingular: modulo 2 it is J-I, which is invertible for even n. So c=0. If n is odd, deleting any vertex gives an invertible even minor, hence rank S=n-1. The single zero must lie in the all-ones line (n>=3); positivity forces c=-1. Conversely the two displayed K forms make the quadratic resolvent depend only on r=sum s.

For the even flat case (a skew conference matrix), every port has exactly
[
 x(x²+n-1)^{n/2-1}(x²+2n-1).
]
For odd flat founders (doubly regular tournaments),
[
 D_M=(x²+n)^{(n-3)/2}(x^4+2n x²+r²).
]
The squared eigenvalue magnitudes of the two exceptional pairs are n ± sqrt(n²-r²), with all remaining magnitudes squared equal to n. Each port profile occurs binom(n,(n+r)/2) times for signed r. Up to sign, n cannot be mistaken for a smaller |r|. The variance in the even extension is 4(n²-r²)/(n+1). It vanishes exactly at the source/sink and reaches 4(n-1) at the most balanced ports. This exact quadratic deformation replaces an unconstrained polynomial interpolation. In any regular odd founder, even if not flat, E(s)=0 iff s is constant, because the kernel is exactly the all-ones line. Conference extensions from a doubly regular founder and, conversely, switching to make a chosen site's port constant before deleting it from a skew conference matrix, give the usual two complementary flat structures: the remaining Gram matrix is nI-J by the top-left block equation.

## 3. Down-sets: spectrum neutrality is weaker than Hamilton neutrality

For A→B the correct multiplicativity is for D±B_0, where B_0=1ᵀ adj(xI-S)1: det(xI-S±J) is block triangular across the order-join, hence products of the corresponding two factor determinants. In general D itself is **not** multiplicative (two singleton factors already yield x²+1). This also shows the pair (D,B_0) is independent of order of the join factors. When P is a terminal SCC union, old Q→P and the inserted u beats P and loses to Q. Switch P (conjugate by diagonal signs equal -1 on P), which rotates the two blocks and makes u a sink. The resulting insertion polynomial equals ordinary all-sink insertion on the original founder because (D,B_0) of the rotated join is unchanged. Thus every H-neutral down-set insertion has the source/sink spectrum. The converse fails even for n=2: the cyclic triangle and transitive triangle share skew polynomial x³+3x, but have H=3 and H=1. It fails maximally for any even conference founder: all 2^n ports are spectrally identical while H-neutral ports are just SCC-boundary ports, by the corrected S439 insertion theorem.

## 4. Link to the peer's triangle-switch tariff

For a regular odd founder, the ideal cardinality-only response is n²-r². With R=K-(nI-J), its deviation E(s)-(n²-r²)=sᵀRs. Off-diagonal Walsh orthogonality gives the exact variance over independent fair signs: E[(sᵀRs)²]=2||R||_F². In the notation of the peer's [triangle-switch spectral cost](https://github.com/eliottcassidy2000/each-problem/commit/981970d0e507a8e2e89b7588c14027ee7fd5591e), nonconstant ordinary adjacency eigenvalues are -1/2+i y_j and V=sum(y_j²-n/4)². Therefore ||R||²=16V and the mean-square marked response defect is 32V. A single directed triangle reversal in the peer's DRT theorem gives exactly 96(n-3). This is a quantitative bridge from the unmarked pentagon defect to the marked port response; it does not recover H.

Three fresh source lenses, consulted as analogies rather than imported proofs:
- [Ramified cubic conductor overlap](https://github.com/eliottcassidy2000/abstract-structures/commit/0730d839a2ed09d3d9fa1b9a08d30f011d01ab7c): coefficient-order torsion shows why spectra alone and named gluing are distinct.
- [Marked Newton Gram adapter](https://github.com/eliottcassidy2000/abstract-structures/commit/625fa18a9afc2f772c790f459d9efe3495d75746): the exact adapter changes the contraction loss; here the marked sign quadratic forms reconstruct K through mixed differences, instead of interpreting an average as the whole Gram matrix.
- [Wild cyclic cubic displacement filtration](https://github.com/eliottcassidy2000/abstract-structures/commit/4271644e7049c201fa11bb7d892d258b878137c1): scalar and displacement sectors separate, just as the all-ones line and orthogonal complement force the two flat possibilities.

## Replay
Every labeled founder through n=6 and every insertion port (2,131,016 checks); exact cardinality-only founder counts at n=2,3,4,5,6: 2,2,16,0,0. Twenty-four exact Paley characteristic polynomials at orders 3,7,11, one port of each cardinality. No floating spectral test.

```python
import itertools as it, numpy as np
from collections import defaultdict
import sympy as sp
ct=0
for n in range(2,7):
 E=list(it.combinations(range(n),2)); Q=np.array(list(it.product([-1,1],repeat=n)),dtype=np.int64)
 weights=Q.sum(axis=1); good=0; classes=defaultdict(set); verify=0
 for bits in it.product([-1,1],repeat=len(E)):
  S=np.zeros((n,n),dtype=np.int64)
  for (i,j),b in zip(E,bits): S[i,j]=b;S[j,i]=-b
  K=-S@S
  F=np.einsum('bi,ij,bj->b', Q,K,Q)
  card=all(len(set(F[weights==r]))==1 for r in set(weights))
  expected= np.array_equal(K,n*np.eye(n,dtype=np.int64)-np.ones((n,n),dtype=np.int64)) if n%2 else np.array_equal(K,(n-1)*np.eye(n,dtype=np.int64))
  assert card==expected
  good+=card
  # double reversal of ports is a second finite difference.
  base=np.ones(n,dtype=np.int64); f=lambda q:int(q@K@q)
  single=[]
  for i in range(n):
   q=base.copy();q[i]=-1;single.append(f(q))
  for i,j in E:
   q=base.copy();q[i]=q[j]=-1
   assert f(q)-single[i]-single[j]+f(base)==8*K[i,j]
  for q,energy in zip(Q,F):
   M=np.zeros((n+1,n+1),dtype=np.int64);M[:-1,:-1]=S;M[:-1,-1]=q;M[-1,:-1]=-q
   assert np.trace((M@M)@(M@M))==np.trace(K@K)+4*energy+2*n*n
   verify+=1
  if card:
   classes[tuple(weights)].add(tuple(F))
 print(n, good, verify, 'cardinality-only responses',len(classes))
 ct+=verify
print('TOTAL',ct)
x=sp.symbols('x')
for p in [3,7,11]:
 S=sp.Matrix(p,p,lambda i,j: 0 if i==j else (1 if (j-i)%p in {(k*k)%p for k in range(1,p)} else -1))
 assert -S*S==p*sp.eye(p)-sp.ones(p)
 for h in range(p+1):
  q=sp.Matrix([1]*h+[-1]*(p-h))
  M=S.row_join(q).col_join((-q.T).row_join(sp.zeros(1)))
  assert sp.expand(M.charpoly(x).as_expr()-(x*x+p)**((p-3)//2)*(x**4+2*p*x*x+(2*h-p)**2))==0
print('Paley polynomial tests',sum(p+1 for p in [3,7,11]))

```

Next: characterize the skew square roots with a specified K in the tournament sign cube, in particular whether non-converse/non-switching equivalent roots with the same marked K can have different H. This is a scoped algebra theorem, not an unrestricted Chan–Pak proof.
