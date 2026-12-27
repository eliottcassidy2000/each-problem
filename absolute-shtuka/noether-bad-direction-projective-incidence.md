# Projective incidence bounds the bad directions of a matrix polynomial

Let P be a nonzero polynomial of total degree D in the entries of an m×n matrix C over a field. A projective direction [b] is bad if the **formal** restriction of P to the linear space Cb=0 is identically zero. The finite-dimensional normalization setting is illustrated by the [pinned M82773 block](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M82773.lean#L5806-L6100). The following bounds do not require D<n.

1. Over the algebraic closure the bad directions constitute a closed projective set B of dimension at most min(m,n,D)−1. In particular, when m<n the row dimension still gives a genuine restriction for arbitrary high degree. For each m,n,D>0 the bound is attained.
2. Over F_q, for q>D, the count is at most D(q^m−1)/(q−D). One can take the minimum of this and the bound from the projectivization of the degree-limited linear span. This also bounds the count in a normalized affine chart.

## Geometric proof

Parameterize each row of C by a formal linear combination of b_i e_j−b_j e_i over all i,j. These vectors span b-perp for every nonzero b: choose any i with b_i nonzero. Substitute in each homogeneous part of P separately; all coefficient functions in b are homogeneous and their common projective zeros are exactly B. Separate homogeneous parts can be used because the space Cb=0 is itself linear.

If m<n, choose a full-rank matrix C0 with P(C0)≠0, possible over the algebraic closure since full rank and nonvanishing are nonempty Zariski opens. Its projective kernel has dimension n−m−1 and is disjoint from B. The projective dimension theorem gives dim B≤m−1. The ambient dimension gives n−1. Finally, if k independent directions are bad, use them as coordinate vectors in the domain. Each monomial of P must meet all k corresponding columns: setting any one such column to zero yields zero. Hence k≤D, giving the degree bound on the entire span.

For sharpness take k=min(m,n,D), and P the determinant of the first k rows and columns times C_11^(D−k). All directions in the span W of the first k coordinate vectors are bad. For b outside W, one can choose the first k rows so that their restriction to W is the identity and they simultaneously kill b; set remaining rows zero. At this matrix both the determinant and C_11 are one. Thus B is exactly the projectivization of W.

## Pairwise incidence bound over F_q

Sample C with all rows independent and uniform, and let Z count rational bad directions in its kernel. Put M=|B(F_q)| and p=q^(−m). Each direction is killed with probability p. Distinct projective directions are linearly independent, so their two incidences are independent, even though the full collection need not be. Consequently E Z=Mp and E Z²=Mp+M(M−1)p². The event Z>0 implies P(C)=0. Cauchy–Schwarz and the degree bound for zeros of a finite-field polynomial give

    Mp/[1+(M−1)p] ≤ Pr(Z>0) ≤ D/q.

For M=0 the claim is immediate; otherwise rearrange to get M≤D(q^m−1)/(q−D). The same reasoning applies if one counts only a specified subcollection of the rational bad directions. The determinant sharpness example also shows the asymptotic q^(m−1) order is necessary when D≥m and n≥m.

Suppose the direction is normalized by b0=1 and must also avoid a homogeneous nonzero form G of degree d. Its dehomogenization is nonzero and has at most d q^(n−2) zeros in that chart (n≥2). Thus a joint valid direction and matrix exist whenever

    q^(n−1) > d q^(n−2) + D(q^m−1)/(q−D),      q>D.

After selecting the direction, its formal restriction of P is nonzero of degree ≤D and therefore has a nonzero evaluation over F_q. For example, if m≤n−2 then q>D+d suffices, regardless of whether D≥n; if m=n−1 then q>2D+d suffices. When the earlier low-degree span estimate is stronger, retain it instead.

## Three archive lenses

- [The exact Gaussian winner-quota region](https://github.com/eliottcassidy2000/math/commit/3af86e86e3cf695a62daf2ea822fae920f1babe2) shows what pairwise data cannot identify. The incidence proof deliberately asks only for the second moment, avoiding a joint-independence hypothesis.
- [Proper toric carry charts and Frobenius determinant budget](https://github.com/eliottcassidy2000/math/commit/fb57260d1560bb4c91047960daa95fb1f6cdfda6) keep a globally defined defect before taking a fiber. Here the homogeneous parameterization makes the formal bad-direction locus global before counting rational points.
- [The signed even tournament face](https://github.com/eliottcassidy2000/math/commit/042b97efa4bc8d4ea55d854cf52119cd620f5146) illustrates why a determinant witness should not be used as a classification of arbitrary inputs. Here it certifies sharpness, and the bound for arbitrary polynomials uses incidence instead.

Only a finite chart and its geometric bad locus are proved here; there is no Lean compile or global absolute shtuka existence claim.
