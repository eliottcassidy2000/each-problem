# Rotation 337 — exact named free-position dependence, run compiler and parity cover

Source: [Opus March 7 S31](https://github.com/eliottcassidy2000/math/commit/0e3faefad1a21ac09581c7d3af0b433784f8529b). Its Eulerian master polynomial is recovered on a contiguous free block, but the open "free position universality" must distinguish contracted blocks from arbitrary separated positions. Here is the exact physical position law.

For a uniform permutation of n distinct ranks, at adjacency position i let X_i=sign(pi_(i+1)-pi_i)/2. Choose any named mask M subset {1,...,n-1}; define
G_M(r)=E product_{i in M}(r+X_i).
Let the maximal consecutive runs of M have lengths l_1,...,l_b. Their underlying vertex-position sets are disjoint (each run with l edges uses l+1 positions; a missing edge separates the sets). Relative orders on disjoint sets are independent uniform permutations by a counting bijection. Consequently
G_M(r)=product_{j=1}^b F_(l_j)(r)/(l_j+1)!,
where F_l is the source's transitive Eulerian ascent/descent polynomial. Thus the correct named gate is a run product, not a function of |M| alone.

First counterexample: n=4, two free edges. M={1,2} gives r²−1/12, M={1,3} gives r². These follow respectively from the Eulerian order-three polynomial F2=6r²−1/2 and independence of the two disjoint relative orders. This refutes universal dependence on the number of arbitrary free positions. It does not refute any already-proved identity whose contractions force the free coordinates to lie in one contiguous rank-permutation block; that is a separate hypothesis to check in the W-polynomial.

## Exact sum over all masks of prescribed weight
Define a_l=F_l(r)/(l+1)!, a_0=1. To choose f marked adjacency slots in m=n−1 positions, write f as a weak composition in z+1 slots separated by z=m−f unmarked positions. The sum over masks is exactly
sum_{M:|M|=f} G_M(r) = [x^f] (sum_{l>=0} a_l x^l)^(m-f+1).
The source Eulerian EGF makes the inner series
(e^x−1)/(x((r+1/2)−(r−1/2)e^x)).
This is an exact coefficient extraction for physical positions; expand the composition by actual runs and not by an independent position count.

At r=0, a_l=0 for odd l and a_(2h)=(-1)^h T_(h+1)/(4^h (2h+1)!), with T tangent numbers in the source convention. Thus nonzero masks have ALL run lengths even, and their values share sign (-1)^(f/2). If f=2h, the exact number of nonzero masks is binom(m-h,h): replace each adjacent pair inside an even run by one marked symbol of length two, leaving every unmarked symbol of length one. This bijection preserves named positions and works through every length. For f odd no mask survives. For even f, the weighted sum cannot cancel at r=0: the surviving terms all have one sign. This turns the tangent obstruction into a literal parity-tiling criterion.

Proof of relative-order independence: for prescribed orderings on disjoint position sets of sizes q_j, every choice of which ranks occupy those sets has exactly one assignment realizing each prescribed ordering; leftover rank assignments are unaffected. Hence each tuple of relative orders occurs with probability product 1/q_j!. No probabilistic approximation enters.

Crosswalk: S29 dyadic tangent denominator; S31 Eulerian master identity; S319 typed named gaps and actual runs. Peer Fermat's six-edge Fourier forest correction likewise requires a path component to remain one run, rather than disappearing and reappearing as an independent label; see [literal forest count](https://github.com/eliottcassidy2000/each-problem/commit/bda2911be8af149b2f4aba08e87e20eb3451a567). Exact mask-specific correction, not an uncontrolled change to the master polynomial itself.
