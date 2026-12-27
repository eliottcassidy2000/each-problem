# Equal-weight uniform substitutions: a 2-adic Mahler obstruction

The [all-depth formal repeat-gate survivor at length 45](https://github.com/eliottcassidy2000/each-problem/commit/ce296d6da3b208a65123160bfe0588db090048a9) shows why literal factor repetition alone is not enough. A different arithmetic read works for equal-weight images, with no density premise:

**Suppose σ is a binary constant-length substitution whose two images have the same number of ones. An aperiodic fixed tape of σ has a 2-adic Collatz seed transcendental over Q. In particular it cannot be the eventual aligned parity tape of an ordinary positive integer.**

Aperiodic here means not eventually periodic. This result does not settle different-weight images, including the displayed length-45 survivor, and does not exclude unrestricted automatic tapes.

## A common affine slope turns the inverse seed into one value

Write q≥2 for the image length and h for the common odd count, and use the shortcut map. On a length-q parity block σ(e), the endpoint map is (3^h x+C_e)/2^q, with C_e an exact nonnegative integer from composing the even and odd affine maps. The two C_e are different: integrality of the common expression determines x modulo 2^q because 3^h is odd, and different parity blocks determine distinct states modulo 2^q. Equal constant images cannot give an aperiodic tape.

Let w be the fixed word, W(z)=Σ_(j≥0) w_j z^j and α=2^q/3^h. Along an actual 2-adic trajectory with this tape every state is integral in Z₂. Iterating the inverse affine equations on the blocks σ(w_j) gives

    seed = −3^(−h) [ C_0/(1−α) + (C_1−C_0) W(α) ].

Indeed the finite formula has residual α^J times the state after J blocks, tending to zero 2-adically. Thus an algebraic seed would force W(α) algebraic over Q.

## Elementary value proof in this case

If A(z) is the digit polynomial of σ(0) and B(z) the difference of the two digit polynomials, the fixed-word equation gives

    W(z) = A(z)/(1−z^q) + B(z) W(z^q).

The first nonzero coefficient of B is +1 or −1. Therefore B(z) is nonzero for every nonzero z with |z|₂<1, by dominance of that leading term. This also holds at every α_i=α^(q^i).

The series W is transcendental over Q(z): [Fatou's finite-coefficient dichotomy](https://arxiv.org/abs/0806.1563) gives rationality or transcendence, and a rational binary series is eventually periodic by its linear recurrence and finite state of recent coefficients. Suppose W(α) were algebraic. Solving the displayed equation forward in i puts every W(α_i) in the same number field K=Q(W(α)), and the logarithmic absolute heights of these values are O(q^i). For that bound use h(α_i)=q^i h(α), the elementary sum/product height bounds and division by B(α_i). The recurrence gives h(W(α_(i+1)))≤h(W(α_i))+O(q^i).

For any large integer D choose a nonzero integer polynomial P(z,y) of bidegree ≤(D,D) so P(z,W(z)) vanishes through at least the first (D+1)^2−1 Taylor coefficients. This is homogeneous linear algebra in (D+1)^2 unknown coefficients. Formal transcendence ensures the resulting series is not identically zero. Its convergent 2-adic evaluations P(α_i,W(α_i)) are therefore nonzero for all sufficiently large i (the lowest nonzero Taylor term dominates). Their 2-adic logarithmic smallness is at least ((D+1)^2−1) q^i v₂(α) log 2, because the Taylor coefficients are integral. But their height is O(Dq^i)+O_P(1) by the preceding height bounds. The product formula bounds the logarithmic smallness at the chosen 2-adic place by [K:Q] times that height. Choose D first sufficiently large and then let i→∞. The quadratic lower bound contradicts the linear upper bound. Hence W(α), and therefore the seed, is transcendental over Q.

The local [same-address descent atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/same-address-descent) keeps slope and carry separate. Here equality of the slope across both images is exactly what makes a single-variable value available. Three archive lenses: [the Laurent synchronization chart](https://github.com/eliottcassidy2000/math/commit/85d336bd249fd8c1a45d65e2b102ad2dd36a61e0) motivates requiring a common base before combining offsets; [automatic right-congruence](https://github.com/eliottcassidy2000/math/commit/a6438b67eaa9ed327cf78ca665c99d82718db8c1) separates finite symbolic recursion from physical realization; [projective prefix valuations](https://github.com/eliottcassidy2000/math/commit/9fcddae296c5c7725a8b83e6c184bdb90aa42cb8) motivate keeping the marked valuation at the base point. In the unequal-weight case the ratio between consecutive contributions depends on the blocks already read, so the one-variable reduction above is not available as stated.
