# S321: full nonbinary primary decomposition of a uniform tournament substitution

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/BSD_PARITY.md) proves a selective transitive-port parity rule for Φ(B)=B²+B+I, with B the row-zero tournament matrix over F₂. Replace the transitive port by arbitrary tournaments, allow many interacting ports, and retain *all nonbinary Jordan sizes*, not only nullity.

## Setting and theorem

Let Q be any quotient tournament on sites i=1,…,k. Substitute arbitrary nonempty tournaments T_i of orders n_i with uniform cross arcs as prescribed by Q. Write D_i for each row-zero binary matrix (adjacency off the diagonal, row sum zero), δ_i=n_i mod2, and α_i=Σ_(j:i→j in Q)δ_j. Let A be the row-zero binary matrix of the resulting tournament. Then its diagonal block i is D_i+α_i I, its off-diagonal block ij is q_ij 1_(n_i)1_(n_j)^T. The space of blockwise constant columns is invariant, with induced k-site *weighted* quotient matrix W given by W_ij=q_ij δ_j off-diagonal and W_ii=α_i.

For every irreducible polynomial f∈F₂[z] other than z and z+1, the f-primary module of A is exactly the direct sum (as an operator module) of
- the f-primary modules of D_i+α_i I for all i;
- the f-primary module of the row-zero quotient Q restricted to the odd-sized sites.

In particular, for Φ(z)=z²+z+1 and every integer r≥1,
dim ker Φ(A)^r = Σ_i dim ker Φ(D_i)^r + dim ker Φ(B_(Q[odd sites]))^r.
All Jordan block multiplicities at the irreducible Φ are therefore additive, even when modules themselves have nontrivial Φ-primary spaces. Translation by 1 leaves Φ unchanged, so no α_i appears in this special formula.

## Proof: the missing all-ones channel contains only binary-primary transport

At every internal site D_i 1=0 and 1^T D_i=(n_i−1)1^T: each column's off-diagonal indegree plus its diagonal outdegree equals n_i−1. Set C_i=D_i+α_iI; the constant line is a binary eigenline and the sum functional is a binary left eigenvector with eigenvalue (n_i−1)+α_i. For any f-primary column v in site i with f not z,z+1, choose a power f(C_i)^a annihilating v. Applying the sum functional gives
0=1^T f(C_i)^a v=f((n_i−1)+α_i)^a 1^T v=1^T v,
since an irreducible nonbinary f has neither 0 nor 1 as a root. Thus every off-diagonal block annihilates that primary subspace. It is invariant for the full operator with action exactly C_i.

The primary decomposition of each site splits its binary-primary part (z and z+1 combined) from all other factors. The direct sum of the binary-primary parts is invariant under A, because cross terms land in the constant lines which are binary-primary inside the sites. The remaining internal nonbinary spaces have already split off. Within the binary-primary sum, quotient by the space of blockwise constants: all cross terms vanish in this quotient, and the induced diagonal maps are quotients of the C_i binary-primary parts. Thus this quotient has only binary-primary factors. Every nonbinary primary vector of the binary-primary sum under A projects to zero in the quotient, so belongs to the constant space. Conversely the invariant constant space retains its entire own nonbinary primary module. The action there is W.

Order the sites of W with odd ones first. Since columns belonging to even sites have zero off-diagonal entries, W is block lower triangular with row-zero Q[odd sites] in the upper left, and a binary diagonal in the lower right. Its projection onto the upper block is surjective and has binary-primary kernel. Primary decomposition (or the polynomial identity for coprime factors) shows that projection is an operator isomorphism on every nonbinary primary part. Combining the three splittings proves the theorem.

For Φ, Φ(z+1)=Φ(z). The dimensions of kernels of successive powers determine the multiplicity of each primary block length by successive differences divided by deg Φ=2. This proves the claimed full primary, rather than just first-nullity, additivity.

## Exact characteristic factor and a selective consequence

On the entire vector space the constants form an invariant subspace and the quotient is the direct sum of internal C_i/constant-line actions. Thus over F₂ the characteristic polynomial also factors as
χ_A(t)=χ_W(t) ∏_i [χ_(D_i+α_iI)(t)/(t−α_i)].
This determines the polynomial factor but by itself would not determine the Jordan sizes; the preceding splitting supplies the stronger nonbinary conclusion. The binary-primary sizes may mix via off-diagonal constants and are *not* claimed additive.

Specialize to a selective module U with cut into an arbitrary old tournament, treating old vertices as singleton sites. If |U| is even, every Φ^r nullity changes by exactly the internal dim ker Φ(D_U)^r; if odd, it changes by that internal dimension plus the singleton-cut update on the old tournament. For transitive U the internal term is zero, recovering the source's parity rule. An even-order internal module can therefore increase Φ-nullity without changing the effective quotient. For instance take U the ordinal join of a directed triangle and a singleton (order four); the directed triangle's row-zero matrix is I+C3, with a two-dimensional Φ-primary space over F₂, and the singleton adds no nonbinary factor. Then every even-sized use of this module contributes two to first nullity, regardless of exterior cut, and ordinal repetitions contribute linearly. This follows directly from the theorem, and makes no claim about associated elliptic-curve ranks.

## Cross-index
- [S127 finite norm collapse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S127.md): a scalar invariant is insufficient to recover primary multiplicities.
- [S182 changing physical defects](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S182.md): preserve the actual selective interface before composing a continuation.
- [S237 complete endpoint half-bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S237.md): rank and physical endpoint realizability are separate observers.
- [Fermat's determinant-preserving arbitrary quotient substitution](https://github.com/eliottcassidy2000/each-problem/commit/5b9b82d6bf8790462920e01362ad82710bc42140) is a real-spectrum analogue; the binary row-zero model here retains full primary summands rather than only the determinant. The finite-field descent correspondence in the source has its own arithmetic hypotheses. We prove no BSD rank statement and no Chan–Pak completeness.
