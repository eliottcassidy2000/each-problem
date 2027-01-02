# GLn source pass: simultaneous isotypic projector ranks and the Schur-index tariff

2027-01-02. Detailed actual source pass pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451:
- [Challenge.lean 34761–34890](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L34761-L34890): local WD conjugate/sum/tensor/dual/twist/subquotient/restriction/induction/composite, Galois and Models, LGroup transfer existence and Satake, centre exponents, direct blocks and Shapiro, weights and local/infinite Hodge charts.
- [34891–35020](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L34891-L35020): SubquotientsInductionsAboveEll, scalar centre and TwistedTransfers, paired semisimple/geometric/transfer conditions, compact form and unitary trick/other forms.
- [35021–35150](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35021-L35150): generic fibre/valuation centre/decomposition, open and birational section conjecture statements, HasUniqueModels and ConverseTraces (rational fields, norms, integral denominators and attached representations).
- [35151–35250](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35151-L35250): finite type towers, cohomology, pure-space and degree/Hodge range, motivic cusp occurrence, Words, WeightFiltration and Constituents, compactifications/geometric clauses.
- [35251–35360](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35251-L35360): equivariant compactifications, finite-order automorphism pullbacks, coefficient embeddings, literal IsImage, alternating Traces, IsotypicParts, Whole, opening Extension.layerForms and weight clause.

