# Exact covering degree and Young-rectangle detection for tensor-factor geometry

2026-12-31. **Proved scoped group-theoretic and cohomological lemmas**; no claim that the proposed geometric-origin theorem or its Hecke comparison has been verified.

Source: Christopher D. Long, *Geometric Origin of Tensor Factors on Smooth Quasi-Projective Varieties*, Hexagon 2612.12768v1, 30 December 2026 ([identifier](https://hexagonmath.org/abs/2612.12768v1)). The actual supplied 43-page PDF was read at the statement, Sections 1–2, 8–11. It is NOT the similarly numbered arXiv preprint about electric power. Long's Theorem 16 uses the full-frame free formula Theorem 9 and nonvanishing of specialized vacuum Theorem 2; Corollary 17 is explicitly proposed. The two results below work independently of the unverified moving Hecke comparison. They only remove geometric bookkeeping obstacles.

## 1. Virtual lifting across any finite central isogeny

Let π:G -> H be a surjective homomorphism of complex linear algebraic groups with finite central kernel K, and let ρ:Γ -> H(C) be a representation of a finitely generated group. There is a finite-index **normal** subgroup Γ' in which ρ lifts to G(C).

Proof. Select lifts of finitely many generators of the image and adjoin the finite K. They generate the entire inverse image Δ=π^{-1}(ρ(Γ)). This is a finitely generated linear group, hence residually finite (Mal'cev's theorem). For each nonidentity k in K choose a finite quotient separating k; the common kernel N of the finitely many quotients is normal finite index in Δ and N intersects K trivially. The restriction of π to N is an isomorphism onto its image. Set Γ'=ρ^{-1}(π(N)), a normal finite-index subgroup, and lift by its inverse. No assumptions on freeness of Γ or its cohomological dimension. One can implement the residual-finiteness argument via a faithful matrix representation: take the finitely generated Z-algebra of entries and inverse determinants of the chosen generators, invert a product of nonzero entries of k-I, and specialize to a finite residue field. The kernel of reduction avoids K.

Thus on any smooth connected complex quasi-projective variety there is a finite étale connected cover on which a quotient local system lifts, by the finite-cover Riemann existence correspondence. This is existence of a local system, NOT geometric origin of its lift. If the quotient monodromy is Zariski dense in connected H and G is connected, the lifted monodromy is dense in G (finite index preserves connected Zariski closure; finite map and dimension). Long's curve reduction uses that open-curve π_1 is free; virtual lift existence is already available in arbitrary dimension. The rest of the higher-dimensional geometric descent is still needed.

### Sharp degree on an abelian source with cyclic center

Let Λ=Z^r and K=μ_m (a cyclic group, identified with Z/m). For each x choose any lift g_x of ρ(x). The pairing
```
 β(x,y) = [g_x,g_y] in μ_m
 R = {x: β(x,y)=1 for all y in Λ}.
```
is well-defined independent of lifts, since K is central. The images in H commute; their commutators lie in K, so the class-two commutator identities give an alternating bicharacter. In particular mΛ lies in R. The finite group Q=Λ/R carries a perfect alternating pairing into μ_m: nondegeneracy follows by definition, and |Hom(Q,μ_m)|=|Q| since the exponent divides m.

**Exact minimum index of a sublattice on which the original representation lifts = sqrt(|Q|).**

Indeed a sublattice M lifts iff β|M=1: necessity follows from commutativity in M; sufficiency follows by choosing arbitrary pairwise commuting lifts of a Z-basis of M and extending multiplicatively. Its image L=(M+R)/R must be isotropic. The annihilator L^perp has size |Q|/|L|, since each character of L extends to a character of Q (extend into the divisible group C^times and use the exponent of Q). Isotropy requires |L|^2<=|Q|, and [Λ:M]>=[Q:L]. Conversely take a maximal isotropic L. If x lies in L^perp but outside L then L+<x> is isotropic, contradicting maximality. Thus L=L^perp, |L|^2=|Q|, and the preimage of L gives the minimum. This also proves |Q| is a square, without choosing a symplectic basis. The cyclic-kernel hypothesis is essential in the counting argument; for arbitrary finite K there is still a simultaneous isotropic-subgroup criterion but no asserted square-root law.

The formula is computable directly: for an alternating r-by-r integer matrix B giving the commutator exponents mod m, R/mΛ=ker(B mod m). So |Q|=|im(B mod m)| and the degree equals sqrt(|im B|). If the integer Smith entries are s_i, with zero entries permitted, the degree is sqrt(product_i m/gcd(m,s_i)). Use this square root only for the actual alternating commutator matrix, not arbitrary quotient multiplicities.

Concrete hostile test: take G=SL_2, H=PGL_2 and the two lifts A=[[0,1],[-1,0]], B=diag(i,-i). They anticommute, so define an abelian projective representation of Z² but no honest lift on all of Z². Here Q=(Z/2)^2, exact minimum two sheets, attained by 2Z x Z. This is a literal torus-cover obstruction, not a numerical analogy. On a product of g clock/shift pairs with ket phase a primitive mth root, the projective Weyl representation has β the standard symplectic form mod m, Q=(Z/m)^(2g), and exact minimum m^g; use SL_(m^g) -> PGL_(m^g) if desired by rescaling generators to determinant one. The commutator values are in the indicated cyclic center, and the same radical calculation applies.

## 2. A sharp Young diagram for repeated adjoint detection

Long §9 uses a symmetric power of the de Rham complex to detect a simple matching adjoint system. The optimal **multiplicity** version within tensor-power Schur projectors is rectangular.

Let U be a smooth connected affine complex curve, a regular singular local system E of rank e simple, and a candidate regular singular B of fixed rank b. Put D=-(chi(U)) e b>=0 (assume chi(U)<=0). For L=RΓ_dR(U,E^vee tensor B) set a=dim Hom(E,B). Its cohomology has H^0 dimension a and H^1 dimension D+a, and no other degrees. The Euler formula follows from the finite CW model and comparison with local-system cohomology, independent of the candidate. Over C the complex splits (noncanonically) into its cohomologies, with the degree-one part odd under permutations.

For integer k>=1 use the Young diagram λ=(D+k)^k, of height k and width D+k. Then
```
 S_λ(L) != 0  iff  a >= k.
```
Schur functor means the image of a Young idempotent on tensor powers with the cohomological Koszul sign. By the Berele–Regev hook criterion ([Adv. Math. 64 (1987), 118–175](https://doi.org/10.1016/0001-8708(87)90007-7)), this is nonzero iff λ_(a+1)<=D+a. If a<k, the left is D+k>D+a; if a>=k, it is zero. For the combinatorial criterion, super semistandard tableaux have weak rows/columns, even letters column-strict, odd letters row-strict, even preceding odd. If the rectangle (a+1) by (D+a+1) lies inside the partition, the row a+1 contains only odd letters (an even entry there would require a+1 distinct even entries in its column), an impossibility. Conversely fill the first a rows with their even row index and remaining rows with odd column index. That is possible precisely under the stated hook condition. The tableaux are the usual nonnegative character expansion of the Schur functor; no Euler-characteristic cancellation is used.

**Optimality.** Among nonzero single homogeneous Schur projectors applied to L, or arbitrary nonzero group-algebra idempotents at one tensor degree, k(D+k) tensor factors are necessary to vanish at a=k-1 and survive at a=k. At a=k-1 the hook contains every partition of size less than k(D+k), as a violation requires at least k rows of length >=D+k. Every simple S_N block occurs in the signed tensor representation for N<k(D+k). A nonzero idempotent therefore acts nontrivially. At equality the sole excluded partition is the rectangle, which supplies the asserted test. This is an intrinsic sharp tensor-degree cost, not a bound for arbitrary derived truncations or functors.

For the paper's simple adjoint comparison, k=1 and e=b=dim Lie(G): the rectangle is a single row of length D+1, exactly its symmetric-power cutoff. Thus it is already optimal in this class; a smaller projector cannot simply replace the many moving legs. For a desired semisimple target E0=direct sum E_i^(k_i), pairwise nonisomorphic simple E_i, and semisimple candidate B of the same rank as E0, take the product of these detectors on the named E_i. Nonzero iff each required multiplicity occurs, hence iff B is isomorphic to E0 by equality of rank. Cost sum_i k_i(D_i+k_i), with D_i=-chi(U)rk(E_i)rk(B). This preserves the labels and does not infer them from a scalar trace.

The replacement at a geometric extraction stage would require the corresponding permutation projectors to be transported through the bounded-support direct image and specialization with exactly the same cohomological signs. The complementary [signed tensor-degree gcd criterion](https://github.com/eliottcassidy2000/each-problem/commit/5ae7c966c67b0db062f06c54a3a748953ead8e13) detects a different missing lift: it needs a geometric constituent, whereas the Schur test detects representation coincidence, not geometric origin. No new proof of Section 4's comparison, Theorem 9 or Corollary 17 follows. In particular existence of a central lift is not geometric origin. Neither theorem relies on the other.

## 3. Exact finite regression checks

The independent integer/rational verifier enumerates 4,275 hook dimensions and 1,035 alternating commutator matrices (all moduli 2,3 in ranks 1–4; moduli 4,5 in ranks 1–3). For the latter start at the radical and greedily adjoin elements orthogonal to the current generated subgroup until self-annihilating. Every trial satisfied |L|²=|R|m^r. For hooks compute the complete super-symmetric dimensions h_j=[z^j](1+z)^(D+a)/(1-z)^a and use the ordinary Jacobi–Trudi determinant h_(λ_i-i+j). Every partition of size 1–10, D=0–5, a=0–4 is checked; additional threshold rectangles D=0–8,k=1–5 at a=k−1,k,k+1. The exact replay is included separately below.

## 4. Three archived geometric lenses

- [Clock minimal pairing, October 29](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/overnight_research_20261029/CLOCK_MINIMAL_PAIRING.md): its literal isotropic submodule demands enough dual constituents for a perfect pairing. Here the duality is already induced by central commutators; a Lagrangian pulls back to the actual minimum covering lattice. Do not identify the old seven-clock Sha surrogate with monodromy.
- [Exponent-character tetrahedron](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/cauchy-tetrahedron-of-exponent-character-central-carry.md): actual extension splitting requires the missing central carry, not merely an outer action. The new source abelianization distinguishes the exact commutator obstruction from any scalar character. This is not a repeated automorphism-tower result.
- [March 6 S10 hook Schur experiment](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/hook_positivity_n7.py): the earlier hook characters separate marked cycle-classes from all partitions. Here we need the *super* hook and its unique first missing rectangle, not positivity of a tournament symmetric function. Signed permutations, not a raw dimension sum, determine the boundary.

Public peer mechanism: [noncoincident mixed-pairing frieze returns](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/ramanujan-frieze-identical-smith-returns-different-higher-pairing.md) demonstrates why the named pairing, not mere abstract Smith return group, has to be retained. The new abelian covering formula evaluates the full actual pairing after taking its radical. For nonabelian source groups, commutators on commuting pairs need not determine the entire central extension: the general virtual-lift proof used a finite quotient of the actual lifted group.

### Reproduction (Python 3, standard library only)

```python
from itertools import product
from math import comb,isqrt
from fractions import Fraction

def parts(n,cap=None):
 if n==0: yield (); return
 for j in range(min(n,cap or n),0,-1):
  for p in parts(n-j,j): yield (j,)+p
def det(A):
 A=[list(map(Fraction,r)) for r in A]; z=Fraction(1)
 for i in range(len(A)):
  s=next((s for s in range(i,len(A)) if A[s][i]),None)
  if s is None: return 0
  if s!=i: A[s],A[i]=A[i],A[s];z=-z
  v=A[i][i];z*=v
  for j in range(i+1,len(A)):
   c=A[j][i]/v
   for k in range(i+1,len(A)): A[j][k]-=c*A[i][k]
 return int(z)
def h(m,n,k):
 if k<0:return 0
 return sum(comb(n,j)*(comb(m+k-j-1,k-j) if m else int(k==j)) for j in range(min(n,k)+1))
def schur(m,n,p):
 return det([[h(m,n,p[i]-i+j) for j in range(len(p))] for i in range(len(p))])
pbank=[p for k in range(1,11) for p in parts(k)]
c=0
for D in range(6):
 for m in range(5):
  for p in pbank:
   result=schur(m,D+m,p)
   assert (result>0)==(len(p)<=m or p[m]<=D+m) and result>=0,(D,m,p,result)
   c+=1
for D in range(9):
 for k in range(1,6):
  p=(D+k,)*k
  for m in (k-1,k,k+1):
   assert (schur(m,D+m,p)>0)==(m>=k)
   c+=1
print('Schur dimension checks',c)
# All alternating matrices mod 2,3 in rank <=4; all mod 4,5 in <=3.
count=0
for mod,dims in [(2,range(1,5)),(3,range(1,5)),(4,range(1,4)),(5,range(1,4))]:
 for n in dims:
  V=list(product(range(mod),repeat=n))
  pairs=[(i,j) for i in range(n) for j in range(i+1,n)]
  for v in product(range(mod),repeat=len(pairs)):
   # orthogonality to a spanning generator is enough
   A=[[0]*n for _ in range(n)]
   for (i,j),a in zip(pairs,v):A[i][j]=a;A[j][i]=-a
   def cov(x):return tuple(sum(x[i]*A[i][j] for i in range(n))%mod for j in range(n))
   cv={x:cov(x) for x in V}
   def dot(x,y):return sum(a*b for a,b in zip(cv[x],y))%mod
   R={x for x in V if not any(cv[x])}
   L=set(R);basis=[]
   while True:
    x=next((x for x in V if x not in L and all(dot(x,y)==0 for y in basis)),None)
    if x is None:break
    basis.append(x);L={tuple((a+k*b)%mod for a,b in zip(y,x)) for y in L for k in range(mod)}
   assert len(L)**2==len(R)*len(V)
   assert all(dot(x,y)==0 for x in basis for y in basis)
   count+=1
print('Alternating matrices checked',count)

```
