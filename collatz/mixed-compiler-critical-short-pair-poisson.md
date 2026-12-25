# Poisson failure of the mixed Collatz isolated-pair guard at its critical scale

In the [dilute square-root mixed compiler](https://github.com/eliottcassidy2000/each-problem/commit/ce4fe0a5c739c75349dda695cc0787efaa8bba0d), guard 3 prohibits two short gap indices at distance one, two or three, and prohibits a short gap in the last three positions. Here is its exact limiting probability, not a classification of the actual mixed rivals.

Choose a uniform parity word of length h with e~a√h even symbols, a>0 fixed. Let D~d h^(1/8), d>0 fixed, and use the compiler's R=floor(D log_2(3/2)), K=floor(log_3(2^(R+3)−1)), G=(R+5)K. Mark an internal gap short if at most G. Put γ=(log_3 2)(log_2(3/2))² d², so G~γ h^(1/4).

**Result.** The count of short-index pairs at distance 1, 2 or 3 tends to Poisson(3a³γ²). Thus the probability of guard 3 alone tends to exp(−3a³γ²), not one. The last three positions add only o(1) failure. In particular this deterministic isolation test cannot certify 1−o(1) of words at a fixed positive multiple of h^(1/8).

## Composition argument

The runs of odds between and around the e evens are a uniform weak composition of k=h−e into e+1 parts; the internal runs are exactly the differences between consecutive exponent marks, including zero gaps. For any fixed r distinct part indices, the probability they all have specified values with sum S is binom(h−r−S,e−r)/binom(h,e). At S=0 this is (e)_r/(h)_r in falling-factorial notation. Uniformly for 0≤S≤rG, its ratio to the S=0 probability is 1+o(1): it is a product of S factors starting at 1−(e−r)/(h−r), with eG/h=o(1). Summing over the (G+1)^r choices gives (1+o(1))p_h^r where p_h=e(G+1)/h~aγ h^(−1/4). This calculation includes the conditioning on the exact word size.

Use the graph on the e−1 internal gap indices with edges for index differences 1, 2, 3. It has 3e+O(1) edges and bounded degree. In the fixed t-th factorial moment, ordered vertex-disjoint marked edge lists contribute (1+o(1))(3e p_h²)^t→(3a³γ²)^t. Every other ordered list has a union graph of c connected components on v≥2c+1 vertices. For fixed t its placements number O_t(e^c) because the index displacement within each component is bounded. Its contribution O_t(e^c p_h^v) is o(1). The factorial moments characterize the Poisson law. A union bound gives probability O(p_h) for any short gap in the last three positions.

No lower bound on the probability that a close pair actually admits a mixed rival follows. Price actual carry-compatibility on these Poisson marks to decide whether a modified guard crosses this threshold.

Historical comparisons: [ordinary necklace short-gap Poisson laws](https://github.com/eliottcassidy2000/math/commit/c4144d56a343fba64433a137cb57aff9d79cb213) require their own sampling law, [odd-cycle packing crossover](https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e) names disjoint supports before counting, and [saturated runner cores](https://github.com/eliottcassidy2000/math/commit/6d74612bb3917b493d80828610d30f0b2fa01d93) separate a rejected structural test from an actual obstruction. Compare the [random-contact pair census](https://github.com/eliottcassidy2000/each-problem/commit/c89ddc5cca56a433d3fbbe941b65a5c386962b78): component overlaps, not independent pair indicators, govern the limit.
