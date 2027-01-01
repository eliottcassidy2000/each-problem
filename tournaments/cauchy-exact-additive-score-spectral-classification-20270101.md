# Exact additive score spectral classification, even after fixing the full cycle-packing polynomial

Actual [monad-explorer June 15 S9, THM-508 stub](https://github.com/eliottcassidy2000/math/commit/a040c5d6541c1163ac063fabc9682a50cf5590c5) proposes that the spectral score shadow is exactly the first two moments and says every higher symmetric function is non-spectral. Arbitrary higher symmetric functions include polynomials in those lower moments, so the literal latter claim is false. However there is a clean, complete classification of all additive score functionals at each fixed order, stronger than testing every power separately.

Let d_i be tournament outdegrees and h_j=# {i:d_i=j}, j=0,...,n−1. For a fixed n≥4, let W_n be the Q-linear span of all h(T)−h(T') for ordinary adjacency-cospectral pairs on n vertices. Then
  **W_n = { v∈Q^n : Σv_j=Σ j v_j=Σ j² v_j=0 }**,
and its dimension is exactly n−3. The same equality holds if pairs are additionally required to have identical FULL length-multivariate cycle-packing polynomial Φ (hence equal characteristic and permanental polynomials, odd-packing polynomial, H, all directed cycle counts, etc.).

## Proof: visible moments and a local third difference

The total number of vertices and arcs fix the zeroth and first moments. The number of transitively oriented triples is Σ_i binom(d_i,2), since every transitive triangle has one source within the triple. Therefore Σd_i² is fixed by c3=tr(A³)/3, itself spectral. This gives the upper bound n−3.

Let T be the directed triangle plus a universal source, and T' its converse (triangle plus a universal sink). Their full cycle-packing polynomials are the same, because reversing every directed cycle gives a support-preserving bijection, and the ordinary adjacency matrices are transpose-cospectral. Their score lists are (3,1,1,1) and (0,2,2,2).

For any r=0,...,n−4, append a transitive r-vertex sink block and prepend a transitive (n−4−r)-vertex source block, with all cross-arcs in ordinal-sum order. Every score in the original four-site board is increased by r; all other scores agree between the two resulting boards. Ordinal sum preserves cospectrality and factorizes Φ, and a transitive block has Φ=1. Hence the score-histogram difference is the vector
  v_r=−e_r+3e_(r+1)−3e_(r+2)+e_(r+3).
All these n−3 vectors are linearly independent (least nonzero coordinate gives an immediate triangular argument). Their zeroth, first and second discrete moments vanish. So they span the whole kernel, proving both assertions.

## Classification for arbitrary additive f at fixed n

For any f:{0,...,n−1}→R, the additive score functional S_f(T)=Σ_i f(d_i) is constant on every adjacency-cospectral class iff it is a quadratic sequence on that finite domain, i.e.
  f(j)=a+bj+c j² for 0≤j<n.
The necessity is exactly the third-forward-difference condition
  Δ³ f(r)=f(r+3)−3f(r+2)+3f(r+1)−f(r)=0, 0≤r≤n−4.
The same necessity holds EVEN when cospectral pairs are required also to fix the full cycle-packing polynomial, since the entire basis above meets that stronger condition. Sufficiency follows from the three spectral moments.

In particular for every integer k≥3, the power sum Σd_i^k fails to be spectral already at n=4 and at every greater n: choose r=0 and prepend a transitive source block, giving difference 3^k+3−3·2^k>0. More generally the statement for an arbitrary polynomial f across all tournament orders is exactly degree≤2 (as a function on nonnegative integers). For centered skew scores s_i=2d_i−(n−1), the same classification follows by composing f with that affine change of coordinates.

## Boundary and consequence

The exact additive score rank n−3 is independent of the much larger [odd-packing cospectral rank](https://github.com/eliottcassidy2000/each-problem/commit/cacdfe3658692bee1c1e6a06a5de5727234462de): even fixing the full packing structure leaves every additive score direction beyond degree two free in the linear-difference span. The [fixed-one orthogonal contraction theorem](https://github.com/eliottcassidy2000/each-problem/commit/a95088f053500daabedaa46d893c52d905a8bfd0) explains why quadratic contractions remain spectral while individual coordinates do not.

This theorem is about additive functionals of the histogram and the linear span of actual differences, NOT all arbitrary nonlinear symmetric functions, nor joint realizability of all score sequences in one cospectral class. For instance (Σd_i²)^2 is of degree four and remains spectral, directly disproving the literal broad wording of the stub.
