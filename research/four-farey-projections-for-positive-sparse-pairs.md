# Four deterministic low-degree scans of a sparse two-mark table

In the [joint depth model](https://github.com/eliottcassidy2000/each-problem/commit/b8f18a7480a619111c69ae9f26a73f064d37b0b1), assume the two marginal supports are given and the unknown table is nonnegative with at most D occupied pairs. Here is a different tradeoff from [integer-direction collision peeling](https://github.com/eliottcassidy2000/each-problem/commit/4834504b0e8747e15ad7b55b7af2a341d508b1ea).

For all sufficiently large D, **four** deterministic adaptive mixed histograms suffice, each on a product of total degree at most D (before scalar inversion). Integer mass is unnecessary, but the zero deletion in the first step uses positivity.

Use every available coprime positive pair (a,b), a+b≤D, as the menu of directions ax+by. Its size M is at least D²/36 for D≥2: in the square of side floor(D/2) the noncoprime fraction is bounded above by ∑_{j≥2}1/j² ≤ 1/4 + ∫₂^∞ t⁻² dt=3/4, and floor(D/2)≥D/3. Any two different candidates collide in at most one direction. With h remaining candidates choose a direction minimizing the sum of binomial(size of bin,2) on the candidate list, before observing the projection. Hence this collision count is ≤h(h−1)/(2M).

The initial Cartesian list has h≤D². Read the chosen projection and delete **all** zero-mass bins. The surviving candidates lie in at most D bins. Cauchy–Schwarz and the preceding collision bound give

    h₁² ≤ D (h + h(h−1)/M) ≤ 37D³.

Now repeat the direction choice, subtract all already solved weights, and remove every singleton bin, whose lone weight is known exactly. Every surviving bin of size t≥2 satisfies t≤2 binom(t,2), so

    h_{j+1} ≤ h_j(h_j−1)/M.

Thus h₂=O(D), h₃=O(1), h₄=O(D⁻²)<1 eventually. Once h_j(h_j−1)<M the next read suffices. This bound is deliberately asymptotic. For smaller D, the staircase algorithm supplies a fallback on the original integer model.

This is for a pair of actual marks. A retained scalar encoding of a long prefix is not free. Indeed, even if all old atoms are known, suppose they are the D coordinate vectors with one unit each. Appending one 1 and D−1 zeros among those atoms requires ≥ceil((D−1)/(k−1)) mixed probes if each uses at most k≥2 coordinates, counting the new mark. Follow the transcript in which the 1 remains at an untouched old coordinate: while two remain, these assignments cannot be distinguished, and each mixed read touches at most k−1 new indices. Pure prefix or new-marginal reads never help. Thus constant-query peeling cannot hold in arbitrarily many dimensions **at the simultaneous logarithmic arity cap**, even adaptively.
