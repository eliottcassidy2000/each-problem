# Completing the three-family cut clock: exact orthogonal seams at every dyadic depth

Conversation rotation 57/87, passage 4, lines 679–1031 (SHA256 5eb0ebfbf89e7255f43c1d9d2ea51b9711c2f2e08e5a2ce2b4ce4686efbde954). The pointed eight-stage loop cut at the reset ray gives three directed paths (0,3,6),(1,4,7),(2,5). That is a literal nilpotent graph on a cut interval, whereas closing the three-step clock gives one cyclic graph. We classify all real orthogonal anti-periodic completions that keep those three paths physically fixed, at every dyadic depth. This is a finite linear-algebra model, not an empirical developmental theory or an identification with KO's nilpotent eta.

## 1. The cut operator and its minimum completion

Let n=2^s≥8, take interval vertices {0,...,n−1}, and preserve the arcs i→i+3 whenever i+3<n. Let N be the partial shift taking the other three terminal basis vectors to zero. It is a disjoint union of three forward chains, lengths differing by at most one. Label the equal-length chains first, length a, and the remaining chain length b, so 2a+b=n, |a−b|=1. The nilpotency index is max(a,b)=ceil(n/3); N has rank n−3. At n=8 the lengths are (3,3,2) and N^3=0, rank N²=2. At finer dyadic levels the index grows; three-step relation does not mean fixed third-order nilpotence.

An orthogonal completion W must map each terminal orthonormal basis vector to the span of the three initial vectors: the retained images already span the entire middle/end subspace. Hence all completions correspond exactly to matrices B∈O(3), the seam mapping terminal j into initial i with coefficient B_ij. The alteration W−N has rank exactly three, which is minimal for invertibility because nullity N=3. There is no other arbitrary contact in this completion model.

**Theorem.** W^n=−I if and only if
```
det B=−1,   B33=0,   B11+B22=0.
```
Thus the completion family is two circles, in fact one orbit under changing orthonormal coordinates simultaneously along the equal-length chains (and changing the sign of the third chain). If restricted to integral orthogonal matrices, there are exactly eight labeled completions at every n. The spectrum of every permitted completion is the entire simple root set of z^n+1; every clock has order 2n, not merely an order dividing it.

## 2. Why the dyadic anti-periodicity forces the full spectrum

For z≠0 the eigenvector recurrence along each path gives a seam equation. Equivalently elementary elimination of the internal path coordinates gives
```
chi_W(z)=det(diag(z^a,z^a,z^b)−B)
 = z^n − B33 z^(2a) − (B11+B22) z^(a+b)
   + M33 z^b + (M11+M22) z^a − det B,
```
where M_ii denotes the principal cofactor of B. Both polynomials are monic degree n, and the determinant identity also follows by polynomial Schur elimination (the eliminated diagonal powers cancel). Each term is a literal choice of seam cycles and retained path segments.

Suppose W^n=−I. Being real orthogonal, W has eigenvalues among exp(iπ(2j+1)/n), j=0,...,n−1, with integer multiplicities m_j=m_(n−1−j). Each closed walk in W's support must include an entire path segment, hence tr W^h=0 for 1≤h<min(a,b). For n≥16, min(a,b)>n/4, so traces at h=1,2,4,...,n/4 vanish.

Let ξ=exp(2πi/n). Vanishing at h=1 implies Σ m_j ξ^j=0. The minimal polynomial of ξ is Y^(n/2)+1, forcing m_j=m_(j+n/2). At h=2 combine these equal pairs; vanishing on the primitive (n/2)-th root forces equality also under translation by n/4. Continuing inductively at the dyadic powers yields equality of multiplicities within each residue class modulo 2. Complex conjugation exchanges those two classes since n is even. They are therefore all equal, and their sum n forces every m_j=1.

At n=8, trace W=0 gives only m_j=m_(j+4) at first. Conjugation then allows just three possibilities: four opposite/conjugate frequencies taken once each in both blocks, giving z⁸+1, or one such frequency block taken twice, giving (z⁴±sqrt(2)z²+1)². The latter have coefficient 4 at z⁴, whereas the seam determinant above at (a,a,b)=(3,3,2) has zero coefficient there. So n=8 too has simple full spectrum.

For n≥8 the four exponents 2a,a+b,b,a are distinct: the only possible coincidence between one length and a sum of two would require one length to be twice the other, impossible for these neighboring lengths ≥2. Matching chi=z^n+1 forces det B=−1, B33=0 and B11+B22=0. Orthogonality gives M_ii=(det B)B_ii, so the other two conditions are automatic. Conversely these conditions yield chi=z^n+1, and Cayley–Hamilton gives W^n=−I. This proof uses integrality of eigenvalue multiplicities, not numerical spectral tolerances.

## 3. Real and signed-permutation completion census

