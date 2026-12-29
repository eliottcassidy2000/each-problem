# Equivariant norm defect of a diagonal cyclic quotient: the multiplier twist is forced

This strengthens [Euler's Paley seven diagonal norm Smith law](https://github.com/eliottcassidy2000/each-problem/commit/43632cd347d1e1b07774afa76745e75a0a413e72) and [our ramified diagonal quotient](https://github.com/eliottcassidy2000/each-problem/commit/316677e02dbb16d8eea5c08472df61a9a0bc9a79). Its exceptional Z/7 norm cokernel carries the *nontrivial multiplier character χ²*, even though the parent's Z/7 translation coinvariant line has trivial multiplier action. The twist accounts for the same χ² line that appears in the modular quotient decomposition.

General setting: let C_p=<g> act on a finite-rank free integral lattice A with A^{C_p}=0; let a complement K act with h g h^-1=g^{χ(h)} for χ:K→F_p^×. Let W=A⊗Z[C_p] with diagonal action, norm ν=Σ g^i, and quotient Q=W/(A⊗Zν). Put N=Σ g^i as the additive action norm. Then:
- W is free as a Z[C_p]-module, by untwisting a⊗g^i↦g^(−i)a⊗g^i.
- The marked diagonal inclusion is primitive over Z, and Q is free over Z.
- Q^{C_p} and Q_{C_p} are both free of rank rank_Z A.
- The norm map Q_{C_p}→Q^{C_p} is injective, with finite cokernel A_{C_p} as abelian groups. Its **K-action** on the cokernel corresponds to A_{C_p}⊗χ^(-1).

Proof without requiring a cohomology formalism: since A has no invariants, N A=0, and g−1 is invertible over Q on A. For x∈Q^g choose a lift w∈W. There exists a∈A with (g−1)w=i(a). Define δ(x)=[a]∈A/(g−1)A; changing the lift changes a by (g−1)A. This is onto: any i(a) has zero norm and hence lies in (g−1)W by regular freeness. Its kernel is the image of W^g (adjust w by i(A) when a is a coboundary). Since W^g=NW, that image equals NQ. Thus Q^g/NQ≅A_{C_p}.

For norm injectivity on Q coinvariants, suppose Nx=0 in Q, lift w to W. Then Nw=i(a)∈i(A)∩W^g; a is invariant hence zero. Thus w∈ker N=(g−1)W, and x vanishes in coinvariants. Rational rank of Q^g equals rank A because W^g has that rank and A^g=0. Hence the coinvariant and invariant lattices are free of that rank. Their Smith defect is the indicated finite quotient; it is killed by p since p[a]=[Na]=0. On A⊗Q, the only irreducible rational C_p factor is Φ_p, say of multiplicity r, so rank A=r(p−1), det(g−1) has absolute value p^r, and A_Cp≅(Z/p)^r. Therefore the norm Smith list has exactly r copies of p and r(p−2) copies of 1. This contains the rank-six Paley p=7 result as r=1.

**Equivariance correction.** For h∈K choose a=χ(h) as exponent 1,...,p−1. If (g−1)w=i(b), then (g^a−1)hw=i(hb). But (g^a−1)= (1+g+...+g^(a−1))(g−1), so (g−1)hw∈i(A) (as hx is invariant) and in A_Cp one has a δ(hx)=h δ(x). Thus δ(hx)=χ(h)^(-1) hδ(x). This is precisely the asserted multiplier twist and cannot be seen from the Smith factors alone.

For Paley7, A_C7≅Z/7, and the parent modular action I⊗χ² has head χ³=1, so K acts trivially on A_C7. The integral norm cokernel line therefore has character χ^(-1)=χ². Mod7 the norm rank is five, and its lost coordinate is exactly in the multiplier-twisted one-dimensional block, consistent with the previously derived χ² plus five regular translation blocks. This is an integral equivariant norm statement, not a claim on global tournament H3 or prime counts.