Previous [monodromy interval pass through L34760](https://github.com/eliottcassidy2000/each-problem/commit/eda2f5b1ae1f1bfa2ab0929e76c9992d7496983f). The new focused mathematical result concerns [L35279–35320](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35279-L35320), where an actual idempotent in a monoid algebra acts on the cohomology spaces at every degree, with coefficient embedding j. The source demands actual image representations and degreewise characteristic-polynomial decompositions, plus embedding-dependent alternating multiplicities. Its preceding Traces clause reads alternating traces with finite-order pullbacks and Frobenius powers. Below: exact finite-dimensional algebra for a FINITE group of commuting symmetries, not a proof that the geometric representations, projectors, or cusp forms in the source exist. No Lean/kernel replay of any clause.

## 1. Marked rank tariff, including nonsplit coefficients

Let E be a number field and Gamma a finite group. Fix a complex embedding of E. By characteristic-zero semisimple algebra structure,
E[Gamma] = product_j Mat_{r_j}(D_j),
where D_j is a division algebra central over a field F_j finite separable over E, degree d_j (dimension d_j^2 over centre). Under base change to C each factor gives one Mat_{r_j d_j}(C) for EACH embedding tau:F_j->C over the chosen E embedding. Regard the index (j,tau) as the actual Gamma simple label, W_(j,tau) of dimension r_j d_j.

Let V_i be any finite-dimensional complex vector spaces carrying commuting Gamma and G actions (G arbitrary); degrees i retained. As a Gamma module,
V_i = direct sum_(j,tau) W_(j,tau) tensor M_(i,j,tau).
The multiplicity spaces M carry G-actions. No G-semisimplicity is needed: record m_(i,a,j,tau), the Jordan–Hölder multiplicity of each G-simple label S_a in M.

**Theorem.** Exactly the following tables of G-composition multiplicities are realizable simultaneously by ONE E-rational idempotent p in E[Gamma]:
mu_(i,a) = sum_j d_j s_j sum_tau m_(i,a,j,tau),  s_j in {0,...,r_j}.   (*)
If several coefficient embeddings of E are to be tracked, append their rows to the same bank; the s_j remain shared across every conjugate split component. Over a splitting field the d_j are 1 and each embedding-labelled split component has its own permitted rank, as expected.

Proof: p_j is an idempotent matrix over a division ring. Its image and kernel split the free right D_j module into dimensions s_j and r_j-s_j. Choosing adapted bases conjugates it to diag(I_(s_j),0). Each embedded complex split component has ordinary rank d_j*s_j. On the tensor decomposition p acts on W alone, so its image carries d_j*s_j copies of M, including when M is not semisimple. Summing over labels gives (*). Conversely choose those literal diagonal idempotents independently on every Wedderburn factor over E. Their combination realizes the whole table at every degree and embedding. This also works for opposite-algebra right actions (pullback composition can reverse order); matrix rank and idempotency do not change. The image-of-idempotent functor is exact on invariant short exact sequences, since a lift of a projected quotient vector can be projected by p. Thus the composition-multiplicity formula is genuinely valid beyond semisimple G.

Consequences:
- Over C, extraction is a bounded integer matrix image, not an unconstrained choice of each occurrence. Across all degrees, each column cost is shared. A single isolated occurrence of S_a is possible iff at least one allowed column equals the desired unit vector (including any Schur-index factor); positivity of multiplicities forbids cancellation against other columns. For a general target table, its exact test is the bounded integer system (*).
- Central idempotents restrict s_j to 0 or r_j. Noncentral choices fill intermediate ranks but cannot defeat the common Galois/Schur-index block.
- For finite split auxiliary group algebra over a finite field of size q prime to |Gamma|, the same rank logic holds with split matrix factors. The number of idempotents of specified rank s in Mat_r(F_q) is GaussianBinomial(r,s)_q q^[s(r-s)] (choose image then any complementary kernel). Multiply over blocks and sum over the rank vectors producing a given table if desired. This is an exact counting refinement in the declared split setting, not an arithmetic density theorem.

## 2. Two strict obstructions

(a) Shared projector: Gamma=C2, over Q or C. Let two G-simple labels A,B each occur once both in degree 0 and 1. Give A sign + in degree0 and - in degree1, B the opposite. A projector isolating A at degree0 is (1+g)/2; at degree1 it is (1-g)/2. Separate feasible rows thus do not imply a common feasible table. There are precisely four idempotents of this split group algebra; none isolates A simultaneously while excluding B.

(b) Actual nonsplit rank failure: Gamma=Q8 with central involution z. The rational corner (1-z)/2 Q[Q8] has basis 1,i,j,k relative to its corner identity, with i^2=j^2=k^2=-1, ij=k=-ji. Its quaternion norm a^2+b^2+c^2+d^2 is positive on nonzero rational elements, so it is a division ring. The two-dimensional complex simple representation of Q8 factors through this corner. A Q-rational idempotent can only act as rank 0 or 2 there (in a division ring x(x-1)=0). After extending coefficients to Q(i), the corner splits, or directly p=((1-z)/2)(1-i*g_i)/2 has rank1 on that complex irrep, using eigenvalues ±i of g_i. Thus rational trace character and an available complex rank-one projector need not imply any rational rank-one projector at all. No finite-dimensional real-positive form removes this coefficient obstruction.

## 3. Alternating traces versus projected degree tables

All twisted trace powers of an alternating virtual representation can lose degree pairing even if separately given every UNsigned total trace and each degree dimension. Explicit two commuting C2 actions Gamma and G act identically by signs on one-dimensional spaces in four consecutive degrees 4,5,6,7. Model A has signs (+,+,-,-); model B (-,-,+,+). Their unsigned sums agree as Gamma x G representations and their signed sums both vanish. Therefore for EVERY group element e in Gamma, EVERY g in G and every power r, the alternating trace of e*g^r agrees; this remains true after any fixed idempotent projection. But p=(1+e_gen)/2 selects degrees (4,5) in A and (6,7) in B. Both have dimension1 at each degree. Prepending an identical contribution produces a nonzero common virtual trace with the same loss.

Even the numerical InRange bounds in this source alone do not resolve the ambiguity: d=5,w=4 and Hodge multiset {2} satisfy max(0,i-d)<=2<=min(i,d), max(0,2i-2d)<=4<=min(2i,2d), and the proper-space inequality 4<=i at all four degrees. This is only an abstract multiplicity/weight-bound register; we do not claim these are actual pure motives, assign geometric Frobenius, or impose the smooth-proper pure-degree equality. In the latter setting distinct weights can indeed distinguish degrees. No arithmetic contradiction to the whole source theory is inferred.

For an abstract full finite character bank, twisted traces with central projectors recover virtual composition multiplicities by character independence and recover actual degreewise multiplicities if the degree itself is retained. Formula (*) shows why a global alternating class and separate rowwise existence proofs are not enough for a chosen rational common projector. That is the literal marked gluing boundary in IsotypicParts.

## 4. Exact replay and connections

Exhaust all 15,625 elements of F5[S3] by literal permutation convolution. Check all 128 idempotents on trivial, sign, and standard two-dimensional representation. Exactly 12 rank profiles (rank1 standard has30 idempotents, rank0 and2 one each, independent of the two scalar choices). Tested 3,125 rational quaternion candidates by literal square and proved general division-ring obstruction separately. 208 marked unsigned/alternating power trace comparisons on the paired-degree hostile, with exact InRange arithmetic. All checks finite, not substitute for the above algebra proof.

Three archive lenses: [THM-1935 quaternion wall](https://github.com/eliottcassidy2000/math/commit/3ede41e9c5c51161f08ec61bb7e76fc39ff26a11) notes a distinct obstruction tied to coupling, not Schur index; [THM-1740 radial multiplicity](https://github.com/eliottcassidy2000/math/commit/364ee33ce98f3e9d55f5cd38b4a0b52d83ec8a96) emphasizes that actual multiplicity rather than a scalar prime label determines a budget; [THM-1815 resultant and signed moment closure](https://github.com/eliottcassidy2000/math/commit/d4ab1fb522ce7855f031b0c8c4687b465842ddb6) separates moment cancellation from marked linear independence. Nemenyi's recent graded symmetric-group character report on the tournament Walsh representation is complementary: complex character labels are necessary there, while the Schur index is an additional rational extraction restriction here. Our S35 even-permutation positivity proof likewise paired sign-labelled sectors, not entire graded motives.

Next actual Challenge.lean source range starts L35361 (complete current weight-zero/one clause in the next pass). Open: constructing the required geometric rational projectors and showing all-degree/embedding validity. No global Langlands, section conjecture, Coleman, or cohomological reciprocity theorem claimed.

```python
from itertools import permutations,product
from collections import Counter
from fractions import Fraction as F
P=list(permutations(range(3)));p=5
idx={g:i for i,g in enumerate(P)}
mul=[[idx[tuple(g[h[i]]for i in range(3))]for h in P]for g in P]
sgn=[(-1)**sum(g[i]>g[j]for i in range(3)for j in range(i+1,3))for g in P]
# Standard 2D action on basis e0-e2,e1-e2, coordinates the first two entries.
std=[tuple(tuple(int(g[j]==i)-int(g[2]==i) for j in range(2))for i in range(2))for g in P]
def rk(A):
 if not any(x%5 for r in A for x in r):return 0
 return 2 if (A[0][0]*A[1][1]-A[0][1]*A[1][0])%5 else 1
hist=Counter();tested=0
for a in product(range(5),repeat=6):
 b=[0]*6
 for i,x in enumerate(a):
  for j,y in enumerate(a):b[mul[i][j]]+=x*y
 tested+=1
 if tuple(x%5 for x in b)!=a:continue
 t=sum(a)%5;s=sum(x*y for x,y in zip(a,sgn))%5
 A=[[sum(a[k]*std[k][i][j]for k in range(6))%5 for j in range(2)]for i in range(2)]
 assert t in (0,1) and s in (0,1)
 assert all(sum(A[i][k]*A[k][j]for k in range(2))%5==A[i][j]for i in range(2)for j in range(2))
 hist[(t,s,rk(A))]+=1
assert hist=={(a,b,c):(30 if c==1 else 1)for a,b,c in product(range(2),range(2),range(3))}
# Q8 corner Q+Qi+Qj+Qk; square directly and test idempotents.
qcheck=0
for den in range(1,6):
 for nums in product(range(-2,3),repeat=4):
  a,b,c,d=(F(x,den)for x in nums)
  q=(a*a-b*b-c*c-d*d,2*a*b,2*a*c,2*a*d)
  if q==(a,b,c,d):assert (a,b,c,d) in ((0,0,0,0),(1,0,0,0))
  qcheck+=1
# Swap parity-paired degrees, with w=4,d=5,p=2; all numerical InRange bounds respected.
A=(1,1,-1,-1);B=(-1,-1,1,1)
for i in range(4,8):
 assert max(0,i-5)<=2<=min(i,5) and max(0,2*i-10)<=4<=min(2*i,10) and 4<=i
for mask in product(range(2),repeat=2):
 for h in (0,1):
  for r in range(13):
   def obs(L,parity):
    return sum((-1)**(j*parity)*mask[int(v==-1)]*v**(h*r) for j,v in enumerate(L))
   assert all(obs(A,s)==obs(B,s)for s in (0,1))
print('S3 algebra elements',tested,'idempotents',sum(hist.values()),'rank profiles',len(hist),'Q8 rational cases',qcheck,'Euler trace pairs',4*2*13*2)
```
