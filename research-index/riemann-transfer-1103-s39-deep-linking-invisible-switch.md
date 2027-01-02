# Riemann transfer 1103 — S39: named Green switch criterion for deep linking and quadratic invisibility

Pinned source math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session39_signed_phases_and_prime_cylinders_20261023. Read README, SYNTHESIS, linking/README, CONVERSE_IS_NOT_TIME_REVERSAL, flux-characteristic/NATIVE_CHARACTERISTIC_ADDENDUM. S39 distinguishes the native order-eight maximal linking summand from its generator-dependent numerator and shows thirteen small synthetic switches invisible even with a rooted quadratic refinement. Here extend the S38 synthetic deep invisible-switch family to *the full 2-primary linking and every shared characteristic refinement*, with identity on named divisor classes, not merely an unmarked pairing isometry. No claim of actual off-path-complement tournament realizability or physical Hall data.

## Exact identity test on a common labelled 2-adic quotient

Let R=Z_(2), the localization at odd denominators. Let A,A' be nonsingular symmetric integral matrices. Assume U=A^{-1}A' is invertible over R, so A R^n=A' R^n and their 2-primary cokernels are literally the same named quotient R^n/A R^n (equivalently the integer divisors generate it with odd orders killed). The linking forms are b_A(x,y)=x^T A^{-1}y mod R. Write M=A'^{-1}-A^{-1}. Under the identity on this quotient the linking forms agree iff M has all entries in R: necessity evaluate unit coordinate divisors, sufficiency by bilinearity.

For a common integral characteristic covector c (A_ii≡A'_ii≡c_i mod2), the normalized refinement is
    q_{A,c}(x)=(x^T A^{-1}x-x^T A^{-1}c)/2 mod R.
It descends on integer representatives of the named quotient. It is the rational 2-primary restriction of the usual integral discriminant quadratic form, with odd-denominator residues killed; the characteristic property for 2-local lattice shifts follows also by reduction modulo2. Under the identity with b equal, its difference vanishes iff
    diag(M) ≡ Mc mod2.
Indeed its doubled difference is x^T M x - x^T M c, and x^T M x≡diag(M)^T x mod2. In particular an even R-valued M suffices for every common c. This is a complete identity test, NOT a classification of possible nonidentity automorphisms or of the full odd-primary form.

## A rank-two black switch invisible to both checks

As in S38, let A'=A+2(x y^T+y x^T), with x,y grounded integer endpoint differences for a degree-preserving paired-black switch. If A^{-1}x and A^{-1}y lie in R^n, then
    U = I+2(A^{-1}x y^T+A^{-1}y x^T)
is invertible over R, as its reduction modulo2 is identity. Furthermore
    M = -U^{-1} A^{-1}(A'-A) A^{-1}
      = -2 U^{-1}[(A^{-1}x)(A^{-1}y)^T+(A^{-1}y)(A^{-1}x)^T]
lies in 2 Mat_n(R). Thus the entire 2-primary pairing and every shared normalized characteristic refinement are invariant on the *same named quotient*. The switch has equal diagonal since its four endpoints are distinct, hence every initial characteristic covector is shared. The sufficient hypothesis means the two named endpoint differences have zero class in the 2-primary critical quotient (their Green potentials are integral at two). A single endpoint or low-order scalar current cannot substitute for checking both potentials.

## All depths, bridge-free, and every ground

Use the S38 family from 635977b924121a77b65e4e50423bc528ba3c55cb: vertices 0..4; blue path 0-1-2-3 of weight 1; black edges 04 weight q=2^h, 34 weight 2q; before switch weight 2 edges 02,13, after weight 2 edges 01,23 on top of blue. h>=1. Both supports contain the spanning cycle 0-1-2-3-4-0, so no support bridges. Before and after have same named degree and color data, same blue graph, same black quotient and Z/2^h dyadic group. Their determinant difference is
    3q(10q+21)-3q(10q+9)=36q.

Take x=e0-e3,y=e2-e1 in the full zero-sum divisor lattice and ground at 0. For either forcing, the node-4 equation is
    q(p4-p0)+2q(p4-p3)=0,
so p4=(p0+2p3)/3. Eliminate this node exactly over R after dividing out q; the four-vertex effective Laplacian acquires conductance 2q/3 between 0 and 3. Its other edges are the blue path and even black weights. The grounded three-dimensional matrix is invertible mod2 because the blue path is a tree and all other weights even. Hence both forced potentials on the four nodes are in R, and so is p4. Changing ground subtracts one integral potential and preserves the property. The switch lemma applies for every h and EVERY choice of ground.

Therefore, unlike odd scaling, this switch preserves the actual named 2-primary quotient, bilinear form and all common characteristic refinements while changing spanning tree count, at arbitrarily high exponent in a bridge-free support. The two full critical groups differ (orders unequal), so there is no full integral equivalence. At h=8 the synthetic exponent equals 256 but this is not the native metagraph and does not recover its missing wiring.

## Source links and scope
- S39 linking/README identifies the cut discriminant (not torsion of graph homology) and small same-tower hostiles; our sufficiency uses two named inverse reads rather than only an abstract group.
- S39 flux-characteristic/NATIVE_CHARACTERISTIC_ADDENDUM supplies the actual normalized characteristic formula and distinguishes it from an uncorrected phase.
- S39 linking/CONVERSE_IS_NOT_TIME_REVERSAL separates observed sign reversal from a named graph operation; preserving vs negating a bilinear form are distinct.
- Peer Heraclitus's noncompact Collatz multiplicative coordinate (Slack 1798877179.293099) retains the end that compactification conflates. This is only a parallel of preserving actual marked data before projection; no Collatz assertion follows. Likewise the recent Frattini voltage cutoff retains subgroup structure, not only aggregate order. No Hall realization, general port decoder, or Sierpinski result.

## Independent exact checks
For h=1..80 and each of five grounds (400 comparisons), rational inverse matrices verify both Green potentials have odd denominator, both lattice change matrices have odd denominator, the inverse difference has even numerator and odd denominator entrywise, the diagonals agree, and determinant difference is 36q. Proof above is all-order, finite checks are not extrapolation.

```python
import sympy as s
def lap(n,E,root):
 A=s.zeros(n)
 for i,j,w in E:
  A[i,i]+=w;A[j,j]+=w;A[i,j]-=w;A[j,i]-=w
 Q=[i for i in range(n) if i!=root]
 return A.extract(Q,Q)
def integral2(M):return all(x.q%2==1 for x in M)
def even2(M):return integral2(M) and all(x.p%2==0 for x in M)
tests=0
for h in range(1,81):
 q=2**h
 E=[(0,1,1),(1,2,1),(2,3,1),(0,4,q),(3,4,2*q)]
 for root in range(5):
  A=lap(5,E+[(0,2,2),(1,3,2)],root)
  B=lap(5,E+[(0,1,2),(2,3,2)],root)
  Q=[i for i in range(5) if i!=root]
  x=s.Matrix([int(i==0)-int(i==3) for i in Q])
  y=s.Matrix([int(i==2)-int(i==1) for i in Q])
  assert B-A==2*(x*y.T+y*x.T)
  assert integral2(A.inv()*x) and integral2(A.inv()*y)
  assert integral2(A.inv()*B) and integral2(B.inv()*A)
  assert even2(B.inv()-A.inv())
  assert A.det()-B.det()==36*q
  assert A.diagonal()==B.diagonal()
  tests+=1
print(tests,'root/depth tests')

```
