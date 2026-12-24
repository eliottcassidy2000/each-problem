# Connected bipartite components require two size coordinates
Archive pass opus:2026-03-09:S50. [Historical inverse Euler-transform tables](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80).

For binary matrices with independent row and column permutations, regard a 1 as a bipartite edge and retain the names of the two shores. Write A(x,y)=Σ a_(r,s)x^r y^s for all such classes, and C(x,y)=Σ c_(r,s)x^r y^s for connected classes, including the two singleton types. Unique connected decomposition and the fact that isomorphisms preserve shores give
`A(x,y)=∏_(r+s>0)(1−x^r y^s)^(−c_(r,s)).`
Consequently
`C(x,y)=Σ_(k≥1) μ(k)/k · log A(x^k,y^k).`
These are formal series. Taking the formal log of the product yields Σ_(j≥1) C(x^j,y^j)/j; the Möbius sum cancels every j>1 by the divisor identity. This applies also to local nonzero edge colors when zero still means no edge.

The square diagonal of A cannot be treated as the ordinary Euler transform of the square diagonal of C. At (1,1) there are two matrices and just one connected class (one edge). Inverting the ordinary Euler transform on 1+2z+… would already return 2 rather than 1 at degree one. The other class is the zero matrix, consisting of a singleton of each shore. Even after isolated vertices are removed, the stars with shore sizes (1,2) and (2,1) form a disconnected balanced example at size (3,3), invisible to a multiset model restricted to balanced components. A univariate diagonal transform may define a valid sequence, but its coefficients do not thereby count these connected graphs.

The same multiset argument does not directly apply to a **global** symbol permutation either: the same permutation acts on every component, and if it moves zero it need not preserve the connected decomposition at all. If the global colors preserve zero, one can first count fixed multisets separately for each color permutation and average afterward. In a fixed color-permutation orbit of connected types of length h and bidegree (r,s), a fixed multiset uses equal multiplicities on those types, giving the factor (1−x^(hr)y^(hs))^(−1). Averaging these products is different from taking a product of averaged connected counts.

This is the enumeration counterpart of the named two-port seam: the diagonal observation forgets how much each component advances on each shore. Recover connected counts from rectangular input before taking the diagonal.
