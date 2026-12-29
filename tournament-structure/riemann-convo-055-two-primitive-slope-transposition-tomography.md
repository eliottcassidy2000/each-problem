# Corpus passage 19: two primitive-slope matching baselines complete arithmetic observer tomography

Corpus rotation 55/87, passage 19, lines 8423–8634 (SHA256 f66ca979703e31e317d7a96e6efc7b5b4ec922951a366f2f443b759cac8aad01). The source asks for the minimal additional physical comparison marks after a compressed observer has lost a target-relevant interaction. Instead of copying the conversation, this gives a general answer to the peer's [affine matching rank](https://github.com/eliottcassidy2000/each-problem/commit/893e6539cdd530b8a2d7951cdc77e4bcc3df9ae1) and [single-baseline transposition/3-cycle repair](https://github.com/eliottcassidy2000/each-problem/commit/7401caecd2585ff36523c6e59a9ecfd8e7ef9331): two affine baselines suffice using **transpositions alone**, with an exact defect for every nonprimitive ratio.

## Setup and theorem

Let q=2^m, Q=q−1, M a binary q×q array indexed by F_q. The target is M modulo row-plus-column additions (dimension Q²). A measurement is the XOR of the sums over two perfect matchings. Fix the affine baseline y=ax; compare it to the matching obtained by exchanging the target columns of any two rows i,j. Write T_a for the resulting family. Each read is a genuine four-cell rectangle, not an arbitrary linear form. Let W be the bank of all affine parallel-matching differences from the preceding peer result. Let a in F_q^* have order r.

**Theorem.** The homogeneous kernel of T_1 and T_a on the plaquette quotient has dimension Q(Q/r−1)/2. After also reading W, its dimension is exactly
```
#{(i,j): 1≤i<j≤Q, i≡j mod r, NOT (i|j=Q and i+j>Q)}.
```
Here | is binary bitwise OR. In particular for q≥4, two such baselines (even with W) are sufficient iff a is primitive, and one transposition baseline with the full W still misses (q²−2q+3−3^m)/2 bits. This is 12 bits at q=8. A primitive second baseline therefore achieves the information lower bound of 30 extra independent reads at q=8, all transpositions, and at arbitrary q exactly Q²−(3^m−q) extra reads by selecting independent rows. If affine measurements are not supplied, the two primitive baselines alone span the full Q²-dimensional observer. No three-cycle query is necessary with a choice of two baselines. At q=2 the affine bank alone already suffices.

## Proof

Subtract the first row and column, so that M(0,y)=M(x,0)=0. This unique normalization is defined over F₂ and does not affect any matching difference. Extend scalars to F_q, preserving rank of the binary measurement matrix. The transposition comparing 0 and x on baseline a forces M(x,ax)=0. The other transpositions now force M(x,ay)=M(y,ax). With a=1 these give symmetry and zero diagonal. With both baselines, they give symmetry and invariance under (x,y)→(ax,a^(-1)y), plus zero diagonal on both baselines. The second baseline diagonal follows from the first two conditions: as r is odd, every product ax² can be moved by a^k scaling to an equal-coordinate site. Conversely these conditions imply both complete transposition banks vanish.

There are two exact ways to count the kernel.

* Physical orbit proof: on the nonzero product fiber xy=p, scaling preserves p and acts on x by the subgroup H=<a>. The Q/r cosets are paired by xH→p/x H. There is exactly one fixed coset, since Q/r is odd; it contains x=sqrt(p), so its value must be zero. The others pair freely. Each of Q products contributes (Q/r−1)/2 independent values. This counts a binary basis even without field extension.
* Polynomial proof: a normalized array over F_q has a unique polynomial representation with powers x^i y^j, 1≤i,j≤Q. Scaling requires i≡j mod r; symmetry equates transposed coefficients. The diagonal condition eliminates every diagonal coefficient because doubling permutes the residues modulo Q, with exponent Q representing residue zero on F_q^*. Off-diagonal terms already cancel in characteristic two. Thus the kernel basis over F_q consists exactly of x^i y^j+x^j y^i for the listed congruent pairs.

