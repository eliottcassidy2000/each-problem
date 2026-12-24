# S27 extension: universal Gaussian limit for forward-edge counts in a random ordering of ANY tournament

Source [opus Mar6 S27](https://github.com/eliottcassidy2000/math/commit/07dd38a3eff8548ac8bb0f41b0d1ee92232448e3) studies f(P), number of forward edges along a permutation, and connects its signed value to the transfer trace. Here all tournament orientations may be deterministic and arbitrarily irregular; only the vertex permutation is random. This is a different probability space from the recent uniform-random-tournament Hamilton-count CLT.

Let P=(v_1,...,v_n) be a uniform permutation. Write epsilon_i=+1 if v_i→v_(i+1) and −1 otherwise, Z_n=Σ_(i=1)^(n−1) epsilon_i=2f−(n−1). Let s_v=2d_v−(n−1) and u=Σ_v s_v². Then:
1. f has the exact palindrome symmetry f≡_law n−1−f at EVERY n, not only odd n.
2. E f=(n−1)/2 and Var(f)=(n+1)/4−u/[2n(n−1)]. This ranges between (n+1)/12 (transitive) and (n+1)/4 (regular odd).
3. For ANY sequence of tournaments T_n, including adversarially chosen boards, (f−E f)/sqrt(Var(f)) ⇒ N(0,1). No convergence of the degree distribution is required. The normal moment estimates hold uniformly over all such tournaments, with error O_k(1/n) for each fixed standardized even moment2k.

This is a universal signed-path distribution theorem, not a statement that probability f=n−1 has a Gaussian approximation at the extreme tail.

## Variance

Reversing the entire permutation negates every epsilon, giving palindrome and mean. Nonadjacent epsilon_i,epsilon_j have covariance0: reverse just the two vertices at positions i,i+1, preserving the other selected pair. For adjacent positions,
Pr(eps_i=eps_(i+1)=1) = Σ_v d_v(n−1−d_v)/(n(n−1)(n−2)).
Therefore gamma_n=E[eps_i eps_(i+1)] =
[n(n−1)−u]/[n(n−1)(n−2)].
Now Var Z_n=n−1+2(n−2)gamma_n=n+1−2u/[n(n−1)]. Since u=[n(n²−1)−24C3]/3, its largest possible value is n(n²−1)/3, giving Var Z_n≥(n+1)/3, and u≥0 gives the upper n+1. Divide by4. At n2 use direct variance; asymptotic proof concerns n≥3.

## Even-run sign cancellation and moments

For any set J of selected arc positions, split them into maximal consecutive runs. Reversing the contiguous block of vertices of one run negates the product of selected epsilons in that run iff its edge count is odd. Other selected runs occupy disjoint vertex intervals and are unchanged (unselected edges are irrelevant). So a product expectation is exactly zero whenever one selected run has odd length. This is a finite, sign-reversing involution valid for every fixed tournament.

Expand E Z_n^(2k). Each term is an ordered selection of 2k edge positions with repetitions. Since epsilon_i²=1, only the positions of odd multiplicity remain in the product. Group ALL occupied positions (odd and even multiplicities) into consecutive components. A nonzero contributor has each such component containing at least TWO total occurrences: a singleton occurring once would be an odd selected run and vanish. Thus there are at most k components. For fixed k, patterns with fewer than k components have O_k(n^(k−1)) possible placements and each expectation has magnitude≤1, uniformly over T.

The leading patterns have exactly k components, each of total multiplicity2. They are either p singleton positions each selected twice, or q adjacent pairs each selected once, p+q=k. All different components are separated by at least one unused position. Thus the number of placements of these components is n^k/(p!q!)+O_k(n^(k−1)), and the ordered moment expansion multiplicity is (2k)!/2^p. The repeated singletons contribute1. The q adjacent pairs sample q disjoint ordered triples of vertices uniformly without replacement; their product expectation equals gamma_n^q+O_k(1/n). To justify the latter bound, draw independent uniform ordered triples from the same finite vertex population, each with distinct entries internally. Conditioning on no collision between these q triples gives their actual joint law; the probability of a cross collision is O_k(1/n), and the product signs are bounded. No statistical property of the tournament is assumed.

Hence exactly to leading order,
E Z_n^(2k) = n^k (2k)! Σ_(p+q=k) gamma_n^q/(2^p p!q!) + O_k(n^(k−1))
 = n^k (2k−1)!! (1+2gamma_n)^k + O_k(n^(k−1)).
All odd moments vanish by global reversal. Since Var Z_n=n(1+2gamma_n)+O(1) and the variance is bounded below by (n+1)/3, standardized moments converge uniformly to the standard Gaussian moments with O_k(1/n) error. Gaussian moment determinacy and the bounded second moment now imply convergence in distribution for every sequence. This proof uses combinatorial run reversal, not an assumption of independent forward edges.

## Connection to the trace and limits

By direct expanded path weights, H_T(r)=Σ_{f=0}^{n−1} N_f(r+1/2)^f(r−1/2)^(n−1−f), where N_f counts the corresponding random-permutation outcomes. At odd n this equals transfer trace. The universal palindrome is valid even when trace is identically zero at even n. The variance law is the exact normalized second skew coefficient in [rotation317](https://github.com/eliottcassidy2000/each-problem/commit/dad1d2bae5bdcd5f3af6b481ed8931493030dd27); it quantifies how score irregularity narrows the forward-edge distribution, whereas the boundary evaluation r=1/2 reads an exponentially rare endpoint and is not controlled by a central CLT. At Paley7 the archived histogram [189,504,1323,1008,1323,504,189] has mean3 and variance2 as predicted. Thus the paired parity shore symmetry and moment Gaussianization are separate from individual cycle-packing root properties.

Roots S27 f-distribution, S317 trace formula, S299 even path-forest coefficient, S313 marked joint statistics. Peer [uniform-tournament Hamilton Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/6d992f63a3c8633ed50912dc0ab47bb1cc2279a3) uses the independent-edge randomness of T rather than random permutation in a FIXED T; the present proof supplies an all-board complementary law. The archive's threshold goals require tail control far beyond this central statement.
