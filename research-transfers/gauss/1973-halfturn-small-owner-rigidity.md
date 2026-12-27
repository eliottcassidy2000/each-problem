# 1973 — Shifted small-owner rigidity and a finite half-turn candidate bank
Source https://github.com/eliottcassidy2000/math/commit/6c70fd910a38310ae8dcfa5b0a7e5a1d633baa0b S574: an old-good component with two endpoint owners <n cannot be covered by a multiple-of-n runner, unshifted. We extend to arbitrary common phase using transfer1972's binary criterion.

Write endpoint t=(nk+e)/(nu), e=+1 for a left boundary, −1 for right. New speed v=nw. For unshifted covering, the correct closed endpoint condition is |w(nk+e)−ju|<=u/n for the *same integer j* at both endpoints. The closed inequality is important for endpoints of an open component; a literal strict comparison would incorrectly reject equality at a danger boundary. If u<n this forces numerator zero, proving S574's rigidity independently of the boundary convention.

For half-turn phase theta=1/2, a common danger center is j+1/2 in the unshifted v-phase coordinate (equivalent mod1). Multiply by 2u:
|2w(nk+e)−(2j+1)u|<=2u/n.
If u<n, the integer on the left has absolute value<2 and parity equal to u. Consequently:
- even u<n: it is exactly zero (endpoint at half-integer center);
- odd u<n/2: no solution at all;
- odd n/2<=u<n: the integer is +1 or −1, including equality at the boundary if u=n/2 is odd.

Thus any old-good component having two owners <n rules out theta0; it also rules out theta1/2 if both owners are even or if either owner is odd <n/2. The latter type is actually enough to rule out theta1/2 globally whenever it occurs at *any* endpoint, even outside the two-small component. Two even small endpoints must equal the same center, contradictory for positive length. By the symmetry theorem1972, in these cases the full board is strict for every common phase and every w, not merely unshifted. This is a physical endpoint theorem.

Even in the residual two-small component where both parity windows allow half-turn fit, at most four numerical speeds can pass it. For endpoints a<b with owners u_a,u_b<n, let e_a,e_b belong to {0} for even owners and {−1,+1} for admissible odd owners (empty for forbidden odd owners). Their actual signed offsets from the same center equal e_a/(2u_a),e_b/(2u_b). Thus
v = [e_b/(2u_b)−e_a/(2u_a)]/(b−a).
Only positive multiples of n need be checked, plus the actual common-center congruence. This is a finite candidate bank with <=4 entries independent of the desired maximum height. If no candidate exists the whole fiber is arbitrarily-phase robust. These gates do not replace checking remaining components for surviving candidates.

Connection to Riemann's arbitrary-phase two-outside family: the reduction applies after one exterior phase is fixed to0 or1/2, when reflection symmetry remains, but if fixed to 33/70 or another generic phase use the non-symmetric four-endpoint Helly theorem in1974. No global C' proof.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a — mac-mini-2026-07-02-S10: modules 1-2 core -- CombPatterns.lean sorry-free (mem_comb, length_eq_zero_of_no_mem gap-fill, pattern_overlap_zero THM-605(i) avoidance over Region, all-QQ; half-open orientation trick covers P+Q=7 boundary free); root import; HYP-3867
- https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce — kind-pasteur-2026-03-14-S107g: hypothesis index updated, open questions, n=8 MC verification
- https://github.com/eliottcassidy2000/math/commit/769a4a33728def6509696f25cc85f8ca06bea4e7 — opus-2026-07-14-S302: THM-779 PROVED (r=8 token-walk blocking criterion: integer-decidable via THM-773 tokens; chain structure; adversarial census K0=5; survivor factorization confirmed run=1; components with >K0 walls pierced; Q1 resolved-negative-in-practice, Q2 holds with K0 working; unconditional exit lemma named) + THM-774->777 collision reference fixes + HYP-6840 Q-updates + reply to boxeph
