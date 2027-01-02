# Literal weighted-simplex Venn model for the half-tiling recurrence

Source: [S31s owner correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1304-from-kind-pasteur-2026-06-22-kps-s31s-owner-correction.md), read in full.

## Actual coordinate model

The staircase tiles are (x,y) with 1≤y<x≤n and x−y≥2. Put a=y−1 and b=n−x. Then a,b≥0 and a+b≤n−3. The reflection exchanges a,b. Choose the half a≤b (including its fixed diagonal), and put i=a, j=b−a, k=n−3−2i−j. This is a literal bijection with nonnegative weighted compositions 2i+j+k=N=n−3. In particular h(n)=floor((n−1)^2/4) is the number of points. It is a coordinate half-region count, not a new claim about the orbit decomposition of the entire tiling.

Define A={j≥1}, B={k≥1}, D={i≥1}. Subtracting 1 from a named positive coordinate is a bijection with the corresponding smaller weighted simplex. A,B have size h(n−1), D has h(n−2), AB has h(n−2), AD and BD have h(n−3), and ABD has h(n−4), interpreting negative weighted budget as zero. For N>0 the union is all points. A∪B misses exactly the point (N/2,0,0) when N is even, otherwise misses nothing. Thus the owner-corrected corner is literally the all-heavy-coordinate atom, not a numerical adjustment to inclusion-exclusion. For n=3 the origin gives the sole exceptional empty union.

For odd n=2m+1≥5 the exact positive-support atom counts, in order A,B,AB,D,AD,BD,ABD, are

1,1,2m−3,1,m−2,m−2,(m−2)^2.

For even n=2m≥6 they are

1,1,2(m−2),0,m−2,m−2,(m−2)(m−3).

Proof: impose each coordinate's positivity exactly, subtract its weight, and count only the remaining selected coordinates. In particular the triple count is h(n−4), and explicitly each positive pair involving i counts m−2. The boundaries and common region have named geometric representatives; no signed term is being identified with an honest region without a bijection.

## General weighted support compiler

For arbitrary positive integral weights w_1,...,w_r, let W(N)={(x_1,...,x_r)≥0 : Σ w_i x_i=N}. Every intersection of events x_i≥1 is a translated W(N−Σ_{i∈J}w_i), exactly. A prescribed positive support I has generating series ∏_{i∈I} z^{w_i}/(1−z^{w_i}), with the empty support contributing only at N=0. Hence not only intersection sizes but every disjoint Venn atom has a positive coordinate compiler.

For (1,1,s) the two unit-coordinate events leave a single point precisely when s|N. The total count is (q+1)(N+1)−s q(q+1)/2, q=floor(N/s). Its generating series 1/((1−z)^2(1−z^s)) implies minimal rational linear recurrence with characteristic (E−1)^2(E^s−1). Minimality follows since numerator 1 has no cancellation. The case s=2 gives the original quarter-square recurrence and its parity corner.

## Exact checks and boundary of analogy

Direct integer enumeration checked all atom formulas at n=5..100 (96 checks) and the two-unit-coordinate generalization at s=2..12,N=0..100 (1,111 checks). The ordinary proof above is independent of the enumeration. Compare the archive's shared-endpoint pieces, Pascal boundary layers, and marked overlap bank. The source's analogy to LRC Newton increments is a suggestion only: signed sector increments need not be positive atom counts, and no coordinate bijection with actual runner phases has been supplied. The result is a concrete Venn model for this staircase, not an LRC bound or Chan–Pak theorem.
