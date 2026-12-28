# Even tournament skew determinant mod 16 is exactly triangle parity

Transfer S25f (kind-pasteur, 2026-03-06), [source](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7). The source's order-four identity det S∈{1,9} depending on triangle parity extends to every even order as a congruence (not equality). This is an exact bridge between a scalar spectral invariant and the cycle register, not a functional relation to Hamilton path count.

**Theorem.** For every tournament T of positive even order n, with S the skew sign adjacency matrix, and c3 its number of directed triangles,
det S ≡ 1+8 c3 mod 16.

Proof. Order the vertices 0,...,n−1 and start from the transitive skew matrix whose entries above the diagonal are +1. The Pfaffian on every even principal subset equals 1, by Laplace expansion (alternating sum of an odd number of ones). Let F be the set of reversed arcs relative to this order, f=|F|, a=# reversed edges i<j whose endpoints have the same parity, D=# unordered disjoint pairs of reversed edges, I=# unordered intersecting pairs of reversed edges.

Expand the Pfaffian multilinearly in the changed entries, each equal to a perturbation of −2. Modulo 8 only subsets of up to two of these perturbations matter. The one-edge coefficient is (−1)^(i+j+1) times the base Pfaffian on the remainder, so it is negative exactly at equal-parity endpoints; every disjoint two-edge coefficient is ±1 and hence gives +4 mod8. Intersecting pairs do not occur in a matching. It follows that

Pf S ≡ 1−2f+4(a+D) mod8.

On squaring modulo16 and using f(f−1)=2 binom(f,2), we obtain det S≡1+8[binom(f,2)+a+D]≡1+8(a+I) mod16.

It remains to identify a+I. On i<j<k let x,y be the flip bits of the short edges ij,jk and z the flip bit of the long edge ik. The directed-triangle indicator modulo2 is z+xy+xz+yz (check the two cyclic patterns). Summing z over all triples gives each reversed edge ik multiplicity k−i−1, odd exactly when its endpoints have the same parity: this is a. Each pair of reversed arcs sharing a vertex occurs in precisely one triple and appears once in the quadratic part: this is I. Therefore c3≡a+I mod2, proving the congruence.

**Odd deletion extension.** At odd order n the determinant of each vertex-deleted even board thus records the triangle parity not through the deleted vertex. In particular modulo16 the differences det S_{\hat i}−det S_{\hat j} read 8 times the difference of their rooted triangle counts modulo2. This is a literal marked local parity read, unlike a single determinant of the odd-order board (which vanishes).

Exact integer Pfaffian recursion checked 3,000 seeded boards at even n=2,4,6,8,10,12. This proves the all-order modular statement while retaining the archive's observation that actual determinants at n≥6 can depend on finer invariants.
