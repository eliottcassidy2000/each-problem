# Exact singular values for unequal and multi-deletion exterior cards

A direct extension of the [two-card angle law](https://github.com/eliottcassidy2000/each-problem/commit/8a86b25e165eb78a43220c406cfa1faee0361a33). For nonempty supports A,B in [n], let W_A be zero-sum real vectors supported on A. Put a=|A\B|, b=|B\A|, c=|A∩B|. In exterior degree k>=1 the orthogonal cross-projection from Λ^k W_A to Λ^k W_B has positive singular values
```
1                       multiplicity binom(c−1,k),
sqrt(ab/((a+c)(b+c)))    multiplicity binom(c−1,k−1),
```
with second row omitted if a or b is zero. If c=0 the map is zero. The unlisted singular values are zero. In particular two distinct omissions of size d need not have one common angle: if each omission has e private sites, the nonshared positive singular value is e/(n−d).

Proof: in degree one the shared W_(A∩B) is isometric. The internal zero-sum contrasts on the two private sets are orthogonal to the other whole card. When a,b,c are all positive, only one remaining unit vector on each card is left, constant on its two blocks. On the common block those two vectors have respective entries sqrt(a/[c(a+c)]) and sqrt(b/[c(b+c)]), choosing the same sign. Their inner product is the indicated root. If one set is contained in the other, the smaller space is included isometrically, giving the first row only. When supports are disjoint orthogonality is immediate. Taking exterior products of the two singular-vector bases multiplies the degree-one singular values and proves the two rows.

For all m-site cards together the projection sum is an exact scalar on Λ^k W_[n]:
```
binom(n,m) binom(m−1,k) / binom(n−1,k).
```
Indeed the sum is S_n-equivariant and the exterior power of the standard representation is the irreducible hook (n−k,1^k) in characteristic zero; traces give the scalar. Thus a family uniformly sampled from size-m deletions has the same mean frame constant even though its actual pair angles encode intersections. Neither result assumes a tournament orientation, and neither asserts an angle law after passing to the TT harmonic quotient.
