# S51h: the universal hidden-cycle span is the entire complete-graph cycle space

The [archived S51h](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) found three independent lifted harmonic vectors in a fixed triple-bad board, and three independent orthogonal residuals at the small rungs. It asked whether their apparent 3D space could be intrinsic across tournaments, but did not identify their edge spaces. Use exactly its proposed signed universal coordinate system.

**Theorem.** For every n≥5, across all labeled n-vertex tournaments with H1=0 and exactly three bad single deletions, the real span of the zero-extended harmonic lifts is the entire oriented cycle space of K_n, of dimension (n−1)(n−2)/2. The same statement holds for their rational primitive harmonic representatives, with rational span. It also holds for the archived orthogonal critical-TT residuals and for the oblique residuals obtained by subtracting the true critical-column coefficient. Thus no fixed universal 3D carrier can contain these vectors for n≥5.

## 1. Common carrier and existence
Use one coordinate for each unordered pair, oriented from smaller to larger label; a directed arc contributes + or − accordingly. Every harmonic lift is divergence-free (including its missing vertex), as established in the [exact S51e transfer](https://github.com/eliottcassidy2000/each-problem/commit/05a7dbe5e4d2a6a098ce1af17ba3ace4b1c9a08a). Critical triangle boundaries are also divergence-free, hence both residual types lie in the same cycle lattice.

There is a nonzero lift and a nonzero residual at every n≥5: blow up one good vertex of the archived five-site mask41 by a transitive fiber of size n−4. By [S51g](https://github.com/eliottcassidy2000/each-problem/commit/05fe1a4b722759cf932422014486f0d9e63d3beb) exactly the original three bad vertices remain and each harmonic generator is nonzero. A zero extension vanishes on its own deleted star, whereas the common critical triangle boundary uses two of those star edges, so no nonzero lift is proportional to that boundary. Subtracting any scalar multiple, in particular the orthogonal coefficient or the true primitive-column coefficient, cannot give zero.

## 2. Elementary alternating-triple projector
Let W be any nonzero permutation-invariant subspace of the oriented cycle space of K_n over Q or R, and choose nonzero z∈W. The oriented triangle circulations b_ijk form a spanning set of the full cycle space (for example triangles rooted at one fixed label give a basis). Some triple b therefore has <z,b>≠0.

Apply the signed six-term antisymmetrizer A_b=Σ_(σ∈S3) sgn(σ) σ, where S3 permutes only the three named vertices of b and fixes all others. It has these literal coordinate properties:
* an edge with neither endpoint in the triple is fixed by every σ and cancels;
* an edge with one endpoint in the triple is fixed by a swap of the other two triple labels, so its alternating contribution cancels;
* the remaining vector is supported on the three triangle edges, and, being divergence-free, is a scalar multiple of b.
The signed permutation representation is orthogonal; A_b is self-adjoint and A_b b=6b. Therefore <A_b z,b>=6<z,b>≠0. In fact A_b z=2<z,b>b since ||b||²=3. Invariance gives b∈W; permuting b gives every oriented triangle, and thus W is the entire cycle space.

The collection of lifts and either kind of residual is closed under relabeling up to sign (choose both signs for unit vectors). The primitive harmonic projections are rational, since complete graph projection subtracts a gradient with denominator n−1 on the card. Applying the lemma proves all three span claims.

## 3. Interpretation
The previous [three-bad theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/edf7e1046fa7b65e4b33008c6f72973131873ca9) still bounds the number of local generators in each **fixed** parent by three; this argument does not contradict it. Relabeling the parent changes the critical TT and local gauges. The exact global span shows that any proof by a universal 3D subspace must fail in the signed common-label coordinates. It also explains why counting directions used in a numerical SVD basis cannot identify a universal geometric carrier. Orthogonal residual subtraction is distinct from true critical-column subtraction; both lose any fixed small carrier across boards. The all-order fixed-board residual-independence question remains separate.

The projector is a literal finite version of the wedge-square standard representation: no irreducibility theorem is required. Its integer six-term sum gives a nonzero integer multiple of a primitive triangle when starting with an integral circulation, but this alone does not show an integral index-one span of the rational harmonic normalizations.
