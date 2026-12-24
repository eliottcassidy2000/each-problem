# Hamilton chambers are selected by adjacent comparisons, not all comparisons

[Archive source](https://github.com/eliottcassidy2000/math/commit/e9a82f3546f790f3326aca4565f1d841b69c17a9).

Sort coordinates in [0,1]^n to get n! equal-volume chambers indexed by permutations. Mark a chamber if every consecutive ordered pair in its word is a tournament arc. The marked union has volume H/n!, since chamber interiors are disjoint. Checking all ordered pairs instead marks exactly one chamber in a transitive tournament and zero otherwise. Thus the cyclic three-board has three adjacency chambers despite having no compatible total ranking. In particular H/n! is not a probability that the tournament admits a consistent total order or confidence score for one.

A second exact feature: no two marked chambers share a codimension-one chamber facet in the interior of the cube. Crossing such a facet swaps consecutive letters, so the two words demand opposite arrows between those letters. In the normalized chamber volume a uniform random tournament has expectation 2^(-(n−1)) because the n−1 needed arcs are independent. That is a mean, not the asserted universal maximum: the cyclic triple gives 1/2 whereas the mean at n=3 is 1/4. The volume picture preserves named paths, not an extremality theorem for Paley.
