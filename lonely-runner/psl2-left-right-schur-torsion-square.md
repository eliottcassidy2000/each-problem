# The extra degree-one class in the full left–right complex has nonzero square

Use X, the [connected PSL₂(7) 168-vertex left–right complex with order-three and order-seven alphabets](https://github.com/eliottcassidy2000/each-problem/commit/3961dcd588cff13a8000d7d2e5460b82872881b7). With 28 and 24 inverse-pair labels it is the cover of the product of bouquets corresponding to the action (u,v)·g=p(u)gq(v)^−1, with p:F₂₈→G and q:F₂₄→G chosen using the edge conventions. The stabilizer of 1 is P=F₂₈×_G F₂₄.

## Abelianization

Put K=ker p. The projection P→F₂₄ splits by choosing a left word lifting each right generator; hence P=K⋊F₂₄. Conjugation on K/[K,K] factors through G, and the lifts of the right group surject onto G. Consequently P_ab ≅ K/[F₂₈,K] ⊕ Z²⁴. The Hopf formula gives
```
0 → H₂(G,Z) → K/[F₂₈,K] → Z²⁸ → G_ab → 0 .
```
G is perfect and its Schur multiplier is Z/2, given by the natural SL₂(F₇) cover (see [central-extension theorem](https://math.soimeme.org/~arunram/Resources/LOCGS7CentralExtensions.html), Theorem 10/Remark (a), or [the PSL₂(7) calculation](https://projecteuclid.org/journals/rocky-mountain-journal-of-mathematics/volume-19/issue-3/Groups-of-small-order-as-Galois-groups-over-Q/10.1216/RMJ-1989-19-3-947.pdf#page=5)). Thus H₁(X,Z)=Z⁵²⊕Z/2, and the 52 integral axis classes span all H¹(X,Z). The rank of H₂(X,Z) is 104,379 by Euler characteristic (168−8,736+112,896=104,328); H₂ is torsion-free because X is two-dimensional. Mod two, b₁=53 and b₂=104,380 by the universal coefficient theorem.

## The actual square

Lift the two free-group letter maps to SL₂(F₇), using odd-order lifts of the generators. On P the two lifted endpoints lie over the same element, so their ratio is a central sign ε:P→F₂. It detects the one order-two abelianization class: on a left relator in [F₂₈,F₂₈] representing the Hopf multiplier, its lift is −I, since the central extension realizes the multiplier. Hence ε cannot lift to a homomorphism P→Z/4 (every order-two element of Z/4 reduces to zero). The Bockstein for Z/2→Z/4→Z/2 gives ε²≠0 and is exactly the cup square in degree one. Adding any integral axis class leaves that square unchanged. Therefore the 52-dimensional integral axis subspace is exactly the square-zero subspace of H¹(X,F₂).

On every short 3×7 generator-pair torus, ε itself vanishes: both fundamental loops lift to the identity by odd order. The square vanishes on these tori too, whereas their mixed-axis cups can read nonzero. Thus the pure cellular cups and the nonzero spin square coexist but live in different readouts. This does not identify a lonely-runner arithmetic class or give global local-code soundness.

Three archive lenses: [spread versus a scalar sufficient condition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15618-L15625) warns that a large witness bank can miss an exceptional lane; [Verblunsky termination](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32732-L32739) separates an apparently similar recursive statistic from an additional detector; [projection-defect computation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60515-L60522) motivates retaining the kernel of all the visible short-cycle tests.
