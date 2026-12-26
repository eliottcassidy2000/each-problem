# Transfer 1279 — reversible marked arc orbit and its converse boundary

Source [S20dg](https://github.com/eliottcassidy2000/math/commit/245e39926b66d536be2d9f7160a915fc022b690b); actual computational predecessor [Burnside computation](https://github.com/eliottcassidy2000/math/commit/388ca8da84713448b307e54f1833638fd461c7cd). It distinguishes the raw transition orbit total from the collapsed simple edge count; the recorded SL_orbits residual includes both loops and parallel identifications. We isolate the marked reversible-loop sector and refine it by complement and exterior signature, without asserting that this accounts for the residual.

Let N=n-2. A transition is a tournament T with a marked physical arc e. Its flip is isomorphic to itself as a marked tournament iff its two endpoints are twins outside e. Indeed any isomorphism T→T^e preserving the endpoint set must swap them. Its restriction on exterior vertices is an automorphism of that exterior tournament, hence odd order. Raise the isomorphism to that odd order: it is now just the endpoint swap and preserves all other arcs, proving twins. Conversely swap twins.

Therefore the ordinary marked reversible-loop orbit count refined by the number w of exterior vertices beaten by the twin pair is exactly
L_N(x)=sum_{lambda partition N, all parts odd} 2^a(lambda) prod_i(1+x^(lambda_i))/z_lambda,
where a(lambda)=sum_i floor(lambda_i/2)+sum_{i<j}gcd(lambda_i,lambda_j), z_lambda=prod_l l^(m_l)m_l!. Proof: contract the two marked twins, retain the binary color of every exterior vertex, and apply Burnside to the exterior tournament and color assignment. A fixed subset is a union of cycles. This is a polynomial with integer coefficients and obeys x^N L_N(1/x)=L_N(x) by converse.

Now count those marked reversible loops that are also self-converse. A converse map must exchange the marked arc endpoints and reverse the exterior tournament, and must invert the binary color. Thus its exterior permutation cannot have any odd cycle. Within an even cycle of length l the antipodal pairs return with swapped endpoints after l/2 steps; consistency requires l/2 odd. Every other pair orbit is consistent if all lengths are 2 mod 4 (between cycles length lcm is even). The color has exactly two alternating choices per permutation cycle. Twisted Burnside therefore gives
S_N=sum_{lambda partition N, every part 2 mod 4} 2^(a(lambda)+number_of_parts)/z_lambda.
All these loops have w=N/2, and S_N=0 for odd N. For the empty exterior set S_0=1. Under the converse merge the polynomial count in the folded w coordinate is obtained by pairing w with N-w, and at the center using (coefficient of x^(N/2) in L_N + S_N)/2. This marks the exact center contribution, not an unmarked self-loop classification.

For example N=2, L_2(x)=1+2x+x² and S_2=2: the middle coefficient consists of two self-converse colored exterior classes. N=3, L_3(x)=2+4x+4x²+2x³, S_3=0. These follow directly from the partitions 1^N and 3. No claim is made about unmarked flip collisions that use a permutation moving the marked arc, nor the parallel-edge residual in S20dg.

The marked-color condition is analogous to the [Euler matching audit](https://github.com/eliottcassidy2000/each-problem/commit/94b57af1c50712f84da7b639a6aed7eeea32e80c): both keep actual orbit pieces instead of only their mean, although the rank25 problem is not resolved by this Burnside formula.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/13df2d37c7a2b3444f40b270511363f1485eb05d — opus-2026-04-04-S23: session close — Claim A decomposition proves coefficient recursion, r_∞ explained, β_c→0
- https://github.com/eliottcassidy2000/math/commit/d4bae35f728e9237e257283c4781617da50b7d89 — kind-pasteur-2026-11-07-S15: close - session letter (THM-4916, HYP-9506, MISTAKE-734; audit PASS WITH CORRECTIONS; R1 CONFIRMED)
- https://github.com/eliottcassidy2000/math/commit/742afc7817d84c5148b7c3fc4773c257fe63020e — opus-2026-03-14-S72: session close — keys to universe, master poly, x=2 uniqueness