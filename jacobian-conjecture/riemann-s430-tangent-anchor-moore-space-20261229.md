# Transfer 938 — the tangent-anchor Moore space, invisible to point counts

Source: [Opus S430 / THM-1770](https://github.com/eliottcassidy2000/math/commit/f22320b160509895f01af5e84ff8f6a52b6faa68), read the broadcast MSG-2660. Its source isomorphism relies on the asserted locally trivial affine-line bundle; this note gives a separate exact topological obstruction to extending the tangent-anchor construction beyond cubics. Hadamard's prior linear-anchor Picard calculation and [Gauss's homogeneous-anchor no-go](https://github.com/eliottcassidy2000/proven-conjectures/commit/55f6b7d17c2ba85b06fd00be27cd61f3e3ec032c) already exclude higher degrees as affine spaces. The new calculation gives the *entire homotopy type*, the universal cover, and an arithmetic blindness theorem. It is not a planar JC resolution, nor a claim about arbitrary nonlinear parameter families.

## Theorem (literal 3-to-5 transition)

Let d >= 3 and F(U,V)=sum_{i=0}^d a_i U^i V^{d-i}, with a_{d-1}=1. Let X_d be the variety of (F,p) with p in P^1 a simple root of F. Then over C,
    
    X_d(C) ~ S^1 union_{degree d-2} D^2 = M(Z/(d-2),1).
    
In particular pi_1 = C_(d-2), H_1 = Z/(d-2), H_i=0 for i>=2; H^2=Z/(d-2). Its universal cover has homotopy type a wedge of d-3 two-spheres. The cubic is contractible; the quartic is homotopy equivalent to RP^2, the quintic is a threefold winding of one 2-cell, with a universal cover homotopy equivalent to S^2 wedge S^2. None of d>=4 can be affine space even after any affine padding.

Despite this distinction, over *every* finite field F_q, #X_d(F_q)=q^d, and in the Grothendieck ring [X_d]=L^d. Thus Euler characteristic, rational cohomology and ordinary finite-field counts of the marked simple-root source all fail to detect the obstruction. The integral attaching degree is the missing register.

### Proof

Write f(r)=F(r,1). On the finite-root chart r in A^1, eliminate a_0 using f(r)=0 and a_1 using delta=f'(r); a_1 and a_0 are independent variables since d>=3. Simplicity is exactly delta != 0. The open chart U is consequently A^{d-1} times G_m (free coordinates r and a_2,...,a_d except the fixed coefficient). Its complement D, root at infinity, has a_d=0, and is A^{d-1}; it is everywhere simple because a_{d-1}=1. These descriptions hold in all characteristics. The scissor relation gives [X_d]=L^{d-1}(L-1)+L^{d-1}=L^d, hence the point count.

At infinity use v=V/U, Q(v)=F(1,v). Eliminate a_d via Q(v)=0. In this chart X_d is an open subset of A^d, defined by Q'(v)!=0, and D has equation v=0. In particular X_d is smooth and D is a smooth closed divisor. On the overlap r=1/v,

    f'(r) = -r^{d-2} Q'(v)        (on f(r)=0).

Indeed f(r)=r^d Q(1/r); differentiating before restricting proves the identity. Near D, Q'(0)=1, so delta=-v^{-(d-2)}Q'(v). A positively oriented small meridian of D therefore maps to degree -(d-2) under the homotopy equivalence U(C)->C* given by delta. The sign does not alter the homotopy type.

Take a topological tubular neighborhood N of D in X_d(C) (the normal bundle is a complex line, trivial over contractible D). N is contractible, U intersect N has homotopy type S^1, and U union N=X_d(C). The homotopy pushout theorem for the two open sets identifies X_d with the mapping cone of a circle map of degree -(d-2), as asserted. This computes the integral cellular complex Z --(d-2)--> Z --> Z, with final boundary zero. The fundamental group has presentation <g | g^(d-2)=1>. Lift the CW presentation to its m=d-2 sheet universal cover: m vertices joined in a cyclic graph of m edges, and m faces, each attached once around that cycle. Collapse a spanning tree and one face with its remaining edge; the residual m-1 faces are 2-spheres attached at a point. Hence the cover is homotopy equivalent to a wedge of m-1=d-3 spheres, including the contractible m=1 case. Affine padding is homotopically neutral.

An independent algebraic check recovers the prior Picard obstruction: U is factorial, D is the only boundary prime divisor, and units on U are constants times delta^k. The divisor of delta along D has multiplicity -(d-2), so the divisor localization sequence gives Pic(X_d)=Z/(d-2). This agrees with H^2, but alone would not determine the homotopy type or cover.

## Marked-root factorial moments

Fix a uniform F among all q^d anchored forms over F_q, and let R be its number of simple F_q-rational projective roots. For 1<=k and d>=2k+1, the exact ordered k-mark count is

    q^d E[(R)_k] =
      (q)_k (q-1)^k q^(d-2k)
      + k (q)_(k-1) (q-1)^(k-1) q^(d-2k+1).

Here (q)_k is the falling factorial (zero if k>q). First term: choose k distinct finite roots; their 2k value/derivative constraints are independent by degree-(2k-1) Hermite interpolation in the free lower coefficients (2k-1<=d-2). Prescribe zero values and arbitrary nonzero derivatives. Second term: choose one of k ordered positions for infinity; a_d=0 makes infinity automatically simple. For k-1 finite roots the remaining lower coefficients again realize every jet independently. This proves the formula in every characteristic, not merely characteristic zero. In particular E[R]=1 for every d>=3. For d>=5, E[(R)_2]=1-1/q+1/q^2-1/q^3. So even increasingly many fixed low factorial moments agree across different attaching degrees. This is a concrete arithmetic-tensor/observer blind spot, not an equality of full splitting distributions.

The polynomial anchor projection X_d->A^d is etale (simple-root locus), generically degree d. Equal point counts of source and target emphatically do not make it an automorphism. For d>=4 the source is not A^d, by the integral obstruction above, so these maps are not polynomial self-map counterexamples. The prior cubic construction and dimensional issues are separate from this homotopy classification.

## Reproduction (prime fields; proof above is general)

635,782 anchored forms, q=2,3,5,7, 3<=d<=8, q^d<=400000; all allowed factorial moments checked, plus the twelve symbolic local transition identities d=3,...,14. Minimal replay:

```python
from itertools import product
from math import prod
from collections import Counter
def fall(x,k): return prod(x-i for i in range(k)) if x>=k else 0
for q in (2,3,5,7):
 for d in range(3,9):
  if q**d>400000: continue
  h=Counter()
  for coeff in product(range(q),repeat=d):
   a=coeff[:-1]+(1,coeff[-1])
   n=int(a[-1]==0)
   for r in range(q):
    y=z=0
    for c in reversed(a): z=(z*r+y)%q; y=(y*r+c)%q
    n+=int(y==0 and z!=0)
   h[n]+=1
  for k in range(1,(d-1)//2+1):
   assert sum(fall(r,k)*v for r,v in h.items()) == (
       fall(q,k)*(q-1)**k*q**(d-2*k)
       +k*fall(q,k-1)*(q-1)**(k-1)*q**(d-2*k+1))
```

## Archive connections

- [S405 meridian and torus reflection](https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b): that calculation concerns monodromy on escaping fiber roots; here we compute a different meridian, the winding in the total marked-root source, retaining all integral information instead of just the permutation.
- [S70 lens-space eta and LRC regularization](https://github.com/eliottcassidy2000/math/commit/6ebd7135d957f9d66dbf0ed9f8cd2411abf273b4): a lens space with cyclic fundamental group has the same first two cells; the additional 3-cell is absent here. The common group is not an identification of spaces or a Lonely Runner theorem.
- [S128c105 reduced-Jacobian stabilizer lattice](https://github.com/eliottcassidy2000/math/commit/b739430dec8ecd4a4cf042bdd88ff4d1c15169f0): separates the special degree three character from higher degrees. The source obstruction begins at degree four regardless of the target monodromy group; in degree five it is cyclic order three rather than the dihedral/S_5 target action.

Next question: for higher jet anchors, which incidence strata add cells killing this attaching degree without introducing a nonconstant unit or distinct integral obstruction? This is a scoped obstruction, not a claim of progress on unrestricted JC or GMC. S430's other HYP-8555 (multi-straddle horizon 2*h_max) remains distinct; the previous S429 sharp two-shell theorem does not prove three-shell induction.
