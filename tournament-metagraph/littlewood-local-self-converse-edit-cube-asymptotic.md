# Generic self-converse single-arc neighborhoods are genuine cubes

Transfer 1278, archive S235c: [source correction](https://github.com/eliottcassidy2000/math/commit/7c0f70c854fee4974b0d9de19702583bcb21c1fa). Here BLUE means **one-arc edit edges between self-converse isomorphism classes**, with loops discarded and duplicates suppressed. It is not the native whole-free-bit complement line convention of [this later blue-incidence law](https://github.com/eliottcassidy2000/math/commit/a8a9d892ce3f1b398cec80763478f3f8261bd650).

**Theorem.** Put m=floor(n/2), M=binom(n,2). For a uniformly chosen self-converse isomorphism class of order n, the probability that its blue degree is not m is O(n^6 2^(-n/4)) as n→∞. Its mean blue degree is m+o(1). More generally, for any fixed positive radius R, with probability 1-O_R(n^(4R+4)2^(-n/4)), its induced blue ball of radius R is isomorphic to the radius-R ball of Q_m. This also holds with probability tending to one for R=o(n/log n). The small-order degree 3–4 is not an asymptotic constant. This concerns the induced graph on SC classes, not degree averaged over all folded vertices.

## Proof: independent reflected slots and almost-symmetry

Fix a reversing involution rho with m paired vertices and at most one fixed vertex. Let X consist of all tournaments reversed by rho. There is one fair independent sign per orbit of rho on unordered pairs (sizes 1 or 2); a singleton is exactly the edge between mates. Thus |X|=2^((M+m)/2).

For a permutation f moving k≥2 vertices, suppose dist(T,fT)≤h, where distance is the number of mismatching unordered pairs. The number of pairs incident with its support is k(n-k)+binom(k,2)=k(2n-k-1)/2. Among these, at most k/2 are fixed as unordered pairs by f (transpositions). For a pair e with f(e)=rho(e), either f sends both endpoints to their own rho-mates or it swaps their rho-mates. In the first case the orientation condition is always wrong, so at most h such pairs may occur if there is any solution. In the second case there are at most k pairs incident with support, because each moved endpoint fixes its unique possible partner y=rho f(x). Therefore at least k(n-4)/2-h pairs provide signed equality constraints between **distinct independent** orbit variables. (If there are more than h forced wrong pairs the event is empty.)

Allow at most h failed constraints, choosing their set in at most (M+1)^h ways. After removal at least k(n-4)/2-2h constraints remain. Their multigraph on orbit variables has degree at most 4, since each variable contains at most two physical pairs, and f is a bijection on pairs. Each non-isolated component with v vertices and e edges has e≤2v and v-1≥v/2; equality constraints impose either inconsistency or rank v-1. Consequently at least one quarter of the retained constraint count is independent. Union bounding all f (at most n^k with support k) bounds the **sum** of near-symmetry probabilities by

    epsilon(n,h) = (M+1)^h 2^(h/2) sum_{k=2}^n [n 2^(-(n-4)/8)]^k.

For fixed h this is O_h(n^(2h+2)2^(-n/4)); for h=o(n/log n) it is exp(-Omega(n)). The argument does not assume f has odd order.

If T is h-good (no nonidentity f with dist(T,fT)≤h), any SC edit T^e has reversing involution sigma. Since sigma applied to T differs from its converse by at most two physical arcs, rho sigma is an automorphism up to two edits. With h≥2, sigma=rho. Single-edge edits preserving rho are exactly the m mate edges. If two such edits are isomorphic, their isomorphism would give a near-symmetry of T within two edits, hence must be the identity. Thus they yield exactly m different neighbors and no loops. More generally take h=2R+1. Along a blue walk of length at most R, lift each step to a single physical edit from the previous representative. Every reversing involution at a lift in the R-ball equals rho (cost at most 2R to transport it back). Successive rho-invariant edit sets differ only in a singleton mate edge. Distinct lifted edit sets of size at most R cannot be isomorphic, and an adjacency inside the ball cannot come from a nonidentity relabeling (cost≤2R+1). This proves the asserted induced Q_m ball.

## Transfer from labeled chart to uniform SC classes

Every SC tournament admits a reversing involution: its automorphism group has no element of order two, since such an element reverses the arc between the two vertices it swaps. By Cauchy's theorem the automorphism group has odd order. The square of any reverser lies in it; taking an odd power of that reverser gives an involution. A reversing involution cannot fix two vertices. Hence all such involutions are conjugate to our fixed rho.

Let C be the centralizer of rho in S_n acting on X. Every SC class is represented by at least one C-orbit, but a class might have several orbits if it has inequivalent reversers. A good class has exactly one, with trivial stabilizer. Good orbit count is |X| Pr(good)/|C|. By restricted Burnside, bad orbit count is at most |X|[Pr(bad)+sum_{g in C, g≠1}Pr(g fixes T)]/|C| ≤ 2|X|epsilon/|C|. Bad class count cannot exceed bad orbit count, so the proportion of bad uniform classes is ≤2epsilon/(1-epsilon) for epsilon<1. Every class has simple degree at most M, hence the exceptional contribution to mean is o(1) for h=2. For an induced radius R ball use h=2R+1, giving the stated bound.

## Scope and related archive

* [S243 near-automorphism edge incidence](https://github.com/eliottcassidy2000/math/commit/e828e155366f53bd5aa2c817ff08ed9d57c5ac9b): local permission is controlled by physical endpoint permutations, not scalar Hamilton counts.
* [Native blue degree jump](https://github.com/eliottcassidy2000/math/commit/a8a9d892ce3f1b398cec80763478f3f8261bd650): a different graph has factorial incidence degree; its normalization must not be imported to the one-arc graph.
* [Pair-site triangle correction](https://github.com/eliottcassidy2000/math/commit/71e90cb4104a4ed40cd3930ec01456edd8af9b10): the independence is at reflected two-edge slots, not arbitrary labeled arcs.
* [Previous marked-shell chart](https://github.com/eliottcassidy2000/each-problem/commit/2b1160b2c1a40a988e5256f987703f63d8aa7d25) is valid for a fixed reverser. Here a quantitative almost-symmetry estimate eliminates competing reversers in a typical local class ball. It does not prove global connectivity, diameter, expansion or Hamilton extrema.
