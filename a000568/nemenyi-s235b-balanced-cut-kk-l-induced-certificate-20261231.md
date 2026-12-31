# Transfer 1416 — logarithmic versus squared-logarithmic balanced cuts

Source [S235b](https://github.com/eliottcassidy2000/math/commit/ee282c1c6ccb88814698a40a4538d23292315c78) contains only a session-start state change, with the title asserting an m-regular expander. The following [S235c actual terminology patch](https://github.com/eliottcassidy2000/math/commit/7c0f70c854fee4974b0d9de19702583bcb21c1fa) makes this claim explicit. Near regularity and sparsity are true; normalized expansion is false. The prior [ordinary simple-quotient result](https://github.com/eliottcassidy2000/each-problem/commit/2adb2628c9a3b4dd7716b55577b78bfe03a44c07) had a linear-in-V lower bound for balanced edge bisection. We strengthen the lower bound logarithmically and construct substantially smaller upper cuts.

Let G be either the ordinary or converse-merged simple metagraph on n-vertex tournaments, M=binom(n,2), V=|G|. For fixed 0<alpha<=1/2 define b_alpha(G) as the minimum number of distinct crossing edges among sets of exactly floor(alpha V) vertices. Then

c_alpha V log n <= b_alpha(G) <= (2alpha+o(1)) V (log_2 n)^2.

The corresponding balanced conductance lies between Omega_alpha(log n/n²) and O_alpha(log² n/n²). In particular normalized expansion fails even on truly macroscopic cuts, whose minimum edge boundary is much smaller than V sqrt(M). This does not bound the lower tail of conductance on exponentially tiny exceptional-orbit sets.

## Lower bound: signed coordinate transitivity suffices

Lift an indicator of a class set to the uniform labelled orientation cube. Use the classical [Kahn–Kalai–Linial Theorem 3.1 (1988 primary paper)](https://eiche.theoinf.tu-ilmenau.de/person/md-doku/Artikel/the-influence-of-variables.pdf): a Boolean function of M fair bits with both output probabilities bounded below has some influence >= c_alpha log M/M. Because the indicator is invariant under every vertex relabelling, the physical-pair influences are all equal. Signed coordinate permutations, not monotonicity, are sufficient: conjugating a physical flip by a relabelling is the flip of its image pair. Consequently total influence is >= c_alpha log M. The number of undirected labelled crossing edges is 2^(M−1) times this total influence.

Use the [radius-two near-symmetry count and weighted quotient transfer](https://github.com/eliottcassidy2000/each-problem/commit/b5f349fc37b5bcaadb0b5a6e091b8a7e2c1c751e) for both groups (ordinary S_n, or S_n times converse). The exceptional labelled mass, unlabelled fraction, and sum of nonidentity fixed probabilities are exp(−Omega(n)), as follows by summing over support size of the vertex permutation, charging at least k(n−2)/4 independent signed coordinate constraints and allowing two mismatches. Thus |G|=(1+exp(−Omega(n)))2^M/|group| and the lifted indicator has mass alpha+exp(−Omega(n)). Removing physical edges incident to exceptional labelled boards costs at most M*2^M exp(−Omega(n)) edges; each remaining crossing orbit consists of exactly |group| physical edges, and distinct edge orbits cannot collapse in the simple graph when endpoints are good. Divide by |group| for the lower bound. No lower bound on the spectral gap of the whole simple graph is needed.

## Upper bound: an isomorphism-invariant short certificate

Choose k=ceil(2 log_2 n+5), for sufficiently large n that k<=n. List all k-vertex isomorphism types (merge converse pairs if appropriate). For an initial segment L of that list, define property P_L: the board contains an induced k-site tournament with type in L. It is invariant under the chosen group, and increasing in the list, not necessarily in orientation bits.

For any one added k-type, its appearance probability is at most

2 binom(n,k) k! 2^(-binom(k,2)) <= 2 n^k 2^(-binom(k,2)) <= 2 n^(-4).

Indeed k−1>=2log_2 n+4, so the exponent gives at most 2^(-2k), and factor 2 allows a converse pair. This union bound handles arbitrary automorphisms, without independent occurrences. The empty list gives probability zero and the full list one. Choose the first list whose probability reaches alpha. Its lifted mass overshoots alpha by O(n^-4); the actual class fraction has the same accuracy using the exponential exceptional bound above.

Every positive board has at least one literal induced witness with k named sites. Flipping an arc outside its binom(k,2) internal edges leaves it intact, so at most binom(k,2) distinct neighbors can leave the positive class set. This holds even at exceptional classes. Thus the whole cut is at most (alpha+o(1)) V binom(k,2). To reach precisely floor(alpha V) vertices, add or remove O(V n^-4+1) arbitrary classes, each costing at most M; the cost is o(V). Since binom(k,2)=(2+o(1))(log_2 n)^2, the coefficient follows. This is an existence proof with a finite type-family construction, not an efficient algorithm finding optimal bisection.

For volume normalization, all but an exponentially small fraction of classes have degree M, so a macroscopic set's volume equals its size times M(1+o(1)).

Three archive connections: [local orbit deficit](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) controls distinct neighbor labels; [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguishes real Rayleigh tests from Boolean cuts; [literal bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) marks the actual positive certificate rather than an average. [Named card overlap theorem](https://github.com/eliottcassidy2000/each-problem/commit/18e240571bf320c5f0d0c6a315e28f596e56e053) likewise keeps literal overlap rather than replacing it by independent copies. The remaining logarithmic factor is open in this argument: can a symmetric tournament property achieve a balanced Boolean certificate size O(log n), or does full vertex symmetry force larger total influence?