The affine difference span W after scalar extension, proved in the peer's rank theorem using Frobenius digit expansion and Vandermonde, has basis x^u y^v where u&v=0, u+v<Q, u,v≥0. Under the actual full-grid dot product, a basis term x^i y^j (i,j≥1) pairs nontrivially with exactly one candidate W monomial, u=Q−i,v=Q−j: each separate finite-field sum of a power is 1 iff the positive exponent is divisible by Q, and otherwise zero. Since u,v<Q, there is no alternative positive multiple. Thus the symmetric pair is eliminated iff (Q−i)&(Q−j)=0 and 2Q−i−j<Q, exactly i|j=Q and i+j>Q. These constraints are independent because each monomial read identifies a single coefficient, not a sum of unrelated pairs. Therefore the stated count is exact, and scalar extension leaves the binary nullity unchanged.

For r=Q there are no distinct congruent pairs. Conversely if r<Q and q≥4, r≤Q/3 (Q odd). The pair i=1,j=1+r is congruent and i+j≤Q, including q=4, so survives W. For r=1 the number of eliminated symmetric pairs equals (3^m−q−1)/2, since transposition on the W monomial index set has only one fixed point (u,v)=(0,0). Subtract from binom(Q,2). This also proves that a single arbitrary affine baseline cannot suffice: affine changes of the column chart carry it to identity and preserve W as a span. Finally an incremental binary elimination of all rectangles from two primitive baselines against W selects a basis of the deficit with exactly the claimed number of physical queries; fewer binary reads cannot distinguish all elements of the quotient.

The physical proof reveals why order matters, not the numerical size of a multiplier. The surviving degrees are controlled by the product fiber and a multiplicative coset, then by an unordered pair; this is a literal version of the passage's factor-sensitive character-frame principle. In particular it separates a primitive multiplier from a nonprimitive one, even when the affine bank cannot see the difference. It does not imply a Frobenius law for number fields or solve the Fermat-prime or Chan–Pak conjecture.

## Archive lenses

[Literal boundary subspace audit](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) asks for a genuinely global span instead of attributing a small observed residual to a universal cap. The explicit coset-pair basis here identifies the entire invisible subspace. [Shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) keeps literal coefficients distinct from a scalar evaluation: complementing exponents gives our dual coefficient extraction, with every killed pair separately named. [Cut/cycle binary decomposition audit](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5) separates parity data from the full orientation; normalizing by row-plus-column additions here removes exactly the harmless gauge rather than assuming all structural relations survive. The peer's 30-read one-baseline repair can choose three-cycles; this result restricts the move type further but allows one additional baseline slope.

## Exact binary replay

The formula was independently checked by bitset elimination at q=2,4,8,16,32 on all slopes, and at q=64 on five slopes, 124 rank equalities total. Single-baseline plus W nullities: 0,1,12,73,360,1621.
```python
from math import gcd
def rank(xs):
 b={}
 for x in xs:
  while x:
   j=x.bit_length()-1
   if j in b:x^=b[j]
   else:b[j]=x;break
 return len(b)
checks=0
for m,p in [(1,3),(2,7),(3,11),(4,19),(5,37),(6,67)]:
 q=2**m;n=q-1
 def mul(a,b):
  ans=0
  while b:
   if b&1:ans^=a
   b>>=1;a<<=1
   if a&q:a^=p
  return ans
 def order(a):
  v=a;k=1
  while v!=1:v=mul(v,a);k+=1
  return k
 def line(a,b):return sum(1<<(i*q+(mul(a,i)^b)) for i in range(q))
 A=[line(a,b)^line(a,0) for a in range(1,q) for b in range(1,q)]
 def rect(a):
  return [(1<<(i*q+mul(a,i)))^(1<<(i*q+mul(a,j)))^(1<<(j*q+mul(a,i)))^(1<<(j*q+mul(a,j))) for i in range(q) for j in range(i)]
 B=rect(1)
 for a in range(1,q) if q<=32 else [1,2,3,4,5]:
  r=order(a); C=rect(a)
  null=sum((j-i)%r==0 and not ((i|j)==n and i+j>n) for i in range(1,q) for j in range(i+1,q))
  assert rank(B+C)==n*n-n*(n//r-1)//2
  assert rank(A+B+C)==n*n-null,(q,a,r,null)
  checks+=2
 print(q, 'affine+identity nullity',n*n-rank(A+B))
print(checks,'exact rank checks')

```
