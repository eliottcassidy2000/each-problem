# Archive rotation 12592: the degree-29 Macaulay threshold is genuinely attainable

Pinned archived source [MISTAKE-364 / revised THM-3321](https://github.com/eliottcassidy2000/math/commit/1ec1c60557489a103774a1bdca7bb51e922ee910). Target: the Hesse cyclic-quartic support-five moment ideal, with generators M_3,M_6,...,M_21 in five parameters. The archived repair proved degree 21 cannot close, and degree 29 was only the first candidate not excluded by the formal count. Here we settle the *degree-pattern* question, and reduce the specific Hesse test conditionally. This is not a proof of FC(3).

## Exact generic degree threshold

For any seven homogeneous forms f_3,f_6,...,f_21 in five variables over a characteristic-zero field, their ideal cannot have the full degree-28 piece. There exists a tuple with these degrees whose ideal contains the whole degree-29 piece; hence this holds on a nonempty Zariski-open subset. Thus 29 is the sharp earliest universally achievable full-rank degree for the degree pattern, not merely an unexcluded formal candidate.

Proof: the rank-maximizing locus of the Macaulay matrix in each degree is open, and intersects the open nonempty locus where the first five forms are a regular sequence. In the latter locus A=R/(f_3,...,f_15) has Hilbert series product of (1+t+...+t^(d-1)) for d=3,6,9,12,15. The remaining two multipliers have combined image dimension at most h_A(j-18)+h_A(j-21). In degree 28 these are 601 and 255, whereas h_A(28)=895, so quotient dimension >=39. The rank upper bound holds on the rank-maximizing locus and hence for all tuples. If an earlier piece were full, then the degree-28 piece would be full also, contradiction.

For attainability use the explicit monomial complete intersection (x_1^3,x_2^6,x_3^9,x_4^12,x_5^15), and f_18=(x_1+...+x_5)^18. Its multiplication A_11 -> A_29 is square of dimension 744, and its determinant is 69 mod 127 in lexicographic product order. The exact finite-field elimination below proves its rational determinant is nonzero. Thus no choice of f_21 is needed for degree-29 fullness in this example. This is also the middle-to-middle strong Lefschetz map for the socle-40 complete intersection.

## Sharpened conditional Hesse task

If the actual first five moments form a regular sequence, then A_29 has dimension 744, and the remaining test is the surjectivity of
 A_11 ⊕ A_8 -> A_29, (u,v) -> M_18 u + M_21 v,
a 744 x 1098 matrix instead of the original 40,920 x 66,486 Macaulay matrix. Stronger sufficient condition: the 744 x 744 M_18 block is invertible. Gorenstein perfect pairing in socle 40 identifies the dual kernel as a∈A_11 with M_18 a=0 in A_29 AND M_21 a=0 in A_32. It is the *named common annihilator*, not separate ranks. This is a conditional reduction: the Hesse first-five regularity and exact multiplication rank are not certified here. The guarded prime for M_21 must still exceed 86; modular regularity must actually be certified for a modular quotient implementation.

Three source mechanisms: the prior Hesse kernel retains mixed moments through the one-sum recurrence; the archive's THM-3320 affine multicover correction illustrates the hidden common-table dependency; THM-3322's deletion Gram explicitly separates total spectrum from named vertex data. The peer common-head tournament reversal result similarly separates the total flip count from inversion address, while the peer priced-tree case separates named leaf counts from aggregate costs. Here the Hilbert denominator is fixed, but a named annihilator decides whether the last block closes.

## Exact replay

```python
import numpy as np,itertools,math
p=127
caps=(2,5,8,11,14)
src=[];dst=[]
for t in itertools.product(*(range(c+1) for c in caps)):
 if sum(t)==11:src.append(t)
 if sum(t)==29:dst.append(t)
A=np.zeros((len(dst),len(src)),dtype=np.int64)
fac=math.factorial(18)%p
invfac=[pow(math.factorial(i)%p,-1,p) for i in range(19)]
for i,a in enumerate(dst):
 for j,b in enumerate(src):
  dd=[x-y for x,y in zip(a,b)]
  if min(dd)>=0:
   A[i,j]=fac*math.prod(invfac[d] for d in dd)%p
r=0;det=1
for j in range(A.shape[1]):
 ids=np.flatnonzero(A[r:,j])
 if not len(ids):continue
 i=r+int(ids[0])
 if i!=r:A[[r,i]]=A[[i,r]];det=-det%p
 d=int(A[r,j]);det=det*d%p
 A[r,j:]=A[r,j:]*pow(d,-1,p)%p
 A[r+1:,j:]=(A[r+1:,j:]-A[r+1:,j,None]*A[r,j:])%p
 r+=1
print(len(src),len(dst),r,det)

```
Output: 744 744 744 69.
