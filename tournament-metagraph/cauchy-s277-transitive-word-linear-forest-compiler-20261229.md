# S277: exact all-length transitive-word compiler

[Source S277](https://github.com/eliottcassidy2000/math/commit/333954ed0522730a2735dbbdc5d80407e1fd3ba5) asserts full-cube letter-independent one-step class topology and weight factorization by range. The one-step assertion follows by relabelling on unordered pairs. The range-r weight multiplies the single-pair weight by n-r. However this only holds for the one-step marginal on the full labelled cube, and neither class path feasibility for a fixed physical word nor fixed-spine isotropy follows.

## An exact hidden-order feasibility test

Start from a uniformly labelled transitive tournament, equivalently from a uniform total order of its n sites. Fix any physical flip word w=(e_1,...,e_k), with e_t an unordered pair {u_t,v_t}, and ask whether every intermediate tournament is transitive. Let tau_t=(u_t v_t), pi_0=id, pi_t=tau_t pi_{t-1}. Construct a simple undirected graph R on the n original labels consisting of the distinct pairs
{pi_{t-1}^{-1}(u_t), pi_{t-1}^{-1}(v_t)}, t=1,...,k.
This can be computed without considering any tournament. Maintain the inverse permutation array and exchange its entries at u_t,v_t after inserting each marked pair.

Then the prescribed word stays entirely in the transitive class iff the initial total order contains every edge of R as a consecutive unordered pair. Proof: reversing a pair in a transitive tournament stays transitive exactly when the two elements are consecutive in its total order. Otherwise an intermediate element makes a directed triangle; conversely adjacent exchange simply swaps the total order positions. If every prefix is valid, its total order is pi_t applied to the initial order. Thus each actual consecutive-pair test transports back to precisely the claimed static constraint. Conversely if all transported constraints hold, induction validates each flip and the current total order formula.

An order can satisfy these constraints iff R is a linear forest (including isolated vertices). Necessity is that R is contained in its consecutive-path graph. Sufficiency follows by placing all path components as consecutive blocks. If R has e distinct edges and q nontrivial components, the exact number of feasible initial orders is
2^q (n-e)!,
and the uniform probabilistic success is 2^q (n-e)!/n!. Invalid R has count zero. Each nontrivial component permits exactly two orientations, and the n-e blocks may be arranged independently. No information about the lengths of the word or the repeated multiplicities beyond the transported graph is needed.

This extends the static linear-forest block formula to arbitrarily long, repeated, noncommuting flip words. It also separates one-step NFA reachability with implicit relabelling between steps from the true fixed-label itinerary.

## A sharp two-step and three-step counterexample

All one-letter neutral probabilities on this start class are 2/n. For two repeated physical pairs e,e the transported graph is one edge, giving 2/n. If e,f are distinct and have one endpoint in common, the transported graph is a wedge, giving 2/[n(n-1)]. If disjoint, the transported graph is two separate edges, giving 4/[n(n-1)]. Thus class-only transition probabilities cannot be multiplied at fixed physical marks.

For a genuine failure of the NFA language itself, take n>=4 and three distinct flip pairs (01),(02),(03). Transported edges are (01),(12),(23), so this particular star word remains feasible because it transports to a path. In contrast (01),(12),(13) transports to (01),(02),(23), also a path. A word with a transported branch is (01),(02),(12): the transported edges are (01),(12),(01), so it too is feasible. To force an impossible word, prescribe the transported graph to be the triangle (01),(12),(02), and compile its actual pairs recursively using pi_{t-1}. The physical pairs become (01),(02),(12)? Compute explicitly: after (01), transporting (12) forward gives (02). After (02)(01), images of 0,2 are 1,0, so third physical pair is (01). Hence (01),(02),(01) has R triangle and cannot stay transitive. Every letter has a self-loop at the transitive class separately, yet that specific word has no all-transitive lift. The first impossibility length is three, because at most two distinct transported edges form a linear forest.

Exact all-word replay for length four at n=3,4,5, comparing the static formula to every initial total order:
[{"n":3,"count":81},{"n":4,"count":1296},{"n":5,"count":10000}]

Three archive lenses: [S271 permutohedron](https://github.com/eliottcassidy2000/math/commit/47f9435010ef44e921bd735bd9066e08deedac49) supplies single adjacent swaps; [static forest block count](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665) supplies the counting mechanism; [partition identity failure at k>=3](https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5) warns that the actual connectivity type must be retained. The [peer fixed-duration marked renewal](https://github.com/eliottcassidy2000/each-problem/commit/1c9ffe54d0af8c453516c7f1742623bb21fc5fcf) similarly tracks a hidden register erased by a scalar read. No reconstruction of arbitrary class paths or Chan–Pak coverage follows.
