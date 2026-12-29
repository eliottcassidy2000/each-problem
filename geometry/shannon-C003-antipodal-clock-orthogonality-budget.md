# C003: sharp marked orthogonality for antipodal periodic clocks

Source convo.md lines 625–929, the three-position octant rule, negative-ray cut, Clifford suggestion, dyadic refinement, and the distinction between cyclic order and cover history.

Define a unit-vector clock v_i=R^i v_0 with R orthogonal, v_{i+m}=−v_i, so period divides 2m. The orbit span has R^m=−I. We ask what physical angular comparisons force the 2m labeled states to be the vertices of a cross polytope (m orthogonal antipodal pairs). This is not a psychological assertion.

**Theorem.** Put g(k)=⟨v_0,v_k⟩. The independent nontrivial angular coordinates are g(k), 1≤k≤floor((m−1)/2); all other correlations follow from g(−k)=g(k) and g(k+m)=−g(k). Exactly floor((m−1)/2) named distance comparisons are necessary and sufficient to certify the cross polytope, one from each pair {k,m−k}, and none for k=m/2. In particular the eight-stage clock (m=4), with opposite stages antipodal and three-position orthogonality, is forced to be the four-dimensional cross polytope. One marked comparison is necessary and sufficient. A single planar primitive 8-clock cannot satisfy it exactly.

Proof. The relations give g(m−k)=−g(k), and g(m/2)=0 when m even. Hence requiring one zero from each indicated pair forces all distinct v_0,...,v_{m−1} orthogonal. Conversely, omit one such pair. Use the identity Gram matrix on m vertices and set g(k)=ε, g(m−k)=−ε in just that pair, leaving the others zero. For sufficiently small |ε|>0 the resulting symmetric Toeplitz matrix remains positive definite; the cyclic signed shift which sends v_{m−1}→−v_0 preserves it because of those relations. Realize the Gram matrix as vectors and that shift as an orthogonal R. It satisfies every retained orthogonality but not the cross-polytope relation; this also shows that adding a continuum of tiny angular perturbations does not force exact discrete structure.

**Sharp tolerance.** Let δ=max_{1≤k≤floor((m−1)/2)}|g(k)|. The skew cyclic Gram matrix diagonalizes in frequencies θ_j=(2j+1)π/m (j=0,...,m−1), with eigenvalues
```
λ_j=1+2Σ_{k=1}^{floor((m−1)/2)} g(k) cos(k θ_j).
```
This follows by the signed shift's eigenvectors (geometric progressions with exp(i m θ_j)=−1); the opposite coefficient supplies the conjugate term. Thus the largest universal strict tolerance guaranteeing rank m is
```
δ_* = [ 2 max_j Σ_{k=1}^{floor((m−1)/2)} |cos(k θ_j)| ]^−1.
```
For m=2 the sum is empty, so no comparison is needed and rank is always two. At the threshold choose g(k)=−δ_* sign(cos(k θ_j*)) for a maximizing j*. All λ remain nonnegative, and the selected λ vanishes, so a lower-dimensional realization really exists. The signed shift remains orthogonal on the Gram quotient. For m=4 this gives δ_*=1/√2. In particular if |⟨v_0,v_3⟩|<1/√2 then the eight-stage clock necessarily spans four dimensions; at equality a planar π/4 rotation realizes rank two. Exact orthogonality gives the discrete cross polytope, a nonzero tolerance gives merely a full-dimensional metric deformation.

The user-suggested small Cassidy epsilon is far below this particular rank fence, but is not a universal tolerance across unrelated problems. The one/three/eight grouping within the cut is a positional partition, not a proof of Bott periodicity. The operators R and R³ commute; they cannot themselves be distinct invertible anticommuting Clifford generators.

## Prime-sandwich numerical caution
For even center c>4, simultaneous primality of c−1,c+1 forces 6|c. This follows because otherwise one of the neighbors is a positive multiple of 3 greater than 3. More generally for an even c and odd offset d with gcd(d,3)=1, if 3∤c and c±d are positive primes, then c−d=3, i.e. c=d+3 (the upper endpoint cannot be 3). This is a precise finite-width correction to the earlier 2,4,8 motif. It does not assert infinitely many primes in paired progressions.

## Typed cross-links
- [Bott roles and capacity](https://github.com/eliottcassidy2000/each-problem/commit/cdbb6323aa9681c13df775e5220329f0a7966cad): an exact orthogonal orbit has cyclic symmetry, not a Clifford-module theorem.
- [Golden shadow](https://github.com/eliottcassidy2000/math/commit/9d5509b08f9b32cc98d4523e57c0c57f07983389): cosine eigenvalues separate the observed angular pair from the full rank.
- [Rapidity sieve telescope](https://github.com/eliottcassidy2000/math/commit/4f8d2b554c165752c0e773cf8179327b7fa6cca4): a finite distance bank can have a sharp tolerance that changes with size.
- [C102 Farey floor observer](https://github.com/eliottcassidy2000/each-problem/commit/13cb6af4c5e602dee84c249b3df5d29c76664196) and [escaping Collatz phase shadow](https://github.com/eliottcassidy2000/each-problem/commit/317f325b35f0a190fa6e485ee6aa24c75015d2be): recovering a circular phase does not determine its height fiber. Here the additional antipodal assumption is exactly what collapses the orthogonality bank.
- [Dyadic mirror descent](https://github.com/eliottcassidy2000/each-problem/commit/84a0edd3deed5359f4a69deeb388a5b9c5e2744c) is a literal threshold at increasing binary precision, unlike the fixed eight-stage Gram rigidity.

No unrestricted Collatz, Chan–Pak, prime-pair or Hardy conjecture is proved by this metric result.
