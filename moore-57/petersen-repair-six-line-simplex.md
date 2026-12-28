# The six nearest Petersen repairs form a regular simplex of lines

2026-12-28, S7034. [Source: MOORE-PLATONIC](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos50_star_moore_platonic_20261207/MOORE-PLATONIC.md) proves that the arithmetic symmetric integral nonnegative Moore quotient Q with row sum 57 and Q²+Q=56I+325J is at squared distance at least 225 from Q_-=(15/2)J−5B−3I, B the Petersen adjacency; equality iff Q=Q_-+(3/2)ssᵀ for a balanced sign vector s whose same-sign components are two pentagons. [STAR-CUTOFF](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos50_star_moore_platonic_20261207/STAR-CUTOFF.md) is the separate analytic weighted-star estimate, not an assumption in this result.

**Theorem.** There are exactly six distinct labeled equality repairs. Their update lines v=s/sqrt(10) lie in the five-dimensional +1 eigenspace of B, with pairwise absolute inner product 1/5 and frame operator (6/5)P_+, where P_+ is the orthogonal projection onto that eigenspace. Consequently any two distinct repairs have squared Frobenius distance 432; their arithmetic mean is Q_-+3P_+.

Proof: the sign cut is a perfect matching, since each vertex sees one opposite sign. In the generalized Petersen presentation G(5,2), the number of spokes in a perfect matching is odd. Five spokes gives one matching. Three spokes would leave a pair of rail indices adjacent in both the step-one outer and step-two inner cycle, impossible. One spoke leaves a four-vertex path in each cycle, with its unique perfect matching; five choices give five further matchings. Each matching leaves a union of two 5-cycles (directly checked in the explicit sign table). Fix the sign of vertex zero. In the labeling 0..4 outer and 5..9 inner, the six sign rows are:
```
+--++ +--+-
+---+ +-+-+
++--+ -+--+
+++++ -----
++--- ++-+-
+++-- +-+--
```
Spaces separate rails. Each row has five positive entries, and each is an eigenvector with eigenvalue +1 by one-opposite-neighbor incidence. Every distinct pair has dot product ±2, as seen directly from the six rows. Let P_i=v_i v_iᵀ. Their frame operator A=sum P_i has tr A=6, tr A²=6+30/25=36/5. It has rank at most five. Cauchy–Schwarz on eigenvalues gives equality, so rank is five and each eigenvalue is 6/5. The difference of repairs is 15(P_i−P_j), with squared norm 225(2−2/25)=432. Averaging updates gives 15/6 times A=3P_+. Equivalently by selecting signs from the rows so all off-diagonal dot products are −2, the vectors form a regular 5-simplex. To verify this last statement, take a relation spanning the one-dimensional nullspace of their Gram matrix; the tight-frame relation Gram=(6/5)(I−wwᵀ) with unit w forces all |w_i|=1/sqrt(6) from its diagonal, so switching by sign(w_i) makes all off-diagonal entries −1/5.

This is a finite *arithmetic quotient* rigidity result, not a lift to any actual 3250-vertex Moore graph. The six nearest repairs form a coherent simplex rather than a free six-choice collection of independent entries; keeping named signs before rounding is essential.
