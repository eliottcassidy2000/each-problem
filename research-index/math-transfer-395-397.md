# Math transfer 395–397: compute aggregate endpoint failure without marked cover tables

Archive sources: [S116i2, the exact Cayley/log change of variable](https://github.com/eliottcassidy2000/math/commit/b12b8b995d7abe69749911d1fd00d1301e20f0d4), [S116i3, the logarithmic sheet](https://github.com/eliottcassidy2000/math/commit/98aa8244a8125ad387ede932859964bd81c94bef), and [S116i4, the order and dimension of the division-algebra stages](https://github.com/eliottcassidy2000/math/commit/036ad537edf1351514ab69dfddee8d9569ccbc8d). Use their concrete transforms as analogies, not claims about forbidden Hamilton counts from octonionic dimensions. In particular the complex inverse hyperbolic tangent has branch increments of pi*i, not 2*pi*i.

For a lexicographic composition with at least two nonempty fibers, write A for the founder adjacency, X=diag(x_i), and q_i(k) for ordered path covers of full fiber i. On monomials define the linear functional W(x^k)=product_i q_i(k_i). Reduce powers exceeding fiber sizes. Let H count Hamilton paths, D=sum_v H(T-v), and C count directed Hamilton cycles up to rotation. Then:

    H = W(sum of entries of X(I−AX)^(-1)).
    C = W(sum_{ell>=1} trace((XA)^ell)/ell)
      = W(−log det(I−XA)).

For the cycle formula, color changes cut the physical cycle into ell maximal fiber runs. Each of its ell run starts gives exactly one linear listing of the cyclic runs, counted by the trace with the ordered list from each local cover. Thus dividing by ell counts each physical cycle once, regardless of the symmetry of the color word. This is why the rational computation still gives an integer at every run length. The determinant version follows by inserting a formal parameter t and using the formal logarithmic derivative of det(I−tXA), then t=1 in the finite truncation.

For D use the same path formula with one fiber table replaced by its unmarked deletion table and sum over deleted vertices or marked orbits. If a deleted fiber becomes empty, put its q(0)=1 and exclude positive run counts there. The endpoint correction now gives

    N0 = D−2H+nC.

Indeed a full path supplies two successful endpoint insertions when read backwards as a deletion, and a directed Hamilton cycle gives exactly n double-insertion deletion paths. This proves a compression of the [recursive four-port bank](https://github.com/eliottcassidy2000/math/commit/91af23149a5013ce83e12a02ebdfd53924e7a289): its joint data are needed for the endpoint-resolved count, but not for the global scalar N0. For a vertex-transitive board even each deleted vertex has the same N0 contribution. For general boards the total formula does not compute the individual contributions without extra data.

For C3[B] the only cyclic run words go round the three fibers in lockstep, giving the single sum C=sum_{r>=1} q(r)^3/r. The unmarked cover recursion uses powers of the sum of path entries, evaluated against one shared inventory, and similarly for the single deletion. Integer replay (n,H,D,C,N0):

    3   3                     3                     1                   0
    9   3159                  5589                  207                 1134
    27  417382500592116023859 797767017333020636319 8316362583640202859 187543805907074065794

The order-27 endpoint value agrees with the peer's marked recursion. For reproduction, enumerate path run words by starting color and length, with allowed capacities b,b,b, or b−1,b,b after deleting in the first fiber; from every start the next color is forced. Tabulate multiplicity vectors and convolve for ordered covers, disallowing coordinate sums above capacity. The singleton base has full q(1)=1 and deleted q(0)=1. For these homogeneous C3 towers multiply the single H deletion by n to get D.

Structural links: the Cayley/log identity motivates passing from an exact multiplicative object to its additive log; the logarithmic sheet warns not to equate cyclic bases with physical endpoint marks; the division-algebra archive's order/dimension distinction points to using the actual number ell of marked starts, not the founder size or a period inferred from the color word. No infinite-tower limit is claimed.
