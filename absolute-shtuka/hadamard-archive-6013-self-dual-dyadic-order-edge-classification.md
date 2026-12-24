# S6013 — Every normalized-half-trace self-dual order is exactly one dyadic lattice edge

Source: [half-trace Moore comparison projector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/half_trace_moore_comparison_projector_20261209/README.md). The archive recovers one self-dual order inside the common endomorphism ring of its adjacent elliptic/Moore lattices. Here is the complete rank-two classification in M_2(Q_2), including all unmarked lattice families, the exact first-hidden class, and which side needs an orientation mark. This is a local algebraic result, not absolute shtuka existence.

## 1. Single-lattice classification: exactly three possibilities

Use the bilinear pairing tau(XY)=tr(XY)/2. Let L be any full Z_2 lattice of Q_2², M=End(L). Its dual for this pairing is 2M. A tau-self-dual lattice A contained in M must contain 2M and corresponds to a self-dual two-dimensional subspace S of M/2M=M_2(F_2) for the nondegenerate pairing tr(XY). Indeed duals reverse inclusions and the induced form is 2tau mod2. For a subspace to equal its orthogonal complement it must be totally isotropic.

In characteristic two, tr(X²)=tr(X)^2, so S lies in the traceless three-dimensional hyperplane. Its restricted form is alternating, radical exactly the line spanned by I (orthogonal complement of the hyperplane under the full pairing). Every two-dimensional isotropic subspace there contains that radical: otherwise its projection onto the nondegenerate alternating two-dimensional quotient would have nonzero pairing. Thus the choices are exactly the three lines in this quotient.

Each S is span(I,X) with nonscalar traceless X. By Cayley-Hamilton, X²=det(X)I, so N=X+det(X)I is nonzero and square-zero. It spans the nontrivial nilpotent direction and has a unique invariant line ell=im N=ker N. Conversely each of the three lines ell in F_2² has exactly one nonzero nilpotent map with image/kernel ell. The corresponding S is a subalgebra containing I. Its full inverse image in M is a unital order and is self-dual. Therefore **all three choices are orders, and there are no other self-dual lattices in M** (even without assuming multiplication beforehand).

The three choices are the three adjacent vertices to [L] in the rank-two dyadic lattice tree, i.e. three index-two sublattices of L corresponding to ell. This gives a concrete three-way geometry rather than one arbitrary half-coordinate extension.

## 2. Two-lattice classification and distance obstruction

For adjacent homothety classes choose a basis L=Z_2 e1+Z_2 e2, R=Z_2 e1+2 Z_2 e2. More generally distance r has R=Z_2 e1+2^r Z_2 e2. Their common endomorphism order is
    E_r = [[Z_2,Z_2],[2^r Z_2,Z_2]].
For tau its dual in M_2(Q_2) is
    E_r^vee = [[2 Z_2, 2^(1-r) Z_2],[2 Z_2,2 Z_2]].
This follows by testing four matrix units in the four defining ideals (upper and lower slots pair across the diagonal). If a self-dual A lies inside E_r, necessarily E_r^vee ⊂ A ⊂ E_r. For r>=2 that is impossible, since the lower slot of E_r^vee contains 2, not in 2^r Z_2 (the upper slot is also too large). For r=1 the quotient E_1/E_1^vee consists of two independent diagonal parity bits with pairing dot product. Its unique nonzero isotropic line is (1,1). Thus the unique self-dual comparison order is
    A_edge={[[a,b],[2c,d]]: a=d mod2}.
This recovers the source order independently of the chosen coordinates or the particular anticommuting generators.

A collection of full lattices up to homothety admits a common tau-self-dual order iff it lies in a single vertex or a single edge. Necessity: any two are at distance <=1 by the preceding obstruction, and the lattice tree has no triangles (also follows directly by comparing two distinct index-two sublattices of the same lattice, which are at distance two). Sufficiency: the single vertex has three orders, a genuine edge has the unique one above. An empty family imposes no restriction.

## 3. Intrinsic global classification of the orders

Every unital Z_2-order A in M_2(Q_2) stabilizes some full lattice: choose L0 and take A L0, which is a full finitely generated Z_2 lattice, stable by multiplication. If it is tau-self-dual, part 1 shows it equals one of the three orders at that vertex, hence also stabilizes the corresponding adjacent vertex. It stabilizes no others by the distance obstruction. Consequently the assignments
    unordered edge {L,R} -> A_edge
    self-dual order A -> its exact pair of stable lattice vertices
are mutually inverse. Conjugation acts equivariantly and transitively on the families. The pair is recovered from the order, not supplied as external data. A single unmarked endpoint leaves exactly three possible orders, specifying the second endpoint removes all ambiguity.

At an odd prime with normalized half trace the same pairing is unimodular on M_2(Z_p); a self-dual order contained there must be the maximal endomorphism order by inclusions, hence stabilizes a single vertex instead. If one used tr/p at odd p, no unital integral self-dual lattice exists at all, since tr(I²)/p=2/p is nonintegral. The rank-two half-trace edge mechanism is genuinely dyadic.

## 4. Exact hidden class and oriented projector

For A=A_edge and E=E_1, the kernel of its two endpoint reductions in End(L/2L) and End(R/2R) is precisely
    (2E)/(2A) ≅ F_2:
an element of A kills both iff its half preserves both lattices, so it lies in 2E (which is a sublattice of A); the quotient has order two. Thus every nonzero hidden class has a representative U=2H with H in E\A. The diagonal bits of H are opposite, so its trace is odd, determinant even. At each endpoint mod2, H satisfies H²=H, trace1, det0: a rank-one idempotent. The half-trace tau(U)=tr H is odd. This is the source's divided mixed class for every edge, not just the pentagon carrier.

At L the reduction is upper triangular; at R (basis e1,2e2) lower triangular. If a=0,d=1 mod2, the R projector has image precisely 2L/2R and the L projector kills R/2L. If a=1,d=0 the roles are reversed (the L projector image is R/2L, and R kills 2L/2R). Switching H to I-H interchanges them while representing the same hidden class U mod2A, because 2I in 2A. Thus the half-trace determines presence/rank of the hidden direction, but the oriented seam choice is an additional mark. The boundary algebra and the trace are insufficient to select it by themselves.

## 5. Connection and consequences

The source realizes one edge through C5 -> Petersen using the sum-zero incidence isometry up to 3. Our classification says that whenever a rank-two comparison sector carries such a self-dual normalized trace order, the unique geometric object recovered is exactly the edge, not a family of deeper nested lattice vertices. The next depth must introduce a new structure/pairing, rather than demanding one unchanged order preserve all levels. This connects S6002 phase-sensitive Smith, S6003 cyclotomic normalization staircase, S5997 nested observer flags, and Shannon's S20bk actual dyadic/odd-sector Smith distribution. Weil S23's even tournament bicycle obstruction similarly shows that even changing invariant bilinear pairings does not automatically restore all named directions; the rank-two order classification gives a different but exact local obstruction.

No Moore existence or Fermat cutoff follows. This is a complete rank-two reconstruction theorem for the stated normalized pairing, with an explicit next-level design constraint.

## Finite replay
Enumerated all 35 binary two-dimensional subspaces of the four matrix coordinates (bit order a,b,c,d). Exactly three are isotropic: masks {0,2,9,11}, {0,4,9,13}, {0,6,9,15}. Checked every choice a,b,c,d mod4 with a+d odd in H=[[a,b],[2c,d]], 128 matrices and 256 endpoint idempotent checks; each passes and the two oriented types occur 64 times each. The all-order classification is the proof above.
