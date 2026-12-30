# Removing the rank and full-relation guards for a six-point singular carrier

This completes the geometric guards of [the marked six-node section compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/e127ad3fca33b76b4bb3ccb6e8ab216d9dbe379a). 

**Theorem.** Let X be a cubic hypersurface over a number field k with six distinct geometric singular points forming a Galois-stable set, spanning at most P^4, with a Galois-stable unordered 3+3 partition. There is a primitive-recursive algorithm deciding whether the span of the six points meets X in a k-point, and constructing such a point when it exists. The proof below shows the degenerate rank/relation cases always give points. The ambient hypersurface need not be rationally soluble merely from a negative nondegenerate section.

A preliminary observation: if a cubic on rational P^d, d>=3, is geometrically reducible, it has a rational point. A unique geometric linear factor descends; if there are three geometric linear factors (counting multiplicity), their common kernel is a rational nonzero vector space, since there are at most three homogeneous independent equations on d+1>=4 variables. Finite number-field factorization and linear algebra extract the point.

## Small singular spans

Suppose a Galois-stable set of r distinct geometric singular points spans a rational P^d, with r>=d+2 and d<=3. Restrict the cubic to this span. The restriction is singular at every point, because each is singular on the parent. If it vanishes identically, take any rational point of the span.

* d=1: a nonzero cubic on a projective line cannot have two distinct double zeros. In our case r>=3, so the whole line is contained.
* d=2: choose three independent singular points as coordinate vertices over their splitting field. Singularity removes all monomials except x1*x2*x3. If the coefficient is nonzero, the geometric singular set is exactly the three coordinate vertices (the gradient entries are pairwise products). The fourth point is impossible. Hence the plane is contained.
* d=3: choose four independent singular points as coordinate vertices. A cubic singular at them is of the form sum_i a_i product_(j!=i)x_j. If any a_i=0, every remaining term is divisible by x_i and it is geometrically reducible. If all a_i!=0, it has exactly four singular points: support two gives a nonzero derivative in a missing coordinate; support three gives a nonzero derivative in a present coordinate; support four gives F=(product x_j)sum_i a_i/x_i, and at a zero each partial equals -(product x_j)a_i/x_i^2, nonzero. This leaves only the coordinate vertices. Thus the fifth singular point forces geometric reducibility, and the preliminary observation produces a rational point.

These arguments include nonordinary points and positive-dimensional singular loci, without a classification of cubic surfaces.

## Six singular points in P^4

If the span has dimension <=3, the preceding argument applies immediately with r=6. Otherwise the span is P^4 and the six lifted vectors have a unique linear relation. If its support is not all six, the support is a Galois-stable subset (the unique relation is invariant projectively). It cannot have size 1 or 2, because the points are distinct. Let its size be r=3,4,5. All proper subsets are independent, since the full six-vector kernel is one-dimensional. The support spans P^(r-2), a Galois-stable rational subspace. Thus the small singular span argument applies with d=r-2, and gives a rational point in the carrier.

Only a full-support relation on rank five remains. Apply the already proved marked six-node determinant compiler, including all 48 zero-weight masks. This completes the stated theorem. No field descent beyond the quadratic tower in that compiler is assumed.

## Application to the 15-node rank-five internal chart

The exact equal-root synchronization produces a relation between its two triples of internal nodes, so their span has dimension at most four. The marked unordered partition is part of the chart data. The theorem now prices that carrier regardless of the value of the [weighted K3,3 spanning-tree test](https://github.com/eliottcassidy2000/each-problem/commit/f2f6a663081ff3860acfee93ed9ed3e0b6dd50b7). In particular, if the six lifts lose rank or the unique relation has a vanishing coefficient, they actually provide a positive section seed, rather than a missing arithmetic guard. This does not force the section to be positive on rank-five full-support cards, nor descend a partition field of degree five or ten to Q.
