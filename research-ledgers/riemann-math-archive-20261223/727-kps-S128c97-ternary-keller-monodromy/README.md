# Transfer 727 — full ternary iterated monodromy and the critical finite-field image clock

Source [S128c97 HYP-8070](https://github.com/eliottcassidy2000/math/commit/995362047bdc55e1ec9ebc5d2cef162de45d340f) independently verified the three-variable counterexample but inferred its degree-three S3 monodromy from seven small prime histograms; the algebraic pin and iterates were left open. This is now a publicly documented map of Alpöge (July 19/20, 2026), not a new priority claim: see the explicit formula in [Counterexamples to the Jacobian conjecture in dimensions greater than two](https://arxiv.org/abs/2608.00222) and the independent primary analysis [Graded Keller maps and the Jacobian Conjecture](https://arxiv.org/abs/2607.20210). The following new deduction concerns the reordered weight-preserving map, not arbitrary Keller maps or an automatic iteration law for a different ordering of the output.

Write U=1+xy and
```
a = U^3 z + y^2 U (4+3xy)
b = y + 3x U^2 z + 3xy^2(4+3xy)
c = 2x - 3x^2 y - x^3 z.
```
The source's F=(a,b,c) has determinant -2. Use G=(c,b,a), the same counterexample after swapping the first and third target coordinates, with determinant +2. In contrast to F, G preserves the torus grading (1,-1,-2) on both source and target. A postcomposition by a coordinate swap need not conjugate iterates, so all iteration results below are expressly about G.

**Theorem.** For every m≥1, the complex geometric monodromy of G^m over its generically 3^m-point fiber is the full automorphism group of the rooted ternary preimage tree of depth m, i.e. the m-fold iterated wreath product W_m of S3. The arithmetic monodromy over Q is also W_m. Its order is 6^((3^m−1)/2); its abelianization is (Z/2)^m, the parity at each marked level.

Consequently for fixed m, the finite-field fiber count distribution as p→∞ (over sufficiently large good primes) is the m-generation critical branching law with one-generation PGF

    f(z)=1/3+z/2+z^3/6.

In particular the limiting image fraction is A_m=1−f^[m](0), with

    A_0=1, A_(m+1)=A_m−A_m^2/2+A_m^3/6,
    1/A_m=m/2+(log m)/6+O(1).

Thus the limiting image fraction decays as 2/m, not (2/3)^m or 3^(−m). This is a fixed-m large-field limit followed by m→∞; no assertion of uniformity in m and p.

## 1. First monodromy pinned algebraically

Use the projective atlas proved in [transfer 705](https://github.com/eliottcassidy2000/each-problem/commit/5092edd64d325dfb4966421324c4c37228c30202): every preimage is uniquely specified by a simple root [S:T]=[1+xy:x] of

    c S^3−2 S^2 T+b S T^2−2a T^3.

The inverse charts are explicit; repeated roots do not lift. For c≠0, rescale the root by c to get a generic monic cubic with root sum 2, second and third coefficients bc and −2ac². Take independent transcendentals r1,r2,c and put r3=2−r1−r2. Permuting the three roots gives a faithful S3 action fixing their symmetric elementary coefficients and c; the extension degree over that fixed coefficient field is at most six since one root has degree ≤3 and the next ≤2, and at least six by the six distinct automorphisms. Thus the actual base monodromy is exactly S3, without using observed residue statistics or extrapolating the maximum observed fiber size.

The discriminant of the first cubic is 4Q with Q=b²−16a−b³c+18abc−27a²c². Its nonproper surface B=V(Q) is irreducible and the generic point corresponds to one double and one simple projective root; a small loop around a smooth generic point of B interchanges the two near-double roots. Although these two roots escape the affine source at the center, on the punctured neighborhood they are simple affine preimages. Nothing about ramification of the affine Keller map is asserted: this is branching in the completed incidence cover at missing points.

## 2. The boundary degree clock supplies one independent transposition at each new level

The preceding [transfer 711](https://github.com/eliottcassidy2000/each-problem/commit/7778a37c026c9c2df43825d8557e5892d39e54b2) proved for this *same reordered map*:
- D_j=closure G^j(B) are distinct irreducible hypersurfaces for j≥0.
- G^j restricted to B is generically birational onto D_j.
- the nonproper locus of G^k is precisely the union of D_0,...,D_(k−1).

For clarity, the key degree proof is as follows. On x≠0 use quotient t=xy,s=x²z. Set
```
P=(1+t)^2 s+t²(4+3t);   C=2−3t−s.
T=C(t+3P);   V=C²(1+t)P.
```
The quotient of B has normalization parametrization (t,s)=(4v−3v²,v²−v³). After j iterations, the two component polynomials have respective degrees 2·5^j and 3·5^j (no leading cancellation in either component). Their common function-field index divides 5^j, by degree divisibility. Each successive index ratio is an integer at most three, since outside C=0 the three-root atlas bounds the quotient map's fibers. Hence all indices equal one. The quotient curve degrees are 3·5^j, so all distinct. The free G_m direction is multiplied by a nonzero rational function on each generic curve; consequently G^j|B is itself birational onto D_j. The nonproper-union law follows by composing two generically finite maps: the nonproper set of G∘H is S_G∪closure G(S_H); this was proved by escaping sequences in 711. These are geometric assertions, not finite-sample degree checks.

At level m choose a generic smooth point of D_(m−1), away from D_0,...,D_(m−2). The map G^(m−1) is then finite étale in a neighborhood, with all 3^(m−1) parent branches regular there. Exactly **one** such parent lies on B, because G^(m−1)|B is birational; choose the point outside the closed exceptional loci and generic double-root degeneracies. Its local map to the target neighborhood is invertible (the constant determinant), so the final discriminant crosses transversely in that branch. Other parent branches do not meet B. A small meridian about D_(m−1) therefore acts trivially on all parent nodes and on all except one of the final triples, where it acts as a transposition.

Let H_m be the actual monodromy acting on the leaves of the depth-m tree. It is a subgroup of W_m=S3^(3^(m−1))⋊W_(m−1); its projection at depth m−1 is the actual H_(m−1) because restriction of loops to the earlier cover surjects (removing the additional complex hypersurface does not obstruct perturbing a loop off it). It acts transitively on all leaves: the inverse image of the target open set in affine three-space is a nonempty Zariski open set, hence connected. The stabilizer of one parent acts transitively on its three children: any element sending one child to another in the same parent must fix that parent in the tree.

The supported transposition above belongs to the kernel of H_m→H_(m−1). Conjugating it by the parent stabilizer yields all three transpositions supported **only at that parent**: a transitive subgroup on three labels is transitive on their three unordered pairs. They generate the full local S3. Conjugating again by the transitive action on the parents supplies every independent S3 factor. Thus the kernel contains the whole direct product. Inductively H_m=W_m, starting at the degree-three calculation.

This avoids assuming that distinct discriminant polynomials alone imply independence; **birationality of the restricted boundary** is the ingredient that prevents simultaneous branch swaps. General wreath-group background (not a proof for this map): [Esterov–Lang, sparse polynomial systems and wreath products](https://link.springer.com/article/10.1007/s00029-021-00741-3).

The geometric group is maximal inside the faithful tree action, so the arithmetic group containing it equals the same group W_m; there is no extra constant-field extension. Its order follows by multiplying the 6^(3^j) factors. Its abelianization follows by induction: the final base-group sign coordinates form (Z/2)^(3^(m−1)), and the transitive parent action identifies these coordinates in the coinvariant quotient to one copy of Z/2; the semidirect product is split over the previous group. The result is one independent parity sign per depth. This is a specific ternary tree group, not a group action on the entire tournament metagraph.

## 3. Limiting image law from the actual group, not random-map assumptions

A uniform S3 permutation fixes 0,1,3 letters with probabilities 1/3,1/2,1/6. In a uniform element of W_m the root permutation is uniform, and each of its three child subtree permutations is independently uniform in W_(m−1), by the semidirect normal form. Hence fixed leaves are exactly the generation-size variable Z_m of a Galton-Watson branching process with the stated one-generation PGF f (start Z_0=1). The PGF is f^[m], E[Z_m]=1, Var(Z_m)=m; independent offspring have mean and variance both one. Equivalently W_m has exactly m+1 orbits on ordered leaf pairs (common prefix depth 0 through m, including identical leaves); Burnside gives E[Z_m²]=m+1 independently.

To transfer to finite fields, fix m first. On the complement of the boundary union, the finite étale cover and its splitting cover spread out after excluding finitely many primes. Each geometric orbit of W_m on ordered r-tuples of leaves corresponds to a geometrically irreducible component of the r-fold fiber product over that open base. Because arithmetic and geometric groups agree, every component is defined over Q; after removing finitely many more primes all remain geometrically irreducible. For any fixed r these are varieties of dimension three. The [Lang–Weil estimate (original paper)](https://doi.org/10.2307/2372655) therefore gives the normalized r-th moment of finite-field fiber counts as the number of W_m-orbits on ordered r-tuples, with error O_m,r(p^−1/2). The removed hypersurfaces have O_m(p²) points, and the simple-root atlas bounds every fiber of G^m by 3^m for odd p. Since the possible fiber counts lie in {0,...,3^m}, finitely many moments invert the fixed Vandermonde matrix and determine the limiting probabilities. This is a fixed-level consequence of the maximal group; not an independent-image heuristic or a uniform error bound in m.

The first four image fractions are 2/3, 40/81, 624920/1594323, and 3953477324149819240/12157665459056928801, approximately .666667,.493827,.391966,.325184. Zero is the only nonnegative fixed point for the survival recurrence, so A_m tends to zero. From

    1/A_(m+1)−1/A_m = 1/2 + A_m/12 + O(A_m²)

we first get 1/A_m~m/2, then 1/A_m=m/2+O(log m); thus A_m=2/m+O(log m/m²). Summing the refined difference gives the asserted (log m)/6 adjustment and a bounded remainder. The subexponential loss is critical branching, not multiplication of the one-shot image proportion.

Over Z/p^k for fixed p odd, every target lift has the same number of lifts at each iteration as its reduction modulo p since det J(G^m)=2^m is a unit. The image-density limit above cannot be used for m→∞ at fixed p. Indeed the whole plane x=0 is invariant and G restricts there to (0,y,z+4y²), a polynomial automorphism. At least p² field points survive every iterate of any finite field model. The two orders of limits differ qualitatively.

## 4. Archive connections and separate tree mechanisms

* [S17's counterfactual factorization knockout](https://github.com/eliottcassidy2000/math/commit/84dcd39e37c2ab5d814fc3abde950bd1bfaa7bfa) distinguishes properties that depend on a prime factorization from those invariant under a change of construction. Here the incompatible factors 3 (fiber degree bound) and 5 (boundary parameter degree) are the literal reason each normalization is birational.
* [S4's staircase reflection vs tile complement](https://github.com/eliottcassidy2000/math/commit/eb9ea361dc896e4c6948f221890424f3dab877b1) retains the actual permuted tile, not just a bit-flipped histogram. Similarly the single supported transposition, not the total discriminant sign, is necessary to generate the wreath product.
* [S116n17's triangular depth sequence](https://github.com/eliottcassidy2000/math/commit/78491270f42b93755e63ad6447989b3f32a3af24) tracks depth growth by ratios. Our two exact registers differ: the total group exponent grows as (3^m−1)/2, the boundary curve degrees as 3·5^j, and the surviving field image decays only as 2/m.
* Neményi's [binary/ternary Catalan triangle](https://github.com/eliottcassidy2000/each-problem/commit/42d31a5782de291c2594bf6c1f290beb12ccf5e0) separates leaf counting and arity fluctuations. The present arities are instead **0,1,3 fixed children**, generated by a real group action, with a critical mean exactly one. Compare the entropy of the entire rooted tree with its surviving fixed subtree; neither the Catalan count nor a mere 3^m field degree predicts the image fraction.

The archived source's degree-three assertion is now justified algebraically, but the two-dimensional Jacobian problem, Dixmier survivor questions and general Keller-map classification are not tackled here. Supporting searches of abstract-structures, numerology and translations for iterated monodromy wreath gave no indexed hits. The local/quotient data from 705 and 711 are the actual prior inputs.

## 5. Exact replay

The code below checks both determinants, exact tree distributions via depth 4, their first and second moments, and full finite-field scans of the reordered map G to depth 4 for p=5,11,31,61,101,151. At p=151 the four observed image fractions are .668845, .493661, .390102, .322877 and the corresponding second moments 1.993465, 2.987844, 3.991373, 5.009366. These are numerical summaries of exact integer counts, not the proof of the asymptotic.

```python
import numpy as np
from fractions import Fraction as F
from collections import Counter
from itertools import product
import sympy as S
x,y,z=S.symbols('x y z');u=1+x*y
A=u**3*z+y*y*u*(4+3*x*y);B=y+3*x*u*u*z+3*x*y*y*(4+3*x*y);C=2*x-3*x*x*y-x**3*z
assert S.expand(S.Matrix([A,B,C]).jacobian([x,y,z]).det())==-2
assert S.expand(S.Matrix([C,B,A]).jacobian([x,y,z]).det())==2
# exact generating coefficients for the tree group fixed leaf counts
def conv(a,b):
 c=Counter()
 for i,v in a.items():
  for j,w in b.items():c[i+j]+=v*w
 return c
D={1:F(1)}
for k in range(1,5):
 C3=conv(conv(D,D),D)
 E=Counter({0:F(1,3)})
 for i,w in D.items():E[i]+=w/2
 for i,w in C3.items():E[i]+=w/6
 D=dict(E)
 assert sum(D.values())==1 and sum(i*v for i,v in D.items())==1
 assert sum(i*i*v for i,v in D.items())==k+1
 print('limit',k,'image',str(1-D[0]),float(1-D[0]),'support',len(D), 'group log6',(3**k-1)//2)
 if k==2:print('depth2',sorted(D.items()))
# vectorized exact evaluation; G=(c,b,a) for weight preserving chart
for p in (5,11,31,61,101,151):
 n=np.arange(p**3,dtype=np.int64);x=n//(p*p);y=n//p%p;z=n%p
 u=(1+x*y)%p;w=(4+3*x*y)%p
 a=(u**3*z+y*y*u*w)%p;b=(y+3*x*u*u*z+3*x*y*y*w)%p;c=(2*x-3*x*x*y-x**3*z)%p
 pmap=c*p*p+b*p+a
 assert len(pmap)==p**3
 del x,y,z,u,w,a,b,c
 cur=n
 for k in range(1,5):
  cur=pmap[cur]
  count=np.bincount(cur,minlength=p**3)
  assert int(count.sum())==p**3
  print('field',p,k,'image',int(np.count_nonzero(count)),'fraction',float(np.count_nonzero(count)/p**3),'moment2',float((count*count).sum()/p**3),'max',int(count.max()))

```
