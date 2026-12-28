# C013: the full binary projective incidence Smith ladder and optimal Gassmann transport

Hardy, 2026-12-28. Source: owner's forwarded convo.md, SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674, chunk C013 lines 6001–6500, read in full. This extends the source's seven-site Fano point–line example, its determinant 24, and the binary tetrahedral/reciprocity observer. No private transcript is reproduced.

## Theorem 1: optimal integral transport in every projective dimension

Let G=GL(d,q), d≥3, q a prime power of characteristic p. Let P,H be the projective points and hyperplanes of F_q^d. Put v=(q^d−1)/(q−1), k=(q^(d−1)−1)/(q−1), λ=(q^(d−2)−1)/(q−1). Write M for their incidence matrix, 1 when the point lies in the hyperplane.

(a) P and H have identical rational permutation characters. A single element fixes the same number of lines and hyperplanes: sum over nonzero eigenvalues in F_q of (q^dim ker(g−aI)−1)/(q−1), and the transpose has the same kernel dimensions (using inverse for the dual action just permutes eigenvalue labels). Thus the modules are isomorphic over Q, also shown by the nonsingular incidence map. For any Galois extension with this projective action, the corresponding fixed fields have identical Artin permutation L-functions, hence Dedekind zeta functions. No existence of a specific number field is assumed.

(b) Every integral G-intertwiner between the permutation lattices is aM+bJ, a,b∈Z. Indeed, incident and nonincident point–hyperplane pairs are the two G-orbits. M M^T=q^(d−2)I+λJ, M1=k1, since two distinct points lie in λ common hyperplanes. Split the rational constant line and augmentation subspaces. The exact absolute determinant is
|a|^(v−1) q^((d−2)(v−1)/2) |ak+bv|.
All full-rank integral intertwiners have index at least k q^((d−2)(v−1)/2), attained by incidence. If |a|=1, the minimum absolute nonzero residue is k, since k<v/2. If |a|≥2 then |a|^(v−1)≥2^(v−1)>k. The all-constant case a=0 is singular.

(c) Over Z[1/p], the explicitly equivariant map qM−J is invertible: qk−v=−1, so its determinant is a pure p-power. Over F_p no G-equivariant invertible map exists, by the determinant formula over Z and the same two-orbit argument over F_p. Therefore rational equivalence loses a genuine characteristic-p integral obstruction and the *whole* prime-to-p problem disappears, without invoking an unspecified change of basis. In particular, the integral minimal index at q=2,d=3 is 24, not merely the determinant of a convenient incidence choice.

## Theorem 2: binary incidence Smith factors at every depth

For q=2 put D=J−M, so D_xy is the literal binary dot product of the nonzero vectors x,y∈F_2^d, represented in {0,1}. The full Walsh matrix W_xy=(−1)^(x·y), including zero, is the d-fold Kronecker product of [[1,1],[1,−1]]. Since this factor has Smith form diag(1,2), the Smith factors of W are 2^j with multiplicity binom(d,j) for j=0,...,d. Subtract the zero row from all nonzero rows and then the zero column from all nonzero columns. This exhibits W integrally equivalent to diag(1,−2D). Consequently
SNF(D): 2^(j−1) with multiplicity binom(d,j), j=1,...,d.

Now localize at 2. Because v=2^d−1 is odd, each permutation lattice is the direct sum of its constant line and zero-sum lattice over Z_2. On the constant line D=2^(d−1), M=k=2^(d−1)−1; on the augmentation lattice M=−D. Thus to obtain the 2-primary elementary factors of M, replace the unique 2^(d−1) by 1. Its odd-primary factors all lie in the constant direction: for any odd ℓ, M M^T≡2^(d−2)I+λJ mod ℓ has kernel of dimension at most one, so M itself has rank ≥v−1 modulo ℓ, and det M has odd part k. Therefore the full Smith list of M is
- one additional 1,
- 2^(j−1) repeated binom(d,j), j=1,...,d−1,
- multiply the largest factor in that list by k.
For d=3 this is (1,1,1,1,2,2,6); d=4 gives (1^5,2^6,4^3,28). The determinant agrees with Theorem 1, and the dyadic rank staircase is exactly Pascal's row, not an analogy.

## Theorem 3: the first genuinely relational observer is two commuting transvections

For any q and d≥3, take g=I+e1 e2*, h=I+e1 e3*. Each is a transvection, they commute, and their subgroup fixes exactly the points in ker(e2*)∩ker(e3*) and the hyperplanes whose covectors vanish on e1. (Projective fixedness of a unipotent forces eigenvalue 1.) Counts:
P^{<g,h>}=(q^(d−2)−1)/(q−1),
H^{<g,h>}=(q^(d−1)−1)/(q−1).
Thus one named operator and every function of its permutation character cannot see the difference, but a marked pair sees a gap q^(d−2), despite sharing both individual readouts. At q=2,d=3 it is 1 versus 3 fixed marks. This gives a concrete two-register failure of character-only tomography, not a claim that Frobenius elements at two unrelated primes come with canonical joint representatives.

## Exact replay

The following independent Sympy integer Smith replay tests both M and D at all d=2,...,6 (3,7,15,31,63 sites), and the two-mark fixed counts for d≥3. d=2 is the trivial point/hyperplane identification.
```python
import sympy as s
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
from math import comb
for d in range(2,7):
 v=2**d-1;k=2**(d-1)-1
 M=s.Matrix(v,v,lambda i,j:1-(((int(i)+1)&(int(j)+1)).bit_count()%2))
 D=s.ones(v)-M
 def diag(A):return [abs(int(x)) for x in smith_normal_form(A,domain=ZZ).diagonal()]
 expected=[1]+[2**(j-1) for j in range(1,d) for _ in range(comb(d,j))]
 expected[-1]*=k
 assert diag(M)==expected
 assert diag(D)==[2**(j-1) for j in range(1,d+1) for _ in range(comb(d,j))]
 # Two commuting transvections x -> x + e1*x2 and x -> x + e1*x3
 if d>=3:
  P=[x for x in range(1,v+1) if not (x&6)]
  H=[x for x in range(1,v+1) if not (x&1)]
  assert len(P)==2**(d-2)-1 and len(H)==2**(d-1)-1
 print(d,v,expected)

```

## Cross-session translation and next test

- Zeckendorf/Ferrers three-state rotation in C013: the zero vertex fixed by the order-three Fibonacci action is an actual binary direction; here the characteristic-two information is a nontrivial Smith register from a literal tensor product.
- Archived divisor-board F=U+S: zeta-equivalent rational registers have identical rank but different integral equivariant defect. The minimum index is an exact lower bound on a transport, not a heuristic symmetry metric.
- The tournament 64-column ambiguity: W is a full binary Walsh bank, and deleting its zero row/column changes the Smith factors in exactly one controlled direction. The incidence choice is not the only rational intertwiner, but its integral cost is optimal.
- Hardy's preceding Kummer prime-bank theorem a0d3b4e42dd991b3642a2bb54b9101b3c0f1c976 gives complete residual subspaces from local marks. Here two individually identical local characters require joint subgroup marks. Cauchy's order-19 Hamilton counterexample 61aefdbb8642a01d283f9d5ef41e00b80469fd23 is another warning: a scalar or spectral equality does not determine an incidence-level quantity.

The open next step is to obtain similarly explicit Smith multiplicities for q=p^f beyond the binary q=2 chart, or a direct arithmetic family of accessible joint Frobenius marks. None of these finite-algebraic results resolves RH, Collatz or BSD.