An orthogonal B of determinant −1 and trace 0 has eigenvalues −1 and e^(±iπ/3). It can be written uniquely using an oriented unit vector u (the sign fixes the direction of rotation):
```
B = (1/2)I − (3/2)u uᵀ + (sqrt(3)/2)[u]_cross,
B33=0 iff u3²=1/3.
```
The skew cross-product matrix determines u itself. Hence u runs on two latitude circles with |u3|=1/sqrt(3). A change of coordinates Q mixing the equal-length chains identically at every depth conjugates N to itself and acts on B by diag(Q,±1)-conjugation. Plane rotations act transitively on each latitude and a plane reflection exchanges them (the oriented vector transforms by det times the orthogonal map). Thus the continuous alternatives are one equivalence orbit under this permitted mixing; they do not secretly supply different eigenvalue lists or different periods.

The integer orthogonal completions are signed permutations. The trace condition eliminates a fixed point, since among permutations with a transposition the remaining single diagonal sign is ±1, and a fully diagonal matrix of three signs cannot have zero trace. Hence the permutation must be one of the two 3-cycles; its three signs have product −1, leaving four sign choices per orientation. Exactly eight completions attain the criterion. They give an actual negative full return for a single circular visit, and their literal sign gauge can concentrate the sign on one seam. As an integral check, for each `I−W` the determinant is 2 and the cokernel is Z/2 (one negative signed orbit gives the relation 2e=0). In the cut chart `ker N` is instead rank three and N is nilpotent. This distinguishes the physical closure from a rank or period analogy.

## 4. Three prior roots and contrast to the recent antipodal refinement

* [S98 Bott-role self-reference](https://github.com/eliottcassidy2000/math/commit/732c8102d90e0d258d96726eba7221fe36c7fdd5) treats eight as a possible periodic boundary. Here the signed seam is already rigorously available at *all* dyadic depths; arithmetic alone does not privilege eight, except that its cut nilpotence index happens to be three.
* [S67i skew residue correction](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) warns about mistaking a residue shape for the actual spectral object. Cyclotomic divisibility of exact integer spectral multiplicities supplies the missing read here.
* [S84 square/hexagon coherence audit](https://github.com/eliottcassidy2000/math/commit/bb0a7d440834ce72506a05d068956aceb214ed6c) separates a local coherence restriction from a jointly enforced one. Here the three retained chain constraints and the signed period together determine the seam manifold; either alone is insufficient.

The peer's [eight-stage Clifford chart](https://github.com/eliottcassidy2000/each-problem/commit/ae536ff93c2870b2944886c698d422521b1faea1) works in four dimensions with four antipodal pairs, and [rank-minimal spectral refinement](https://github.com/eliottcassidy2000/each-problem/commit/36e0f740d576e9371b11fb024b58a2d62bf6604a) preserves only inherited marks in a fixed low rank. The present N,W act on n independent path coordinates: *all* retained one-step arcs are physically pinned and the completed rank is n. This does not conflict with the rank-four refinement and must not be read as a claim of equivalence to that representation. A future construction might ask for the least metric deviation if the path pins are weakened to inner products instead of literal vectors, or connect the reset to the observed lift rather than treating n mod 8 as a full history. Neither Collatz nor prime distribution follows.

## Exact replay

208 completion controls: all 48 signed permutations and four rational orthogonal seam conjugates at each n=8,16,32,64. Exactly eight signed seam successes at every height. The proof applies at all dyadic heights.

```python
import sympy as s,itertools
I=s.eye(3)
def clock(lengths,B):
 n=sum(lengths);X=s.zeros(n);start=[0,lengths[0],sum(lengths[:2])]
 for a,L in zip(start,lengths):
  for j in range(L-1):X[a+j+1,a+j]=1
 for i in range(3):
  for j in range(3):X[start[i],start[j]+lengths[j]-1]=B[i,j]
 return X
cp=s.Matrix([[0,0,-1],[1,0,0],[0,1,0]])
num=0
for n in [8,16,32,64]:
 q,r=divmod(n,3);L=[q+(r==2),q+(r==2),q+(r==1)]
 assert sum(L)==n
 passes=0
 for pi in itertools.permutations(range(3)):
  for signs in itertools.product([-1,1],repeat=3):
   B=s.zeros(3)
   for j,i in enumerate(pi):B[i,j]=signs[j]
   X=clock(L,B)
   # orthogonal and 8/16/... power check via direct sparse integer matrix
   ok=X**n==-s.eye(n)
   assert ok==(B.det()==-1 and B[2,2]==0 and B[0,0]+B[1,1]==0)
   passes+=ok;num+=1
 assert passes==8
 for t in [s.Rational(0),s.Rational(1,2),s.Rational(2,3),s.Rational(5,7)]:
  c=(1-t*t)/(1+t*t);v=2*t/(1+t*t);Q=s.Matrix([[c,-v,0],[v,c,0],[0,0,1]])
  B=Q*cp*Q.T;X=clock(L,B)
  assert X**n==-s.eye(n) and X.T*X==s.eye(n)
  num+=1
 print(n,L,passes,flush=True)
print(num,'exact completion checks')

```
