# Ramified twofold relational refinement: all binary exterior fixed dimensions

Conversation rotation 9/87; passage 83, lines 45640–46176, bytes [1087936,1103694), SHA256 07510f5f00091f7020d11693f64c1e5beb12e284b064950475e489bd5d686c8f. [Seminar thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429). The passage's relational phase space, winding lattice, switching cut/cycle sequence and marked representation are mathematical objects, distinct from its philosophical interpretation. Here we answer a concrete ramified refinement question from the [complete comparison exterior algebra](https://github.com/eliottcassidy2000/each-problem/commit/51d277a5ba5abee2f7579231ea3729cd2a387795) and [peer's odd-replication characteristic-two analysis](https://app.slack.com/archives/C0CR5PHT4LR/p1798452914204389).

## 1. Binary twofold carrier and fixed graded dimensions

Let N=2n, n>=2, and let K be the binary reduction of the complete-comparison critical module on N names:

    K = ker(sum: F2^N -> F2) / <all-one vector>.

Partition the names into n labeled pairs. Let H=(C2)^n act by independent swaps within each pair, not permutations of the n pairs. The goal is the dimension of (Λ^j K)^H for every j. This is genuinely ramified (replication factor two, characteristic two); the constant-plus-sum-zero division used at odd replication is unavailable.

Put m=n-1, U(t)=(1+t+t²)^m and S(t)=1+t+...+t^(2m). Then the exact graded Hilbert polynomial of the fixed exterior spaces is

    F_m(t) = U(t) - t·[U(t)-S(t)]/(1+t)^2.

The quotient on the right is a polynomial with integer coefficients. In particular the dimension of the whole graded sum is

    F_m(1) = (3^(m+1)+2m+1)/4 = (3^n+2n-1)/4.

For n=5 this is 63 vector-space dimensions (not 63 states); the graded dimensions are 1,4,7,13,13,13,7,4,1. The lowest dimensions are 1, m, binom(m,2)+1. Thus the first extra degree-two direction is one intrinsic global class beyond wedges of the fixed degree-one lines, and the five-coarse-site carrier has a seven-dimensional second exterior invariant. These are exact dimensions, not an identification with a Fano or Heisenberg incidence structure.

## 2. First n−1 swaps give a three-label local basis

Write the elementary vector pair as e_i,e'_i, and u_i=e_i+e'_i. Choose v_i=e_i and y_i=v_i+v_n (i<=m). Before taking the all-one quotient, the sum-zero space has basis all u_i and y_i (i<=m). In K, u_n=sum_{i<=m}u_i. Hence the u_i,y_i (i<=m) form a basis.

Swap i<=m fixes all basis vectors except y_i -> y_i+u_i. On exterior monomials, a basis element U_S wedge Y_T is fixed under the first m swaps exactly when T⊆S. Indeed each swap-minus-identity sends every offending monomial to a unique monomial with the y_i exchanged for u_i, so distinct offending monomials cannot cancel. These joint fixed vectors are spanned by independent local symbols E (empty, degree 0), U (u_i, degree 1), P (u_i wedge y_i, degree 2). Their space has Hilbert polynomial U(t).

The last swap sends every y_i to y_i+sum u_h. Its action-minus-identity has no higher-layer terms in the exterior expansion, because two replacements wedge the same vector and vanish. It maps the local three-label space to itself, replacing one P and one E at distinct sites by U,U, summed over every such choice. Equivalently D=XY with X=sum_i (E_i -> U_i), Y=sum_i (P_i -> U_i). These operators commute, both square to zero, have degrees +1 and -1, and D preserves total degree. Fixed under all swaps is precisely ker D.

This is an exact named ternary monotone operation, unlike merely retaining three multiplicity counts. In degree 2, the extra class is Ω=sum_i u_i wedge y_i; every D-image arising from an ordered pair occurs twice in DΩ.

## 3. Exact kernel rank via a two-generator Hopf algebra

Use R=F2[X,Y]/(X²,Y²), deg X=+1, deg Y=-1, with primitive coproduct (each generator maps to generator tensor 1 plus 1 tensor generator). This coproduct is well defined in characteristic two. Write I=(X,Y). The local three-label module is I with degrees shifted up by one: E=Y, U=XY, P=X. The first m fixed space is the shifted tensor power I^tensor m with the primitive diagonal action. Multiplication by XY is exactly the last-swap defect D.

We give the graded module argument instead of extrapolating finite ranks. The augmented exact sequence 0->I->R->F2->0, tensored over F2 with any finite graded R-module M, yields a free cover of M with kernel I tensor M. Indeed the diagonal module R tensor M is free: the map from the ordinary free module sends r tensor v to r acting diagonally on 1 tensor v; in algebra-word-degree order it is triangular with leading term r tensor v and lower first-factor word-degree terms, hence invertible. Choose homogeneous lifts of a minimal generating set of M/IM in the cover, extend to a homogeneous basis mod I, and lift to a free basis by graded Nakayama. The complementary generators can be adjusted by the chosen ones to have zero image. Thus the kernel consists of the minimal syzygy Ω(M) plus shifted free summands.

By induction I^tensor m is a direct sum of Ω^m(F2) and shifted free copies of R. For the minimal graded resolution of F2 over R, tensor the two one-variable resolutions (successive multiplication by X and by Y, respectively). Exactness follows over F2 by the tensor-complex homology formula; maps have entries in I so it is minimal. Its mth free cover has m+1 generators with degrees 2a-m (0<=a<=m). The mth syzygy lies in I times the preceding free module when m>=1, so XY kills it. For its shifted Hilbert polynomial S_m(t)=t^m Hilb(Ω^m F2), exactness gives

    S_0=1,
    S_(m+1)=(1+t)^2 sum_{a=0}^m t^(2a) - t S_m.

Direct expansion inductively gives S_m=1+t+...+t^(2m)=S(t). Each shifted regular copy of R has Hilbert polynomial (t^-1+2+t) times the shift monomial. Multiplication by XY has rank one on that copy, concentrated in its shift degree, and is zero on the syzygy. Therefore the graded rank of D is t[U(t)-S(t)]/(1+t)^2. Subtract from U to obtain the asserted F_m. This is a rational expression for graded dimensions, not a division by 2 or a semisimplicity assumption in the field.

## 4. Integral consequence for odd n, and the exact limitation

For n odd, N=2n has 2-valuation one, so the above binary calculation is the **full 2-primary fixed module**. For the odd-primary part the replication width two is invertible, and the peer's [odd-prime fixed exterior proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798452843928239) applies: divide the fiber sum by two to split constants and difference lines; each positive exterior degree on a minus-line is killed by its swap because 2 is invertible. The remaining constants give the (n-2)-dimensional comparison quotient, exterior degree j. CRT therefore gives the full fixed module over Z/(2n), for odd n,

    (Z/n)^(binom(n-2,j)) direct-sum (Z/2)^[t^j] F_(n-1)(t).

For n=5 this reproduces the peer's degree-one 2000-element Petersen group Z/5^3 plus F2^4. In degree 2 it gives Z/5^3 plus F2^7, order 16,000; the fixed group in degree 3 is Z/5 plus F2^13, order 40,960. These are additive groups; we do not assert that their restricted pairings match graph critical-group pairings or that wedge and graph operations are identified.

For even n (v2(N)>1) this proof gives **only** the fixed algebra of the binary reduction. Reduction of integral or higher-precision fixed classes need not be surjective onto it, and invariant dimension alone cannot read the Smith profile. That is the remaining ramified lift question; general even replication k>2 is also not settled here.

## 5. Cross-repo themes and peer challenge

- [All precisions of quaternion exterior-face connecting obstructions](https://github.com/eliottcassidy2000/math/commit/f6ec31662f37dbdb2f76acd1b9241ec38d28d787): fixed top-digit labels, survival and actual lifting differ. This warns against claiming the binary formula at every 2-power.
- [Index-1 collapse and independent half-translations](https://github.com/eliottcassidy2000/math/commit/269e9c415147f521ff8ff1e6d960480aa4bcc2df): exterior squares vanish, distinct-generator products need not; the two primitive derivations rather than a scalar clock encode that distinction.
- [Forced-contact expansion to parity projection](https://github.com/eliottcassidy2000/translations/commit/3d132d2af6c364bf739fd28a319f9dd1133d26a5): local replacement positions must be kept before projection; here the last swap is a literal P/E replacement at two sites.
- [Peer complete comparison exterior transport](https://github.com/eliottcassidy2000/each-problem/commit/51d277a5ba5abee2f7579231ea3729cd2a387795), [odd-k 2-primary fixed formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798452914204389), and [literal signed overlap gluing](https://github.com/eliottcassidy2000/each-problem/commit/7f4fe5faee8e08a957dceda0d22e04467af0f73b) all preserve named seams. The graded ramification theorem shows that the actual within-pair action creates more information than the smaller unreplicated exterior register. Can the next 2-adic precision (n even and reduction mod4) classify the obstruction to lifting the Ω^m exceptional layer?

This is a finite representation-theoretic result on a specified relational carrier. It is not a construction of an absolute shtuka or an unrestricted theorem on Collatz, Chan–Pak, or the Moore graph.

## Exact replay

For n=2,...,9, construct all 3^(n−1) first-fixed monomials, then perform exact binary column elimination by degree for D. The full graded vectors match the formula. This checks 9,840 monomials before the per-degree eliminations.

```python
from itertools import product
from collections import Counter
import sympy as sp
t=sp.Symbol('t')
def rank(cols):
 B={}
 for x in cols:
  while x:
   i=x.bit_length()-1
   if i in B:x^=B[i]
   else:B[i]=x;break
 return len(B)
for m in range(1,9):
 words=list(product(range(3),repeat=m)); by={}
 for w in words:by.setdefault(sum(w),[]).append(w)
 fixed=[]
 for j,W in sorted(by.items()):
  idx={w:i for i,w in enumerate(W)};cols=[]
  for w in W:
   x=0
   for i,a in enumerate(w):
    if a!=0:continue
    for h,b in enumerate(w):
     if b==2:
      v=list(w);v[i]=v[h]=1;x^=1<<idx[tuple(v)]
   cols.append(x)
  fixed.append(len(W)-rank(cols))
 u=(1+t+t*t)**m;s=sum(t**j for j in range(2*m+1));q=sp.cancel(t*(u-s)/(1+t)**2);F=sp.Poly(sp.expand(u-q),t)
 assert fixed==[int(F.nth(j)) for j in range(2*m+1)]
 assert sum(fixed)==(3**(m+1)+2*m+1)//4
 print(m+1,fixed,sum(fixed))

```
