# S296: sharp exponential Hamilton growth in every fixed transitive-chart Hamming ball

Source [S296](https://github.com/eliottcassidy2000/math/commit/4f9565eb15da11ee770e594dedf9d17cdf868f05) reports small mean Hamilton changes on one-flip edges and speculates that larger absolute changes require multiple flips. That is not an all-order principle: a single long chord reversal can yield exponential growth. We prove its fixed-k generalization with the leading constant.

Fix n and the chart of tournaments with spine 1→...→n. Suppose exactly k nonspine chords are reversed relative to transitive. Write M_k(n)=max H over this chart layer. For every fixed k≥1, as n→∞,

M_k(n)=k! (k+1)^(n−2k)+O_k(k^n).

The same asymptotic holds for the radius-k ball. The growth rate is precisely k+1, and the leading coefficient k!/(k+1)^(2k) is sharp. For k=1 the known exact long-chord formula agrees with this leading term.

## Upper bound

Each Hamilton order breaks uniquely into ascending runs separated by its backward steps; every backward step is one of the k reversed chords. If exactly r chords are used, their ordered list (without repetition) has at most (k)_r choices. Once the list is known, the path is specified by assigning free vertices to its r+1 ascending runs, since within a run they appear in increasing label order. The endpoints of chosen chords pin the final vertex of one run and initial vertex of the next. Hence all r<k contribute O_k(k^n) uniformly (for k=1 this means a bounded error).

For paths using all k descents, if the reversed chords have disjoint endpoints, there are 2k pinned vertices and at most k! choices of ordered list. Each remaining vertex has at most k+1 run choices, giving the leading upper bound. If the endpoints are not disjoint, an ordering of all k descents can be realized in a simple Hamilton path only if overlapping endpoints are a common head/tail, not two tails or two heads. Any common head/tail forces consecutive descents with an intermediate singleton ascending run. Such an ordering permits at most k usable runs for any remaining free vertex. Consequently all paths using all k descents in a nondisjoint founder contribute at most k! k^n, and the entire bound still follows. No assumption about statistical independence of arcs is made.

## Matching lower bound

Choose k distinct low endpoints 1,...,k and k high endpoints n−k+1,...,n, with n≥2k+1. Reverse a perfect matching from the high endpoints to the low endpoints. All these are legitimate nonspine chords. Every ordering of the k marked reversed edges gives k+1 ascending runs: first ends at the first high endpoint, last starts at the last low endpoint, and each middle run starts at the preceding low endpoint and ends at the following high endpoint. Arbitrarily assign each of the n−2k central vertices to a run. All within-run arcs are forward: endpoints of each reversed edge are in different runs, every other edge remains forward, and all central labels lie between the low and high banks. Thus k! (k+1)^(n−2k) distinct Hamilton paths are obtained, each using all reversed edges. Hence the sharp asymptotic and the lower bound are literal, not just an observed regression.

For this matching founder the exact number of paths using all k descents is the displayed leading term. Other paths give positive lower exponential corrections. A radius-k Hamming ball containing layers r<k cannot beat the leading k+1 rate, since those layers have O_k(k^n) Hamilton counts.

## Implications and limitations

For one flip, reverse 1→n: the H jump from transitive is 2^(n−2), disproving any size-independent absolute Lipschitz claim. For k fixed the maximum ratio to the transitive Hamilton value grows exponentially in n with larger base k+1. This does not negate the archive's finite mean-difference measurements, only their extrapolation as a sharp pointwise bound. The construction concerns literal fixed-spine chart distance, not min distance in the ordinary or merged metagraph, and does not imply all odd heights occur. A genuine improvement would determine the subleading coefficient under optimal endpoint placements or bound the minimum chart distance to a given H height.

Three archive lenses: [endpoint-sensitive apex](https://github.com/eliottcassidy2000/math/commit/bc2cc1a6a69b67925d485b56ee56b22f87215361), [separate Hamilton path support](https://github.com/eliottcassidy2000/math/commit/121613de1f4f864b4d726973edb47cd23fd8fe4e), [guarded activity jets](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea). Peer [crossing-continuant decoder](https://github.com/eliottcassidy2000/each-problem/commit/2c71964830bb103c11ae83b554fee69a096aa785) considers a restricted matching language; our lower bank uses full-span disjoint matching. The local-update/global-read atlas distinguishes the Hamming mark from its scalar output. No unrestricted Chan–Pak proof.
